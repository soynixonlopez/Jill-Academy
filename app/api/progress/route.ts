import { NextRequest, NextResponse } from 'next/server'
import { createServerClient } from '@/lib/supabaseClient'
import { z } from 'zod'

const progressSchema = z.object({
  lessonId: z.string(),
  completed: z.boolean(),
  timeSpent: z.number().optional(),
  lastPosition: z.number().optional()
})

export async function GET(request: NextRequest) {
  try {
    const supabase = createServerClient()
    const { searchParams } = new URL(request.url)
    const userId = searchParams.get('userId')
    const lessonId = searchParams.get('lessonId')

    if (!userId) {
      return NextResponse.json({ error: 'User ID is required' }, { status: 400 })
    }

    let query = supabase
      .from('user_progress')
      .select('*')
      .eq('user_id', userId)

    if (lessonId) {
      query = query.eq('lesson_id', lessonId)
    }

    const { data, error } = await query

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    return NextResponse.json({ progress: data })
  } catch (error) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const validatedData = progressSchema.parse(body)
    const supabase = createServerClient()

    const { data, error } = await supabase
      .from('user_progress')
      .upsert({
        user_id: body.userId,
        lesson_id: validatedData.lessonId,
        completed: validatedData.completed,
        time_spent: validatedData.timeSpent || 0,
        last_position: validatedData.lastPosition || 0,
        updated_at: new Date().toISOString()
      })
      .select()

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    return NextResponse.json({ progress: data[0] })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: 'Invalid data', details: error.errors }, { status: 400 })
    }
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
