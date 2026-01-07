@echo off
REM QuickWear Customer App - Simple Starter
REM This uses web mode which works on all Node versions

echo Starting QuickWear Customer App in Web Mode...
cd /d "%~dp0"
call npm start -- --web
pause

