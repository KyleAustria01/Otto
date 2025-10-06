-- Create math_problem_sessions table
CREATE TABLE math_problem_sessions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  problem_text TEXT NOT NULL,
  final_answer NUMERIC NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW())
);

-- Create math_problem_submissions table
CREATE TABLE math_problem_submissions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  session_id UUID REFERENCES math_problem_sessions(id) ON DELETE CASCADE,
  user_answer TEXT NOT NULL,
  is_correct BOOLEAN NOT NULL,
  feedback TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW())
);

-- Create indexes for better performance
CREATE INDEX idx_submissions_session_id ON math_problem_submissions(session_id);