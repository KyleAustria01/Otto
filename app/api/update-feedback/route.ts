import { supabase } from '../../../lib/supabase'
import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  try {
    const { submissionId, feedback } = await request.json()

    const { error } = await supabase
      .from('math_problem_submissions')
      .update({ feedback })
      .eq('id', submissionId)

    if (error) {
      console.error('Supabase error:', error)
      throw error
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error updating feedback:', error)
    return NextResponse.json(
      { error: 'Failed to update feedback' },
      { status: 500 }
    )
  }
}