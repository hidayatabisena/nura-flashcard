import { ArrowRight } from "lucide-react";
import { cn } from "../../../lib/utils";

interface NextButtonProps {
    onClick: () => void;
    disabled?: boolean;
}

export function NextButton({ onClick, disabled }: NextButtonProps) {
    return (
        <button
            onClick={onClick}
            disabled={disabled}
            className={cn(
                "bg-gray-900 text-white rounded-xl py-3 px-8 flex items-center gap-3 shadow-lg shadow-gray-200 hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:hover:shadow-lg mt-12",
                "font-medium tracking-wide"
            )}
        >
            Next <ArrowRight className="w-4 h-4" />
        </button>
    );
}
