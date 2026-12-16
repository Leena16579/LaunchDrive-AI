import io
import os
import re
import socket
import time
import uuid
from contextlib import asynccontextmanager
from typing import Optional

from dotenv import load_dotenv
from fastapi import FastAPI, File, Form, HTTPException, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from PIL import Image

# Prefer IPv4 DNS resolution when both/IPv6 fail on local Windows networks (prevents multi-minute IPv6 stalls).
_orig_getaddrinfo = socket.getaddrinfo


def _prefer_ipv4_getaddrinfo(host, port, family=0, type=0, proto=0, flags=0):
    if family in (0, socket.AF_UNSPEC):
        try:
            ipv4_results = _orig_getaddrinfo(host, port, socket.AF_INET, type, proto, flags)
            if ipv4_results:
                return ipv4_results
        except socket.gaierror:
            pass
    return _orig_getaddrinfo(host, port, family, type, proto, flags)


socket.getaddrinfo = _prefer_ipv4_getaddrinfo

ENV_FILE = os.path.join(os.path.dirname(__file__), ".env")
load_dotenv(ENV_FILE)

OUTPUT_DIR = os.path.join(os.path.dirname(__file__), "generated")
ENV_DIR = os.path.join(os.path.dirname(__file__), "environments")
os.makedirs(OUTPUT_DIR, exist_ok=True)
os.makedirs(ENV_DIR, exist_ok=True)

DEFAULT_MODEL = "gemini-2.5-flash-image"

ENVIRONMENT_FILES = {
    "snowy mountains": "snowy_mountains.jpg",
    "modern city": "modern_city.jpg",
    "desert highway": "desert_highway.jpg",
    "futuristic studio": "futuristic_studio.jpg",
    "forest road": "forest_road.jpg",
    "luxury showroom": "luxury_showroom.jpg",
}

SUPPORTED_ASPECT_RATIOS = {
    "1:1": 1.0,
    "3:2": 1.5,
    "2:3": 2.0 / 3.0,
    "4:3": 4.0 / 3.0,
    "3:4": 0.75,
    "16:9": 16.0 / 9.0,
    "9:16": 9.0 / 16.0,
    "21:9": 21.0 / 9.0,
}

VARIATION_ANGLES = [
    "crisp three-quarter commercial hero angle with balanced key and rim lighting",
    "dramatic low-angle automotive launch lighting with rich clearcoat reflections",
    "golden-hour specular side-profile emphasis highlighting body character lines",
    "editorial showroom spotlighting with crisp ground shadow contrast and subtle reflections",
    "dynamic wide commercial framing with atmospheric depth and high-contrast studio rim light",
]

genai_sdk_available = False
genai_client = None
sdk_error_msg = ""


def get_api_key() -> str:
    load_dotenv(ENV_FILE, override=True)
    key = os.getenv("GEMINI_API_KEY", "").strip()
    if key in ("", "your_gemini_api_key_here", "YOUR_API_KEY"):
        return ""
    return key


def get_model_id() -> str:
    load_dotenv(ENV_FILE, override=True)
    return os.getenv("GEMINI_IMAGE_MODEL", DEFAULT_MODEL).strip() or DEFAULT_MODEL


def init_genai_client():
    global genai_sdk_available, genai_client, sdk_error_msg
    try:
        from google import genai
        from google.genai import types
        genai_sdk_available = True
        api_key = get_api_key()
        if api_key:
            genai_client = genai.Client(
                api_key=api_key,
                http_options=types.HttpOptions(timeout=120000),
            )
            sdk_error_msg = ""
        else:
            genai_client = None
            sdk_error_msg = "GEMINI_API_KEY is not configured in ai-service/.env"
    except ImportError as exc:
        genai_sdk_available = False
        genai_client = None
        sdk_error_msg = f"google-genai SDK not installed: {exc}"
    except Exception as exc:
        genai_client = None
        sdk_error_msg = f"Failed to initialize Google GenAI client: {exc}"


@asynccontextmanager
async def lifespan(app: FastAPI):
    init_genai_client()
    status = "Ready" if genai_client else sdk_error_msg
    print(f"[LaunchDrive AI] Provider: Google Gemini ({get_model_id()}) | Status: {status}")
    yield
    print("[LaunchDrive AI] Generative AI Service stopped.")


