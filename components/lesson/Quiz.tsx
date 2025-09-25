'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { CheckCircle2, XCircle, RotateCcw, Award } from 'lucide-react'
import { useAuth } from '@/app/providers'
import { createClient } from '@/lib/supabaseClient'

interface QuizProps {
  question: string
  options: string[]
  correct: number
  explanation?: string
  points?: number
  lessonSlug?: string
}

export function Quiz({
  question,
  options,
  correct,
  explanation,
  points = 10,
  lessonSlug
}: QuizProps) {
  const { user } = useAuth()
  const supabase = createClient()
  const [selected, setSelected] = useState<number | null>(null)
  const [submitted, setSubmitted] = useState(false)
  const [isCorrect, setIsCorrect] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async () => {
    if (selected === null) return

    setLoading(true)
    setError(null)

    try {
      const correctAnswer = selected === correct
      setIsCorrect(correctAnswer)
      setSubmitted(true)

      // Guardar resultado en la base de datos si el usuario está logueado
      if (user && lessonSlug) {
        const { error: dbError } = await supabase
          .from('quiz_results')
          .insert({
            user_id: user.id,
            lesson_slug: lessonSlug,
            question: question,
            selected_answer: selected,
            correct_answer: correct,
            is_correct: correctAnswer,
            points_earned: correctAnswer ? points : 0,
            submitted_at: new Date().toISOString()
          })

        if (dbError) {
          console.error('Error saving quiz result:', dbError)
          setError('Error al guardar el resultado del quiz.')
        }

        // Si es correcto, otorgar logro
        if (correctAnswer) {
          await supabase
            .from('achievements')
            .insert({
              user_id: user.id,
              type: 'quiz_correct',
              title: '¡Respuesta Correcta!',
              description: `Respondiste correctamente: ${question}`,
              points: points,
              metadata: {
                lesson_slug: lessonSlug,
                question: question
              }
            })
        }
      }
    } catch (err) {
      console.error('Unexpected error:', err)
      setError('Ocurrió un error inesperado.')
    } finally {
      setLoading(false)
    }
  }

  const handleReset = () => {
    setSelected(null)
    setSubmitted(false)
    setIsCorrect(false)
    setError(null)
  }

  const getOptionStyle = (index: number) => {
    if (!submitted) {
      return selected === index
        ? 'bg-blue-100 border-blue-500 text-blue-900'
        : 'hover:bg-gray-50'
    }

    if (index === correct) {
      return 'bg-green-100 border-green-500 text-green-900'
    }

    if (index === selected && !isCorrect) {
      return 'bg-red-100 border-red-500 text-red-900'
    }

    return 'bg-gray-50'
  }

  const getOptionIcon = (index: number) => {
    if (!submitted) return null

    if (index === correct) {
      return <CheckCircle2 className="h-5 w-5 text-green-600" />
    }

    if (index === selected && !isCorrect) {
      return <XCircle className="h-5 w-5 text-red-600" />
    }

    return null
  }

  return (
    <Card className="my-6 border-2">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Award className="h-6 w-6 text-yellow-600" />
          Quiz - {points} puntos
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="text-lg font-medium text-gray-900">
          {question}
        </div>

        <div className="space-y-2">
          {options.map((option, index) => (
            <button
              key={index}
              onClick={() => !submitted && setSelected(index)}
              disabled={submitted}
              className={`w-full p-4 text-left border-2 rounded-lg transition-colors flex items-center justify-between ${
                getOptionStyle(index)
              } ${submitted ? 'cursor-default' : 'cursor-pointer'}`}
            >
              <span className="flex-1">{option}</span>
              {getOptionIcon(index)}
            </button>
          ))}
        </div>

        {!submitted && (
          <div className="flex justify-between items-center">
            <p className="text-sm text-gray-600">
              Selecciona una respuesta y haz clic en "Enviar"
            </p>
            <Button 
              onClick={handleSubmit}
              disabled={selected === null || loading}
              className="flex items-center gap-2"
            >
              {loading ? 'Enviando...' : 'Enviar Respuesta'}
            </Button>
          </div>
        )}

        {submitted && (
          <div className="space-y-4">
            <div className={`p-4 rounded-lg flex items-center gap-3 ${
              isCorrect 
                ? 'bg-green-50 border border-green-200' 
                : 'bg-red-50 border border-red-200'
            }`}>
              {isCorrect ? (
                <CheckCircle2 className="h-6 w-6 text-green-600" />
              ) : (
                <XCircle className="h-6 w-6 text-red-600" />
              )}
              <div>
                <p className={`font-medium ${
                  isCorrect ? 'text-green-900' : 'text-red-900'
                }`}>
                  {isCorrect ? '¡Correcto!' : 'Incorrecto'}
                </p>
                <p className={`text-sm ${
                  isCorrect ? 'text-green-700' : 'text-red-700'
                }`}>
                  {isCorrect 
                    ? `¡Ganaste ${points} puntos!` 
                    : `La respuesta correcta era: ${options[correct]}`
                  }
                </p>
              </div>
            </div>

            {explanation && (
              <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <h4 className="font-medium text-blue-900 mb-2">Explicación:</h4>
                <p className="text-blue-800">{explanation}</p>
              </div>
            )}

            <div className="flex justify-between items-center">
              <Button 
                onClick={handleReset}
                variant="outline"
                className="flex items-center gap-2"
              >
                <RotateCcw className="h-4 w-4" />
                Intentar de Nuevo
              </Button>
              {isCorrect && user && (
                <div className="flex items-center gap-2 text-green-600">
                  <Award className="h-5 w-5" />
                  <span className="text-sm font-medium">+{points} puntos ganados</span>
                </div>
              )}
            </div>
          </div>
        )}

        {error && (
          <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-red-700 text-sm">{error}</p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}