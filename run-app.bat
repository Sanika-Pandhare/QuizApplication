@echo off
title Quiz Application - Full Stack Launcher
echo ===================================================
echo     Starting Quiz Application (Backend + Frontend)
echo ===================================================
echo.

echo [1/2] Launching Spring Boot Backend on port 8081...
start "QuizApp - Backend (Spring Boot)" cmd /k "cd /d %~dp0Backend && mvnw.cmd spring-boot:run"

echo [2/2] Launching React + Tailwind Frontend on port 5173...
start "QuizApp - Frontend (React + Vite)" cmd /k "cd /d %~dp0Frontend && npm install && npm run dev"

echo.
echo ===================================================
echo   Both services are launching in separate windows!
echo   - Backend API: http://localhost:8081
echo   - Frontend App: http://localhost:5173
echo ===================================================
pause
