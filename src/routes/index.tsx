import { createFileRoute } from '@tanstack/react-router';
import { QuizPage } from '../features/quiz/QuizPage';
import { MOCK_CHAPTERS, MOCK_QUESTIONS } from '../features/quiz/data/mockData';

type Tab = 'context' | 'lessons' | 'jokers' | 'ask';

interface QuizSearch {
  tab?: Tab;
}

export const Route = createFileRoute('/')({
  validateSearch: (search: Record<string, unknown>): QuizSearch => {
    return {
      tab: (search.tab as Tab) || 'lessons',
    };
  },
  loader: () => {
    return {
      chapters: MOCK_CHAPTERS,
      questions: MOCK_QUESTIONS,
    };
  },
  component: QuizPage,
});
