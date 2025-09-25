'use client'

import { useAuth } from '@/app/providers'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { BookOpen, Users, Trophy, TrendingUp, Clock, Award, Eye, CheckCircle } from 'lucide-react'
import Link from 'next/link'
import { createClient } from '@/lib/supabaseClient'
import { useState, useEffect } from 'react'

interface StudentStats {
  total_students: number
  active_students: number
  completed_lessons: number
  average_score: number
}

interface StudentProgress {
  id: string
  full_name: string
  username: string
  email: string
  lessons_completed: number
  courses_completed: number
  last_activity: string
  average_score: number
}

export default function TeacherDashboardPage() {
  const { user, loading } = useAuth()
  const [studentStats, setStudentStats] = useState<StudentStats | null>(null)
  const [studentProgress, setStudentProgress] = useState<StudentProgress[]>([])
  const [loadingStats, setLoadingStats] = useState(true)
  const supabase = createClient()

  useEffect(() => {
    if (user) {
      loadTeacherData()
    }
  }, [user])

  const loadTeacherData = async () => {
    try {
      // Verificar si el usuario es profesor
      const { data: profile } = await supabase
        .from('profiles')
        .select('role')
        .eq('id', user.id)
        .single()

      if (profile?.role !== 'teacher' && profile?.role !== 'admin') {
        return
      }

      // Cargar estadísticas generales
      const { data: stats } = await supabase.rpc('get_teacher_stats')
      setStudentStats(stats)

      // Cargar progreso de estudiantes
      const { data: progress } = await supabase.rpc('get_student_progress')
      setStudentProgress(progress || [])

    } catch (error) {
      console.error('Error loading teacher data:', error)
    } finally {
      setLoadingStats(false)
    }
  }

  if (loading || loadingStats) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  // Verificar si es profesor
  const isTeacher = user?.user_metadata?.role === 'teacher' || user?.user_metadata?.role === 'admin'

  if (!user) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center p-4">
        <h2 className="text-2xl font-bold mb-4">Acceso Denegado</h2>
        <p className="text-gray-600 mb-6">
          Necesitas iniciar sesión para ver el dashboard de profesor.
        </p>
        <Link href="/auth/login">
          <Button>Iniciar Sesión</Button>
        </Link>
      </div>
    )
  }

  if (!isTeacher) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center p-4">
        <h2 className="text-2xl font-bold mb-4">Acceso Restringido</h2>
        <p className="text-gray-600 mb-6">
          Solo los profesores pueden acceder a este dashboard.
        </p>
        <Link href="/dashboard">
          <Button>Ir a Mi Dashboard</Button>
        </Link>
      </div>
    )
  }

  const username = user.user_metadata?.username || user.email?.split('@')[0] || 'Profesor'

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white p-6 rounded-lg shadow-md">
        <h1 className="text-4xl font-extrabold mb-2">Dashboard de Profesor</h1>
        <p className="text-purple-100 text-lg">Bienvenido, {username}. Gestiona tu clase y supervisa el progreso de tus estudiantes.</p>
      </div>

      {/* Stats Cards */}
      <div className="grid md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Estudiantes</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{studentStats?.total_students || 0}</div>
            <p className="text-xs text-muted-foreground">
              {studentStats?.active_students || 0} activos esta semana
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Lecciones Completadas</CardTitle>
            <BookOpen className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{studentStats?.completed_lessons || 0}</div>
            <p className="text-xs text-muted-foreground">
              +12 desde ayer
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Promedio de Calificaciones</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{studentStats?.average_score?.toFixed(1) || '0.0'}</div>
            <p className="text-xs text-muted-foreground">
              +0.3 desde la semana pasada
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Tiempo Promedio</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">24m</div>
            <p className="text-xs text-muted-foreground">
              por lección
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Student Progress Table */}
      <Card>
        <CardHeader>
          <CardTitle>Progreso de Estudiantes</CardTitle>
          <CardDescription>
            Supervisa el avance de cada estudiante en tiempo real
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b">
                  <th className="text-left p-3 font-medium">Estudiante</th>
                  <th className="text-left p-3 font-medium">Lecciones</th>
                  <th className="text-left p-3 font-medium">Cursos</th>
                  <th className="text-left p-3 font-medium">Última Actividad</th>
                  <th className="text-left p-3 font-medium">Promedio</th>
                  <th className="text-left p-3 font-medium">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {studentProgress.map((student) => (
                  <tr key={student.id} className="border-b hover:bg-gray-50">
                    <td className="p-3">
                      <div>
                        <div className="font-medium">{student.full_name || student.username}</div>
                        <div className="text-sm text-gray-600">{student.email}</div>
                      </div>
                    </td>
                    <td className="p-3">
                      <div className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-green-600" />
                        {student.lessons_completed}
                      </div>
                    </td>
                    <td className="p-3">{student.courses_completed}</td>
                    <td className="p-3 text-sm text-gray-600">
                      {student.last_activity ? new Date(student.last_activity).toLocaleDateString('es-ES') : 'N/A'}
                    </td>
                    <td className="p-3">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        student.average_score >= 80 
                          ? 'bg-green-100 text-green-800' 
                          : student.average_score >= 60 
                            ? 'bg-yellow-100 text-yellow-800' 
                            : 'bg-red-100 text-red-800'
                      }`}>
                        {student.average_score.toFixed(1)}%
                      </span>
                    </td>
                    <td className="p-3">
                      <Button variant="outline" size="sm">
                        <Eye className="h-4 w-4 mr-1" />
                        Ver Detalle
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div className="grid md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Acciones Rápidas</CardTitle>
            <CardDescription>
              Herramientas para gestionar tu clase
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button className="w-full justify-start" variant="outline">
              <BookOpen className="h-4 w-4 mr-2" />
              Crear Nueva Lección
            </Button>
            <Button className="w-full justify-start" variant="outline">
              <Users className="h-4 w-4 mr-2" />
              Gestionar Estudiantes
            </Button>
            <Button className="w-full justify-start" variant="outline">
              <Trophy className="h-4 w-4 mr-2" />
              Ver Reportes
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Actividad Reciente</CardTitle>
            <CardDescription>
              Últimas actividades de tus estudiantes
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
                <Award className="h-5 w-5 text-green-600" />
                <div>
                  <p className="text-sm font-medium">María completó "Introducción a HTML"</p>
                  <p className="text-xs text-gray-600">Hace 2 horas</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg">
                <CheckCircle className="h-5 w-5 text-blue-600" />
                <div>
                  <p className="text-sm font-medium">Juan envió una tarea de Python</p>
                  <p className="text-xs text-gray-600">Hace 4 horas</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-purple-50 rounded-lg">
                <Trophy className="h-5 w-5 text-purple-600" />
                <div>
                  <p className="text-sm font-medium">Ana obtuvo el logro "Primer Curso"</p>
                  <p className="text-xs text-gray-600">Hace 1 día</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
