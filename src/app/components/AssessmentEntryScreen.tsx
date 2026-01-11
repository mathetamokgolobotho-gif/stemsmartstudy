import React, { useState, useRef, useEffect } from 'react';
import { Clock, FileText, AlertTriangle } from 'lucide-react';

interface AssessmentEntryScreenProps {
  onStartAssessment: () => void;
}

const AssessmentEntryScreen: React.FC<AssessmentEntryScreenProps> = ({ onStartAssessment }) => {
  const [hasScrolledToBottom, setHasScrolledToBottom] = useState(false);
  const rulesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (rulesRef.current) {
        const { scrollTop, scrollHeight, clientHeight } = rulesRef.current;
        const isAtBottom = scrollTop + clientHeight >= scrollHeight - 10; // 10px tolerance
        setHasScrolledToBottom(isAtBottom);
      }
    };

    const rulesElement = rulesRef.current;
    if (rulesElement) {
      rulesElement.addEventListener('scroll', handleScroll);
      return () => rulesElement.removeEventListener('scroll', handleScroll);
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white font-serif">
      <div className="mx-auto w-full max-w-4xl px-6 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-teal-400 mb-4 tracking-tight">
            Topic Mastery Assessment
          </h1>
          <h2 className="text-2xl text-gray-300 mb-2">
            DNA & Genetic Information
          </h2>
          <div className="flex items-center justify-center gap-8 text-gray-400">
            <span>Life Sciences – Grade 12</span>
            <span>•</span>
            <div className="flex items-center gap-2">
              <Clock className="h-5 w-5" />
              <span>40–45 minutes</span>
            </div>
            <span>•</span>
            <span>40 marks</span>
          </div>
        </div>

        {/* Assessment Rules */}
        <div className="bg-[#18181b] rounded-lg p-8 mb-8">
          <h3 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
            <FileText className="h-5 w-5" />
            Assessment Rules
          </h3>

          <div
            ref={rulesRef}
            className="max-h-64 overflow-y-auto border border-gray-700 rounded p-4 bg-gray-900"
          >
            <ul className="space-y-4 text-gray-300 leading-relaxed">
              <li>Questions appear one at a time</li>
              <li>Forward-only navigation (no backtracking)</li>
              <li>Answers hidden until submission</li>
              <li>Submission is final and irreversible</li>
            </ul>
          </div>

          {!hasScrolledToBottom && (
            <div className="mt-4 text-sm text-gray-500 text-center">
              Please scroll to the bottom to continue
            </div>
          )}
        </div>

        {/* Warning */}
        <div className="bg-orange-900/20 border border-orange-500/30 rounded-lg p-6 mb-8">
          <div className="flex items-start gap-3">
            <AlertTriangle className="h-5 w-5 text-orange-400 mt-0.5 flex-shrink-0" />
            <div>
              <h4 className="font-semibold text-orange-400 mb-2">Important Notice</h4>
              <p className="text-gray-300 text-sm">
                This assessment measures mastery of DNA and genetic information concepts.
                Ensure you have uninterrupted time available before proceeding.
              </p>
            </div>
          </div>
        </div>

        {/* Start Button */}
        <div className="text-center">
          <button
            onClick={onStartAssessment}
            disabled={!hasScrolledToBottom}
            className="px-8 py-4 bg-teal-600 text-white font-semibold rounded-lg hover:bg-teal-700 disabled:bg-gray-600 disabled:cursor-not-allowed transition-colors duration-200"
          >
            Begin Assessment
          </button>
        </div>
      </div>
    </div>
  );
};

export default AssessmentEntryScreen;