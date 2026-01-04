import { createFileRoute } from '@tanstack/react-router';
import { QuizPage } from '../features/quiz/QuizPage';

export const Route = createFileRoute('/')({
  component: QuizPage,
});
