-- ==============================================
-- JILL ACADEMY - CONFIGURACIÓN MEJORADA DE SUPABASE
-- ==============================================
-- Versión mejorada con funcionalidades adicionales
-- Ejecutar TODO este script en Supabase SQL Editor

-- ==============================================
-- 1. CREAR TABLAS MEJORADAS
-- ==============================================

-- Tabla de perfiles de usuario (mejorada)
CREATE TABLE IF NOT EXISTS profiles (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  email TEXT,
  full_name TEXT,
  username TEXT UNIQUE,
  avatar_url TEXT,
  role TEXT DEFAULT 'student' CHECK (role IN ('student', 'teacher', 'admin')),
  bio TEXT,
  school TEXT,
  grade TEXT,
  timezone TEXT DEFAULT 'UTC',
  preferences JSONB DEFAULT '{}',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tabla de cursos (mejorada)
CREATE TABLE IF NOT EXISTS courses (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  slug TEXT UNIQUE NOT NULL,
  duration TEXT,
  level TEXT CHECK (level IN ('Principiante', 'Intermedio', 'Avanzado')),
  image_url TEXT,
  banner_url TEXT,
  color TEXT DEFAULT '#3B82F6',
  category TEXT DEFAULT 'Programación',
  tags TEXT[] DEFAULT '{}',
  is_published BOOLEAN DEFAULT TRUE,
  is_featured BOOLEAN DEFAULT FALSE,
  difficulty_score INTEGER DEFAULT 1 CHECK (difficulty_score BETWEEN 1 AND 5),
  estimated_hours INTEGER DEFAULT 0,
  lessons_count INTEGER DEFAULT 0,
  students_count INTEGER DEFAULT 0,
  created_by UUID REFERENCES auth.users(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tabla de lecciones (mejorada)
CREATE TABLE IF NOT EXISTS lessons (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  course_id UUID REFERENCES courses(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  slug TEXT UNIQUE NOT NULL,
  duration TEXT,
  level TEXT CHECK (level IN ('Principiante', 'Intermedio', 'Avanzado')),
  content TEXT,
  content_type TEXT DEFAULT 'mdx' CHECK (content_type IN ('mdx', 'video', 'interactive')),
  video_url TEXT,
  order_index INTEGER,
  is_published BOOLEAN DEFAULT TRUE,
  difficulty_score INTEGER DEFAULT 1 CHECK (difficulty_score BETWEEN 1 AND 5),
  estimated_minutes INTEGER DEFAULT 0,
  prerequisites TEXT[] DEFAULT '{}',
  learning_objectives TEXT[] DEFAULT '{}',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tabla de progreso del usuario (mejorada)
CREATE TABLE IF NOT EXISTS user_progress (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  lesson_id UUID REFERENCES lessons(id) ON DELETE CASCADE,
  course_id UUID REFERENCES courses(id) ON DELETE CASCADE,
  completed BOOLEAN DEFAULT FALSE,
  progress_percentage INTEGER DEFAULT 0 CHECK (progress_percentage BETWEEN 0 AND 100),
  time_spent_seconds INTEGER DEFAULT 0,
  attempts INTEGER DEFAULT 0,
  last_accessed_at TIMESTAMP WITH TIME ZONE,
  completed_at TIMESTAMP WITH TIME ZONE,
  started_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id, lesson_id)
);

-- Tabla de envíos de código (mejorada)
CREATE TABLE IF NOT EXISTS code_submissions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  lesson_id UUID REFERENCES lessons(id) ON DELETE CASCADE,
  task_id TEXT,
  code TEXT,
  language TEXT,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'reviewing', 'approved', 'rejected', 'needs_revision')),
  feedback TEXT,
  score INTEGER CHECK (score BETWEEN 0 AND 100),
  execution_time_ms INTEGER,
  memory_usage_mb INTEGER,
  test_results JSONB,
  submitted_via TEXT DEFAULT 'external' CHECK (submitted_via IN ('external', 'internal')),
  external_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tabla de logros (mejorada)
CREATE TABLE IF NOT EXISTS achievements (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  type TEXT NOT NULL CHECK (type IN ('course_completed', 'streak', 'perfect_score', 'early_completion', 'helpful_student', 'custom')),
  title TEXT NOT NULL,
  description TEXT,
  icon TEXT,
  badge_color TEXT DEFAULT '#3B82F6',
  points INTEGER DEFAULT 0,
  metadata JSONB DEFAULT '{}',
  earned_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tabla de quizzes (nueva)
CREATE TABLE IF NOT EXISTS quizzes (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  lesson_id UUID REFERENCES lessons(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  questions JSONB NOT NULL,
  passing_score INTEGER DEFAULT 70,
  time_limit_minutes INTEGER,
  max_attempts INTEGER DEFAULT 3,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tabla de resultados de quizzes (nueva)
CREATE TABLE IF NOT EXISTS quiz_results (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  quiz_id UUID REFERENCES quizzes(id) ON DELETE CASCADE,
  score INTEGER,
  passed BOOLEAN,
  answers JSONB,
  time_spent_seconds INTEGER,
  attempt_number INTEGER DEFAULT 1,
  completed_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tabla de estadísticas de usuario (nueva)
CREATE TABLE IF NOT EXISTS user_stats (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE UNIQUE,
  total_time_studied_seconds INTEGER DEFAULT 0,
  total_lessons_completed INTEGER DEFAULT 0,
  total_courses_completed INTEGER DEFAULT 0,
  current_streak_days INTEGER DEFAULT 0,
  longest_streak_days INTEGER DEFAULT 0,
  total_points INTEGER DEFAULT 0,
  average_score DECIMAL(5,2) DEFAULT 0.0,
  last_activity_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ==============================================
-- 2. INSERTAR DATOS INICIALES MEJORADOS
-- ==============================================

-- Insertar cursos de ejemplo mejorados
INSERT INTO courses (id, title, description, slug, duration, level, category, difficulty_score, estimated_hours, lessons_count, is_featured) VALUES
  ('550e8400-e29b-41d4-a716-446655440001', 'Desarrollo Web', 'Aprende HTML, CSS y JavaScript desde cero. Crea sitios web modernos y responsivos.', 'web-development', '8 semanas', 'Principiante', 'Programación Web', 2, 20, 2, TRUE),
  ('550e8400-e29b-41d4-a716-446655440002', 'Python para Principiantes', 'Fundamentos de programación con Python. Perfecto para empezar en el mundo de la programación.', 'python-basics', '6 semanas', 'Principiante', 'Programación', 1, 15, 2, TRUE),
  ('550e8400-e29b-41d4-a716-446655440003', 'JavaScript Intermedio', 'Domina JavaScript moderno con ES6+, async/await y programación funcional.', 'javascript-intermediate', '10 semanas', 'Intermedio', 'Programación', 3, 30, 0, FALSE)
ON CONFLICT (id) DO NOTHING;

-- Insertar lecciones de ejemplo mejoradas
INSERT INTO lessons (id, course_id, title, description, slug, duration, level, content_type, difficulty_score, estimated_minutes, learning_objectives, order_index) VALUES
  ('650e8400-e29b-41d4-a716-446655440001', '550e8400-e29b-41d4-a716-446655440001', 'Introducción a HTML', 'Aprende los fundamentos de HTML y estructura de documentos web', 'html-basics', '45 min', 'Principiante', 'mdx', 1, 45, ARRAY['Entender la estructura HTML', 'Crear elementos básicos', 'Usar etiquetas semánticas'], 1),
  ('650e8400-e29b-41d4-a716-446655440002', '550e8400-e29b-41d4-a716-446655440001', 'CSS Básico', 'Aprende a estilizar tus páginas web con CSS', 'css-basics', '60 min', 'Principiante', 'mdx', 2, 60, ARRAY['Aplicar estilos CSS', 'Usar selectores', 'Crear layouts responsivos'], 2),
  ('650e8400-e29b-41d4-a716-446655440003', '550e8400-e29b-41d4-a716-446655440002', 'Introducción a Python', 'Primeros pasos con Python y su sintaxis', 'python-intro', '40 min', 'Principiante', 'mdx', 1, 40, ARRAY['Instalar Python', 'Entender la sintaxis', 'Ejecutar programas'], 1),
  ('650e8400-e29b-41d4-a716-446655440004', '550e8400-e29b-41d4-a716-446655440002', 'Variables y Tipos de Datos', 'Aprende sobre variables y tipos de datos en Python', 'python-variables', '40 min', 'Principiante', 'mdx', 1, 40, ARRAY['Crear variables', 'Usar tipos de datos', 'Realizar operaciones'], 2)
ON CONFLICT (id) DO NOTHING;

-- ==============================================
-- 3. HABILITAR ROW LEVEL SECURITY
-- ==============================================

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE code_submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE achievements ENABLE ROW LEVEL SECURITY;
ALTER TABLE quiz_results ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_stats ENABLE ROW LEVEL SECURITY;

-- ==============================================
-- 4. CREAR POLÍTICAS RLS MEJORADAS
-- ==============================================

-- Políticas para profiles (mejoradas)
DROP POLICY IF EXISTS "Users can view own profile" ON profiles;
DROP POLICY IF EXISTS "Users can update own profile" ON profiles;
DROP POLICY IF EXISTS "Users can insert own profile" ON profiles;
DROP POLICY IF EXISTS "Users can delete own profile" ON profiles;
DROP POLICY IF EXISTS "Teachers can view student profiles" ON profiles;

CREATE POLICY "Users can view own profile" ON profiles
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON profiles
  FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile" ON profiles
  FOR INSERT WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can delete own profile" ON profiles
  FOR DELETE USING (auth.uid() = id);

-- Los profesores pueden ver perfiles de estudiantes
CREATE POLICY "Teachers can view student profiles" ON profiles
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM profiles 
      WHERE id = auth.uid() AND role IN ('teacher', 'admin')
    )
  );

-- Políticas para user_progress (mejoradas)
DROP POLICY IF EXISTS "Users can view own progress" ON user_progress;
DROP POLICY IF EXISTS "Users can insert own progress" ON user_progress;
DROP POLICY IF EXISTS "Users can update own progress" ON user_progress;
DROP POLICY IF EXISTS "Users can delete own progress" ON user_progress;
DROP POLICY IF EXISTS "Teachers can view student progress" ON user_progress;

CREATE POLICY "Users can view own progress" ON user_progress
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own progress" ON user_progress
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own progress" ON user_progress
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own progress" ON user_progress
  FOR DELETE USING (auth.uid() = user_id);

-- Los profesores pueden ver el progreso de estudiantes
CREATE POLICY "Teachers can view student progress" ON user_progress
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM profiles 
      WHERE id = auth.uid() AND role IN ('teacher', 'admin')
    )
  );

-- Políticas para code_submissions (mejoradas)
DROP POLICY IF EXISTS "Users can view own submissions" ON code_submissions;
DROP POLICY IF EXISTS "Users can insert own submissions" ON code_submissions;
DROP POLICY IF EXISTS "Users can update own submissions" ON code_submissions;
DROP POLICY IF EXISTS "Users can delete own submissions" ON code_submissions;
DROP POLICY IF EXISTS "Teachers can view student submissions" ON code_submissions;

CREATE POLICY "Users can view own submissions" ON code_submissions
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own submissions" ON code_submissions
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own submissions" ON code_submissions
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own submissions" ON code_submissions
  FOR DELETE USING (auth.uid() = user_id);

-- Los profesores pueden ver envíos de estudiantes
CREATE POLICY "Teachers can view student submissions" ON code_submissions
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM profiles 
      WHERE id = auth.uid() AND role IN ('teacher', 'admin')
    )
  );

-- Políticas para achievements
DROP POLICY IF EXISTS "Users can view own achievements" ON achievements;
DROP POLICY IF EXISTS "Users can insert own achievements" ON achievements;

CREATE POLICY "Users can view own achievements" ON achievements
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own achievements" ON achievements
  FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Políticas para quiz_results
DROP POLICY IF EXISTS "Users can view own quiz results" ON quiz_results;
DROP POLICY IF EXISTS "Users can insert own quiz results" ON quiz_results;
DROP POLICY IF EXISTS "Teachers can view student quiz results" ON quiz_results;

CREATE POLICY "Users can view own quiz results" ON quiz_results
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own quiz results" ON quiz_results
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Teachers can view student quiz results" ON quiz_results
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM profiles 
      WHERE id = auth.uid() AND role IN ('teacher', 'admin')
    )
  );

