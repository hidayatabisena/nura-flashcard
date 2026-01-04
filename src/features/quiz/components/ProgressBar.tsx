import { Check, X } from "lucide-react";
import { cn } from "../../../lib/utils";

interface ProgressBarProps {
    chapters: { id: string; title: string; status: 'completed' | 'active' | 'upcoming' }[];
    currentQuestionIndex: number;
    totalQuestions: number;
    questionResults: ('correct' | 'incorrect' | null)[];
}

export function ProgressBar({ chapters, currentQuestionIndex, totalQuestions, questionResults }: ProgressBarProps) {
    return (
        <div className="flex flex-col w-full px-8 mb-12">
            {/* Chapter Pills */}
            <div className="flex justify-between items-center mb-6 relative">
                {/* Background Line for Chapters? Optional, maybe just pills spaced out */}
                {chapters.map((chapter) => (
                    <div
                        key={chapter.id}
                        className={cn(
                            "px-4 py-1.5 rounded-full text-xs font-semibold flex items-center gap-2 z-10",
                            chapter.status === 'completed' ? "bg-gray-100 text-gray-500" :
                                chapter.status === 'active' ? "bg-gray-100 text-gray-900 shadow-sm ring-1 ring-gray-200" :
                                    "bg-transparent text-gray-300"
                        )}
                    >
                        {chapter.status === 'completed' && <Check className="w-3 h-3" />}
                        {chapter.title}
                    </div>
                ))}
            </div>

            {/* Questions Timeline */}
            <div className="relative flex items-center justify-between w-full px-4">
                {/* Background Line */}
                <div className="absolute left-0 right-0 h-0.5 bg-gray-100 top-1/2 -translate-y-1/2 -z-10" />

                {/* Dynamic Colored Line segments would be complex, let's rely on nodes covering the line or use segments */}
                {/* Actually, prompt says "horizontal progress line connects ... with sections colored green/red" */}
                {/* Let's try to make segments between nodes. */}

                {Array.from({ length: totalQuestions }).map((_, index) => {
                    const result = questionResults[index];
                    const isCurrent = index === currentQuestionIndex;
                    const isPast = index < currentQuestionIndex;

                    return (
                        <div key={index} className="flex-1 flex items-center relative">
                            {/* Line Segment to the Next Node (if not last) */}
                            {index < totalQuestions - 1 && (
                                <div className={cn(
                                    "absolute left-[50%] right-[-50%] h-0.5 top-1/2 -translate-y-1/2 -z-10",
                                    // Logic for line color: if current node is done, line is colored? 
                                    // Usually line represents completed path.
                                    isPast ? (questionResults[index + 1] !== null ? "bg-gray-200" : "bg-gray-100") : "bg-gray-100" // Simplified
                                )} />
                            )}

                            {/* Node */}
                            <div className={cn(
                                "w-8 h-8 rounded-full flex items-center justify-center border-[3px] bg-white z-10 transition-all mx-auto",
                                result === 'correct' ? "border-green-100 text-brand-green-dark" :
                                    result === 'incorrect' ? "border-red-100 text-brand-red-dark" :
                                        isCurrent ? "border-white ring-4 ring-brand-blue/30 text-brand-blue-text shadow-lg scale-110" :
                                            "border-gray-100 text-gray-300"
                            )}>
                                {result === 'correct' && <Check className="w-4 h-4" />}
                                {result === 'incorrect' && <X className="w-4 h-4" />}
                                {isCurrent && <div className="w-2.5 h-2.5 bg-brand-blue-text rounded-full animate-pulse" />}
                                {!result && !isCurrent && <div className="w-2 h-2 bg-gray-200 rounded-full" />}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
