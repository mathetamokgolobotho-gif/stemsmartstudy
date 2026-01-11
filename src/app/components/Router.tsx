import { BrowserRouter, Routes, Route } from 'react-router-dom';
import LandingPage from '../pages/LandingPage';
import AuthPage from '../pages/AuthPage';
import GradeSelectionPage from '../pages/GradeSelectionPage';
import DashboardPage from '../pages/DashboardPage';
import TopicSelectionPage from '../pages/TopicSelectionPage';
import LessonPage from '../pages/LessonPage';
import QuizPage from '../pages/QuizPage';
import QuizResultsPage from '../pages/QuizResultsPage';
import ProgressPage from '../pages/ProgressPage';
import TopicAnalyticsPage from '../pages/TopicAnalyticsPage';

export function Router() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/auth" element={<AuthPage />} />
        <Route path="/grade-selection" element={<GradeSelectionPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/topics/:topicId" element={<TopicSelectionPage />} />
        <Route path="/lesson/:lessonId" element={<LessonPage />} />
        <Route path="/quiz/:quizId" element={<QuizPage />} />
        <Route path="/quiz/:quizId/results" element={<QuizResultsPage />} />
        <Route path="/progress" element={<ProgressPage />} />
        <Route path="/topic-analytics/:topicSlug" element={<TopicAnalyticsPage />} />
      </Routes>
    </BrowserRouter>
  );
}
