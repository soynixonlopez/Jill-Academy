# 📊 Guía de Scripts SQL - Jill Academy

## 🎯 **RESPUESTA DIRECTA: Solo necesitas 2 scripts principales**

### **✅ Scripts Principales:**
1. **`setup-enhanced.sql`** - **RECOMENDADO** (Esquema completo con roles)
2. **`update-policies.sql`** - Para actualizar políticas si ya tienes tablas

### **❌ Scripts Obsoletos:**
- **`setup-complete.sql`** - Versión básica (ya no necesaria)
- **`setup.bat`** / **`setup.sh`** - Scripts de instalación (no SQL)

## 🚀 **Cuál Script Usar:**

### **📋 Opción 1: Configuración Inicial (RECOMENDADO)**
```sql
-- Ejecuta TODO el contenido de:
-- scripts/setup-enhanced.sql
```
**✅ Incluye:**
- Todas las tablas (básicas + avanzadas)
- Sistema de roles (estudiante/profesor/admin)
- Quizzes integrados
- Dashboard de profesor
- Políticas RLS completas
- Funciones especializadas

### **📋 Opción 2: Solo Actualizar Políticas**
```sql
-- Ejecuta TODO el contenido de:
-- scripts/update-policies.sql
```
**✅ Útil si:**
- Ya tienes las tablas creadas
- Solo quieres actualizar políticas RLS
- Solo quieres agregar funciones

## 📊 **Comparación de Scripts:**

| Funcionalidad | setup-enhanced.sql | update-policies.sql | setup-complete.sql |
|---------------|-------------------|-------------------|-------------------|
| **Tablas básicas** | ✅ | ❌ | ✅ |
| **Sistema de roles** | ✅ | ❌ | ❌ |
| **Quizzes** | ✅ | ❌ | ❌ |
| **Dashboard profesor** | ✅ | ❌ | ❌ |
| **Políticas RLS** | ✅ | ✅ | ✅ |
| **Funciones** | ✅ | ✅ | ✅ |
| **Datos de ejemplo** | ✅ | ❌ | ✅ |

## 🎯 **Mi Recomendación:**

### **🚀 Para empezar AHORA:**
```sql
-- Ejecuta TODO esto en Supabase SQL Editor:
-- scripts/setup-enhanced.sql
```

### **🔧 Para actualizar después:**
```sql
-- Si necesitas actualizar políticas:
-- scripts/update-policies.sql
```

## 📋 **Resumen Final:**

### **✅ Solo necesitas 2 scripts:**
1. **`setup-enhanced.sql`** - Para configuración completa
2. **`update-policies.sql`** - Para actualizaciones

### **❌ No necesitas:**
- `setup-complete.sql` (versión básica obsoleta)
- Scripts .bat/.sh (no son SQL)

## 🎉 **Conclusión:**

**Usa `setup-enhanced.sql`** y tendrás todo lo que necesitas:
- ✅ Sistema de roles completo
- ✅ Dashboards diferenciados
- ✅ Quizzes integrados
- ✅ Base de datos optimizada
- ✅ Perfecto para 30 estudiantes

¡Solo 1 script SQL para tener todo funcionando! 🚀
