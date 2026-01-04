export interface Answer {
    id: string;
    text: string;
    isCorrect: boolean;
    type: 'true' | 'false' | 'custom';
}

export interface Question {
    id: string;
    number: number;
    total: number;
    text: string;
    subText: string;
    answers: Answer[];
    explanation?: {
        title: string;
        description: string;
        didYouKnow?: string;
    };
}

export interface Chapter {
    id: string;
    title: string;
    status: 'completed' | 'active' | 'upcoming';
    isPassed: boolean;
}

export interface QuizState {
    currentChapterId: string;
    currentQuestionIndex: number;
    lives: number;
    maxLives: number;
    chapters: Chapter[];
    questions: Question[];
}
