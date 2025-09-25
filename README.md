# Jill Academy

Una plataforma educativa tipo SoloLearn para estudiantes de secundaria que permite aprender programación de manera interactiva con ejecución de código en tiempo real.

## 🚀 Características

- **Lecciones en MDX**: Contenido educativo rico con componentes interactivos
- **Ejecución de código segura**: HTML/CSS/JS con Sandpack y Python con Pyodide
- **Autenticación**: Sistema de usuarios con Supabase
- **Progreso personalizado**: Seguimiento del aprendizaje de cada estudiante
- **PWA**: Funciona offline y se puede instalar como app
- **Responsive**: Diseño adaptativo para móviles y desktop

## 🛠️ Tecnologías

- **Frontend**: Next.js 14 (App Router) + TypeScript
- **Styling**: Tailwind CSS + shadcn/ui
- **Base de datos**: Supabase
- **Autenticación**: Supabase Auth
- **MDX**: next-mdx-remote
- **Code Execution**: Sandpack + Pyodide
- **Estado**: Zustand
- **Formularios**: React Hook Form + Zod
- **Analítica**: PostHog
- **PWA**: next-pwa
- **Gestor de paquetes**: pnpm (más rápido y eficiente)

## 📦 Instalación

### Prerrequisitos

- Node.js 18+ 
- pnpm (gestor de paquetes)
- Cuenta en Supabase
- Cuenta en PostHog (opcional)

### Instalar pnpm

```bash
# Instalar pnpm globalmente
npm install -g pnpm

# O usando corepack (recomendado)
corepack enable
corepack prepare pnpm@latest --activate
```

### ¿Por qué pnpm?

- **🚀 Más rápido**: Instalación 2-3x más rápida que npm/yarn
- **💾 Eficiente**: Usa enlaces simbólicos para evitar duplicación
- **🔒 Seguro**: Mejor manejo de dependencias y vulnerabilidades
- **📦 Estricto**: Mejor resolución de dependencias
- **🌍 Compatible**: Compatible con npm y yarn

### 1. Clonar el repositorio

```bash
git clone <repository-url>
cd jill-academy
```

### 2. Instalar dependencias

```bash
# Opción 1: Usar el script de configuración automática
# En Windows:
scripts\setup.bat

# En Linux/Mac:
chmod +x scripts/setup.sh
./scripts/setup.sh

# Opción 2: Instalación manual
pnpm install
```

### 3. Configurar variables de entorno

Copia el archivo de ejemplo y configura tus variables:

```bash
cp env.example .env.local
```

Edita `.env.local` con tus credenciales:

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=tu_url_de_supabase
NEXT_PUBLIC_SUPABASE_ANON_KEY=tu_clave_anonima_de_supabase
SUPABASE_SERVICE_ROLE_KEY=tu_clave_de_servicio_de_supabase

# PostHog (opcional)
NEXT_PUBLIC_POSTHOG_KEY=tu_clave_de_posthog
NEXT_PUBLIC_POSTHOG_HOST=https://app.posthog.com

# App
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 4. Configurar Supabase

#### Crear proyecto en Supabase

