@echo off
cd /d "%~dp0"
title Brasil em Transformacao - Mapas Historicos
py app.py
if errorlevel 1 (
    echo.
    echo O programa encontrou um problema. Confira a mensagem acima.
    pause
)