-- Políticas para user_stats
DROP POLICY IF EXISTS "Users can view own stats" ON user_stats;
DROP POLICY IF EXISTS "Users can insert own stats" ON user_stats;
DROP POLICY IF EXISTS "Users can update own stats" ON user_stats;
DROP POLICY IF EXISTS "Teachers can view student stats" ON user_stats;

CREATE POLICY "Users can view own stats" ON user_stats
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own stats" ON user_stats
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own stats" ON user_stats
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Teachers can view student stats" ON user_stats
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM profiles 
      WHERE id = auth.uid() AND role IN ('teacher', 'admin')
    )
  );

-- ==============================================
-- 5. CREAR FUNCIONES MEJORADAS
-- ==============================================

-- Función para actualizar updated_at automáticamente
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Triggers para updated_at en todas las tablas
DROP TRIGGER IF EXISTS handle_updated_at_profiles ON profiles;
CREATE TRIGGER handle_updated_at_profiles
  BEFORE UPDATE ON profiles
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

DROP TRIGGER IF EXISTS handle_updated_at_courses ON courses;
CREATE TRIGGER handle_updated_at_courses
  BEFORE UPDATE ON courses
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

DROP TRIGGER IF EXISTS handle_updated_at_lessons ON lessons;
CREATE TRIGGER handle_updated_at_lessons
  BEFORE UPDATE ON lessons
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

