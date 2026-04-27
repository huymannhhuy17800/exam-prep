import React, { useState } from 'react'
import type { Question } from '../interface/interfaces'
import QuizBoard from './QuizBoard'
import { quizzes } from '../resources/list-quizes'
import Breadcrumbs from './BreadCrumbs'

const SelectQuizesBoard = () => {
    const [selectedQuiz, setSelectedQuiz] = useState<Question[] | null>(null)
    const [selectedTimer, setSelectedTimer] = useState<number>(0)

    const handleOnBack = () => {
        setSelectedQuiz(null)
        setSelectedTimer(0)
    }

    if (selectedQuiz) {
        return <QuizBoard questions={selectedQuiz} onBack={handleOnBack} timer={selectedTimer} />
    }

    return (
        <div className="min-h-screen bg-linear-to-br from-purple-50 to-blue-100 p-4 md:p-8">
            <div className="max-w-6xl mx-auto">
                {/* Header */}
                <div className="text-center mb-8">
                    <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">Quiz Practice</h1>
                    <p className="text-xl text-gray-600">Select a quiz to get started</p>
                    <Breadcrumbs />
                </div>

                {/* Quiz Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                    {quizzes.map((quiz) => (
                        <QuizCard
                            key={quiz.id}
                            quiz={quiz}
                            onSelect={() => {
                                setSelectedQuiz(quiz.questions)
                                setSelectedTimer(quiz.timer)
                            }} />
                    ))}
                </div>

                {/* Footer */}
                <div className="text-center text-gray-600">
                    <p className="text-sm">Choose a quiz above to begin testing your knowledge</p>
                </div>
            </div>
        </div>
    )
}

const QuizCard = ({ quiz, onSelect }: { quiz: any; onSelect: () => void }) => {
    return (
        <div
            key={quiz.id}
            className="group cursor-pointer"
            onClick={() => {
                onSelect()
            }}
        >
            <div className={`bg-linear-to-br ${quiz.color} rounded-2xl shadow-lg p-8 h-full transform transition-all duration-300 hover:shadow-2xl hover:scale-105`}>
                <div className="text-white">
                    <h2 className="text-3xl font-bold mb-3">{quiz.name}</h2>
                    <p className="text-lg mb-6 opacity-90">{quiz.description}</p>

                    <div className="flex items-center justify-between">
                        <div>
                            <span className="text-sm font-semibold bg-white bg-opacity-20 px-4 py-2 rounded-full mr-2 text-black">
                                {quiz.questions.length} Questions
                            </span>
                            <span className="text-sm font-semibold bg-white bg-opacity-20 px-4 py-2 rounded-full text-black">
                                ⏱️ {Math.floor(quiz.timer / 60)} min
                            </span>
                        </div>
                        <span className="text-2xl group-hover:translate-x-2 transition-transform duration-300">
                            →
                        </span>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default SelectQuizesBoard
