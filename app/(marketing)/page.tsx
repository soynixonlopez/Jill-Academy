import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { BookOpen, Code, Users, Trophy } from 'lucide-react'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16 text-center">
        <h1 className="text-5xl font-bold text-gray-900 mb-6">
          Bienvenido a <span className="text-blue-600">Jill Academy</span>
        </h1>
        <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          Aprende programación de manera interactiva y divertida. 
          Ejecuta código en tiempo real y avanza a tu propio ritmo.
        </p>
        <div className="flex gap-4 justify-center">
          <Button asChild size="lg" className="text-lg px-8">
            <Link href="/dashboard">Comenzar Ahora</Link>
          </Button>
          <Button asChild variant="outline" size="lg" className="text-lg px-8">
            <Link href="/courses">Ver Cursos</Link>
          </Button>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center mb-12">¿Por qué elegir Jill Academy?</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card>
            <CardHeader>
              <BookOpen className="h-8 w-8 text-blue-600 mb-2" />
              <CardTitle>Lecciones Interactivas</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Contenido educativo en MDX con componentes interactivos y ejercicios prácticos.
              </CardDescription>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <Code className="h-8 w-8 text-green-600 mb-2" />
              <CardTitle>Ejecución de Código</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Ejecuta HTML, CSS, JavaScript y Python directamente en tu navegador de forma segura.
              </CardDescription>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <Users className="h-8 w-8 text-purple-600 mb-2" />
              <CardTitle>Progreso Personalizado</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Tu progreso se guarda automáticamente y puedes continuar desde donde lo dejaste.
              </CardDescription>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <Trophy className="h-8 w-8 text-yellow-600 mb-2" />
              <CardTitle>Gamificación</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Completa lecciones, resuelve ejercicios y desbloquea logros mientras aprendes.
              </CardDescription>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-blue-600 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">¿Listo para empezar?</h2>
          <p className="text-xl mb-8 opacity-90">
            Únete a miles de estudiantes que ya están aprendiendo programación con nosotros.
          </p>
          <Button asChild size="lg" variant="secondary" className="text-lg px-8">
            <Link href="/dashboard">Comenzar Gratis</Link>
          </Button>
        </div>
      </section>
    </div>
  )
}
