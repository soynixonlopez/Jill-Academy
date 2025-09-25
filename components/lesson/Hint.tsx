'use client'

import { useState } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Lightbulb, ChevronDown, ChevronUp } from 'lucide-react'

interface HintProps {
  children: React.ReactNode
  title?: string
}

export function Hint({ children, title = "💡 Pista" }: HintProps) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <Card className="my-6 border-yellow-200 bg-yellow-50">
      <CardContent className="p-4">
        <Button
          variant="ghost"
          onClick={() => setIsOpen(!isOpen)}
          className="w-full justify-between p-0 h-auto font-medium text-yellow-800 hover:text-yellow-900"
        >
          <div className="flex items-center gap-2">
            <Lightbulb className="h-4 w-4" />
            <span>{title}</span>
          </div>
          {isOpen ? (
            <ChevronUp className="h-4 w-4" />
          ) : (
            <ChevronDown className="h-4 w-4" />
          )}
        </Button>
        
        {isOpen && (
          <div className="mt-3 text-yellow-800">
            {children}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
