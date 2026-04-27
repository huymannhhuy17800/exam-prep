import generalQuestions from './quizes/questions.json'
import scienceQuestions from './quizes/science-questions.json'
import type { Quiz, Question } from '../interface/interfaces'


export const quizzes: Quiz[] = [
    {
        id: 'general',
        name: 'General Knowledge',
        description: 'Test your general knowledge with various topics',
        questions: generalQuestions.questions as Question[],
        color: 'from-blue-400 to-indigo-600',
        timer: 500
    },
    {
        id: 'science',
        name: 'Science Quiz',
        description: 'Challenge yourself with science questions',
        questions: scienceQuestions.questions as Question[],
        color: 'from-green-400 to-teal-600',
        timer: 360 // 6 minutes in seconds
    }
]

export default quizzes