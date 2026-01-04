import { FileText, BookOpen, Heart, Sparkles } from "lucide-react";
import { cn } from "../../../lib/utils";

interface SidebarProps {
    activeTab?: string;
}

export function Sidebar({ activeTab = 'lessons' }: SidebarProps) {
    const menuItems = [
        { id: 'context', icon: FileText, label: 'Context' },
        { id: 'lessons', icon: BookOpen, label: 'Lessons' },
        { id: 'jokers', icon: Heart, label: 'Jokers' },
        { id: 'ask', icon: Sparkles, label: 'Ask Teachy' },
    ];

    return (
        <div className="hidden md:flex flex-col items-center bg-white rounded-full py-8 px-4 shadow-lg h-fit space-y-8 w-24">
            {menuItems.map((item) => (
                <button
                    key={item.id}
                    className={cn(
                        "flex flex-col items-center gap-2 group relative transition-colors",
                        activeTab === item.id ? "text-brand-blue-text" : "text-gray-400 hover:text-gray-600"
                    )}
                >
                    <div className="relative p-2 rounded-xl transition-all duration-200 group-hover:bg-gray-50">
                        <item.icon
                            className={cn(
                                "w-6 h-6",
                                item.id === 'jokers' && "fill-transparent stroke-current", // Heart outline
                                activeTab === item.id && "stroke-[2.5px]"
                            )}
                        />
                        {activeTab === item.id && (
                            <span className="absolute top-2 right-0 w-1.5 h-1.5 bg-blue-500 rounded-full" />
                        )}
                    </div>
                    <span className="text-[10px] font-medium tracking-wide">{item.label}</span>
                </button>
            ))}
        </div>
    );
}
