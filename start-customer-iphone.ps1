# QuickWear Customer App - iPhone Connection
# This uses tunnel mode which works even on different networks

Write-Host "🍎 Starting for iPhone..." -ForegroundColor Cyan
Write-Host ""
Write-Host "📱 STEPS FOR iPhone:" -ForegroundColor Yellow
Write-Host "   1. Make sure Expo Go is installed from App Store" -ForegroundColor White
Write-Host "   2. Open Camera app (not Expo Go!)" -ForegroundColor White
Write-Host "   3. Scan the QR code below" -ForegroundColor White
Write-Host "   4. Tap the notification to open in Expo Go" -ForegroundColor White
Write-Host ""
Write-Host "⚠️  Tunnel mode is slower but works on any network" -ForegroundColor Yellow
Write-Host "─────────────────────────────────────────" -ForegroundColor Gray
Write-Host ""

$env:Path = [System.Environment]::GetEnvironmentVariable("Path","Machine") + ";" + [System.Environment]::GetEnvironmentVariable("Path","User")
cd apps\customer-app
npx expo start --tunnel --clear

