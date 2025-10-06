import { NextResponse } from 'next/server'
import { supabase } from '../../../lib/supabase'

export async function POST(request: Request) {
  try {
    const { sessionId, userAnswer, correctAnswer } = await request.json()

    // Check if answer is correct (with tolerance for decimals)
    const userNum = parseFloat(userAnswer)
    const correctNum = parseFloat(correctAnswer)
    const isCorrect = Math.abs(userNum - correctNum) < 0.01

    // Save submission to database
    const { data, error } = await supabase
      .from('math_problem_submissions')
      .insert({
        session_id: sessionId,
        user_answer: userAnswer,
        is_correct: isCorrect,
      })
      .select()
      .single()

    if (error) {
      console.error('Supabase error:', error)
      throw error
    }

    return NextResponse.json({ ...data, isCorrect })
  } catch (error: any) {
    console.error('Error submitting answer:', error)
    return NextResponse.json(
      { error: 'Failed to submit answer', details: error.message },
      { status: 500 }
    )
  }
}