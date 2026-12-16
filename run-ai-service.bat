@echo off
title LaunchDrive AI - Python AI Service (Port 8000)
color 0A
echo ========================================================
echo   LAUNCHDRIVE AI: PYTHON GENERATIVE AI SERVICE
echo   FastAPI + Stable Diffusion Img2Img + PyTorch
echo ========================================================
cd ai-service
python -m uvicorn main:app --host 127.0.0.1 --port 8000
pause
