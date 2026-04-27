import React, { useState, useEffect } from 'react'
import type { Question, UserAnswer } from '../interface/interfaces'
import Result from './Result'
import ConfirmExitPopup from './ConfirmExitPopup'

interface QuizBoardProps {
    questions: Question[]
    timer?: number
    onBack: () => void
}

const QuizBoard: React.FC<QuizBoardProps> = ({ questions, timer = 0, onBack }) => {
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
    const [userAnswers, setUserAnswers] = useState<UserAnswer>({})
    const [showResults, setShowResults] = useState(false)
    const [score, setScore] = useState(0)
    const [timeRemaining, setTimeRemaining] = useState(timer)
    const [showExitConfirm, setShowExitConfirm] = useState(false)

    // Timer effect
    useEffect(() => {
        if (timeRemaining <= 0 && timer > 0 && !showResults && !showExitConfirm) {
            handleAutoSubmit()
            return
        }

        if (timer <= 0 || showResults || showExitConfirm) return

        const interval = setInterval(() => {
            setTimeRemaining(prev => {
                if (prev <= 1) {
                    return 0
                }
                return prev - 1
            })
        }, 1000)

        return () => clearInterval(interval)
    }, [timeRemaining, timer, showResults, showExitConfirm])

    const handleAutoSubmit = () => {
        let correctCount = 0
        questions.forEach(question => {
            const userAnswer = userAnswers[question.id] || []
            const sortedUserAnswer = userAnswer.sort()
            const sortedCorrectAnswer = question.correctAnswer.sort()

            if (JSON.stringify(sortedUserAnswer) === JSON.stringify(sortedCorrectAnswer)) {
                correctCount++
            }
        })

        setScore(correctCount)
        setShowResults(true)
    }

    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60)
        const secs = seconds % 60
        return `${mins}:${secs < 10 ? '0' : ''}${secs}`
    }

    const handleAnswerSelect = (optionKey: string) => {
        const currentQuestion = questions[currentQuestionIndex]
        const currentAnswers = userAnswers[currentQuestion.id] || []

        if (currentQuestion.type === 'single' || currentQuestion.type === 'true-false') {
            // For single choice and true-false, toggle the answer (click again to deselect)
            if (currentAnswers.includes(optionKey)) {
                // If already selected, clear it
                const { [currentQuestion.id]: _, ...rest } = userAnswers
                setUserAnswers(rest)
            } else {
                // Otherwise, select it
                setUserAnswers({
                    ...userAnswers,
                    [currentQuestion.id]: [optionKey]
                })
            }
        } else {
            // For multiple choice, toggle the answer
            if (currentAnswers.includes(optionKey)) {
                const updatedAnswers = currentAnswers.filter(a => a !== optionKey)
                if (updatedAnswers.length === 0) {
                    // Remove the key if no answers left
                    const { [currentQuestion.id]: _, ...rest } = userAnswers
                    setUserAnswers(rest)
                } else {
                    setUserAnswers({
                        ...userAnswers,
                        [currentQuestion.id]: updatedAnswers
                    })
                }
            } else {
                setUserAnswers({
                    ...userAnswers,
                    [currentQuestion.id]: [...currentAnswers, optionKey]
                })
            }
        }
    }

    const handleNext = () => {
        if (currentQuestionIndex < questions.length - 1) {
            setCurrentQuestionIndex(currentQuestionIndex + 1)
        }
    }

    const handlePrevious = () => {
        if (currentQuestionIndex > 0) {
            setCurrentQuestionIndex(currentQuestionIndex - 1)
        }
    }

    const handleSubmit = () => {
        let correctCount = 0
        questions.forEach(question => {
            const userAnswer = userAnswers[question.id] || []
            const sortedUserAnswer = userAnswer.sort()
            const sortedCorrectAnswer = question.correctAnswer.sort()

            if (JSON.stringify(sortedUserAnswer) === JSON.stringify(sortedCorrectAnswer)) {
                correctCount++
            }
        })

        setScore(correctCount)
        setShowResults(true)
    }

    const handleRestart = () => {
        setCurrentQuestionIndex(0)
        setUserAnswers({})
        setShowResults(false)
        setScore(0)
        onBack()
    }

    const handleBackClick = () => {
        setShowExitConfirm(true)
    }

    const handleConfirmExit = () => {
        setShowExitConfirm(false)
        setCurrentQuestionIndex(0)
        setUserAnswers({})
        setShowResults(false)
        setScore(0)
        onBack()
    }

    const handleCancelExit = () => {
        setShowExitConfirm(false)
    }

    if (showResults) {
        return <Result score={score} questions={questions} onRestart={handleRestart} />
    }

    const currentQuestion = questions[currentQuestionIndex]
    const currentAnswers = userAnswers[currentQuestion.id] || []
    const optionKeys = ['a', 'b', 'c', 'd'] as const
    const optionTrueFalse = ['a', 'b'] as const

    return (
        <div className="min-h-screen bg-linear-to-br from-blue-50 to-indigo-100 p-4 md:p-8">
            <div className="max-w-3xl mx-auto">
                {/* Header */}
                <div className="mb-8">
                    <div className="flex justify-between items-center mb-4">
                        <h1 className="text-xl md:text-4xl font-bold text-gray-800">Quiz Practice</h1>
                        <div className="flex gap-4">
                            <span className="text-sm md:text-lg font-semibold bg-white m-auto px-4 py-2 rounded-full shadow-md">
                                Question {currentQuestionIndex + 1} of {questions.length}
                            </span>
                            {timer > 0 && (
                                <span className={`text-sm md:text-lg m-auto font-bold px-4 py-2 rounded-full shadow-md bg-white ${timeRemaining <= 60 ? 'text-red-500' : 'text-green-600'
                                    }`}>
                                    {formatTime(timeRemaining)}
                                </span>
                            )}
                        </div>
                    </div>

                    {/* Progress Bar */}
                    <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                            className="bg-indigo-600 h-2 rounded-full transition-all duration-300"
                            style={{ width: `${((Object.keys(userAnswers).length) / questions.length) * 100}%` }}
                        ></div>
                    </div>
                </div>

                {/* Question Card */}
                <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
                    {/* Question */}
                    <div className="mb-8">

                        <h2 className="text-xl md:text-3xl font-bold text-gray-800">
                            {currentQuestion.question}
                        </h2>
                        {currentQuestion.type === 'multiple' && (
                            <p className="text-lg text-gray-500 mt-2 italic">Select all that apply</p>
                        )}
                    </div>

                    {/* Options */}
                    <div className="space-y-3 mb-8">
                        {(currentQuestion.type === 'true-false' ? optionTrueFalse : optionKeys).map((key) => (
                            <button
                                key={key}
                                onClick={() => handleAnswerSelect(key)}
                                className={`w-full p-4 text-left rounded-lg border-2 transition-all duration-200 transform hover:scale-102 cursor-pointer ${currentAnswers.includes(key)
                                    ? 'border-indigo-600 bg-indigo-50'
                                    : 'border-gray-300 bg-white hover:border-indigo-400'
                                    }`}
                            >
                                <div className="flex items-center">
                                    <div className={`w-6 h-6 ${(currentQuestion.type === 'single' || currentQuestion.type === 'true-false') ? 'rounded-full' : 'rounded'} border-2 mr-4 flex items-center justify-center font-bold ${currentAnswers.includes(key)
                                        ? 'bg-indigo-600 border-indigo-600 text-white'
                                        : 'border-gray-400 text-gray-400'
                                        }`}>
                                        {currentAnswers.includes(key) && '✓'}
                                    </div>
                                    <div>
                                        <span className="font-semibold text-gray-700 uppercase mr-3">{key}.</span>
                                        <span className="text-gray-700">{currentQuestion.options[key]}</span>
                                    </div>
                                </div>
                            </button>
                        ))}
                    </div>

                    {/* Navigation Buttons */}
                    <div className="flex gap-4 justify-between">

                        <div className="flex gap-4 flex-1">
                            <button
                                onClick={handlePrevious}
                                disabled={currentQuestionIndex === 0}
                                className={`flex-1 py-3 px-6 rounded-lg font-semibold transition-all duration-200  ${currentQuestionIndex === 0
                                    ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                                    : 'bg-gray-600 text-white hover:bg-gray-700 cursor-pointer'
                                    }`}
                            >
                                ← Previous
                            </button>

                            {currentQuestionIndex < questions.length - 1 ? (
                                <button
                                    onClick={handleNext}
                                    className="flex-1 py-3 px-6 rounded-lg font-semibold bg-indigo-600 text-white cursor-pointer hover:bg-indigo-700 transition-all duration-200"
                                >
                                    Next →
                                </button>
                            ) : (
                                <button
                                    onClick={handleSubmit}
                                    className="flex-1 py-3 px-6 rounded-lg font-semibold bg-green-600 text-white hover:bg-green-700 transition-all duration-200 cursor-pointer"
                                >
                                    Submit Quiz
                                </button>
                            )}
                        </div>
                    </div>
                </div>

                {/* Question Indicator */}
                <div className="bg-white rounded-lg shadow-md p-4">
                    <p className="text-sm text-gray-600 mb-3">Jump to question:</p>
                    <div className="flex flex-wrap gap-2">
                        {questions.map((_, index) => (
                            <button
                                key={index}
                                onClick={() => setCurrentQuestionIndex(index)}
                                className={`w-10 h-10 rounded-lg cursor-pointer font-semibold transition-all duration-200 ${index === currentQuestionIndex
                                    ? 'bg-indigo-600 text-white'
                                    : userAnswers[questions[index].id] && userAnswers[questions[index].id].length > 0
                                        ? 'bg-green-100 text-green-700 border-2 border-green-500'
                                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                    }`}
                            >
                                {index + 1}
                            </button>
                        ))}
                    </div>
                </div>
                <div className="flex justify-center mt-6" >
                    <button
                        onClick={handleBackClick}
                        className="py-3 px-6 rounded-lg font-semibold transition-all duration-200 bg-gray-400 text-white hover:bg-gray-500 cursor-pointer"
                    >
                        ← Back to Quizzes
                    </button>
                </div>

                <ConfirmExitPopup
                    isOpen={showExitConfirm}
                    onConfirm={handleConfirmExit}
                    onCancel={handleCancelExit}
                />

            </div>
        </div>
    )
}

export default QuizBoard