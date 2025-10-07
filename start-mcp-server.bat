@echo off
echo Starting Stability AI MCP Server...
echo.

set STABILITY_API_KEY=sk-8bwjPwrpNAdyQTo8PQlPEoFaDHwbCFLtKRNoRAIAF2lO7aKj
set IMAGE_STORAGE_DIRECTORY=%~dp0public\generated-images

echo API Key configured: %STABILITY_API_KEY:~0,20%...
echo Image directory: %IMAGE_STORAGE_DIRECTORY%
echo.
echo MCP Server will start on http://localhost:3020/sse
echo Press Ctrl+C to stop
echo.

npx -y mcp-server-stability-ai --sse