DROP TRIGGER IF EXISTS handle_updated_at_user_progress ON user_progress;
CREATE TRIGGER handle_updated_at_user_progress
  BEFORE UPDATE ON user_progress
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

DROP TRIGGER IF EXISTS handle_updated_at_code_submissions ON code_submissions;
CREATE TRIGGER handle_updated_at_code_submissions
  BEFORE UPDATE ON code_submissions
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

DROP TRIGGER IF EXISTS handle_updated_at_quizzes ON quizzes;
CREATE TRIGGER handle_updated_at_quizzes
  BEFORE UPDATE ON quizzes
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

DROP TRIGGER IF EXISTS handle_updated_at_user_stats ON user_stats;
CREATE TRIGGER handle_updated_at_user_stats
  BEFORE UPDATE ON user_stats
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- Función para crear perfil automáticamente cuando se registra un usuario
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name, username)
  VALUES (
    NEW.id, 
    NEW.email, 
    NEW.raw_user_meta_data->>'full_name',
    NEW.raw_user_meta_data->>'username'
  );
  
  -- Crear estadísticas iniciales para el usuario
  INSERT INTO public.user_stats (user_id)
  VALUES (NEW.id);
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger para crear perfil automáticamente
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Función para eliminar datos del usuario (mejorada)
CREATE OR REPLACE FUNCTION public.delete_user_data(user_id UUID)
RETURNS void AS $$
BEGIN
  DELETE FROM public.user_progress WHERE user_id = $1;
  DELETE FROM public.code_submissions WHERE user_id = $1;
  DELETE FROM public.achievements WHERE user_id = $1;
  DELETE FROM public.quiz_results WHERE user_id = $1;
  DELETE FROM public.user_stats WHERE user_id = $1;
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

