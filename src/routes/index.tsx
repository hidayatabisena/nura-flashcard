import { createFileRoute } from '@tanstack/react-router';
import { QuizPage } from '../features/quiz/QuizPage';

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
  component: QuizPage,
});
