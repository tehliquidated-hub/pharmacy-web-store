@echo off
echo ========================================
echo   БЪРЗ ТЕСТ (Без MySQL)
echo ========================================
echo.
echo ВНИМАНИЕ: Това ще стартира само frontend
echo За пълна функционалност нужен е MySQL
echo.
pause

REM Start PHP server if PHP exists
if exist "C:\xampp\php\php.exe" (
    echo Стартиране с XAMPP PHP...
    start http://localhost:8888
    C:\xampp\php\php.exe -S localhost:8888 -t .
) else (
    echo PHP не е намерен!
    echo Моля инсталирайте XAMPP първо.
    pause
)
