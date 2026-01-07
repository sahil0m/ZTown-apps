# QuickWear - Open Web View in Browser
# This opens the app in your default browser

Write-Host "🌐 Opening QuickWear in browser..." -ForegroundColor Cyan
Write-Host ""
Write-Host "⚠️  Make sure Expo server is running first!" -ForegroundColor Yellow
Write-Host "   If not, run: cd apps\customer-app; npx expo start" -ForegroundColor Gray
Write-Host ""

Start-Sleep -Seconds 2

# Open in default browser
Start-Process "http://localhost:8081"

Write-Host "✅ App should open in your browser!" -ForegroundColor Green
Write-Host ""
Write-Host "💡 Tips:" -ForegroundColor Yellow
Write-Host "   - Press F11 for fullscreen (app-like experience)" -ForegroundColor White
Write-Host "   - Use browser DevTools (F12) to test different screen sizes" -ForegroundColor White

