# QuickWear Customer App - Fixed Starter for Windows
# This script works around the node:sea directory issue

$env:Path = [System.Environment]::GetEnvironmentVariable("Path","Machine") + ";" + [System.Environment]::GetEnvironmentVariable("Path","User")

# Workaround for Node.js 24.x node:sea issue on Windows
$env:EXPO_NO_METRO_LAZY = "1"
$env:NODE_OPTIONS = "--no-experimental-sea"

Write-Host "Starting QuickWear Customer App..." -ForegroundColor Green
Write-Host "Node version:" -ForegroundColor Yellow
node --version

cd apps\customer-app

# Try starting normally first
npm start

