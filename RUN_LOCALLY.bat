@echo off
echo 🌍 Starting Climate Insights Platform Locally...
echo.

echo [1/3] Killing any existing servers...
taskkill /f /im node.exe >nul 2>&1
echo.

echo [2/3] Installing backend dependencies...
cd climate-insights-backend
call npm install
echo.

echo [3/3] Starting backend server...
start "Backend Server" cmd /k "npm start"
echo Backend running at: http://localhost:3000
echo.

echo [4/4] Opening frontend...
cd ..\climate-insights-frontend
start index.html
echo Frontend opened in browser
echo.

echo ✅ Climate Insights Platform is now running locally!
echo 📊 Backend API: http://localhost:3000
echo 🌐 Frontend: Opened in your default browser
echo.
echo Press any key to close this window...
pause >nul