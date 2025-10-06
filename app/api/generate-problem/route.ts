import { NextResponse } from 'next/server'
import { GoogleGenerativeAI } from '@google/generative-ai'
import { supabase } from '../../../lib/supabase'

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY!)

export async function POST() {
  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash-lite' })

    const prompt = `Generate a math word problem suitable for a Primary 5 student (10-11 years old) based on the Singapore Math curriculum.

The problem should focus on one of these topics appropriate for Primary 5:
- Fractions (adding, subtracting, multiplying mixed numbers)
- Decimals (operations up to 3 decimal places)
- Percentage (finding percentage of a whole, discount, GST)
- Rate (finding rate, total amount, or number of units)
- Area of triangles or composite figures
- Volume of cube and cuboid
- Ratio (simple ratios, dividing quantities in given ratios)

Requirements:
- The problem should be a real-world scenario that a 10-11 year old can relate to
- Include specific numbers and context
- The answer should be a single numerical value (can be decimal or fraction)
- Make it engaging and age-appropriate

Return ONLY a valid JSON object with this exact format:
{
  "problem_text": "The complete word problem here",
  "final_answer": 42.5
}

Do not include any markdown formatting, code blocks, or additional text. Just the raw JSON object.`

    const result = await model.generateContent(prompt)
    const response = result.response.text()
    
    // Clean the response - remove markdown code blocks if present
    let cleanedResponse = response.trim()
    if (cleanedResponse.startsWith('```json')) {
      cleanedResponse = cleanedResponse.replace(/```json\n?/g, '').replace(/```\n?/g, '')
    } else if (cleanedResponse.startsWith('```')) {
      cleanedResponse = cleanedResponse.replace(/```\n?/g, '')
    }
    
    const problemData = JSON.parse(cleanedResponse)

    // Save to database
    const { data, error } = await supabase
      .from('math_problem_sessions')
      .insert({
        problem_text: problemData.problem_text,
        final_answer: problemData.final_answer,
      })
      .select()
      .single()

    if (error) {
      console.error('Supabase error:', error)
      throw error
    }

    return NextResponse.json(data)
  } catch (error) {
    console.error('Error generating problem:', error)
    return NextResponse.json(
      { error: 'Failed to generate problem' },
      { status: 500 }
    )
  }
}