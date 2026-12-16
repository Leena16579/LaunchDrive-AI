# LaunchDrive AI – Vehicle Launch Campaign Visual Generator

> **Academic Generative AI Project**  
> An end-to-end full-stack web application combining the **MERN Stack** (MongoDB, Express.js, React.js, Node.js) with **Python Generative AI** (FastAPI, Hugging Face Diffusers, Stable Diffusion Img2Img, PyTorch) for synthesizing automotive marketing visuals.

---

## 1. Project Overview

Automakers frequently launch vehicles in diverse colorways, trim configurations, and global market environments. Scheduling physical location photoshoots for every variation is prohibitively expensive (often exceeding \$50,000 per production) and takes weeks of logistics.

**LaunchDrive AI** solves this problem by allowing marketers and designers to:
1. Upload an existing/base vehicle image (JPG, JPEG, or PNG).
2. Select vehicle model (**Chery E5**, **SUV**, **Sedan**, or **Custom Model**).
3. Choose a vehicle colour (**Pearl White**, **Midnight Black**, **Metallic Silver**, **Racing Red**, **Ocean Blue**, or **Custom swatch**).
4. Select a vehicle trim (**Standard**, **Premium**, **Sport**, **Luxury**).
5. Choose a background/environment (**Snowy Mountains**, **Modern City**, **Desert Highway**, **Futuristic Studio**, **Forest Road**, **Luxury Showroom**).
6. Select an advertising campaign style (**Cinematic**, **Luxury**, **Sporty**, **Futuristic**, **Minimalist**, **Professional Advertisement**).
7. Enter an optional custom creative prompt.
8. Synthesize a new automotive marketing visual using a pretrained **Stable Diffusion Image-to-Image** pipeline.
9. Inspect using an interactive **Before/After Split Comparison Slider**, download high-resolution assets, and generate multiple creative variations.
10. Manage and review saved campaigns stored in MongoDB (with resilient local storage fallback).

---

## 2. Technology Stack

### Frontend
- **React.js 18** (Vite build system for instantaneous hot reloading)
- **React Router 7** (Single-page app routing: Home, Studio Generator, Campaigns Repository, About)
- **Axios** (Multipart form upload & REST API calls)
- **Lucide React** (Sleek automotive icons)
- **Custom Automotive Theme** (Charcoal/Obsidian dark UI with Emerald Green `#10b981` accents)

### Backend
- **Node.js** & **Express.js** (API orchestration on port `5000`)
- **Multer** (Validates and stores incoming base vehicle images)
- **Mongoose & MongoDB** (Campaign history persistence with resilient fallback store)
- **Axios & FormData** (Communicates with the Python AI microservice)

### Generative AI Service
- **Python 3.11** & **FastAPI** (Inference microservice on port `8000`)
- **Hugging Face Diffusers** (`AutoPipelineForImage2Image` / `StableDiffusionImg2ImgPipeline`)
- **PyTorch** & **Torchvision** (CUDA GPU hardware acceleration with automatic CPU fallback)
- **Pillow (PIL)** (Image aspect ratio standardization & tensor preprocessing)
- **Model**: `stabilityai/sd-turbo` (Ultra-fast single-to-few-step adversarial diffusion) or `runwayml/stable-diffusion-v1-5`

---

## 3. System Architecture

```mermaid
flowchart LR
    A["User / Browser"] -->|"1. Uploads Image + Selections"| B["React Frontend (Port 5173)"]
    B -->|"2. POST /api/generate (FormData)"| C["Express Backend (Port 5000)"]
    C -->|"3. Stores Base Image (Multer)"| D[("backend/uploads")]
    C -->|"4. Synthesizes Prompt & Calls POST /generate"| E["FastAPI AI Service (Port 8000)"]
    E -->|"5. Latent Denoising (Img2Img)"| F["Stable Diffusion Pipeline"]
    F -->|"6. Saves Visual (.png)"| G[("ai-service/generated")]
    E -->|"7. Returns Image URL"| C
    C -->|"8. Persists Record"| H[("MongoDB / Local Store")]
    C -->|"9. Returns Saved Campaign"| B
    B -->|"10. Interactive Comparison Slider & Download"| A
```

---

## 4. Project Directory Structure

```
GENAI_PROJECT/
├── backend/
│   ├── controllers/
│   │   └── campaignController.js    # Generation orchestration, MongoDB persistence & fallback
│   ├── data/
│   │   └── campaigns.json           # Resilient local fallback store when MongoDB is offline
│   ├── models/
│   │   └── Campaign.js              # Mongoose schema for campaign metadata
│   ├── routes/
│   │   └── campaignRoutes.js        # Multer config and route definitions
│   ├── sample-vehicles/             # Preloaded base vehicle test images
│   │   ├── white-electric-suv.jpg
│   │   ├── silver-sedan.jpg
│   │   └── black-sports-suv.jpg
│   ├── uploads/                     # Uploaded base vehicle images
│   ├── .env                         # Port, MongoDB URI, and AI Service URL
│   ├── package.json
│   └── server.js                    # Express app entrypoint & static asset routing
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── ComparisonSlider.jsx # Interactive before/after split viewer
│   │   │   ├── Footer.jsx
│   │   │   └── Navbar.jsx           # Brand logo, nav links, and AI status pill
│   │   ├── pages/
│   │   │   ├── AboutPage.jsx        # Project documentation & viva defense cheat-sheet
│   │   │   ├── CampaignsPage.jsx    # Gallery of saved campaigns with filtering and deletion
│   │   │   ├── GeneratorPage.jsx    # 2-column configuration panel and output canvas
│   │   │   └── LandingPage.jsx      # Cinematic hero banner, showcase cards, and workflow
│   │   ├── styles/
│   │   │   └── theme.css            # Dark obsidian & emerald aesthetic
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   └── vite.config.js               # Proxy rules to backend port 5000
│
├── ai-service/
│   ├── generated/                   # Output AI-synthesized campaign visuals
│   ├── main.py                      # FastAPI app with Stable Diffusion Img2Img pipeline
│   └── requirements.txt             # Python dependencies
│
└── README.md
```

