import { notFound } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Clock, CheckCircle, Play } from 'lucide-react'
import Link from 'next/link'

const courses = {
  'web-development': {
    title: 'Desarrollo Web',
    description: 'Aprende HTML, CSS y JavaScript desde cero. Crea sitios web interactivos y responsivos.',
    duration: '8 horas',
    level: 'Principiante',
    color: 'blue',
    lessons: [
      { 
        title: 'Introducción a HTML', 
        slug: 'html-basics', 
        duration: '45 min',
        completed: true,
        description: 'Aprende los fundamentos de HTML y estructura de documentos web.'
      },
      { 
        title: 'Estructura de documentos', 
        slug: 'html-structure', 
        duration: '30 min',
        completed: true,
        description: 'Domina la estructura semántica de documentos HTML.'
      },
      { 
        title: 'Formularios y elementos', 
        slug: 'html-forms', 
        duration: '40 min',
        completed: false,
        description: 'Crea formularios interactivos y elementos de entrada.'
      },
      { 
        title: 'Fundamentos de CSS', 
        slug: 'css-basics', 
        duration: '50 min',
        completed: false,
        description: 'Estiliza tus páginas web con CSS.'
      },
      { 
        title: 'Layout y posicionamiento', 
        slug: 'css-layout', 
        duration: '55 min',
        completed: false,
        description: 'Aprende Flexbox y Grid para crear layouts modernos.'
      },
      { 
        title: 'Responsive Design', 
        slug: 'css-responsive', 
        duration: '60 min',
        completed: false,
        description: 'Haz que tus sitios se vean bien en todos los dispositivos.'
      },
      { 
        title: 'JavaScript básico', 
        slug: 'js-basics', 
        duration: '45 min',
        completed: false,
        description: 'Introducción a la programación con JavaScript.'
      },
      { 
        title: 'DOM y eventos', 
        slug: 'js-dom', 
        duration: '50 min',
        completed: false,
        description: 'Interactúa con elementos del DOM y maneja eventos.'
      },
      { 
        title: 'Proyecto: Página personal', 
        slug: 'project-personal', 
        duration: '90 min',
        completed: false,
        description: 'Crea tu primera página web completa.'
      }
    ]
  },
  'python-basics': {
    title: 'Python para Principiantes',
    description: 'Fundamentos de programación con Python. Variables, funciones, bucles y más.',
    duration: '6 horas',
    level: 'Principiante',
    color: 'green',
    lessons: [
      { 
        title: 'Introducción a Python', 
        slug: 'python-intro', 
        duration: '30 min',
        completed: false,
        description: 'Conoce Python y su sintaxis básica.'
      },
      { 
        title: 'Variables y tipos de datos', 
        slug: 'python-variables', 
        duration: '40 min',
        completed: false,
        description: 'Aprende sobre variables y tipos de datos en Python.'
      },
      { 
        title: 'Operadores y expresiones', 
        slug: 'python-operators', 
        duration: '35 min',
        completed: false,
        description: 'Domina los operadores y expresiones matemáticas.'
      },
      { 
        title: 'Estructuras de control', 
        slug: 'python-control', 
        duration: '45 min',
        completed: false,
        description: 'Condicionales y toma de decisiones en tu código.'
      },
      { 
        title: 'Funciones', 
        slug: 'python-functions', 
        duration: '50 min',
        completed: false,
        description: 'Organiza tu código con funciones reutilizables.'
      },
      { 
        title: 'Listas y diccionarios', 
        slug: 'python-data-structures', 
        duration: '55 min',
        completed: false,
        description: 'Estructuras de datos fundamentales en Python.'
      },
      { 
        title: 'Bucles y iteraciones', 
        slug: 'python-loops', 
        duration: '40 min',
        completed: false,
        description: 'Automatiza tareas repetitivas con bucles.'
      },
      { 
        title: 'Manejo de errores', 
        slug: 'python-errors', 
        duration: '35 min',
        completed: false,
        description: 'Gestiona errores y excepciones en tu código.'
      },
      { 
        title: 'Proyecto: Calculadora', 
        slug: 'project-calculator', 
        duration: '75 min',
        completed: false,
        description: 'Crea tu primera aplicación con Python.'
      }
    ]
  }
}

interface CoursePageProps {
  params: {
    slug: string
  }
}

export default function CoursePage({ params }: CoursePageProps) {
  const course = courses[params.slug as keyof typeof courses]

  if (!course) {
    notFound()
  }

  const completedLessons = course.lessons.filter(lesson => lesson.completed).length
  const progress = (completedLessons / course.lessons.length) * 100

  return (
    <div className="space-y-6">
      {/* Course Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-6 rounded-lg">
        <h1 className="text-3xl font-bold mb-2">{course.title}</h1>
        <p className="text-lg opacity-90 mb-4">{course.description}</p>
        <div className="flex items-center gap-4 text-sm">
          <div className="flex items-center gap-1">
            <Clock className="h-4 w-4" />
            {course.duration}
          </div>
          <div className="flex items-center gap-1">
            <span className="px-2 py-1 bg-white/20 rounded-full">
              {course.level}
            </span>
          </div>
        </div>
      </div>

      {/* Progress */}
      <Card>
        <CardHeader>
          <CardTitle>Progreso del Curso</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>{completedLessons} de {course.lessons.length} lecciones completadas</span>
              <span>{Math.round(progress)}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Lessons */}
      <div>
        <h2 className="text-2xl font-bold mb-4">Lecciones</h2>
        <div className="space-y-3">
          {course.lessons.map((lesson, index) => (
            <Card key={lesson.slug} className={`hover:shadow-md transition-shadow ${
              lesson.completed ? 'border-green-200 bg-green-50' : ''
            }`}>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                      lesson.completed 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-gray-100 text-gray-600'
                    }`}>
                      {lesson.completed ? (
                        <CheckCircle className="h-4 w-4" />
                      ) : (
                        index + 1
                      )}
                    </div>
                    <div>
                      <h3 className="font-medium">{lesson.title}</h3>
                      <p className="text-sm text-gray-600">{lesson.description}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="text-sm text-gray-500 flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      {lesson.duration}
                    </div>
                    <Button asChild size="sm">
                      <Link href={`/lessons/${lesson.slug}`}>
                        <Play className="h-4 w-4 mr-1" />
                        {lesson.completed ? 'Repasar' : 'Comenzar'}
                      </Link>
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
