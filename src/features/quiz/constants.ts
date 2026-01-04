import { FileText, BookOpen, Heart, Sparkles } from "lucide-react";

export const MENU_ITEMS = [
    { id: 'context', icon: FileText, label: 'Context' },
    { id: 'lessons', icon: BookOpen, label: 'Lessons' },
    { id: 'jokers', icon: Heart, label: 'Jokers' },
    { id: 'ask', icon: Sparkles, label: 'Ask Teachy' },
] as const;
