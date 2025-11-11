@echo off
echo Starting Student Grade Management Backend Server...
echo.
cd /d "%~dp0"
call venv\Scripts\activate.bat
python app.py
pause
