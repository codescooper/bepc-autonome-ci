@echo off
chcp 65001 >nul
setlocal
title Installer BEPC Autonome sur ce PC
echo.
echo BEPC AUTONOME - INSTALLER SUR CE PC
echo.
echo Ce programme copie BEPC sur ton PC et ajoute trois raccourcis sur le Bureau.
echo Aucune connexion Internet, aucun compte et aucun droit administrateur ne sont nécessaires.
echo Attends le message INSTALLATION TERMINÉE avant de retirer ta clé USB.
echo.
if not exist "%~dp0runtime\node.exe" (
  echo Le dossier est incomplet ou le fichier est encore ouvert dans le ZIP.
  echo Ferme cette fenêtre. Clique droit sur le ZIP, puis Extraire tout.
  echo Ouvre le dossier extrait et recommence.
  echo Lis aussi le fichier « 00 - COMMENCER ICI.html » dans ce dossier.
  pause
  exit /b 1
)
"%~dp0runtime\node.exe" "%~dp0outils\install.cjs"
set "BEPC_INSTALL_EXIT=%errorlevel%"
echo.
echo Tu peux fermer cette fenêtre après avoir lu le message ci-dessus.
pause
exit /b %BEPC_INSTALL_EXIT%
