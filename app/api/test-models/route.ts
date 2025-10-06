import { NextResponse } from 'next/server'
import { GoogleGenerativeAI } from '@google/generative-ai'

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY!)

export async function GET() {
  const modelsToTry = [
    'gemini-2.0-flash-lite'
  ]
  
  const results = []
  
  for (const modelName of modelsToTry) {
    try {
      const model = genAI.getGenerativeModel({ model: modelName })
      const result = await model.generateContent('Say hello')
      results.push({ model: modelName, success: true, response: result.response.text() })
      break // Stop on first success
    } catch (error: any) {
      results.push({ model: modelName, success: false, error: error.message })
    }
  }
  
  return NextResponse.json({ results })
}