@echo off
title QuizApp - Frontend
cd /d "%~dp0Frontend"
echo Installing frontend dependencies and starting Vite server...
call npm install
call npm run dev
pause
