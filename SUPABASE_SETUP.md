# Configuración de Supabase para Jill Academy

## 📋 Pasos para Configurar Supabase

### 1. Crear Proyecto en Supabase

1. Ve a [supabase.com](https://supabase.com)
2. Crea una cuenta o inicia sesión
3. Crea un nuevo proyecto
4. Espera a que se complete la configuración

### 2. Configurar Variables de Entorno

Copia el archivo `.env.example` a `.env` y configura:

```bash
cp .env.example .env
```

Edita el archivo `.env` con tus credenciales de Supabase:

```env
NEXT_PUBLIC_SUPABASE_URL=tu_url_de_supabase
NEXT_PUBLIC_SUPABASE_ANON_KEY=tu_clave_anonima
SUPABASE_SERVICE_ROLE_KEY=tu_clave_de_servicio
```

**Dónde encontrar estas credenciales:**
- Ve a tu proyecto en Supabase
- Ve a Settings > API
- Copia la URL y las claves

### 3. Ejecutar Script SQL

En el SQL Editor de Supabase, ejecuta **UN SOLO SCRIPT**:

#### 3.1. Configuración Completa (Recomendado)
```sql
-- Ejecuta TODO el contenido de scripts/setup-complete.sql
```

#### 3.2. Solo Actualizar Políticas (Si ya tienes tablas)
```sql
-- Ejecuta el contenido de scripts/update-policies.sql
```

### 4. Configurar Autenticación

En Supabase Dashboard:

1. Ve a **Authentication > Settings**
2. Configura **Site URL**: `http://localhost:3000` (desarrollo)
3. Configura **Redirect URLs**: 
   - `http://localhost:3000/auth/callback`
   - `http://localhost:3000/dashboard`

### 5. Configurar Email (Opcional)

Para confirmación de emails:

1. Ve a **Authentication > Settings > SMTP Settings**
2. Configura tu proveedor de email
3. O usa el email de prueba de Supabase

## 🔧 Solución de Problemas

### Error: "Failed to delete user"

**Problema**: No se pueden eliminar usuarios desde la interfaz.

**Solución**: Ejecuta el script `scripts/setup-complete.sql` o `scripts/update-policies.sql` en Supabase SQL Editor.

### Error: "Multiple GoTrueClient instances"

**Problema**: Warnings en consola sobre múltiples instancias.

**Solución**: Ya está solucionado en el código con el patrón singleton.

### Error: "Row Level Security policy"

**Problema**: Errores de permisos al acceder a datos.

**Solución**: Ejecuta `scripts/setup-complete.sql` para configurar todo correctamente.

## 📊 Verificar Configuración

### 1. Verificar Tablas
```sql
SELECT table_name FROM information_schema.tables 
WHERE table_schema = 'public' 
AND table_name IN ('profiles', 'courses', 'lessons', 'user_progress', 'code_submissions', 'achievements');
```

### 2. Verificar Políticas RLS
```sql
SELECT schemaname, tablename, policyname, cmd 
FROM pg_policies 
WHERE schemaname = 'public' 
ORDER BY tablename, policyname;
```

### 3. Verificar Funciones
```sql
SELECT routine_name, routine_type 
FROM information_schema.routines 
WHERE routine_schema = 'public' 
AND routine_name IN ('handle_new_user', 'handle_user_deletion', 'delete_user_account');
```

## 🚀 Funcionalidades Implementadas

### ✅ Autenticación
- Registro con username, email, password
- Inicio de sesión con email, password
- Cerrar sesión funcional
- Eliminación de cuenta con confirmación

### ✅ Base de Datos
- Perfiles de usuario automáticos
- Progreso de lecciones
- Envíos de código
- Sistema de logros
- Eliminación en cascada

### ✅ Seguridad
- Row Level Security (RLS) habilitado
- Políticas owner-only
- Eliminación segura de datos

### ✅ UX/UI
- Dashboard personalizado
- Navegación condicional
- Estados de carga
- Confirmaciones de eliminación

## 📝 Próximos Pasos

1. **Configurar Supabase** siguiendo los pasos anteriores
2. **Probar el registro** de usuarios
3. **Probar la eliminación** de cuentas
4. **Verificar el dashboard** funcional
5. **Configurar email** para confirmación (opcional)

## 🆘 Soporte

Si tienes problemas:

1. Verifica que todas las variables de entorno estén configuradas
2. Ejecuta los scripts SQL en el orden correcto
3. Revisa la consola del navegador para errores
4. Verifica los logs de Supabase en el dashboard

¡Tu plataforma Jill Academy estará lista para 30 estudiantes! 🎉
