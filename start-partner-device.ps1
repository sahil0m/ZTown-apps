# QuickWear Partner App - Run on Device/Emulator
# This script starts the app and shows QR code for phone connection

Write-Host "🚀 Starting QuickWear Partner App..." -ForegroundColor Cyan
Write-Host ""
Write-Host "📱 TO CONNECT YOUR PHONE:" -ForegroundColor Yellow
Write-Host "   1. Install 'Expo Go' app from Play Store/App Store" -ForegroundColor White
Write-Host "   2. Make sure phone and laptop are on same WiFi" -ForegroundColor White
Write-Host "   3. Scan the QR code that appears below" -ForegroundColor White
Write-Host ""
Write-Host "💻 TO USE ANDROID EMULATOR:" -ForegroundColor Yellow
Write-Host "   1. Start Android Emulator first" -ForegroundColor White
Write-Host "   2. When you see QR code, press 'a' to open in emulator" -ForegroundColor White
Write-Host ""
Write-Host "─────────────────────────────────────────" -ForegroundColor Gray
Write-Host ""

$env:Path = [System.Environment]::GetEnvironmentVariable("Path","Machine") + ";" + [System.Environment]::GetEnvironmentVariable("Path","User")
cd apps\partner-app
npx expo start --port 8082