app = FastAPI(
    title="LaunchDrive AI - Gemini Vehicle Image-Editing Service",
    version="3.0.0",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.mount("/generated", StaticFiles(directory=OUTPUT_DIR), name="generated")


def match_aspect_ratio(width: int, height: int, requested: str = "auto") -> str:
    req = (requested or "auto").strip()
    if req in SUPPORTED_ASPECT_RATIOS:
        return req
    if width <= 0 or height <= 0:
        return "16:9"
    ratio = width / float(height)
    return min(SUPPORTED_ASPECT_RATIOS.keys(), key=lambda k: abs(SUPPORTED_ASPECT_RATIOS[k] - ratio))


def format_colour_description(colour: str) -> str:
    raw = (colour or "Pearl White").strip()
    hex_match = re.search(r"#([0-9a-fA-F]{6})", raw)
    if hex_match:
        return f"exact automotive factory paint color matching hex #{hex_match.group(1).upper()}"
    return f"{raw} glossy automotive factory paint"


def build_editing_instruction(
    vehicle_model: str,
    colour: str,
    trim_level: str,
    environment: str,
    campaign_style: str,
    custom_prompt: str,
    has_env_reference: bool,
    seed: Optional[int],
) -> str:
    colour_desc = format_colour_description(colour)
    env_lower = (environment or "").lower().strip()
    keep_bg = env_lower in ("keep original scene", "keep original", "original scene")

    var_idx = abs(int(seed)) % len(VARIATION_ANGLES) if seed is not None else 0
    variation_note = VARIATION_ANGLES[var_idx]

    preservation_rules = (
        "Strictly preserve the exact vehicle from the first input image: keep its identical body silhouette, "
        "proportions, camera perspective, front grille, headlights, taillights, mirrors, windshield, side windows, "
        "alloy wheels, rubber tyres, brand logos/badges, and license plate lettering. "
        f"Repaint ONLY the vehicle's exterior painted body panels (hood, roof, pillars, doors, fenders, bumpers, mirror caps) "
        f"completely and uniformly to {colour_desc} with realistic clearcoat reflections. "
        "Do NOT tint or paint over the windshield, windows, headlights, taillights, tyres, alloy rims, chrome badges, or license plate."
    )

    if keep_bg:
        scene_rules = (
            "Preserve the original background environment from the first image completely intact, "
            "updating only the vehicle body paint and natural ambient reflections on the newly painted panels."
        )
    elif has_env_reference:
        scene_rules = (
            f"Place the repainted {vehicle_model} ({trim_level} trim) seamlessly into the environment shown in the second reference image "
            f"({environment}), replacing the original background entirely. Match camera horizon, perspective, natural ground contact shadows, "
            "surface reflections, and ambient color temperature on the car body and glass."
        )
    else:
        scene_rules = (
            f"Replace the background completely and place the repainted {vehicle_model} ({trim_level} trim) into a photorealistic {environment} setting. "
            "Match camera perspective, ground contact shadows, surface reflections, and natural ambient lighting."
        )

    style_rules = (
        f"Render as a photorealistic {campaign_style} commercial automotive launch photograph ({variation_note}). "
        "No watermarks, no text overlays, no extra cars, no floating shadows, no artifacts."
    )

    extra = f" Additional creative direction: {custom_prompt.strip()}." if custom_prompt and custom_prompt.strip() else ""
    return f"{preservation_rules} {scene_rules} {style_rules}{extra}"


@app.get("/health")
def health_check():
    init_genai_client()
    api_key = get_api_key()
    model_id = get_model_id()
    ready = bool(genai_sdk_available and api_key and genai_client is not None)

    return {
        "status": "online",
        "service": "LaunchDrive AI Generative Service",
        "provider": "Google Gemini (google-genai)",
        "model_id": model_id,
        "sdk_installed": genai_sdk_available,
        "api_configured": bool(api_key),
        "pipeline_ready": ready,
        "engine_mode": f"gemini:{model_id}" if ready else "unconfigured",
        "loading_status": (
            f"Ready ({model_id})"
            if ready
            else (sdk_error_msg or "Configure GEMINI_API_KEY in ai-service/.env")
        ),
    }


@app.post("/generate")
async def generate_visual(
    image: UploadFile = File(...),
    prompt: str = Form(default=""),
    colour: str = Form(default="Pearl White"),
    environment: str = Form(default="Snowy Mountains"),
    vehicle_model: str = Form(default="Vehicle"),
    trim_level: str = Form(default="Premium"),
    campaign_style: str = Form(default="Cinematic"),
    custom_prompt: str = Form(default=""),
    aspect_ratio: str = Form(default="auto"),
    seed: Optional[int] = Form(default=None),
):
    init_genai_client()
    if not genai_sdk_available:
        raise HTTPException(
            status_code=500,
            detail="google-genai SDK is not installed. Run: pip install -r ai-service/requirements.txt",
        )

    api_key = get_api_key()
    if not api_key or genai_client is None:
        raise HTTPException(
            status_code=503,
            detail="GEMINI_API_KEY is not configured. Add your key to ai-service/.env and retry.",
        )

    allowed_exts = {".jpg", ".jpeg", ".png", ".webp"}
    ext = os.path.splitext(image.filename or "")[1].lower()
    if ext and ext not in allowed_exts:
        raise HTTPException(status_code=400, detail="Unsupported image format. Upload JPG, JPEG, PNG, or WEBP.")

    image_bytes = await image.read()
    if not image_bytes:
        raise HTTPException(status_code=400, detail="Uploaded vehicle image file is empty.")
    if len(image_bytes) > 15 * 1024 * 1024:
        raise HTTPException(status_code=400, detail="Uploaded vehicle image exceeds 15MB limit.")

    try:
        car_pil = Image.open(io.BytesIO(image_bytes)).convert("RGB")
    except Exception:
        raise HTTPException(status_code=400, detail="Could not decode uploaded file as a valid image.")

    target_aspect = match_aspect_ratio(car_pil.width, car_pil.height, aspect_ratio)

    env_key = (environment or "").lower().strip()
    env_filename = ENVIRONMENT_FILES.get(env_key)
    env_pil = None
    if env_filename and env_key not in ("keep original scene", "keep original", "original scene"):
        env_path = os.path.join(ENV_DIR, env_filename)
        if os.path.exists(env_path):
            try:
                env_pil = Image.open(env_path).convert("RGB")
            except Exception as env_err:
                print(f"[LaunchDrive AI] Warning: could not read environment asset {env_path}: {env_err}")

    instruction = build_editing_instruction(
        vehicle_model=vehicle_model,
        colour=colour,
        trim_level=trim_level,
        environment=environment,
        campaign_style=campaign_style,
        custom_prompt=custom_prompt,
        has_env_reference=env_pil is not None,
        seed=seed,
    )

    contents = [car_pil, env_pil, instruction] if env_pil is not None else [car_pil, instruction]
    model_id = get_model_id()

    from google.genai import types

    config_kwargs = {
        "response_modalities": ["IMAGE"],
        "image_config": types.ImageConfig(aspect_ratio=target_aspect),
    }
    if seed is not None:
        config_kwargs["seed"] = int(seed)

    start_time = time.time()
    try:
        try:
            response = genai_client.models.generate_content(
                model=model_id,
                contents=contents,
                config=types.GenerateContentConfig(**config_kwargs),
            )
        except Exception as first_err:
            # Some Gemini image models or regions disallow explicit seed with SynthID watermarking; retry without seed
            if "seed" in config_kwargs and "seed" in str(first_err).lower():
                config_kwargs.pop("seed", None)
                response = genai_client.models.generate_content(
                    model=model_id,
                    contents=contents,
                    config=types.GenerateContentConfig(**config_kwargs),
                )
            else:
                raise

        output_image = None
        for part in getattr(response, "parts", []) or []:
            if getattr(part, "inline_data", None):
                output_image = Image.open(io.BytesIO(part.inline_data.data)).convert("RGB")
                break

        if output_image is None and getattr(response, "candidates", None):
            for candidate in response.candidates:
                content = getattr(candidate, "content", None)
                for part in getattr(content, "parts", []) or []:
                    if getattr(part, "inline_data", None):
                        output_image = Image.open(io.BytesIO(part.inline_data.data)).convert("RGB")
                        break
                if output_image is not None:
                    break

        if output_image is None:
            text_reason = getattr(response, "text", "") or "Gemini returned no image output."
            raise HTTPException(status_code=502, detail=f"AI model did not return an image: {text_reason}")

        gen_duration = round(time.time() - start_time, 2)
        unique_id = uuid.uuid4().hex[:10]
        filename = f"launchdrive_{unique_id}.png"
        output_filepath = os.path.join(OUTPUT_DIR, filename)
        output_image.save(output_filepath, "PNG")

        return {
            "status": "success",
            "message": "Automotive visual successfully generated",
            "generated_filename": filename,
            "generated_image_url": f"/ai-generated/{filename}",
            "execution_time_seconds": gen_duration,
            "provider": "Google Gemini",
            "model_id": model_id,
            "engine_mode": f"gemini:{model_id}",
            "aspect_ratio": target_aspect,
            "seed": seed,
            "prompt": prompt or instruction,
        }
    except HTTPException:
        raise
    except Exception as exc:
        print(f"[LaunchDrive AI] Gemini inference error: {exc}")
        raise HTTPException(status_code=502, detail=f"Gemini image-editing failed: {exc}")


if __name__ == "__main__":
    import uvicorn

    uvicorn.run("main:app", host="127.0.0.1", port=8000, reload=False)
