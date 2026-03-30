@echo off
title TapHoa Pro - Dang khoi dong...
cd /d "D:\PHAN MEM\tap hoa v4 hoan chinh\taphoav4"

echo.
echo  ============================================
echo    TapHoa Pro v4 - Dang khoi dong ung dung
echo  ============================================
echo.
echo  Vui long cho trong giay lat...
echo.

:: Kiem tra node co ton tai khong
where node >nul 2>&1
if %errorlevel% neq 0 (
    echo  LOI: Chua cai dat Node.js!
    echo  Tai Node.js tai: https://nodejs.org
    pause
    exit /b
)

:: Mo trinh duyet sau 3 giay (de Vite khoi dong truoc)
start "" cmd /c "timeout /t 3 /nobreak >nul && start http://localhost:5173"

:: Chay Vite dev server
npm run dev

pause
