'use client'

import { useAuth } from '@/app/providers'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { BookOpen, Trophy, Clock, Target, User, Mail, Calendar, Award, Trash2 } from 'lucide-react'
import Link from 'next/link'
import { createClient } from '@/lib/supabaseClient'
import { useState } from 'react'

export default function DashboardPage() {
  const { user, loading } = useAuth()
  const [deleting, setDeleting] = useState(false)
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)
  const supabase = createClient()

  const handleDeleteAccount = async () => {
    if (!user) return
    
    setDeleting(true)
    try {
      // Eliminar los datos del usuario usando nuestra función
      const { error: dataError } = await supabase.rpc('delete_my_account')
      
      if (dataError) {
        console.error('Error al eliminar datos:', dataError)
        alert('Error al eliminar los datos. Intenta nuevamente.')
        return
      }

      // Cerrar sesión del usuario (la cuenta seguirá existiendo pero sin datos)
      await supabase.auth.signOut()
      
      alert('Datos eliminados exitosamente. Tu cuenta ha sido desactivada.')
    } catch (error) {
      console.error('Error inesperado:', error)
      alert('Error inesperado. Intenta nuevamente.')
    } finally {
      setDeleting(false)
      setShowDeleteConfirm(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  if (!user) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Acceso Restringido</h1>
          <p className="text-gray-600 mb-6">Necesitas iniciar sesión para acceder al dashboard.</p>
          <div className="space-x-4">
            <Link href="/auth/login">
              <Button>Iniciar Sesión</Button>
            </Link>
            <Link href="/auth/register">
              <Button variant="outline">Registrarse</Button>
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-lg p-6 text-white">
        <h1 className="text-3xl font-bold mb-2">
          ¡Hola, {user.user_metadata?.username || 'Estudiante'}! 👋
          {user.user_metadata?.role === 'teacher' && (
            <span className="ml-2 px-2 py-1 bg-purple-100 text-purple-800 text-xs font-medium rounded-full">
              Profesor
            </span>
          )}
        </h1>
        <p className="text-blue-100">
          Continúa tu aprendizaje desde donde lo dejaste
        </p>
      </div>

      {/* User Info Card */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <User className="h-5 w-5" />
            Información del Estudiante
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="flex items-center gap-3">
              <Mail className="h-4 w-4 text-gray-500" />
              <div>
                <p className="text-sm font-medium">Email</p>
                <p className="text-sm text-gray-600">{user.email}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Calendar className="h-4 w-4 text-gray-500" />
              <div>
                <p className="text-sm font-medium">Miembro desde</p>
                <p className="text-sm text-gray-600">
                  {new Date(user.created_at).toLocaleDateString('es-ES', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Stats Cards */}
      <div className="grid md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Lecciones Completadas</CardTitle>
            <BookOpen className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <p className="text-xs text-muted-foreground">
              +2 desde la última semana
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Tiempo de Estudio</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">8h 32m</div>
            <p className="text-xs text-muted-foreground">
              +1h 15m esta semana
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Logros</CardTitle>
            <Trophy className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">5</div>
            <p className="text-xs text-muted-foreground">
              ¡Sigue así!
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Recent Achievements */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Award className="h-5 w-5" />
            Logros Recientes
          </CardTitle>
          <CardDescription>
            Celebra tus últimos logros
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-center gap-3 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
              <Trophy className="h-5 w-5 text-yellow-600" />
              <div>
                <p className="font-medium text-yellow-800">Primer Curso Completado</p>
                <p className="text-sm text-yellow-600">Fundamentos de Python</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 bg-green-50 border border-green-200 rounded-lg">
              <Target className="h-5 w-5 text-green-600" />
              <div>
                <p className="font-medium text-green-800">Racha de 7 Días</p>
                <p className="text-sm text-green-600">Estudiando consecutivamente</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Continue Learning */}
      <Card>
        <CardHeader>
          <CardTitle>Continúa Aprendiendo</CardTitle>
          <CardDescription>
            Retoma donde lo dejaste
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 border rounded-lg">
              <div>
                <h3 className="font-semibold">Introducción a HTML</h3>
                <p className="text-sm text-gray-600">Lección 3: Estructura básica</p>
                <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                  <div className="bg-blue-600 h-2 rounded-full" style={{ width: '60%' }}></div>
                </div>
              </div>
              <Button asChild>
                <Link href="/lessons/html-basics">Continuar</Link>
              </Button>
            </div>

            <div className="flex items-center justify-between p-4 border rounded-lg">
              <div>
                <h3 className="font-semibold">Fundamentos de Python</h3>
                <p className="text-sm text-gray-600">Lección 1: Variables y tipos de datos</p>
                <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                  <div className="bg-green-600 h-2 rounded-full" style={{ width: '25%' }}></div>
                </div>
              </div>
              <Button asChild>
                <Link href="/lessons/python-variables">Continuar</Link>
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Available Courses */}
      <Card>
        <CardHeader>
          <CardTitle>Cursos Disponibles</CardTitle>
          <CardDescription>
            Explora todos nuestros cursos
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="p-4 border rounded-lg">
              <h3 className="font-semibold mb-2">Desarrollo Web</h3>
              <p className="text-sm text-gray-600 mb-3">Aprende HTML, CSS y JavaScript</p>
              <Button asChild variant="outline" size="sm">
                <Link href="/courses/web-development">Ver Curso</Link>
              </Button>
            </div>
            <div className="p-4 border rounded-lg">
              <h3 className="font-semibold mb-2">Python para Principiantes</h3>
              <p className="text-sm text-gray-600 mb-3">Fundamentos de programación con Python</p>
              <Button asChild variant="outline" size="sm">
                <Link href="/courses/python-basics">Ver Curso</Link>
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Danger Zone */}
      <Card className="border-red-200">
        <CardHeader>
          <CardTitle className="text-red-600">Zona de Peligro</CardTitle>
          <CardDescription>
            Acciones irreversibles para tu cuenta
          </CardDescription>
        </CardHeader>
        <CardContent>
          {!showDeleteConfirm ? (
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-medium text-gray-900">Eliminar Cuenta</h3>
                <p className="text-sm text-gray-600">
                  Elimina permanentemente todos tus datos y desactiva tu cuenta. Esta acción no se puede deshacer.
                </p>
              </div>
              <Button 
                variant="destructive" 
                onClick={() => setShowDeleteConfirm(true)}
                className="flex items-center gap-2"
              >
                <Trash2 className="h-4 w-4" />
                Eliminar Cuenta
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                <h3 className="font-medium text-red-900 mb-2">⚠️ Confirmar Eliminación</h3>
                <p className="text-sm text-red-700 mb-4">
                  ¿Estás seguro de que quieres eliminar todos tus datos? Esta acción eliminará:
                </p>
                <ul className="text-sm text-red-700 list-disc list-inside space-y-1 mb-4">
                  <li>Tu perfil y información personal</li>
                  <li>Todo tu progreso en los cursos</li>
                  <li>Tus envíos de código</li>
                  <li>Tus logros y estadísticas</li>
                  <li>Tu cuenta será desactivada</li>
                </ul>
                <p className="text-sm font-medium text-red-900">
                  Esta acción NO se puede deshacer.
                </p>
              </div>
              <div className="flex gap-3">
                <Button 
                  variant="destructive" 
                  onClick={handleDeleteAccount}
                  disabled={deleting}
                  className="flex items-center gap-2"
                >
                  <Trash2 className="h-4 w-4" />
                  {deleting ? 'Eliminando...' : 'Sí, Eliminar Cuenta'}
                </Button>
                <Button 
                  variant="outline" 
                  onClick={() => setShowDeleteConfirm(false)}
                  disabled={deleting}
                >
                  Cancelar
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}