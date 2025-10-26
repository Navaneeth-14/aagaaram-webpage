@echo off
echo Starting FoodPal Backend...
echo.

REM Navigate to the correct directory
cd /d "%~dp0"

REM Check if we're in the right directory
if not exist "app.py" (
    echo Error: app.py not found in current directory
    echo Current directory: %CD%
    echo Please run this script from the aagaaram web folder
    pause
    exit /b 1
)

REM Check if Python is installed
python --version >nul 2>&1
if errorlevel 1 (
    echo Error: Python is not installed or not in PATH
    echo Please install Python from https://www.python.org/downloads/
    pause
    exit /b 1
)

REM Install requirements if needed
echo Checking dependencies...
pip show flask >nul 2>&1
if errorlevel 1 (
    echo Installing requirements...
    pip install -r requirements.txt
    if errorlevel 1 (
        echo Error: Failed to install requirements
        pause
        exit /b 1
    )
)

REM Start the Flask application
echo Starting Flask server...
echo Server will be available at: http://localhost:5000
echo Press Ctrl+C to stop the server
echo.
python app.py

pause
