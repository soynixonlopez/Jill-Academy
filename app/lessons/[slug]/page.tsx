import { notFound } from 'next/navigation'
import { MDXRemote } from 'next-mdx-remote/rsc'
import { mdxComponents } from '@/lib/mdx'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { ArrowLeft, ArrowRight, CheckCircle } from 'lucide-react'
import Link from 'next/link'
import fs from 'fs'
import path from 'path'

const lessons = {
  'html-basics': {
    title: 'Introducción a HTML',
    course: 'Desarrollo Web',
    duration: '45 min',
    nextLesson: 'html-structure',
    prevLesson: null
  },
  'html-structure': {
    title: 'Estructura de documentos HTML',
    course: 'Desarrollo Web',
    duration: '30 min',
    nextLesson: 'html-forms',
    prevLesson: 'html-basics'
  },
  'html-forms': {
    title: 'Formularios y elementos HTML',
    course: 'Desarrollo Web',
    duration: '40 min',
    nextLesson: 'css-basics',
    prevLesson: 'html-structure'
  },
  'css-basics': {
    title: 'Fundamentos de CSS',
    course: 'Desarrollo Web',
    duration: '50 min',
    nextLesson: 'css-layout',
    prevLesson: 'html-forms'
  },
  'css-layout': {
    title: 'Layout y posicionamiento',
    course: 'Desarrollo Web',
    duration: '55 min',
    nextLesson: 'css-responsive',
    prevLesson: 'css-basics'
  },
  'css-responsive': {
    title: 'Responsive Design',
    course: 'Desarrollo Web',
    duration: '60 min',
    nextLesson: 'js-basics',
    prevLesson: 'css-layout'
  },
  'js-basics': {
    title: 'JavaScript básico',
    course: 'Desarrollo Web',
    duration: '45 min',
    nextLesson: 'js-dom',
    prevLesson: 'css-responsive'
  },
  'js-dom': {
    title: 'DOM y eventos',
    course: 'Desarrollo Web',
    duration: '50 min',
    nextLesson: 'project-personal',
    prevLesson: 'js-basics'
  },
  'project-personal': {
    title: 'Proyecto: Página personal',
    course: 'Desarrollo Web',
    duration: '90 min',
    nextLesson: null,
    prevLesson: 'js-dom'
  },
  'python-intro': {
    title: 'Introducción a Python',
    course: 'Python para Principiantes',
    duration: '30 min',
    nextLesson: 'python-variables',
    prevLesson: null
  },
  'python-variables': {
    title: 'Variables y tipos de datos',
    course: 'Python para Principiantes',
    duration: '40 min',
    nextLesson: 'python-operators',
    prevLesson: 'python-intro'
  },
  'python-operators': {
    title: 'Operadores y expresiones',
    course: 'Python para Principiantes',
    duration: '35 min',
    nextLesson: 'python-control',
    prevLesson: 'python-variables'
  },
  'python-control': {
    title: 'Estructuras de control',
    course: 'Python para Principiantes',
    duration: '45 min',
    nextLesson: 'python-functions',
    prevLesson: 'python-operators'
  },
  'python-functions': {
    title: 'Funciones',
    course: 'Python para Principiantes',
    duration: '50 min',
    nextLesson: 'python-data-structures',
    prevLesson: 'python-control'
  },
  'python-data-structures': {
    title: 'Listas y diccionarios',
    course: 'Python para Principiantes',
    duration: '55 min',
    nextLesson: 'python-loops',
    prevLesson: 'python-functions'
  },
  'python-loops': {
    title: 'Bucles y iteraciones',
    course: 'Python para Principiantes',
    duration: '40 min',
    nextLesson: 'python-errors',
    prevLesson: 'python-data-structures'
  },
  'python-errors': {
    title: 'Manejo de errores',
    course: 'Python para Principiantes',
    duration: '35 min',
    nextLesson: 'project-calculator',
    prevLesson: 'python-loops'
  },
  'project-calculator': {
    title: 'Proyecto: Calculadora',
    course: 'Python para Principiantes',
    duration: '75 min',
    nextLesson: null,
    prevLesson: 'python-errors'
  }
}

interface LessonPageProps {
  params: {
    slug: string
  }
}

export default async function LessonPage({ params }: LessonPageProps) {
  const lesson = lessons[params.slug as keyof typeof lessons]

  if (!lesson) {
    notFound()
  }

  // Try to read the MDX file
  let mdxContent = ''
  try {
    const filePath = path.join(process.cwd(), 'content', 'lessons', `${params.slug}.mdx`)
    mdxContent = fs.readFileSync(filePath, 'utf8')
  } catch (error) {
    // If file doesn't exist, create a default content
    mdxContent = `# ${lesson.title}

Esta es una lección de ejemplo. El contenido real se cargaría desde el archivo MDX correspondiente.

## Introducción

Bienvenido a esta lección sobre ${lesson.title}.

## Contenido Principal

Aquí iría el contenido educativo de la lección.

## Ejercicio Práctico

<CodePlayground />

## Pregunta de Repaso

<Quiz 
  question="¿Cuál es la respuesta correcta?"
  options={["Opción A", "Opción B", "Opción C", "Opción D"]}
  correct={0}
  explanation="Esta es la explicación de por qué esta es la respuesta correcta."
/>

## Conclusión

¡Has completado esta lección! Continúa con la siguiente para seguir aprendiendo.
`
  }

  return (
    <div className="max-w-4xl mx-auto">
      {/* Lesson Header */}
      <div className="mb-6">
        <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
          <Link href="/courses" className="hover:text-blue-600">
            {lesson.course}
          </Link>
          <span>/</span>
          <span>{lesson.title}</span>
        </div>
        <h1 className="text-3xl font-bold">{lesson.title}</h1>
        <p className="text-gray-600">Duración: {lesson.duration}</p>
      </div>

      {/* Lesson Content */}
      <Card className="mb-6">
        <CardContent className="p-8">
          <div className="prose prose-lg max-w-none">
            <MDXRemote 
              source={mdxContent} 
              components={mdxComponents}
            />
          </div>
        </CardContent>
      </Card>

      {/* Navigation */}
      <div className="flex justify-between items-center">
        <div>
          {lesson.prevLesson && (
            <Button asChild variant="outline">
              <Link href={`/lessons/${lesson.prevLesson}`} className="flex items-center gap-2">
                <ArrowLeft className="h-4 w-4" />
                Lección Anterior
              </Link>
            </Button>
          )}
        </div>
        
        <div className="flex items-center gap-4">
          <Button className="flex items-center gap-2">
            <CheckCircle className="h-4 w-4" />
            Marcar como Completada
          </Button>
          
          {lesson.nextLesson && (
            <Button asChild>
              <Link href={`/lessons/${lesson.nextLesson}`} className="flex items-center gap-2">
                Siguiente Lección
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}
