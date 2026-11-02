Add-Type -AssemblyName System.Drawing

$srcDir = Join-Path $PSScriptRoot "..\sistem FM Data"
$outDir = Join-Path $PSScriptRoot "..\public\images\projects"
if (-not (Test-Path $outDir)) { New-Item -ItemType Directory -Path $outDir | Out-Null }

$barH      = 46     # browser chrome bar height
$radius    = 18     # window corner radius
$hostname  = "facilitydatabase.netlify.app"

function RoundRect([System.Drawing.Drawing2D.GraphicsPath]$path, [float]$x, [float]$y, [float]$w, [float]$h, [float]$r) {
  $d = $r * 2
  $path.AddArc($x, $y, $d, $d, 180, 90)
  $path.AddArc($x + $w - $d, $y, $d, $d, 270, 90)
  $path.AddArc($x + $w - $d, $y + $h - $d, $d, $d, 0, 90)
  $path.AddArc($x, $y + $h - $d, $d, $d, 90, 90)
  $path.CloseFigure()
}

Get-ChildItem -LiteralPath $srcDir -Filter *.png | ForEach-Object {
  $name = $_.BaseName -replace '^0?(\d+)', 'fmdata-$1'  # 01-dashboard-1 -> fmdata-01-dashboard-1
  $name = $_.BaseName
  $outName = "fmdata-$name.png"

  $src = [System.Drawing.Bitmap]::new($_.FullName)

  # crop out scrollbar strips (right ~15px, bottom ~14px)
  $crop = [System.Drawing.Bitmap]::new($src.Width - 15, $src.Height - 14)
  $g = [System.Drawing.Graphics]::FromImage($crop)
  $g.DrawImage($src, [System.Drawing.Rectangle]::new(0, 0, $crop.Width, $crop.Height), [System.Drawing.Rectangle]::new(0, 0, $src.Width - 15, $src.Height - 14), [System.Drawing.GraphicsUnit]::Pixel)
  $g.Dispose()
  $src.Dispose()

  $W = $crop.Width; $H = $crop.Height + $barH
  $canvas = [System.Drawing.Bitmap]::new($W, $H, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
  $g = [System.Drawing.Graphics]::FromImage($canvas)
  $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
  $g.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::ClearTypeGridFit

  $window = [System.Drawing.Drawing2D.GraphicsPath]::new()
  RoundRect $window 0 0 $W $H $radius
  $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
  $g.Clip = [System.Drawing.Region]::new($window)

  # chrome bar (clipped by the rounded window, so top corners stay round)
  $brush = [System.Drawing.SolidBrush]::new([System.Drawing.Color]::FromArgb(246,246,246))
  $g.FillRectangle($brush, 0, 0, $W, $barH - 1)
  $pen = [System.Drawing.Pen]::new([System.Drawing.Color]::FromArgb(233,233,230))
  $g.DrawLine($pen, 0, $barH - 1, $W, $barH - 1)

  # screenshot body, below the chrome bar
  $g.DrawImage($crop, [System.Drawing.Rectangle]::new(0, $barH, $W, $crop.Height), 0, 0, $crop.Width, $crop.Height, [System.Drawing.GraphicsUnit]::Pixel)

  # traffic lights
  $dotCols = @(
    [System.Drawing.Color]::FromArgb(255,95,87),
    [System.Drawing.Color]::FromArgb(254,188,46),
    [System.Drawing.Color]::FromArgb(40,200,64)
  )
  for ($i = 0; $i -lt 3; $i++) {
    $dotBrush = [System.Drawing.SolidBrush]::new($dotCols[$i])
    $g.FillEllipse($dotBrush, 22 + $i * 23, $barH / 2 - 6.5, 13, 13)
    $dotBrush.Dispose()
  }

  # centered url pill
  $font = [System.Drawing.Font]::new("Segoe UI", 11.5)
  $size = [System.Drawing.Size]::Ceiling($g.MeasureString($hostname, $font))
  $pillW = $size.Width + 44; $pillH = 26
  $pillX = ($W - $pillW) / 2; $pillY = ($barH - $pillH) / 2 + 1
  $pill = [System.Drawing.Drawing2D.GraphicsPath]::new()
  RoundRect $pill $pillX $pillY $pillW $pillH ($pillH / 2)
  $pillBrush = [System.Drawing.SolidBrush]::new([System.Drawing.Color]::White)
  $g.FillPath($pillBrush, $pill)
  $pillPen = [System.Drawing.Pen]::new([System.Drawing.Color]::FromArgb(226,228,231))
  $g.DrawPath($pillPen, $pill)
  $textBrush = [System.Drawing.SolidBrush]::new([System.Drawing.Color]::FromArgb(107,114,128))
  $sf = [System.Drawing.StringFormat]::new()
  $sf.Alignment = [System.Drawing.StringAlignment]::Center
  $sf.LineAlignment = [System.Drawing.StringAlignment]::Center
  $g.DrawString($hostname, $font, $textBrush, [System.Drawing.RectangleF]::new($pillX, $pillY, $pillW, $pillH + 1), $sf)

  $g.Dispose(); $canvas.Save((Join-Path $outDir $outName), [System.Drawing.Imaging.ImageFormat]::Png)
  $canvas.Dispose(); $crop.Dispose(); $window.Dispose()
  Write-Output "OK $outName ${W}x${H}"
}
