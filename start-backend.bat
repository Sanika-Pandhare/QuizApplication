@echo off
title QuizApp - Backend
cd /d "%~dp0Backend"
echo Starting Spring Boot Backend on http://localhost:8081...
mvnw.cmd spring-boot:run
pause
