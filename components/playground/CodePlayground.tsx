'use client'

import { Task } from '@/components/lesson/Task'

interface CodePlaygroundProps {
  html?: string
  css?: string
  js?: string
  title?: string
  taskDescription?: string
  difficulty?: 'Fácil' | 'Intermedio' | 'Difícil'
  estimatedTime?: string
}

export function CodePlayground({ 
  html = '<h1>Hola Mundo</h1>', 
  css = 'h1 { color: blue; }', 
  js = 'console.log("¡Hola desde JavaScript!");',
  title = "Tarea de HTML/CSS/JS",
  taskDescription = "Modifica el código y experimenta con él.",
  difficulty = 'Fácil',
  estimatedTime = '15-20 min'
}: CodePlaygroundProps) {
  
  const fullCode = `<!DOCTYPE html>
<html>
<head>
    <title>Mi Página Web</title>
    <style>
${css}
    </style>
</head>
<body>
${html}
    <script>
${js}
    </script>
</body>
</html>`

  return (
    <Task
      title={title}
      description={taskDescription}
      language="html"
      initialCode={fullCode}
      difficulty={difficulty}
      estimatedTime={estimatedTime}
    />
  )
}