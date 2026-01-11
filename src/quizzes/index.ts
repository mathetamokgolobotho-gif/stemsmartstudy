import { QuizQuestion } from '../app/pages/QuizPage';
import { dnaLesson1Quiz } from './dna/lesson1';
import { dnaLesson1AdvancedQuiz } from './dna/lesson1-advanced';
import { capsGrade12Quiz } from './dna/caps-grade12-quiz';

export interface QuizConfig {
  title: string;
  estimatedTime: string;
  quiz: QuizQuestion[];
}

export const quizMap: Record<string, QuizConfig> = {
  'dna-lesson-1': {
    title: 'Lesson 1: DNA Structure and Function',
    estimatedTime: '20–25 minutes',
    quiz: dnaLesson1Quiz
  },
  'dna-lesson-1-advanced': {
    title: 'Lesson 1: DNA Structure and Function (Advanced)',
    estimatedTime: '25–30 minutes',
    quiz: dnaLesson1AdvancedQuiz
  },
  'dna-caps-grade12': {
    title: 'CAPS Grade 12: DNA Structure and Function',
    estimatedTime: '25–30 minutes',
    quiz: capsGrade12Quiz
  }
};