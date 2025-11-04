@echo off
echo ========================================
echo   GymVerse Deployment Readiness Check
echo ========================================
echo.

echo [1/5] Checking Node.js...
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Node.js not found! Install from https://nodejs.org
    goto :error
) else (
    echo ✅ Node.js installed
)

echo.
echo [2/5] Checking npm packages (frontend)...
if not exist "node_modules\" (
    echo ⚠️  Frontend dependencies not installed
    echo    Run: npm install
    goto :error
) else (
    echo ✅ Frontend dependencies installed
)

echo.
echo [3/5] Checking backend packages...
if not exist "backend\node_modules\" (
    echo ⚠️  Backend dependencies not installed
    echo    Run: cd backend; npm install
    goto :error
) else (
    echo ✅ Backend dependencies installed
)

echo.
echo [4/5] Checking required files...
if not exist ".env.production" (
    echo ❌ .env.production not found!
    goto :error
) else (
    echo ✅ .env.production exists
)

if not exist "backend\.env.production" (
    echo ❌ backend\.env.production not found!
    goto :error
) else (
    echo ✅ backend\.env.production exists
)

if not exist "DEPLOYMENT.md" (
    echo ❌ DEPLOYMENT.md not found!
    goto :error
) else (
    echo ✅ DEPLOYMENT.md exists
)

echo.
echo [5/5] Testing build...
echo Building frontend...
call npm run build >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Build failed! Run 'npm run build' to see errors
    goto :error
) else (
    echo ✅ Build successful
)

echo.
echo ========================================
echo   ✅ ALL CHECKS PASSED!
echo ========================================
echo.
echo Your app is ready to deploy!
echo.
echo Next steps:
echo 1. Open DEPLOYMENT_CHECKLIST.md
echo 2. Follow the step-by-step guide
echo 3. Deploy to Render + Vercel
echo.
echo Good luck! 🚀
echo.
pause
goto :end

:error
echo.
echo ========================================
echo   ❌ CHECKS FAILED
echo ========================================
echo.
echo Please fix the issues above before deploying.
echo.
pause
goto :end

:end