-- Función para actualizar estadísticas de usuario
CREATE OR REPLACE FUNCTION public.update_user_stats(user_id UUID)
RETURNS void AS $$
BEGIN
  INSERT INTO user_stats (
    user_id,
    total_lessons_completed,
    total_courses_completed,
    total_time_studied_seconds,
    total_points,
    last_activity_at
  )
  SELECT 
    $1,
    COUNT(DISTINCT up.lesson_id),
    COUNT(DISTINCT up.course_id),
    COALESCE(SUM(up.time_spent_seconds), 0),
    COALESCE(SUM(a.points), 0),
    MAX(up.last_accessed_at)
  FROM user_progress up
  LEFT JOIN achievements a ON a.user_id = $1
  WHERE up.user_id = $1 AND up.completed = TRUE
  ON CONFLICT (user_id) DO UPDATE SET
    total_lessons_completed = EXCLUDED.total_lessons_completed,
    total_courses_completed = EXCLUDED.total_courses_completed,
    total_time_studied_seconds = EXCLUDED.total_time_studied_seconds,
    total_points = EXCLUDED.total_points,
    last_activity_at = EXCLUDED.last_activity_at,
    updated_at = NOW();
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Función para obtener estadísticas del profesor
CREATE OR REPLACE FUNCTION public.get_teacher_stats()
RETURNS TABLE(
  total_students BIGINT,
  active_students BIGINT,
  completed_lessons BIGINT,
  average_score NUMERIC
) AS $$
BEGIN
  RETURN QUERY
  SELECT 
    COUNT(DISTINCT p.id) as total_students,
    COUNT(DISTINCT CASE WHEN p.updated_at > NOW() - INTERVAL '7 days' THEN p.id END) as active_students,
    COUNT(DISTINCT up.id) as completed_lessons,
    COALESCE(AVG(up.progress_percentage), 0) as average_score
  FROM profiles p
  LEFT JOIN user_progress up ON up.user_id = p.id AND up.completed = TRUE
  WHERE p.role = 'student';
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Función para obtener progreso de estudiantes
CREATE OR REPLACE FUNCTION public.get_student_progress()
RETURNS TABLE(
  id UUID,
  full_name TEXT,
  username TEXT,
  email TEXT,
  lessons_completed BIGINT,
  courses_completed BIGINT,
  last_activity TIMESTAMP WITH TIME ZONE,
  average_score NUMERIC
) AS $$
BEGIN
  RETURN QUERY
  SELECT 
    p.id,
    p.full_name,
    p.username,
    p.email,
    COUNT(DISTINCT up.lesson_id) as lessons_completed,
    COUNT(DISTINCT up.course_id) as courses_completed,
    MAX(up.last_accessed_at) as last_activity,
    COALESCE(AVG(up.progress_percentage), 0) as average_score
  FROM profiles p
  LEFT JOIN user_progress up ON up.user_id = p.id
  WHERE p.role = 'student'
  GROUP BY p.id, p.full_name, p.username, p.email
  ORDER BY lessons_completed DESC, last_activity DESC;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- ==============================================
