import React from 'react'
import type { ResultProps } from '../interface/interfaces'
import { Link } from 'react-router'


const Result: React.FC<ResultProps> = ({ score, questions, onRestart }) => {
    const percentage = Math.round((score / questions.length) * 100)
    const isPassed = percentage >= 60

    return (
        <div className="min-h-screen bg-linear-to-br from-blue-50 to-indigo-100 p-4 md:p-4 flex items-center justify-center">
            <div className="bg-white rounded-2xl shadow-2xl p-4 md:p-12 max-w-2xl w-full">
                <div className="text-center">
                    <div className="w-24 h-24 mx-auto mb-6 rounded-full flex items-center justify-center">
                        <span className={`text-5xl font-bold ${isPassed ? 'text-green-600' : 'text-red-600'}`}>
                            {percentage}%
                        </span>
                    </div>

                    <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-800">
                        {isPassed ? '🎉 You Did It! Great Job!' : '📚 Keep Practicing!'}
                    </h2>

                    <div className="mb-8">
                        <p className="text-2xl font-semibold text-indigo-600 mb-2">
                            Score: {score} out of {questions.length}
                        </p>
                        <p className={`text-lg font-medium ${isPassed ? 'text-green-600' : 'text-red-600'}`}>
                            {isPassed ? 'You passed the quiz!' : 'Try again to improve your score!'}
                        </p>
                    </div>

                    <div className="bg-gray-50 rounded-lg p-6 mb-8">
                        <h3 className="text-lg font-semibold text-gray-800 mb-4">Performance Breakdown</h3>
                        <div className="flex items-center justify-center mb-4">
                            <div className="w-full bg-gray-200 rounded-full h-3 max-w-md">
                                <div
                                    className={`h-3 rounded-full transition-all duration-500 ${isPassed ? 'bg-green-500' : 'bg-red-500'
                                        }`}
                                    style={{ width: `${percentage}%` }}
                                ></div>
                            </div>
                        </div>
                        <p className="text-gray-600">
                            Correct Answers: <span className="font-bold text-green-600">{score}</span> |
                            Incorrect: <span className="font-bold text-red-600">{questions.length - score}</span>
                        </p>
                    </div>
                    <div className="flex flex-col gap-2">
                        <button
                            onClick={onRestart}
                            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-6 rounded-lg transition duration-200 transform hover:scale-105 cursor-pointer"
                        >
                            Restart Quiz
                        </button>
                        <button className='w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-6 rounded-lg transition duration-200 transform hover:scale-105 cursor-pointer'>
                            <Link to={'/'}>Home</Link>
                        </button>
                    </div>

                </div>
            </div>
        </div >
    )
}

const Button = ({ color, onClick, children }: { color?: string; onClick?: () => void; children: React.ReactNode }) => {
    return (
        <button onClick={onClick} className='w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-6 rounded-lg transition duration-200 transform hover:scale-105 cursor-pointer'>
            {children}
        </button>
    )
}

export default Result
