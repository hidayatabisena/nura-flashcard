import { Chapter, Question } from "../types";

export const MOCK_CHAPTERS: Chapter[] = [
    { id: '1', title: 'Chapter 1', status: 'completed', isPassed: true },
    { id: '2', title: 'Chapter 2', status: 'active', isPassed: false },
    { id: '3', title: 'Chapter 3', status: 'upcoming', isPassed: false },
];

export const MOCK_QUESTIONS: Question[] = [
    {
        id: 'q3',
        number: 3,
        total: 4,
        text: "Sharing learnings globally cross team is a good practice",
        subText: "Is this statement true or false?",
        answers: [
            { id: 'a1', text: 'True', isCorrect: true, type: 'true' },
            { id: 'a2', text: 'False', isCorrect: false, type: 'false' },
        ],
        explanation: {
            title: "Key learning factor",
            description: "Office ipsum you must be muted. Both other drawing-board respectively activities six culture.",
            didYouKnow: "Agile teams that share knowledge perform 25% better on average."
        }
    }
];