1. Ve a [supabase.com](https://supabase.com)
2. Crea un nuevo proyecto
3. Copia la URL y las claves API

#### Ejecutar scripts SQL

1. Ve al SQL Editor en tu dashboard de Supabase
2. Ejecuta el contenido de `scripts/seed.sql` para crear las tablas
3. Ejecuta el contenido de `scripts/rls.sql` para configurar las políticas RLS

### 5. Ejecutar en desarrollo

```bash
pnpm dev
```

Visita [http://localhost:3000](http://localhost:3000)

## 🚀 Despliegue

### Vercel (Recomendado)

1. Conecta tu repositorio a Vercel
2. Configura las variables de entorno en Vercel
3. Despliega automáticamente

### Variables de entorno en Vercel

Asegúrate de configurar todas las variables de entorno en el dashboard de Vercel:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`
- `NEXT_PUBLIC_POSTHOG_KEY` (opcional)
- `NEXT_PUBLIC_POSTHOG_HOST` (opcional)
- `NEXT_PUBLIC_APP_URL`

## 📚 Crear una Nueva Lección

### 1. Crear archivo MDX

Crea un nuevo archivo en `content/lessons/`:

```mdx
---
title: "Título de la Lección"
description: "Descripción breve"
duration: "30 min"
level: "Principiante"
---

# Título de la Lección

Contenido de la lección aquí...

## Ejercicio Práctico

<CodePlayground />

## Pregunta de Repaso

<Quiz 
  question="¿Pregunta aquí?"
  options={["Opción A", "Opción B", "Opción C", "Opción D"]}
  correct={0}
  explanation="Explicación de la respuesta correcta."
/>
```

### 2. Componentes MDX Disponibles

- `<CodePlayground />`: Editor de código HTML/CSS/JS
- `<PyRunner />`: Ejecutor de código Python
- `<Quiz />`: Preguntas de repaso interactivas
- `<Hint />`: Pistas desplegables

### 3. Actualizar base de datos

Agrega la nueva lección a la tabla `lessons` en Supabase:

```sql
INSERT INTO lessons (id, course_id, title, description, duration, order_index) 
VALUES ('nueva-leccion', 'curso-id', 'Título', 'Descripción', '30 min', 10);
```

## 🏗️ Estructura del Proyecto

```
jill-academy/
├── app/                    # Next.js App Router
│   ├── (marketing)/       # Páginas públicas
│   ├── (app)/            # Páginas de la aplicación
│   ├── api/              # API routes
│   └── globals.css       # Estilos globales
├── components/           # Componentes React
│   ├── ui/              # Componentes de shadcn/ui
│   ├── lesson/          # Componentes MDX
│   ├── playground/      # CodePlayground
│   └── python/          # PyRunner
├── lib/                 # Utilidades
│   ├── supabaseClient.ts
│   ├── mdx.ts
│   └── analytics.ts
├── content/             # Contenido MDX
│   └── lessons/         # Lecciones
├── public/             # Archivos estáticos
│   ├── workers/        # Web Workers
│   └── manifest.json   # PWA manifest
├── scripts/            # Scripts SQL
│   ├── seed.sql        # Datos iniciales
│   └── rls.sql         # Políticas RLS
└── README.md
```

## 🔒 Seguridad

- **CSP estricta**: Content Security Policy configurada
- **RLS activado**: Row Level Security en Supabase
- **Código aislado**: Python ejecuta en Web Worker con timeout
- **Iframes sandbox**: Sandpack con restricciones de seguridad

## 📱 PWA

La aplicación es una Progressive Web App que:

- Se puede instalar en dispositivos móviles
- Funciona offline (cachea lecciones y assets)
- Sincroniza progreso al reconectar
- Optimizada para móviles

## 🧪 Testing

```bash
# Linting
pnpm lint

# Formateo
pnpm format

# Type checking
pnpm type-check

# Build
pnpm build
```

## 📋 Comandos Útiles de pnpm

```bash
# Instalar dependencias
pnpm install

# Agregar nueva dependencia
pnpm add <package-name>

# Agregar dependencia de desarrollo
pnpm add -D <package-name>

# Actualizar dependencias
pnpm update

# Ver dependencias obsoletas
pnpm outdated

# Limpiar cache
pnpm store prune

# Ver información del proyecto
pnpm list
```

## 🤝 Contribuir

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver `LICENSE` para más detalles.

## 🆘 Soporte

Si tienes problemas o preguntas:

1. Revisa la documentación
2. Busca en los issues existentes
3. Crea un nuevo issue con detalles del problema

## 🎯 Roadmap

- [ ] Sistema de logros y gamificación
- [ ] Más lenguajes de programación
- [ ] Modo colaborativo
- [ ] Integración con GitHub
- [ ] Certificados de finalización
- [ ] Modo oscuro
- [ ] Internacionalización

---

**Jill Academy** - Aprende programación de manera interactiva y divertida 🚀
