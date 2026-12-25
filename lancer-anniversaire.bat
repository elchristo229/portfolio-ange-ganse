@echo off
chcp 65001 > nul
echo ================================================================
echo    🌹 LANCEMENT DU SITE D'ANNIVERSAIRE ROMANTIQUE 🌹
echo ================================================================
echo.
echo Ouverture du site dans votre navigateur...
start http://localhost:3000
cd anniversaire
node server.js
pause
