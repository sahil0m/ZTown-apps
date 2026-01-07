# QuickWear - Start as Desktop App (Electron)
# This creates a windowed app experience on your laptop

Write-Host "🖥️  Starting QuickWear as Desktop App..." -ForegroundColor Cyan
Write-Host ""
Write-Host "📋 Requirements:" -ForegroundColor Yellow
Write-Host "   1. Make sure Expo server is running (port 8081)" -ForegroundColor White
Write-Host "   2. The app will open in a window (like a real app)" -ForegroundColor White
Write-Host ""
Write-Host "─────────────────────────────────────────" -ForegroundColor Gray
Write-Host ""

# Check if electron is installed
if (-not (Test-Path "apps\customer-app-electron\node_modules\electron")) {
    Write-Host "📦 Installing Electron..." -ForegroundColor Yellow
    cd apps\customer-app-electron
    npm install
    cd ..\..
}

Write-Host "🚀 Launching Desktop App..." -ForegroundColor Green
Write-Host ""

$env:Path = [System.Environment]::GetEnvironmentVariable("Path","Machine") + ";" + [System.Environment]::GetEnvironmentVariable("Path","User")
cd apps\customer-app-electron
npm start

