import React from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle, XCircle, AlertCircle, Trophy, Target, BookOpen, RotateCcw } from 'lucide-react';

interface QuizResult {
  questionId: string;
  userAnswer: any;
  correctAnswer: any;
  isCorrect: boolean;
  marks: number;
  earnedMarks: number;
  explanation: string;
  feedback?: string;
}

interface QuizResultsData {
  quizTitle: string;
  totalScore: number;
  maxScore: number;
  percentage: number;
  performance: 'excellent' | 'good' | 'needs-improvement';
  sectionBreakdown: {
    section: string;
    score: number;
    maxScore: number;
    percentage: number;
  }[];
  questionResults: QuizResult[];
  timeSpent: string;
  completedAt: string;
}

export default function QuizResultsPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const { quizId } = useParams<{ quizId: string }>();

  // In a real app, this would come from the quiz submission
  const resultsData: QuizResultsData = location.state?.results || {
    quizTitle: "Lesson 1: DNA Structure and Function Quiz",
    totalScore: 28,
    maxScore: 42,
    percentage: 67,
    performance: 'good',
    sectionBreakdown: [
      { section: 'Multiple Choice', score: 6, maxScore: 8, percentage: 75 },
      { section: 'Short Answer', score: 7, maxScore: 10, percentage: 70 },
      { section: 'Table Completion', score: 4, maxScore: 6, percentage: 67 },
      { section: 'Diagram-Based', score: 4, maxScore: 6, percentage: 67 },
      { section: 'Application & Explanation', score: 4, maxScore: 7, percentage: 57 },
      { section: 'Challenge Question', score: 3, maxScore: 5, percentage: 60 }
    ],
    questionResults: [
      {
        questionId: 'mcq1',
        userAnswer: 3,
        correctAnswer: 3,
        isCorrect: true,
        marks: 1,
        earnedMarks: 1,
        explanation: 'DNA nucleotides contain deoxyribose sugar, not ribose sugar. Ribose is found in RNA nucleotides.'
      },
      {
        questionId: 'mcq2',
        userAnswer: 0,
        correctAnswer: 0,
        isCorrect: true,
        marks: 1,
        earnedMarks: 1,
        explanation: 'Adenine (A) pairs with thymine (T) through complementary base pairing in DNA.'
      },
      {
        questionId: 'sa1',
        userAnswer: 'A nucleotide consists of deoxyribose sugar, phosphate group, and nitrogenous base',
        correctAnswer: 'A nucleotide is the building block of nucleic acids. It consists of a deoxyribose sugar, a phosphate group, and a nitrogenous base.',
        isCorrect: true,
        marks: 3,
        earnedMarks: 3,
        explanation: 'Correct! A nucleotide has three components: deoxyribose sugar, phosphate group, and nitrogenous base.'
      }
    ],
    timeSpent: '18 minutes',
    completedAt: new Date().toLocaleString()
  };

  const getPerformanceColor = (performance: string) => {
    switch (performance) {
      case 'excellent': return 'text-green-400';
      case 'good': return 'text-yellow-400';
      case 'needs-improvement': return 'text-orange-400';
      default: return 'text-gray-400';
    }
  };

  const getPerformanceIcon = (performance: string) => {
    switch (performance) {
      case 'excellent': return <Trophy className="w-6 h-6 text-green-400" />;
      case 'good': return <CheckCircle className="w-6 h-6 text-yellow-400" />;
      case 'needs-improvement': return <AlertCircle className="w-6 h-6 text-orange-400" />;
      default: return <Target className="w-6 h-6 text-gray-400" />;
    }
  };

  const getScoreColor = (percentage: number) => {
    if (percentage >= 80) return 'text-green-400';
    if (percentage >= 60) return 'text-yellow-400';
    return 'text-orange-400';
  };

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 py-8">
        {/* Header */}
        <div className="mb-8">
          <Link
            to={`/quiz/${quizId}`}
            className="flex items-center gap-2 text-gray-400 hover:text-teal-500 transition-colors mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Quiz</span>
          </Link>

          <div className="text-center">
            <h1 className="text-2xl font-bold text-teal-400 mb-2">Quiz Results</h1>
            <p className="text-gray-400">{resultsData.quizTitle}</p>
          </div>
        </div>

        {/* Score Summary */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {/* Overall Score */}
          <div className="bg-[#18181b] rounded-xl p-6 border border-gray-800 text-center">
            <div className="flex items-center justify-center gap-3 mb-4">
              {getPerformanceIcon(resultsData.performance)}
              <span className="text-gray-400 text-sm">Overall Score</span>
            </div>
            <div className={`text-4xl font-bold mb-2 ${getScoreColor(resultsData.percentage)}`}>
              {resultsData.totalScore}/{resultsData.maxScore}
            </div>
            <div className={`text-lg ${getScoreColor(resultsData.percentage)}`}>
              {resultsData.percentage}%
            </div>
            <div className={`text-sm mt-2 capitalize ${getPerformanceColor(resultsData.performance)}`}>
              {resultsData.performance.replace('-', ' ')}
            </div>
          </div>

          {/* Time Spent */}
          <div className="bg-[#18181b] rounded-xl p-6 border border-gray-800 text-center">
            <div className="flex items-center justify-center gap-3 mb-4">
              <BookOpen className="w-6 h-6 text-blue-400" />
              <span className="text-gray-400 text-sm">Time Spent</span>
            </div>
            <div className="text-2xl font-bold text-blue-400 mb-2">
              {resultsData.timeSpent}
            </div>
            <div className="text-sm text-gray-500">
              Completed {resultsData.completedAt}
            </div>
          </div>

          {/* Performance Level */}
          <div className="bg-[#18181b] rounded-xl p-6 border border-gray-800 text-center">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Target className="w-6 h-6 text-purple-400" />
              <span className="text-gray-400 text-sm">Performance</span>
            </div>
            <div className={`text-xl font-bold mb-2 capitalize ${getPerformanceColor(resultsData.performance)}`}>
              {resultsData.performance.replace('-', ' ')}
            </div>
            <div className="text-sm text-gray-500">
              {resultsData.percentage >= 80 ? 'Excellent work!' :
               resultsData.percentage >= 60 ? 'Good progress!' :
               'Keep practicing!'}
            </div>
          </div>
        </div>

        {/* Section Breakdown */}
        <div className="bg-[#18181b] rounded-xl p-6 border border-gray-800 mb-8">
          <h2 className="text-xl font-semibold text-white mb-6">Section Breakdown</h2>
          <div className="space-y-4">
            {resultsData.sectionBreakdown.map((section, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-gray-800/50 rounded-lg">
                <div className="flex-1">
                  <h3 className="text-white font-medium">{section.section}</h3>
                  <div className="flex items-center gap-4 mt-2">
                    <span className="text-sm text-gray-400">
                      {section.score}/{section.maxScore} marks
                    </span>
                    <span className={`text-sm font-semibold ${getScoreColor(section.percentage)}`}>
                      {section.percentage}%
                    </span>
                  </div>
                </div>
                <div className="w-24">
                  <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                    <div
                      className={`h-full transition-all ${
                        section.percentage >= 80 ? 'bg-green-500' :
                        section.percentage >= 60 ? 'bg-yellow-500' :
                        'bg-orange-500'
                      }`}
                      style={{ width: `${section.percentage}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Detailed Feedback */}
        <div className="bg-[#18181b] rounded-xl p-6 border border-gray-800 mb-8">
          <h2 className="text-xl font-semibold text-white mb-6">Detailed Feedback</h2>
          <div className="space-y-6">
            {resultsData.questionResults.slice(0, 5).map((result, index) => (
              <div key={result.questionId} className="border border-gray-700 rounded-lg p-4">
                <div className="flex items-start gap-3 mb-3">
                  {result.isCorrect ? (
                    <CheckCircle className="w-5 h-5 text-green-400 mt-0.5 flex-shrink-0" />
                  ) : (
                    <XCircle className="w-5 h-5 text-red-400 mt-0.5 flex-shrink-0" />
                  )}
                  <div className="flex-1">
                    <h4 className="text-white font-medium mb-2">
                      Question {index + 1}
                      <span className="ml-2 text-sm text-gray-400">
                        ({result.earnedMarks}/{result.marks} marks)
                      </span>
                    </h4>

                    <div className="space-y-2 text-sm">
                      <div>
                        <span className="text-gray-400">Your answer:</span>
                        <span className={`ml-2 ${result.isCorrect ? 'text-green-400' : 'text-red-400'}`}>
                          {typeof result.userAnswer === 'string' ? result.userAnswer :
                           Array.isArray(result.userAnswer) ? result.userAnswer.join(', ') :
                           result.userAnswer}
                        </span>
                      </div>

                      {!result.isCorrect && (
                        <div>
                          <span className="text-gray-400">Correct answer:</span>
                          <span className="ml-2 text-green-400">
                            {typeof result.correctAnswer === 'string' ? result.correctAnswer :
                             Array.isArray(result.correctAnswer) ? result.correctAnswer.join(', ') :
                             result.correctAnswer}
                          </span>
                        </div>
                      )}

                      <div className="mt-3 p-3 bg-gray-800/50 rounded-lg">
                        <span className="text-teal-400 font-medium">Explanation:</span>
                        <p className="text-gray-300 mt-1">{result.explanation}</p>
                      </div>

                      {result.feedback && (
                        <div className="mt-2 p-3 bg-yellow-900/20 border border-yellow-600/30 rounded-lg">
                          <span className="text-yellow-400 font-medium">💡 Tip:</span>
                          <p className="text-yellow-200 mt-1">{result.feedback}</p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {resultsData.questionResults.length > 5 && (
            <div className="text-center mt-6">
              <button className="text-teal-400 hover:text-teal-300 transition-colors">
                View all {resultsData.questionResults.length} questions →
              </button>
            </div>
          )}
        </div>

        {/* Next Steps */}
        <div className="bg-gradient-to-r from-teal-900/30 to-purple-900/30 rounded-xl p-8 border border-teal-600/50">
          <h3 className="text-xl font-semibold text-teal-300 mb-4 text-center">What's Next?</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Link
              to={`/quiz/${quizId}`}
              className="flex flex-col items-center gap-3 p-4 bg-gray-800/50 rounded-lg hover:bg-gray-800/70 transition-colors"
            >
              <RotateCcw className="w-6 h-6 text-teal-400" />
              <span className="text-white font-medium">Review Answers</span>
              <span className="text-gray-400 text-sm text-center">Check all questions</span>
            </Link>

            <Link
              to="/lesson/ls-gr12-dna-genetic-information-lesson-2"
              className="flex flex-col items-center gap-3 p-4 bg-teal-600/20 border border-teal-600/50 rounded-lg hover:bg-teal-700/30 transition-colors"
            >
              <BookOpen className="w-6 h-6 text-teal-400" />
              <span className="text-white font-medium">Continue Learning</span>
              <span className="text-gray-400 text-sm text-center">Lesson 2: DNA Replication</span>
            </Link>

            <Link
              to="/progress"
              className="flex flex-col items-center gap-3 p-4 bg-gray-800/50 rounded-lg hover:bg-gray-800/70 transition-colors"
            >
              <Target className="w-6 h-6 text-purple-400" />
              <span className="text-white font-medium">View Progress</span>
              <span className="text-gray-400 text-sm text-center">Track your journey</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}