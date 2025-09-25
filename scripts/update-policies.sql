-- ==============================================
-- JILL ACADEMY - ACTUALIZAR POLÍTICAS RLS
-- ==============================================
-- Ejecutar este script si solo necesitas actualizar políticas
-- Usar cuando ya tienes las tablas creadas

-- ==============================================
-- 1. HABILITAR ROW LEVEL SECURITY
-- ==============================================

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE code_submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE achievements ENABLE ROW LEVEL SECURITY;

-- ==============================================
-- 2. ELIMINAR POLÍTICAS EXISTENTES
-- ==============================================

-- Profiles
DROP POLICY IF EXISTS "Users can view own profile" ON profiles;
DROP POLICY IF EXISTS "Users can update own profile" ON profiles;
DROP POLICY IF EXISTS "Users can insert own profile" ON profiles;
DROP POLICY IF EXISTS "Users can delete own profile" ON profiles;

-- User Progress
DROP POLICY IF EXISTS "Users can view own progress" ON user_progress;
DROP POLICY IF EXISTS "Users can insert own progress" ON user_progress;
DROP POLICY IF EXISTS "Users can update own progress" ON user_progress;
DROP POLICY IF EXISTS "Users can delete own progress" ON user_progress;

-- Code Submissions
DROP POLICY IF EXISTS "Users can view own submissions" ON code_submissions;
DROP POLICY IF EXISTS "Users can insert own submissions" ON code_submissions;
DROP POLICY IF EXISTS "Users can update own submissions" ON code_submissions;
DROP POLICY IF EXISTS "Users can delete own submissions" ON code_submissions;

-- Achievements
DROP POLICY IF EXISTS "Users can view own achievements" ON achievements;
DROP POLICY IF EXISTS "Users can insert own achievements" ON achievements;

-- ==============================================
-- 3. CREAR NUEVAS POLÍTICAS
-- ==============================================

-- Políticas para profiles
CREATE POLICY "Users can view own profile" ON profiles
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON profiles
  FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile" ON profiles
  FOR INSERT WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can delete own profile" ON profiles
  FOR DELETE USING (auth.uid() = id);

-- Políticas para user_progress
CREATE POLICY "Users can view own progress" ON user_progress
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own progress" ON user_progress
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own progress" ON user_progress
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own progress" ON user_progress
  FOR DELETE USING (auth.uid() = user_id);

-- Políticas para code_submissions
CREATE POLICY "Users can view own submissions" ON code_submissions
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own submissions" ON code_submissions
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own submissions" ON code_submissions
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own submissions" ON code_submissions
  FOR DELETE USING (auth.uid() = user_id);

-- Políticas para achievements
CREATE POLICY "Users can view own achievements" ON achievements
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own achievements" ON achievements
  FOR INSERT WITH CHECK (auth.uid() = user_id);

-- ==============================================
-- 4. CREAR FUNCIONES DE ELIMINACIÓN
-- ==============================================

-- Función para eliminar datos del usuario
CREATE OR REPLACE FUNCTION public.delete_user_data(user_id UUID)
RETURNS void AS $$
BEGIN
  DELETE FROM public.user_progress WHERE user_id = $1;
  DELETE FROM public.code_submissions WHERE user_id = $1;
  DELETE FROM public.achievements WHERE user_id = $1;
  DELETE FROM public.profiles WHERE id = $1;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Función para que el usuario elimine sus propios datos
CREATE OR REPLACE FUNCTION public.delete_my_account()
RETURNS void AS $$
BEGIN
  DECLARE
    current_user_id UUID := auth.uid();
  BEGIN
    PERFORM public.delete_user_data(current_user_id);
    RAISE NOTICE 'User data deleted for user: %', current_user_id;
  END;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- ==============================================
-- 5. CONFIGURAR PERMISOS
-- ==============================================

GRANT EXECUTE ON FUNCTION public.delete_user_data(UUID) TO authenticated;
GRANT EXECUTE ON FUNCTION public.delete_my_account() TO authenticated;

-- ==============================================
-- 6. VERIFICACIÓN
-- ==============================================

SELECT 'Políticas actualizadas exitosamente' as status;
SELECT schemaname, tablename, policyname, cmd 
FROM pg_policies 
WHERE schemaname = 'public'
ORDER BY tablename, policyname;
