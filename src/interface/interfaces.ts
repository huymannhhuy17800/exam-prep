export interface Question {
    id: number
    type: 'single' | 'multiple' | 'true-false'
    question: string
    options: {
        a: string
        b: string
        c: string
        d: string
    }
    correctAnswer: string[]
}

export interface Quiz {
    id: string
    name: string
    description: string
    questions: Question[]
    color: string
    timer: number
}

export interface UserAnswer {
    [questionId: number]: string[]
}

export interface ResultProps {
    score: number
    questions: Question[]
    onRestart: () => void
}
