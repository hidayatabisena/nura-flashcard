import { Check, X } from "lucide-react";
import { cn } from "../../../lib/utils";
import { Answer } from "../types";
import { motion } from "framer-motion";

interface AnswerCardProps {
    answer: Answer;
    isSelected: boolean;
    onSelect: (id: string) => void;
    disabled?: boolean;
}

export function AnswerCard({ answer, isSelected, onSelect, disabled }: AnswerCardProps) {
    const isTrue = answer.type === 'true';
    const isFalse = answer.type === 'false';

    const baseClasses = "flex flex-col items-center justify-between w-48 h-56 rounded-[2rem] cursor-pointer transition-all duration-300 relative overflow-hidden bg-white shadow-md hover:shadow-lg border-2";

    return (
        <motion.div
            whileHover={!disabled ? { scale: 1.02, y: -4 } : {}}
            whileTap={!disabled ? { scale: 0.98 } : {}}
            onClick={() => !disabled && onSelect(answer.id)}
            className={cn(
                baseClasses,
                isSelected && isTrue ? "border-brand-blue-text ring-1 ring-brand-blue-text shadow-xl" : "border-transparent",
                isSelected && isFalse ? "border-red-200" : "",
                !isSelected && "hover:border-gray-200"
            )}
        >
            <div className={cn(
                "w-full h-1/2 flex items-center justify-center",
                isSelected && isTrue ? "bg-brand-green" : "",
                isFalse ? "bg-brand-red/30" : "",
                isTrue ? "bg-brand-green/20" : "bg-brand-red/20"
            )}>
                {isTrue ? (
                    <Check className={cn("w-12 h-12 stroke-[3px]", isSelected ? "text-brand-green-dark" : "text-brand-green-dark/60")} />
                ) : (
                    <X className={cn("w-12 h-12 stroke-[3px]", "text-brand-red-dark")} />
                )}
            </div>

            <div className="w-full h-1/2 flex items-center justify-center bg-white">
                <span className={cn(
                    "text-2xl font-bold rounded-xl",
                    isTrue ? "text-brand-blue-text" : "text-gray-300",
                    isSelected && isTrue && "text-brand-blue-text",
                    isSelected && isFalse && "text-red-500"
                )}>
                    {answer.text}
                </span>
            </div>
        </motion.div>
    );
}
