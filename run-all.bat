@echo off
title LaunchDrive AI - Master Launcher
color 0F
echo ========================================================
echo   LAUNCHING ALL THREE LAUNCHDRIVE AI SERVICES
echo ========================================================
echo 1. Starting Python AI Service on port 8000...
start "LaunchDrive AI - Python Service" cmd /k "run-ai-service.bat"
timeout /t 3 /nobreak >nul

echo 2. Starting Node.js Backend on port 5000...
start "LaunchDrive AI - Express Backend" cmd /k "run-backend.bat"
timeout /t 2 /nobreak >nul

echo 3. Starting React Frontend on port 5173...
start "LaunchDrive AI - React Frontend" cmd /k "run-frontend.bat"
timeout /t 2 /nobreak >nul

echo ========================================================
echo   ALL SERVICES LAUNCHED!
echo   Frontend will be available at: http://localhost:5173
echo ========================================================
pause
