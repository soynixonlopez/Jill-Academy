import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { BookOpen, Clock, Users } from 'lucide-react'
import Link from 'next/link'

const courses = [
  {
    id: 'web-development',
    title: 'Desarrollo Web',
    description: 'Aprende HTML, CSS y JavaScript desde cero. Crea sitios web interactivos y responsivos.',
    duration: '8 horas',
    level: 'Principiante',
    color: 'blue',
    lessons: [
      { title: 'Introducción a HTML', slug: 'html-basics', duration: '45 min' },
      { title: 'Estructura de documentos', slug: 'html-structure', duration: '30 min' },
      { title: 'Formularios y elementos', slug: 'html-forms', duration: '40 min' },
      { title: 'Fundamentos de CSS', slug: 'css-basics', duration: '50 min' },
      { title: 'Layout y posicionamiento', slug: 'css-layout', duration: '55 min' },
      { title: 'Responsive Design', slug: 'css-responsive', duration: '60 min' },
      { title: 'JavaScript básico', slug: 'js-basics', duration: '45 min' },
      { title: 'DOM y eventos', slug: 'js-dom', duration: '50 min' },
      { title: 'Proyecto: Página personal', slug: 'project-personal', duration: '90 min' }
    ]
  },
  {
    id: 'python-basics',
    title: 'Python para Principiantes',
    description: 'Fundamentos de programación con Python. Variables, funciones, bucles y más.',
    duration: '6 horas',
    level: 'Principiante',
    color: 'green',
    lessons: [
      { title: 'Introducción a Python', slug: 'python-intro', duration: '30 min' },
      { title: 'Variables y tipos de datos', slug: 'python-variables', duration: '40 min' },
      { title: 'Operadores y expresiones', slug: 'python-operators', duration: '35 min' },
      { title: 'Estructuras de control', slug: 'python-control', duration: '45 min' },
      { title: 'Funciones', slug: 'python-functions', duration: '50 min' },
      { title: 'Listas y diccionarios', slug: 'python-data-structures', duration: '55 min' },
      { title: 'Bucles y iteraciones', slug: 'python-loops', duration: '40 min' },
      { title: 'Manejo de errores', slug: 'python-errors', duration: '35 min' },
      { title: 'Proyecto: Calculadora', slug: 'project-calculator', duration: '75 min' }
    ]
  }
]

export default function CoursesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Cursos Disponibles</h1>
        <p className="text-gray-600">Elige un curso y comienza tu viaje de aprendizaje</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {courses.map((course) => (
          <Card key={course.id} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-xl">{course.title}</CardTitle>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  course.color === 'blue' 
                    ? 'bg-blue-100 text-blue-800' 
                    : 'bg-green-100 text-green-800'
                }`}>
                  {course.level}
                </span>
              </div>
              <CardDescription className="text-base">
                {course.description}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-4 text-sm text-gray-600">
                <div className="flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  {course.duration}
                </div>
                <div className="flex items-center gap-1">
                  <BookOpen className="h-4 w-4" />
                  {course.lessons.length} lecciones
                </div>
              </div>

              <div>
                <h4 className="font-medium mb-2">Lecciones incluidas:</h4>
                <div className="space-y-1">
                  {course.lessons.slice(0, 3).map((lesson, index) => (
                    <div key={index} className="flex justify-between text-sm">
                      <span>{lesson.title}</span>
                      <span className="text-gray-500">{lesson.duration}</span>
                    </div>
                  ))}
                  {course.lessons.length > 3 && (
                    <p className="text-sm text-gray-500">
                      +{course.lessons.length - 3} lecciones más...
                    </p>
                  )}
                </div>
              </div>

              <Button asChild className="w-full">
                <Link href={`/courses/${course.id}`}>
                  Ver Curso Completo
                </Link>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
