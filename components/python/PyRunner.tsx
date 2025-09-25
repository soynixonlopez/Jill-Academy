'use client'

import { Task } from '@/components/lesson/Task'

interface PyRunnerProps {
  initialCode?: string
  title?: string
  taskDescription?: string
  difficulty?: 'Fácil' | 'Intermedio' | 'Difícil'
  estimatedTime?: string
}

export function PyRunner({ 
  initialCode = '# Escribe tu código Python aquí\nprint("¡Hola Mundo!")',
  title = "Tarea de Python",
  taskDescription = "Ejecuta el código y experimenta con él.",
  difficulty = 'Fácil',
  estimatedTime = '10-15 min'
}: PyRunnerProps) {
  return (
    <Task
      title={title}
      description={taskDescription}
      language="python"
      initialCode={initialCode}
      difficulty={difficulty}
      estimatedTime={estimatedTime}
    />
  )
}