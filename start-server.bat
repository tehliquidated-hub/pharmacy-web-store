@echo off
echo ================================================
echo    СТАРТИРАНЕ НА СЪРВЪР
echo    Уебсайт за Поръчка на Храна
echo ================================================
echo.

REM Check if PHP is available
where php >nul 2>&1
if errorlevel 1 (
    if exist "C:\xampp\php\php.exe" (
        set PHP_PATH=C:\xampp\php\php.exe
    ) else (
        echo [ERROR] PHP не е намерен!
        echo Моля инсталирайте XAMPP или PHP.
        pause
        exit /b 1
    )
) else (
    set PHP_PATH=php
)

echo [INFO] Използва се PHP от: %PHP_PATH%
echo.

REM Check PHP version
%PHP_PATH% --version
echo.

echo [INFO] Стартиране на PHP Development Server...
echo.
echo ================================================
echo    Сървърът е АКТИВЕН!
echo ================================================
echo.
echo URL: http://localhost:8000
echo.
echo Demo акаунти:
echo   Admin: admin / admin123
echo   User:  ivan_petrov / admin123
echo.
echo Натиснете Ctrl+C за спиране на сървъра
echo.
echo ================================================
echo.

REM Start PHP built-in server
%PHP_PATH% -S localhost:8000 -t .

pause
