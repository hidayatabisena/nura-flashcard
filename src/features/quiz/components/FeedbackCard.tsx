import { Check, ArrowRight } from "lucide-react"; // Using BookOpen as "Key learning factor" icon based on text, or maybe Key? Prompt says "Key learning factor bold...".
// Prompt: "Context with paper icon... Feedback box... Green checkmark icon."
// Note: Prompt description says "Small... light green feedback box... with green checkmark icon. Below: Key learning factor bold... Did you know? section".

import { cn } from "../../../lib/utils";
import { Question } from "../types";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface FeedbackCardProps {
    explanation: Question['explanation'];
}

export function FeedbackCard({ explanation }: FeedbackCardProps) {
    const [isExpanded, setIsExpanded] = useState(false);

    if (!explanation) return null;

    return (
        <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            className="bg-white rounded-3xl p-6 shadow-xl w-80 border border-gray-100/50"
        >
            <div className="flex items-center gap-3 mb-4 text-brand-green-dark">
                <div className="bg-brand-green p-1.5 rounded-full">
                    <Check className="w-5 h-5 stroke-[3px]" />
                </div>
                <span className="font-bold text-lg">Right answer</span>
            </div>

            <div className="mb-4">
                <div className="flex items-center gap-2 mb-1">
                    {/* Key Icon - mimicking the prompt's likely icon */}
                    <div className="w-4 h-4 rounded-full border border-gray-400 flex items-center justify-center">
                        <div className="w-1.5 h-1.5 bg-gray-400 rounded-full" />
                    </div>
                    {/* Just a simple styled element or icon */}
                    <h4 className="font-bold text-gray-800 text-sm">Key learning factor</h4>
                </div>
                <p className="text-gray-500 text-xs leading-relaxed pl-6">
                    {explanation.description}
                </p>
            </div>

            {explanation.didYouKnow && (
                <div className="border-t border-gray-100 pt-3">
                    <button
                        onClick={() => setIsExpanded(!isExpanded)}
                        className="flex items-center gap-2 text-gray-800 font-bold text-sm w-full hover:text-gray-600 transition-colors"
                    >
                        <div className="w-4 h-4 rounded-full border border-gray-800 flex items-center justify-center text-[10px] font-serif italic">?</div>
                        <span>Did you know?</span>
                        <ArrowRight className={cn("w-4 h-4 ml-auto transition-transform", isExpanded ? "-rotate-90" : "rotate-90")} />
                    </button>
                    <AnimatePresence>
                        {isExpanded && (
                            <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                className="overflow-hidden"
                            >
                                <p className="text-gray-500 text-xs mt-2 pl-6 pb-2">
                                    {explanation.didYouKnow}
                                </p>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            )}
        </motion.div>
    );
}
