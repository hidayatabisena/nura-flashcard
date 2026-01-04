import { Heart, X } from "lucide-react";
import { cn } from "../../../lib/utils";

interface HeaderProps {
    lives: number;
    maxLives: number;
    courseImage?: string;
}

export function Header({ lives, maxLives, courseImage }: HeaderProps) {
    return (
        <header className="flex w-full justify-between items-start mb-8">
            <div className="flex gap-3 items-center">
                <div className="w-12 h-12 rounded-full overflow-hidden bg-gray-200 shrink-0">
                    <img
                        src={courseImage || "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=100&h=100&fit=crop"}
                        alt="Course Instructor"
                        className="w-full h-full object-cover"
                    />
                </div>
                <div className="flex flex-col">
                    <span className="text-gray-400 text-xs font-medium uppercase tracking-wider">Course · Level II</span>
                    <h1 className="text-gray-900 text-lg font-semibold -mt-0.5">Adopt an agile mindset</h1>
                </div>
            </div>

            <div className="flex items-center gap-6">
                <div className="flex gap-1.5">
                    {Array.from({ length: maxLives }).map((_, i) => (
                        <Heart
                            key={i}
                            className={cn(
                                "w-6 h-6 transition-all",
                                i < lives ? "fill-red-500 text-red-500" : "fill-gray-200 text-gray-200"
                            )}
                        />
                    ))}
                </div>

                <button className="p-2 bg-white rounded-lg shadow-sm hover:bg-gray-50 transition-colors text-gray-400 hover:text-gray-600">
                    <X className="w-5 h-5" />
                </button>
            </div>
        </header>
    );
}