-- 6. CONFIGURAR PERMISOS
-- ==============================================

-- Permitir que los usuarios ejecuten las funciones
GRANT EXECUTE ON FUNCTION public.delete_user_data(UUID) TO authenticated;
GRANT EXECUTE ON FUNCTION public.delete_my_account() TO authenticated;
GRANT EXECUTE ON FUNCTION public.update_user_stats(UUID) TO authenticated;
GRANT EXECUTE ON FUNCTION public.get_teacher_stats() TO authenticated;
GRANT EXECUTE ON FUNCTION public.get_student_progress() TO authenticated;

-- ==============================================
-- 7. VERIFICACIONES FINALES
-- ==============================================

-- Verificar que las tablas se crearon
SELECT 'TABLAS CREADAS:' as status;
SELECT table_name FROM information_schema.tables 
WHERE table_schema = 'public' 
AND table_name IN ('profiles', 'courses', 'lessons', 'user_progress', 'code_submissions', 'achievements', 'quizzes', 'quiz_results', 'user_stats')
ORDER BY table_name;

-- Verificar que las políticas se crearon
SELECT 'POLÍTICAS RLS CREADAS:' as status;
SELECT schemaname, tablename, policyname, cmd 
FROM pg_policies 
WHERE schemaname = 'public'
ORDER BY tablename, policyname;

-- Verificar que las funciones se crearon
SELECT 'FUNCIONES CREADAS:' as status;
SELECT routine_name, routine_type 
FROM information_schema.routines 
WHERE routine_schema = 'public' 
AND routine_name IN ('handle_new_user', 'delete_user_data', 'delete_my_account', 'handle_updated_at', 'update_user_stats')
ORDER BY routine_name;

-- Mensaje de éxito
SELECT '🎉 CONFIGURACIÓN MEJORADA DE JILL ACADEMY EXITOSA! 🎉' as final_status;
