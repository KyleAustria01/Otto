'use client'

import React, { useState } from 'react'

type Problem = {
  id: string
  problem_text: string
  final_answer: number
}

type Submission = {
  id: string
  isCorrect: boolean
}

export default function MathProblemGenerator() {
  const [problem, setProblem] = useState<Problem | null>(null)
  const [userAnswer, setUserAnswer] = useState('')
  const [submission, setSubmission] = useState<Submission | null>(null)
  const [feedback, setFeedback] = useState('')
  const [loading, setLoading] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [numberOfQuestions, setNumberOfQuestions] = useState(1)
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [allProblems, setAllProblems] = useState<Problem[]>([])

  const generateProblems = async () => {
    setLoading(true)
    setSubmission(null)
    setFeedback('')
    setUserAnswer('')
    setCurrentQuestionIndex(0)
    
    try {
      const problems: Problem[] = []
      
      for (let i = 0; i < numberOfQuestions; i++) {
        const response = await fetch('/api/generate-problem', {
          method: 'POST',
        })
        
        if (!response.ok) throw new Error('Failed to generate problem')
        
        const data = await response.json()
        problems.push(data)
      }
      
      setAllProblems(problems)
      setProblem(problems[0])
    } catch (error) {
      console.error('Error:', error)
      alert('Failed to generate problems. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const submitAnswer = async () => {
    if (!problem || !userAnswer.trim()) return
    
    setSubmitting(true)
    
    try {
      const submitResponse = await fetch('/api/submit-answer', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sessionId: problem.id,
          userAnswer: userAnswer.trim(),
          correctAnswer: problem.final_answer,
        }),
      })
      
      if (!submitResponse.ok) throw new Error('Failed to submit answer')
      
      const submitData = await submitResponse.json()
      setSubmission(submitData)
      
      const feedbackResponse = await fetch('/api/generate-feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          problemText: problem.problem_text,
          correctAnswer: problem.final_answer,
          userAnswer: userAnswer.trim(),
          isCorrect: submitData.isCorrect,
        }),
      })
      
      if (!feedbackResponse.ok) throw new Error('Failed to generate feedback')
      
      const feedbackData = await feedbackResponse.json()
      setFeedback(feedbackData.feedback)
      
      await fetch(`/api/update-feedback`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          submissionId: submitData.id,
          feedback: feedbackData.feedback,
        }),
      })
    } catch (error) {
      console.error('Error:', error)
      alert('Failed to submit answer. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  const nextQuestion = () => {
    if (currentQuestionIndex < allProblems.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1)
      setProblem(allProblems[currentQuestionIndex + 1])
      setUserAnswer('')
      setSubmission(null)
      setFeedback('')
    } else {
      setAllProblems([])
      setProblem(null)
      setCurrentQuestionIndex(0)
    }
  }

  return (
    <div className="max-w-3xl mx-auto">
    <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
      {!problem ? (
        <div className="p-8 md:p-12">
          <div className="text-center mb-10">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
            
            </div>
            <h1 className="text-4xl font-bold text-gray-900 mb-3">
              AI Math Problem Generator
            </h1>
            <p className="text-lg text-gray-600">
              Practice Primary 5 Singapore Math with AI-generated problems
            </p>
          </div>

          <div className="space-y-6">
            <div>
              <label htmlFor="numQuestions" className="block text-sm font-semibold text-gray-700 mb-3">
                Number of questions:
              </label>
              <select
                id="numQuestions"
                value={numberOfQuestions}
                onChange={(e) => setNumberOfQuestions(Number(e.target.value))}
                className="w-full px-4 py-3.5 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white text-gray-900 text-lg transition-all"
              >
                <option value={1}>1 question</option>
                <option value={2}>2 questions</option>
                <option value={3}>3 questions</option>
                <option value={5}>5 questions</option>
                <option value={10}>10 questions</option>
              </select>
            </div>

            <button
              onClick={generateProblems}
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 disabled:cursor-not-allowed text-white font-semibold py-4 px-6 rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
            >
              {loading ? (
                <span className="flex items-center justify-center">
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Generating...
                </span>
              ) : (
                'Generate Questions'
              )}
            </button>
          </div>
        </div>
      ) : (
        <div>
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-6 md:p-8 text-white">
            <h1 className="text-3xl font-bold mb-2">
              AI Math Problem Generator
            </h1>
            <p className="text-blue-100">
              Practice Primary 5 Singapore Math with AI-generated problems
            </p>
            {allProblems.length > 1 && (
              <div className="mt-4 inline-block bg-white/20 backdrop-blur-sm px-4 py-2 rounded-lg">
                <span className="font-semibold">Question {currentQuestionIndex + 1}</span> of {allProblems.length}
              </div>
            )}
          </div>

          <div className="p-8 md:p-12 space-y-8">
            <div className="bg-gray-50 p-6 rounded-xl border-2 border-gray-200">
              <h2 className="text-sm font-bold text-gray-500 uppercase tracking-wide mb-3">Problem:</h2>
              <p className="text-xl text-gray-900 leading-relaxed">
                {problem.problem_text}
              </p>
            </div>

            {!submission ? (
              <div className="space-y-6">
                <div>
                  <label htmlFor="answer" className="block text-sm font-semibold text-gray-700 mb-3">
                    Your answer:
                  </label>
                  <input
                    id="answer"
                    type="text"
                    value={userAnswer}
                    onChange={(e) => setUserAnswer(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && submitAnswer()}
                    placeholder="Enter your answer here"
                    className="w-full px-5 py-4 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-900 text-lg transition-all"
                    disabled={submitting}
                    autoFocus
                  />
                </div>
                
                <button
                  onClick={submitAnswer}
                  disabled={submitting || !userAnswer.trim()}
                  className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white font-semibold py-4 px-8 rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                >
                  {submitting ? (
                    <span className="flex items-center justify-center">
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Submitting...
                    </span>
                  ) : (
                    'Submit Answer'
                  )}
                </button>
              </div>
            ) : (
              <div className="space-y-6">
                <div className={`p-6 rounded-xl border-2 ${
                  submission.isCorrect 
                    ? 'bg-green-50 border-green-300' 
                    : 'bg-red-50 border-red-300'
                }`}>
                  <div className="flex items-start">
                    <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${
                      submission.isCorrect ? 'bg-green-100' : 'bg-red-100'
                    }`}>
                      {submission.isCorrect ? (
                        <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      ) : (
                        <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      )}
                    </div>
                    <div className="ml-4 flex-1">
                      <p className={`font-bold text-lg mb-3 ${
                        submission.isCorrect ? 'text-green-800' : 'text-red-800'
                      }`}>
                        {submission.isCorrect ? 'Correct!' : 'Incorrect'}
                      </p>
                      <p className="text-gray-700 mb-2">
                        <span className="font-semibold">Your answer:</span> {userAnswer}
                      </p>
                      {!submission.isCorrect && (
                        <p className="text-gray-700">
                          <span className="font-semibold">Correct answer:</span> {problem.final_answer}
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                {feedback && (
                  <div className="bg-blue-50 p-6 rounded-xl border-2 border-blue-200">
                    <div className="flex items-start">
                      <div className="flex-shrink-0 w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                        <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </div>
                      <div className="ml-4 flex-1">
                        <p className="font-bold text-blue-900 mb-2">Feedback:</p>
                        <p className="text-gray-700 leading-relaxed">{feedback}</p>
                      </div>
                    </div>
                  </div>
                )}

                <button
                  onClick={nextQuestion}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 px-8 rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                >
                  {currentQuestionIndex < allProblems.length - 1 ? 'Next Question →' : 'Start Over'}
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  </div>
  )
}