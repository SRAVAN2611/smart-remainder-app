@echo off
setlocal EnableExtensions

set "ROOT=%~dp0"
if "%ROOT:~-1%"=="\" set "ROOT=%ROOT:~0,-1%"

set "BACKEND_DIR=%ROOT%\backend"
set "FRONTEND_DIR=%ROOT%\frontend"
set "VENV_PYTHON=%BACKEND_DIR%\.venv\Scripts\python.exe"
set "BACKEND_PYTHON=python"
set "BACKEND_PIP_ARGS=-r requirements.txt --user"
set "BOOTSTRAP_ONLY=0"

if /I "%~1"=="--bootstrap-only" set "BOOTSTRAP_ONLY=1"

echo [Smart Reminder] Preparing project...

if not exist "%BACKEND_DIR%\.env" (
  copy /Y "%BACKEND_DIR%\.env.example" "%BACKEND_DIR%\.env" >nul
  echo [Smart Reminder] Created backend\.env from example.
)

if not exist "%FRONTEND_DIR%\.env" (
  copy /Y "%FRONTEND_DIR%\.env.example" "%FRONTEND_DIR%\.env" >nul
  echo [Smart Reminder] Created frontend\.env from example.
)

if not exist "%VENV_PYTHON%" (
  echo [Smart Reminder] Creating Python virtual environment...
  pushd "%BACKEND_DIR%"
  python -m venv .venv
  popd
)

if exist "%VENV_PYTHON%" (
  "%VENV_PYTHON%" -m pip --version >nul 2>nul
  if errorlevel 1 (
    echo [Smart Reminder] Virtual environment exists but pip is unavailable.
    echo [Smart Reminder] Falling back to system Python for backend packages.
  ) else (
    set "BACKEND_PYTHON=%VENV_PYTHON%"
    set "BACKEND_PIP_ARGS=-r requirements.txt"
  )
) else (
  echo [Smart Reminder] Falling back to system Python for backend packages.
)

echo [Smart Reminder] Checking backend dependencies...
"%BACKEND_PYTHON%" -c "import flask, flask_cors, pymongo, flask_jwt_extended, flask_socketio, apscheduler, bcrypt, dotenv, simple_websocket" >nul 2>nul
if errorlevel 1 (
  echo [Smart Reminder] Installing backend dependencies...
  pushd "%BACKEND_DIR%"
  "%BACKEND_PYTHON%" -m pip install %BACKEND_PIP_ARGS%
  if errorlevel 1 (
    echo [Smart Reminder] Failed to install backend dependencies.
    popd
    exit /b 1
  )
  popd
)

if not exist "%FRONTEND_DIR%\node_modules" (
  echo [Smart Reminder] Installing frontend dependencies...
  pushd "%FRONTEND_DIR%"
  call npm.cmd install
  if errorlevel 1 (
    echo [Smart Reminder] Failed to install frontend dependencies.
    popd
    exit /b 1
  )
  popd
)

if not exist "%FRONTEND_DIR%\node_modules\socket.io-client" (
  echo [Smart Reminder] Installing missing frontend realtime dependencies...
  pushd "%FRONTEND_DIR%"
  call npm.cmd install
  if errorlevel 1 (
    echo [Smart Reminder] Failed to install frontend dependencies.
    popd
    exit /b 1
  )
  popd
)

if not exist "%FRONTEND_DIR%\node_modules\@hello-pangea\dnd" (
  echo [Smart Reminder] Installing missing frontend drag-and-drop dependencies...
  pushd "%FRONTEND_DIR%"
  call npm.cmd install
  if errorlevel 1 (
    echo [Smart Reminder] Failed to install frontend dependencies.
    popd
    exit /b 1
  )
  popd
)

if "%BOOTSTRAP_ONLY%"=="1" (
  echo [Smart Reminder] Bootstrap complete.
  exit /b 0
)

echo [Smart Reminder] Launching backend and frontend...
start "Smart Reminder Backend" cmd /k "cd /d ""%BACKEND_DIR%"" && ""%BACKEND_PYTHON%"" app.py"
start "Smart Reminder Frontend" cmd /k "cd /d ""%FRONTEND_DIR%"" && npm.cmd run dev"

echo [Smart Reminder] App launch requested.
echo [Smart Reminder] Backend: http://localhost:5000
echo [Smart Reminder] Frontend: http://localhost:5173
echo [Smart Reminder] MongoDB must be running for the API to connect.
exit /b 0
