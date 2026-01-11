import React from 'react';
import { CheckCircle, XCircle, Target, BookOpen } from 'lucide-react';

interface TopicPerformance {
  topic: string;
  score: number;
  total: number;
  percentage: number;
}

interface AssessmentFeedbackDashboardProps {
  totalScore: number;
  percentage: number;
  readinessStatus: string;
  topicBreakdown: TopicPerformance[];
  strengths: string[];
  improvements: string[];
  feedback: string[];
}

const AssessmentFeedbackDashboard: React.FC<AssessmentFeedbackDashboardProps> = ({
  totalScore,
  percentage,
  readinessStatus,
  topicBreakdown,
  strengths,
  improvements,
  feedback
}) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Exam Ready': return 'text-green-400';
      case 'Developing': return 'text-yellow-400';
      default: return 'text-red-400';
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white font-serif">
      <div className="mx-auto w-full max-w-4xl px-6 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-teal-400 mb-4">
            Assessment Complete
          </h1>
          <h2 className="text-2xl text-gray-300">
            Topic Mastery Assessment Results
          </h2>
        </div>

        {/* Overall Results */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <div className="bg-[#18181b] rounded-lg p-6 text-center">
            <div className="text-4xl font-bold text-teal-400 mb-2">{totalScore}/40</div>
            <div className="text-gray-400">Total Score</div>
          </div>

          <div className="bg-[#18181b] rounded-lg p-6 text-center">
            <div className="text-4xl font-bold text-teal-400 mb-2">{percentage}%</div>
            <div className="text-gray-400">Mastery Level</div>
          </div>

          <div className="bg-[#18181b] rounded-lg p-6 text-center">
            <div className={`text-xl font-semibold mb-2 ${getStatusColor(readinessStatus)}`}>
              {readinessStatus}
            </div>
            <div className="text-gray-400">Readiness Status</div>
          </div>
        </div>

        {/* Topic Performance */}
        <div className="bg-[#18181b] rounded-lg p-6 mb-8">
          <h3 className="text-xl font-semibold text-white mb-6">Topic Performance</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {topicBreakdown.map((topic, index) => (
              <div key={index} className="bg-gray-800 rounded-lg p-4">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-gray-300 font-medium">{topic.topic}</span>
                  <span className="text-teal-400 font-semibold">{topic.score}/{topic.total}</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-2">
                  <div
                    className="bg-teal-500 h-2 rounded-full"
                    style={{ width: `${topic.percentage}%` }}
                  ></div>
                </div>
                <div className="text-right text-sm text-gray-400 mt-1">{topic.percentage}%</div>
              </div>
            ))}
          </div>
        </div>

        {/* Strengths and Improvements */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div className="bg-[#18181b] rounded-lg p-6">
            <h3 className="text-xl font-semibold text-green-400 mb-4 flex items-center gap-2">
              <CheckCircle className="h-5 w-5" />
              Strengths
            </h3>
            <ul className="space-y-2">
              {strengths.map((strength, index) => (
                <li key={index} className="text-gray-300 flex items-start gap-2">
                  <span className="text-green-400 mt-1">•</span>
                  {strength}
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-[#18181b] rounded-lg p-6">
            <h3 className="text-xl font-semibold text-orange-400 mb-4 flex items-center gap-2">
              <Target className="h-5 w-5" />
              Areas for Improvement
            </h3>
            <ul className="space-y-2">
              {improvements.map((improvement, index) => (
                <li key={index} className="text-gray-300 flex items-start gap-2">
                  <span className="text-orange-400 mt-1">•</span>
                  {improvement}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Examiner Feedback */}
        <div className="bg-[#18181b] rounded-lg p-6 mb-8">
          <h3 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
            <BookOpen className="h-5 w-5" />
            Examiner Feedback
          </h3>
          <div className="space-y-3 text-gray-300">
            {feedback.map((item, index) => (
              <p key={index}>{item}</p>
            ))}
          </div>
        </div>

        {/* Navigation */}
        <div className="text-center">
          <button
            onClick={() => window.history.back()}
            className="px-6 py-3 border border-gray-600 text-gray-400 rounded-lg hover:border-teal-500 hover:text-teal-500 transition-colors"
          >
            Return to Lessons
          </button>
        </div>
      </div>
    </div>
  );
};

export default AssessmentFeedbackDashboard;