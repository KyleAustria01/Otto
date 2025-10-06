import { NextResponse } from 'next/server'
import { GoogleGenerativeAI } from '@google/generative-ai'

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY!)

export async function POST(request: Request) {
  try {
    const { problemText, correctAnswer, userAnswer, isCorrect } = await request.json()

    const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash-lite' })

    const prompt = `You are a supportive math tutor for a Primary 5 student (10-11 years old).

Problem: ${problemText}
Correct Answer: ${correctAnswer}
Student's Answer: ${userAnswer}
Result: ${isCorrect ? 'Correct' : 'Incorrect'}

Generate personalized, encouraging feedback for this student. 

If correct:
- Praise their work specifically
- Highlight what they did well
- Encourage them to try another problem

If incorrect:
- Be supportive and encouraging
- Gently explain where they might have gone wrong
- Provide a hint or guide them toward the right approach
- Do NOT give away the complete answer
- Encourage them to try again

Keep the feedback:
- Age-appropriate and friendly
- 2-3 sentences maximum
- Positive and constructive
- Focused on learning, not just the answer

Return only the feedback text, no formatting or extra content.`

    const result = await model.generateContent(prompt)
    const feedback = result.response.text()

    return NextResponse.json({ feedback: feedback.trim() })
  } catch (error) {
    console.error('Error generating feedback:', error)
    return NextResponse.json(
      { error: 'Failed to generate feedback' },
      { status: 500 }
    )
  }
}