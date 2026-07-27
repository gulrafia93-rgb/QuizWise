import { supabase } from '../supabase'

export async function saveQuizAttempt({ userId, topic, score, totalQuestions, difficultyReached }) {
  const { data, error } = await supabase
    .from('quiz_attempts')
    .insert({
      user_id: userId,
      topic,
      score,
      total_questions: totalQuestions,
      difficulty_reached: difficultyReached,
    })
    .select()
    .single()

  if (error) throw error
  return data
}

export async function getQuizAttempts(userId) {
  const { data, error } = await supabase
    .from('quiz_attempts')
    .select('*')
    .eq('user_id', userId)
    .order('completed_at', { ascending: false })

  if (error) throw error
  return data
}