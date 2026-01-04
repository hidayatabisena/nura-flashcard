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

    // Design details based on selection/type
    const baseClasses = "flex flex-col items-center justify-between w-48 h-56 rounded-[2rem] cursor-pointer transition-all duration-300 relative overflow-hidden bg-white shadow-md hover:shadow-lg border-2";

    // Specific styling for True card (Left in prompt)
    // Selected True: Green checkmark, soft green bg top, Blue label
    // Unselected: White

    // We need to manage states: Selected vs Unselected
    // But strictly matching the prompt image:
    // "Left card (selected): Green checkmark, soft green background top, label 'True' in blue bold. Subtle blue border."
    // "Right card: Red X, soft red background top (implied), label 'False' in gray."

    return (
        <motion.div
            whileHover={!disabled ? { scale: 1.02, y: -4 } : {}}
            whileTap={!disabled ? { scale: 0.98 } : {}}
            onClick={() => !disabled && onSelect(answer.id)}
            className={cn(
                baseClasses,
                isSelected && isTrue ? "border-brand-blue-text ring-1 ring-brand-blue-text shadow-xl" : "border-transparent",
                isSelected && isFalse ? "border-red-200" : "", // If false selected?
                !isSelected && "hover:border-gray-200"
            )}
        >
            <div className={cn(
                "w-full h-1/2 flex items-center justify-center",
                isSelected && isTrue ? "bg-brand-green" : "",
                isFalse ? "bg-brand-red/30" : "", // Always show red tint for False card as per image? Or only if selected? 
                // Prompt says "Right card: Red X icon, soft red background top" - implies static or default state for the False card in the example.
                // Let's assume the True card is selected in the example, so it has green bg.
                // If the False card was not selected, maybe it's just white?
                // Let's implement dynamic background based on selection for polished feel, 
                // OR static if they are essentially "True Button" and "False Button".
                // The prompt description: "Left card (selected)... Right card ... soft red background top".
                // This implies the background color might be intrinsic to the card type.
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
                    // Refine text color based on selection if needed
                    isSelected && isTrue && "text-brand-blue-text",
                    isSelected && isFalse && "text-red-500" // if false is selected
                )}>
                    {answer.text}
                </span>
            </div>
        </motion.div>
    );
}
