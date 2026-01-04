import { useState } from "react";
import { Sidebar } from "./components/Sidebar";
import { Header } from "./components/Header";
import { ProgressBar } from "./components/ProgressBar";
import { AnswerCard } from "./components/AnswerCard";
import { NextButton } from "./components/NextButton";
import { FeedbackCard } from "./components/FeedbackCard";
import { MOCK_CHAPTERS, MOCK_QUESTIONS } from "./data/mockData";
import { AnimatePresence, motion } from "framer-motion";

export function QuizPage() {
    const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
    const [selectedAnswerId, setSelectedAnswerId] = useState<string | null>(null);
    const [status, setStatus] = useState<'idle' | 'submitted'>('idle');
    const [lives, setLives] = useState(2); // Example state
    const [results, setResults] = useState<('correct' | 'incorrect' | null)[]>(new Array(4).fill(null));

    const questions = MOCK_QUESTIONS;
    const currentQuestion = questions[0]; // For now only 1 mock question
    // In real app, use currentQuestionIdx

    const handleSelect = (id: string) => {
        if (status === 'submitted') return;
        setSelectedAnswerId(id);
    };

    const handleCheck = () => {
        if (!selectedAnswerId) return;

        // Validate
        const answer = currentQuestion.answers.find(a => a.id === selectedAnswerId);
        const isCorrect = answer?.isCorrect ?? false;

        const newResults = [...results];
        newResults[currentQuestionIdx] = isCorrect ? 'correct' : 'incorrect';
        setResults(newResults);

        if (!isCorrect) {
            setLives(prev => Math.max(0, prev - 1));
        }

        setStatus('submitted');
    };

    const handleNext = () => {
        // Move to next (reset mock for demo purposes or strictly follow list)
        setStatus('idle');
        setSelectedAnswerId(null);
        if (currentQuestionIdx < 3) {
            setCurrentQuestionIdx(prev => prev + 1);
        }
        // In strict demo, maybe just reset to show flow again
    };

    const isCurrentCorrect = status === 'submitted' && currentQuestion.answers.find(a => a.id === selectedAnswerId)?.isCorrect;

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col md:flex-row p-6 gap-6 justify-center max-w-7xl mx-auto font-sans relative">
            {/* Sidebar */}
            <div className="fixed left-6 top-1/2 -translate-y-1/2 z-20 hidden lg:block">
                <Sidebar activeTab="lessons" />
            </div>

            {/* Main Content */}
            <div className="flex-1 flex flex-col max-w-4xl w-full ml-0 lg:ml-24">
                <Header lives={lives} maxLives={3} />

                <div className="bg-white/40 backdrop-blur-sm rounded-[3rem] p-8 md:p-12 shadow-sm min-h-[600px] relative border border-white/60">

                    <ProgressBar
                        chapters={MOCK_CHAPTERS}
                        currentQuestionIndex={currentQuestionIdx}
                        totalQuestions={4}
                        questionResults={results}
                    />

                    <div className="flex flex-col items-center mt-4">

                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-center mb-12"
                        >
                            <span className="text-gray-400 text-sm font-medium tracking-wide">Question {currentQuestion.number}/{currentQuestion.total}</span>
                            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-4 leading-tight max-w-2xl text-center font-heading">
                                {currentQuestion.text}
                            </h2>
                            <p className="text-gray-400 mt-3 font-medium">{currentQuestion.subText}</p>
                        </motion.div>

                        <div className="flex flex-col md:flex-row gap-6 md:gap-12 mb-10 text-center">
                            {currentQuestion.answers.map((answer) => (
                                <AnswerCard
                                    key={answer.id}
                                    answer={answer}
                                    isSelected={selectedAnswerId === answer.id}
                                    onSelect={handleSelect}
                                    disabled={status === 'submitted'}
                                />
                            ))}
                        </div>

                        <NextButton
                            onClick={status === 'submitted' ? handleNext : handleCheck}
                            disabled={!selectedAnswerId}
                        />

                    </div>
                </div>
            </div>

            {/* Feedback Card - Positioned absolute bottom right of the main area or fixed */}
            <AnimatePresence>
                {status === 'submitted' && isCurrentCorrect && (
                    <div className="fixed bottom-10 right-10 z-30">
                        <FeedbackCard
                            explanation={currentQuestion.explanation}
                        />
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
}
