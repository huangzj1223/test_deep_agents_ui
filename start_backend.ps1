#!/usr/bin/env pwsh
# 启动后端服务脚本 - 在任意位置运行均可

$BackendDir = "$PSScriptRoot\backend"
$VenvLanggraph = "$BackendDir\.venv\Scripts\langgraph.exe"

Write-Host "🚀 启动后端服务..." -ForegroundColor Cyan
Write-Host "📁 工作目录: $BackendDir" -ForegroundColor Gray

Set-Location $BackendDir
& $VenvLanggraph dev --config graph.json --port 2026
