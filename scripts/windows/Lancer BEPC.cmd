@echo off
setlocal
"%~dp0runtime\node.exe" "%~dp0outils\launcher.cjs" start
if errorlevel 1 pause
