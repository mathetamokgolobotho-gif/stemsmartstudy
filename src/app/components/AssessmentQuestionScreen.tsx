import React, { useState, useEffect } from 'react';
import { Clock, ChevronRight } from 'lucide-react';

interface Question {
  id: string;
  type: 'mcq' | 'short-answer' | 'extended';
  section: string;
  question: string;
  options?: string[];
  marks: number;
}

interface AssessmentQuestionScreenProps {
  question: Question;
  questionNumber: number;
  totalQuestions: number;
  timeRemaining: number;
  answer: string;
  onAnswerChange: (answer: string) => void;
  onNext: () => void;
  isLastQuestion: boolean;
}

const AssessmentQuestionScreen: React.FC<AssessmentQuestionScreenProps> = ({
  question,
  questionNumber,
  totalQuestions,
  timeRemaining,
  answer,
  onAnswerChange,
  onNext,
  isLastQuestion
}) => {
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleSubmit = () => {
    onNext();
  };

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white font-serif">
      <div className="mx-auto w-full max-w-4xl px-6 py-8">
        {/* Header with Progress and Timer */}
        <div className="flex justify-between items-center mb-8">
          <div className="text-gray-400">
            Question {questionNumber} of {totalQuestions}
          </div>
          <div className="flex items-center gap-2 text-gray-400">
            <Clock className="h-4 w-4" />
            <span className="font-mono">{formatTime(timeRemaining)}</span>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-gray-700 rounded-full h-1 mb-8">
          <div
            className="bg-teal-500 h-1 rounded-full transition-all duration-300"
            style={{ width: `${(questionNumber / totalQuestions) * 100}%` }}
          ></div>
        </div>

        {/* Question Card */}
        <div className="bg-[#18181b] rounded-lg p-8 mb-8">
          <div className="mb-6">
            <div className="flex items-center gap-3 mb-4">
              <span className="px-3 py-1 bg-teal-900/30 text-teal-400 text-sm font-medium rounded">
                Section {question.section} • {question.marks} mark{question.marks !== 1 ? 's' : ''}
              </span>
            </div>
            <h2 className="text-xl text-white leading-relaxed">
              {question.question}
            </h2>
          </div>

          {/* Answer Input */}
          {question.type === 'mcq' && question.options ? (
            <div className="space-y-3">
              {question.options.map((option, index) => (
                <label key={index} className="flex items-center gap-4 p-4 border border-gray-600 rounded-lg hover:border-gray-500 cursor-pointer">
                  <input
                    type="radio"
                    name={question.id}
                    value={option}
                    checked={answer === option}
                    onChange={(e) => onAnswerChange(e.target.value)}
                    className="text-teal-500 focus:ring-teal-500"
                  />
                  <span className="text-gray-300">{option}</span>
                </label>
              ))}
            </div>
          ) : (
            <textarea
              value={answer}
              onChange={(e) => onAnswerChange(e.target.value)}
              placeholder="Enter your answer here"
              className="w-full bg-gray-800 border border-gray-600 rounded-lg p-4 text-white placeholder-gray-400 focus:border-teal-500 focus:ring-1 focus:ring-teal-500 resize-none"
              rows={question.type === 'extended' ? 12 : 6}
            />
          )}
        </div>

        {/* Navigation */}
        <div className="flex justify-end">
          <button
            onClick={handleSubmit}
            className="flex items-center gap-2 px-6 py-3 bg-teal-600 text-white font-semibold rounded-lg hover:bg-teal-700 transition-colors"
          >
            {isLastQuestion ? 'Submit Assessment' : 'Next Question'}
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default AssessmentQuestionScreen;