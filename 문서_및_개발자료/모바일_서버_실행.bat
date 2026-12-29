@echo off
chcp 65001 > nul
title 마음 우체통 - 모바일 접속 웹서버
echo ========================================================
echo   📮 [마음 우체통] 핸드폰 모바일 접속 웹 서버
echo ========================================================
echo.
echo  1. 핸드폰(스마트폰)과 컴퓨터가 같은 Wi-Fi에 연결되어 있는지 확인하세요.
echo  2. 핸드폰의 인터넷 브라우저(사파리, 크롬, 삼성인터넷)를 켜고
echo     아래 주소를 입력하시면 지금 컴퓨터 화면처럼 바로 열립니다:
echo.
echo     ▶ 모바일 접속 주소: http://10.13.222.19:8080/index.html
echo.
echo  ※ 서버를 끄려면 이 검은 창을 닫으시면 됩니다.
echo ========================================================
echo.
powershell -NoProfile -ExecutionPolicy Bypass -Command "$listener = New-Object System.Net.HttpListener; $listener.Prefixes.Add('http://*:8080/'); try { $listener.Start(); Write-Host ' [알림] 모바일 접속 서버가 성공적으로 열렸습니다! (포트: 8080)' -ForegroundColor Green; while ($listener.IsListening) { $context = $listener.GetContext(); $req = $context.Request; $res = $context.Response; $rawPath = $req.Url.LocalPath.TrimStart('/'); if ([string]::IsNullOrEmpty($rawPath)) { $rawPath = 'index.html' }; $rawPath = [System.Uri]::UnescapeDataString($rawPath); $filePath = Join-Path (Get-Location) $rawPath; if (Test-Path $filePath -PathType Leaf) { $ext = [System.IO.Path]::GetExtension($filePath).ToLower(); switch ($ext) { '.html' { $res.ContentType = 'text/html; charset=utf-8' } '.css' { $res.ContentType = 'text/css; charset=utf-8' } '.js' { $res.ContentType = 'application/javascript; charset=utf-8' } '.png' { $res.ContentType = 'image/png' } '.svg' { $res.ContentType = 'image/svg+xml' } default { $res.ContentType = 'application/octet-stream' } }; $bytes = [System.IO.File]::ReadAllBytes($filePath); $res.ContentLength64 = $bytes.Length; $res.OutputStream.Write($bytes, 0, $bytes.Length) } else { $res.StatusCode = 404; $buf = [System.Text.Encoding]::UTF8.GetBytes('File Not Found'); $res.OutputStream.Write($buf, 0, $buf.Length) }; $res.OutputStream.Close() } } catch { Write-Host $_.Exception.Message -ForegroundColor Yellow; Write-Host '관리자 권한이 필요할 수 있습니다. 컴퓨터에서 F12 모바일 뷰로 확인하시는 것을 추천합니다.' -ForegroundColor Cyan; pause }"
pause