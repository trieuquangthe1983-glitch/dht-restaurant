# TaoShortcut.ps1 — Chay script nay 1 lan de tao shortcut tren Desktop
# Click phai vao file nay -> "Run with PowerShell"

$batFile    = "D:\PHAN MEM\tạp hóa v4 hoàn chỉnh\taphoav4\TapHoaPro.bat"
$shortcutPath = [Environment]::GetFolderPath("Desktop") + "\TạpHóa Pro.lnk"
$iconPath   = "C:\Windows\System32\shell32.dll"  # icon mac dinh

# Tao shortcut
$wsh = New-Object -ComObject WScript.Shell
$sc  = $wsh.CreateShortcut($shortcutPath)
$sc.TargetPath       = $batFile
$sc.WorkingDirectory = "D:\PHAN MEM\tạp hóa v4 hoàn chỉnh\taphoav4"
$sc.WindowStyle      = 7          # 7 = thu nho cua so (chay ngam)
$sc.IconLocation     = "$iconPath,23"   # icon cua hang
$sc.Description      = "TapHoa Pro v4 - Phan mem quan ly tap hoa"
$sc.Save()

Write-Host ""
Write-Host "  ============================================" -ForegroundColor Green
Write-Host "   Tao shortcut thanh cong!" -ForegroundColor Green
Write-Host "  ============================================" -ForegroundColor Green
Write-Host ""
Write-Host "  Shortcut da duoc tao tren Desktop:" -ForegroundColor Cyan
Write-Host "  TapHoa Pro.lnk" -ForegroundColor Yellow
Write-Host ""
Write-Host "  Cach dung: Bam doi vao icon TapHoa Pro" -ForegroundColor White
Write-Host "  tren Desktop de mo ung dung." -ForegroundColor White
Write-Host ""
Read-Host "  Nhan Enter de dong"
