Write-Host "Starting Stability AI MCP Server..." -ForegroundColor Cyan
Write-Host ""

$env:STABILITY_AI_API_KEY = "sk-8bwjPwrpNAdyQTo8PQlPEoFaDHwbCFLtKRNoRAIAF2lO7aKj"
$env:IMAGE_STORAGE_DIRECTORY = "$PSScriptRoot\public\generated-images"

Write-Host "API Key configured: $($env:STABILITY_AI_API_KEY.Substring(0,20))..." -ForegroundColor Green
Write-Host "Image directory: $env:IMAGE_STORAGE_DIRECTORY" -ForegroundColor Green
Write-Host ""
Write-Host "MCP Server will start on http://localhost:3020/sse" -ForegroundColor Yellow
Write-Host "Press Ctrl+C to stop" -ForegroundColor Yellow
Write-Host ""

npx -y mcp-server-stability-ai --sse