---

## 5. Prerequisites

Before running the project, verify that your environment has:
- **Node.js** (v18 or higher): `node -v`
- **Python** (v3.10 or v3.11): `python --version`
- **pip**: `python -m pip --version`
- **MongoDB** (Optional): If MongoDB is running on `mongodb://127.0.0.1:27017`, the backend automatically connects. If MongoDB is offline, the backend seamlessly uses an in-memory/JSON-backed store so the application runs without errors during evaluation or viva presentations.

---

## 6. Installation Guide

Open your terminal in the root project directory (`GENAI_PROJECT`):

### A. Python AI Service Dependencies
```powershell
python -m pip install torch torchvision --index-url https://download.pytorch.org/whl/cu124
python -m pip install diffusers transformers accelerate python-multipart fastapi uvicorn pillow requests
```

### B. Backend Dependencies
```powershell
cd backend
npm install
cd ..
```

### C. Frontend Dependencies
```powershell
cd frontend
npm install
cd ..
```

---

## 7. How to Run All Three Services

To run LaunchDrive AI, open **three separate terminal windows**:

### Terminal 1: Python AI Service
Navigate to `ai-service` and start FastAPI with Uvicorn:
```powershell
cd ai-service
python -m uvicorn main:app --host 127.0.0.1 --port 8000
```
*Health Check*: Open `http://127.0.0.1:8000/health` in your browser.

### Terminal 2: Express Backend
Navigate to `backend` and start the Node.js server:
```powershell
cd backend
npm start
```
*Backend URL*: `http://localhost:5000`  
*API Health*: `http://localhost:5000/api/health`

### Terminal 3: React Frontend
Navigate to `frontend` and start the Vite development server:
```powershell
cd frontend
npm run dev
```
*Frontend URL*: Open `http://localhost:5173` in your browser.

---

## 8. API Endpoint Documentation

### Express Backend (`http://localhost:5000`)
| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/generate` | Accepts multipart `image` file and vehicle configs; forwards to Python AI; saves to DB; returns generated campaign visual. |
| `GET` | `/api/campaigns` | Retrieves all saved campaigns sorted by newest first. |
| `DELETE` | `/api/campaigns/:id` | Deletes a campaign record. |
| `GET` | `/api/health` | Returns backend status, MongoDB connection state, and timestamp. |
| `GET` | `/uploads/:file` | Serves uploaded base vehicle images. |
| `GET` | `/ai-generated/:file` | Serves AI-generated campaign images. |

### Python AI Service (`http://127.0.0.1:8000`)
| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/generate` | Accepts `image`, `prompt`, `strength`, `guidance_scale`, `num_inference_steps`; runs Stable Diffusion Img2Img; returns generated file path. |
| `GET` | `/health` | Returns GPU/CPU device, model ID, and pipeline loading status. |

---

## 9. Example Generation Workflow

1. Navigate to **Generate Visuals** (`http://localhost:5173/generate`).
2. **Step 1**: Upload a base vehicle image (or drag and drop one of the preloaded sample images from `backend/sample-vehicles/white-electric-suv.jpg`).
3. **Step 2**: Select vehicle model (e.g. `Chery E5`).
4. **Step 3**: Select vehicle colour swatch (e.g. `Pearl White`).
5. **Step 4**: Select trim package (e.g. `Premium`).
6. **Step 5**: Select environment (e.g. `Snowy Mountains`).
7. **Step 6**: Select campaign style (e.g. `Cinematic`).
8. Notice the **Synthesized Prompt Box** dynamically combining your parameters into a prompt.
9. Click **GENERATE CAMPAIGN VISUAL**.
10. Observe real-time progress indicators.
11. Inspect the resulting image with the **Split Slider Comparison** or **Full Render** mode.
12. Click **Download Visual** or **Generate Another Variation**.
13. Visit **My Campaigns** (`/campaigns`) to see the saved campaign history.

---

## 10. Viva Defense & Technical Questions

### Q1: Why use Image-to-Image (Img2Img) instead of standard Text-to-Image?
**Answer**: Text-to-image generates an entirely random car geometry on every run. Automakers require preserving the identifiable silhouette, proportions, and headlight contours of a specific vehicle model (e.g. Chery E5). Img2Img begins by encoding the uploaded vehicle's latent representation and only partially denoises it, retaining structural chassis lines while altering the color finish, lighting, and environment.

### Q2: What is the significance of the Denoising Strength parameter?
**Answer**: Denoising strength ($\sigma \in [0, 1]$) determines how many diffusion timesteps of Gaussian noise are added to the latent representation:
- A low strength ($0.20 - 0.40$) retains almost everything, barely altering the background.
- A high strength ($0.85 - 1.00$) obliterates the vehicle structure, creating a random car.
- The sweet spot ($0.60 - 0.68$) maintains the car body geometry while realistically painting the chosen color and reflecting the chosen environment.

### Q3: How does the application handle MongoDB availability?
**Answer**: The backend implements a resilient storage architecture. It attempts to connect to MongoDB, but if a local MongoDB instance is not running, it transparently records campaigns to a local JSON file store (`backend/data/campaigns.json`). This ensures the evaluator's demonstration never crashes even in offline viva environments.
