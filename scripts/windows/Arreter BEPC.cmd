@echo off
setlocal
"%~dp0runtime\node.exe" "%~dp0outils\launcher.cjs" stop
if errorlevel 1 pause
