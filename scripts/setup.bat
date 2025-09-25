@echo off
echo 🚀 Configurando Jill Academy...

REM Verificar si pnpm está instalado
pnpm --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ pnpm no está instalado. Instalando pnpm...
    npm install -g pnpm
)

REM Instalar dependencias
echo 📦 Instalando dependencias...
pnpm install

REM Copiar archivo de variables de entorno
if not exist .env.local (
    echo 📝 Creando archivo de variables de entorno...
    copy env.example .env.local
    echo ⚠️  Recuerda configurar tus variables de entorno en .env.local
)

echo ✅ Configuración completada!
echo.
echo 📋 Próximos pasos:
echo 1. Configura las variables de entorno en .env.local
echo 2. Ejecuta los scripts SQL en Supabase
echo 3. Ejecuta 'pnpm dev' para iniciar el servidor de desarrollo
pause
