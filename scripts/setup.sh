#!/bin/bash

# Script de configuración para Jill Academy
echo "🚀 Configurando Jill Academy..."

# Verificar si pnpm está instalado
if ! command -v pnpm &> /dev/null; then
    echo "❌ pnpm no está instalado. Instalando pnpm..."
    npm install -g pnpm
fi

# Instalar dependencias
echo "📦 Instalando dependencias..."
pnpm install

# Copiar archivo de variables de entorno
if [ ! -f .env.local ]; then
    echo "📝 Creando archivo de variables de entorno..."
    cp env.example .env.local
    echo "⚠️  Recuerda configurar tus variables de entorno en .env.local"
fi

echo "✅ Configuración completada!"
echo ""
echo "📋 Próximos pasos:"
echo "1. Configura las variables de entorno en .env.local"
echo "2. Ejecuta los scripts SQL en Supabase"
echo "3. Ejecuta 'pnpm dev' para iniciar el servidor de desarrollo"
