@echo off
echo ================================================
echo    SETUP: Уебсайт за Поръчка на Храна
echo ================================================
echo.

REM Check if XAMPP is installed
if not exist "C:\xampp\mysql\bin\mysql.exe" (
    echo [ERROR] XAMPP не е намерен! Моля инсталирайте XAMPP първо.
    pause
    exit /b 1
)

echo [1/4] Проверка на MySQL...
C:\xampp\mysql\bin\mysql.exe --version
if errorlevel 1 (
    echo [ERROR] MySQL не е достъпен!
    pause
    exit /b 1
)

echo [2/4] Създаване на база данни...
C:\xampp\mysql\bin\mysql.exe -u root -e "CREATE DATABASE IF NOT EXISTS food_order_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"
if errorlevel 1 (
    echo [ERROR] Грешка при създаване на база данни!
    pause
    exit /b 1
)

echo [3/4] Импортиране на schema...
C:\xampp\mysql\bin\mysql.exe -u root --default-character-set=utf8mb4 food_order_db < database\schema.sql
if errorlevel 1 (
    echo [ERROR] Грешка при импортиране на schema!
    pause
    exit /b 1
)

echo [4/4] Импортиране на примерни данни...
C:\xampp\mysql\bin\mysql.exe -u root --default-character-set=utf8mb4 food_order_db < database\seed.sql
if errorlevel 1 (
    echo [ERROR] Грешка при импортиране на данни!
    pause
    exit /b 1
)

echo.
echo ================================================
echo    ✓ SETUP ЗАВЪРШЕН УСПЕШНО!
echo ================================================
echo.
echo Базата данни е готова!
echo.
echo За да стартирате проекта:
echo 1. Отворете XAMPP Control Panel
echo 2. Стартирайте Apache и MySQL
echo 3. Отворете: http://localhost/prouchka-na-hrana
echo.
echo Demo акаунти:
echo   Admin: admin / admin123
echo   User:  ivan_petrov / admin123
echo.
pause
