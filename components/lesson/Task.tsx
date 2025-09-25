'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ExternalLink, CheckCircle, Circle, Code, Target } from 'lucide-react'

interface TaskProps {
  title: string
  description: string
  language: 'python' | 'html' | 'javascript'
  initialCode: string
  difficulty?: 'Fácil' | 'Intermedio' | 'Difícil'
  estimatedTime?: string
}

export function Task({
  title,
  description,
  language,
  initialCode,
  difficulty = 'Fácil',
  estimatedTime = '10-15 min'
}: TaskProps) {
  const [isCompleted, setIsCompleted] = useState(false)

  const getLanguageInfo = () => {
    switch (language) {
      case 'python':
        return {
          name: 'Python',
          icon: '🐍',
          compiler: 'SoloLearn Playground',
          url: 'https://code.sololearn.com/',
          color: 'bg-yellow-50 border-yellow-200'
        }
      case 'html':
        return {
          name: 'HTML/CSS/JS',
          icon: '🌐',
          compiler: 'CodePen',
          url: 'https://codepen.io/pen/',
          color: 'bg-blue-50 border-blue-200'
        }
      case 'javascript':
        return {
          name: 'JavaScript',
          icon: '⚡',
          compiler: 'CodePen',
          url: 'https://codepen.io/pen/',
          color: 'bg-purple-50 border-purple-200'
        }
    }
  }

  const langInfo = getLanguageInfo()

  const handleOpenCompiler = () => {
    let url = langInfo.url
    
    if (language === 'python') {
      // Para SoloLearn, pasar el código como parámetro
      const encodedCode = encodeURIComponent(initialCode)
      url = `${langInfo.url}?code=${encodedCode}`
    } else if (language === 'html') {
      // Para CodePen, usar template
      url = `${langInfo.url}?template=html`
    }
    
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  const handleMarkCompleted = () => {
    setIsCompleted(!isCompleted)
  }

  return (
    <div className="my-8">
      <Card className={`${langInfo.color} ${isCompleted ? 'ring-2 ring-green-500' : ''}`}>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <span className="text-2xl">{langInfo.icon}</span>
            {title}
            {isCompleted && (
              <CheckCircle className="h-6 w-6 text-green-600" />
            )}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Información de la tarea */}
          <div className="bg-white p-4 rounded-lg border">
            <div className="flex items-center gap-2 mb-2">
              <Target className="h-4 w-4 text-blue-600" />
              <span className="font-medium">Descripción de la tarea:</span>
            </div>
            <p className="text-gray-700">{description}</p>
          </div>

          {/* Código inicial */}
          <div className="bg-white p-4 rounded-lg border">
            <div className="flex items-center gap-2 mb-2">
              <Code className="h-4 w-4 text-gray-600" />
              <span className="font-medium">Código inicial:</span>
            </div>
            <pre className="text-sm bg-gray-100 p-3 rounded overflow-x-auto">
              <code>{initialCode}</code>
            </pre>
          </div>

          {/* Información del compilador */}
          <div className="bg-white p-4 rounded-lg border">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-medium">{langInfo.compiler}</h4>
                <p className="text-sm text-gray-600">
                  Dificultad: <span className="font-medium">{difficulty}</span> • 
                  Tiempo estimado: <span className="font-medium">{estimatedTime}</span>
                </p>
              </div>
              <div className="flex items-center gap-1 text-sm text-green-600">
                <CheckCircle className="h-4 w-4" />
                <span>Confiable</span>
              </div>
            </div>
          </div>

          {/* Botones de acción */}
          <div className="flex gap-3">
            <Button 
              onClick={handleOpenCompiler}
              className="flex-1 flex items-center gap-2"
              size="lg"
            >
              <ExternalLink className="h-4 w-4" />
              Abrir en {langInfo.compiler}
            </Button>
            
            <Button
              onClick={handleMarkCompleted}
              variant={isCompleted ? "default" : "outline"}
              className={`flex items-center gap-2 ${
                isCompleted 
                  ? 'bg-green-600 hover:bg-green-700' 
                  : 'hover:bg-green-50 hover:border-green-300'
              }`}
              size="lg"
            >
              {isCompleted ? (
                <CheckCircle className="h-4 w-4" />
              ) : (
                <Circle className="h-4 w-4" />
              )}
              {isCompleted ? '¡Completada!' : 'Marcar como hecho'}
            </Button>
          </div>

          {/* Estado de completado */}
          {isCompleted && (
            <div className="bg-green-100 border border-green-300 p-3 rounded-lg">
              <div className="flex items-center gap-2 text-green-800">
                <CheckCircle className="h-5 w-5" />
                <span className="font-medium">¡Excelente trabajo!</span>
              </div>
              <p className="text-sm text-green-700 mt-1">
                Has completado esta tarea. ¡Sigue así! 🎉
              </p>
            </div>
          )}

          {/* Instrucciones */}
          <div className="text-xs text-gray-500 bg-white p-3 rounded-lg border">
            <strong>Instrucciones:</strong>
            <ol className="mt-1 space-y-1 list-decimal list-inside">
              <li>Haz clic en "Abrir en {langInfo.compiler}"</li>
              <li>Se abrirá una nueva pestaña con el compilador</li>
              <li>Resuelve la tarea siguiendo la descripción</li>
              <li>Cuando termines, regresa aquí y marca como completada</li>
            </ol>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
