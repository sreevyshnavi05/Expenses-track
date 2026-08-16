@echo off
setlocal
cd /d "C:\Users\Vyshnavi\Desktop\Expenses track"

start "Expense Tracker Backend" cmd /k "cd /d \"C:\Users\Vyshnavi\Desktop\Expenses track\client\src\sever\" && npm start"

timeout /t 6 >nul

start "Expense Tracker Frontend" cmd /k "cd /d \"C:\Users\Vyshnavi\Desktop\Expenses track\" && npm run dev -- --host 0.0.0.0 --port 5174"

timeout /t 8 >nul

start "" http://localhost:5174
exit /b 0
