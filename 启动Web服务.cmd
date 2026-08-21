@echo off
setlocal
title DeepSeek Harness Web

cd /d "%~dp0"

rem 将运行配置保存在项目内，避免用户目录权限或残留配置影响启动。
set "DSH_HOME=%CD%\.dsh-data"

where pnpm >nul 2>nul
if errorlevel 1 (
  echo [错误] 未找到 pnpm。请先安装 Node.js 和 pnpm，然后重试。
  pause
  exit /b 1
)

if not exist "node_modules" (
  echo [提示] 首次启动，正在安装依赖...
  call pnpm install
  if errorlevel 1 (
    echo [错误] 依赖安装失败。
    pause
    exit /b 1
  )
)

powershell -NoProfile -Command "try { if (Get-NetTCPConnection -LocalPort 3080 -State Listen -ErrorAction Stop) { exit 0 } } catch {}; exit 1"
if not errorlevel 1 (
  echo DeepSeek Harness Web 已在运行，正在打开浏览器...
  start "" "http://127.0.0.1:3080"
  exit /b 0
)

echo 正在启动 DeepSeek Harness Web...
echo 浏览器地址：http://127.0.0.1:3080
echo 运行数据目录：%DSH_HOME%
start "" "http://127.0.0.1:3080"
call pnpm dsh web

if errorlevel 1 (
  echo.
  echo [错误] Web 服务已退出。
  pause
)
