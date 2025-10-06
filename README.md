# Math Problem Generator - AI-Powered Learning Tool

## Overview

An AI-powered math problem generator that creates personalized Primary 5 Singapore Math word problems, provides instant feedback, and tracks student progress. Built with Next.js, Supabase, and Anthropic's Claude AI.

## Live Demo

**Live Deployment**: https://otto-delta.vercel.app/

**GitHub Repository**: https://github.com/KyleAustria01/Otto.git

## Supabase Configuration for Testing

```
SUPABASE_URL: https://rnqyitbmtbjlbnvyfmwj.supabase.co

SUPABASE_ANON_KEY: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJucXlpdGJtdGJqbGJudnlmbXdqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTk3MTYyMTAsImV4cCI6MjA3NTI5MjIxMH0.yMaUT-QIIFu95JBCdpqZOpcuBOqo7apFFrRXFGZtTO8

GOOGLE_API_KEY=AIzaSyDW5WZjW02R1weoXMJhx4HyPVrqIncMU-o
```

## Tech Stack

- **Frontend Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Database**: Supabase (PostgreSQL)
- **AI Integration**: Google Gemini 2.0 Flash Lite

## Features

✅ AI-generated Primary 5 level math word problems  
✅ Multiple question sets (1, 2, 3, 5, or 10 questions)  
✅ Instant answer validation  
✅ Personalized AI-generated feedback  
✅ Progress tracking through multiple questions  
✅ Clean, responsive UI with gradient design  
✅ Real-time problem and submission storage in Supabase  

## Setup Instructions

### 1. Clone the Repository

```bash
git clone https://github.com/KyleAustria01/Otto.git
cd math-problem-generator
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Set Up Supabase

1. Create a free account at [https://supabase.com](https://supabase.com)
2. Create a new project
3. Go to SQL Editor and run the `database.sql` script to create tables
4. Get your Project URL and Anon Key from Settings → API

### 4. Get Google API Key

1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Create a new API key for Gemini 2.0 Flash Lite

### 5. Configure Environment Variables

Create a `.env.local` file in the root directory:

```env
NEXT_PUBLIC_SUPABASE_URL=https://rnqyitbmtbjlbnvyfmwj.supabase.co

NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJucXlpdGJtdGJqbGJudnlmbXdqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTk3MTYyMTAsImV4cCI6MjA3NTI5MjIxMH0.yMaUT-QIIFu95JBCdpqZOpcuBOqo7apFFrRXFGZtTO8

GOOGLE_API_KEY=AIzaSyDW5WZjW02R1weoXMJhx4HyPVrqIncMU-o
```

### 6. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## API Routes

### POST /api/generate-problem
Generates a new math problem using Google Gemini 2.0 Flash Lite.

**Response:**
```json
{
  "id": "uuid",
  "problem_text": "John has 36 marbles...",
  "final_answer": 27
}
```

### POST /api/submit-answer
Submits user's answer and checks correctness.

**Request:**
```json
{
  "sessionId": "uuid",
  "userAnswer": "27",
  "correctAnswer": 27
}
```

**Response:**
```json
{
  "id": "uuid",
  "isCorrect": true
}
```

### POST /api/generate-feedback
Generates personalized feedback using Google Gemini.

**Request:**
```json
{
  "problemText": "John has 36 marbles...",
  "correctAnswer": 27,
  "userAnswer": "27",
  "isCorrect": true
}
```

**Response:**
```json
{
  "feedback": "Excellent work! You correctly calculated..."
}
```

### POST /api/update-feedback
Updates submission record with generated feedback.

## Database Schema

### `math_problem_sessions`
```sql
- id (uuid, primary key)
- created_at (timestamp)
- problem_text (text)
- correct_answer (numeric)
```

### `math_problem_submissions`
```sql
- id (uuid, primary key)
- session_id (uuid, foreign key)
- user_answer (numeric)
- is_correct (boolean)
- feedback_text (text)
```

## Implementation Notes

### Design Decisions

1. **Google Gemini 2.0 Flash Lite**: Chose Gemini Flash Lite for fast, cost-effective AI generation with excellent mathematical problem-solving capabilities and structured JSON output.

2. **Multi-question sessions**: Implemented batch problem generation to allow students to practice multiple problems in one session, improving learning flow.

3. **Separate API routes**: Split functionality into discrete endpoints (generate, submit, feedback, update) for better modularity and easier testing.

4. **Client-side state management**: Used React hooks to manage problem state, submissions, and navigation between questions without page reloads.

5. **Tailwind CSS with Magic UI**: Implemented modern gradient design using Magic Pattern (free) for the background, with responsive layout, smooth animations, and clear visual feedback for correct/incorrect answers.

### Challenges Faced

1. **Tailwind Configuration**: Resolved issues with Tailwind not loading by converting config from TypeScript to JavaScript format and clearing Next.js build cache.

2. **API Integration**: Structured Gemini API calls to return consistent JSON format for problem generation and feedback, ensuring reliable parsing.

3. **Database Flow**: Designed efficient database schema with proper foreign key relationships between sessions and submissions.

### Features I'm Proud Of

1. **Intelligent Feedback**: Gemini provides contextual, educational feedback that explains why answers are correct or incorrect with detailed explanations.

2. **Progress Tracking**: Clear visual indicators show users which question they're on and how many remain.

3. **Smooth UX**: Loading states with spinning animations, keyboard support (Enter to submit), and error handling create a polished user experience.

4. **Magic Pattern UI**: Modern, appealing gradient design using Magic Pattern free tool with blue/indigo gradients and smooth rounded components.

## Deployment to Vercel

1. Push your code to GitHub
2. Go to [Vercel](https://vercel.com) and import your repository
3. Add environment variables:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `GOOGLE_API_KEY`
4. Deploy

## Additional Features Implemented

✅ Multiple question batches (1-10 questions)  
✅ Question progress indicator  
✅ Loading states with spinners  
✅ Keyboard support (Enter to submit)  
✅ Auto-focus on input fields  
✅ Gradient UI design  
✅ Mobile-responsive layout  

## Future Enhancements

- [ ] Difficulty levels (Easy/Medium/Hard)
- [ ] Problem history dashboard
- [ ] Score tracking and analytics
- [ ] Different problem categories (fractions, geometry, etc.)
- [ ] Hints system
- [ ] Step-by-step solution explanations
- [ ] User authentication
- [ ] Problem bookmarking

## License

MIT

---

Built with ❤️ for Primary 5 students learning Singapore Math# Otto
