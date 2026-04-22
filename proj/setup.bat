@echo off
setlocal

echo Installing backend dependencies...
cd /d %~dp0backend
call npm install
if errorlevel 1 goto :error

echo Installing frontend dependencies...
cd /d %~dp0frontend
call npm install
if errorlevel 1 goto :error

echo.
echo Setup completed successfully.
echo Start backend:  cd backend ^&^& npm run dev
echo Start frontend: cd frontend ^&^& npm start
goto :eof

:error
echo.
echo Setup failed. Please check the error messages above.
exit /b 1
