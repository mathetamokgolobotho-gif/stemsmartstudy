import { useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, BookOpen, CheckCircle2, XCircle } from "lucide-react";
import quizzesData from "../../data/quizzes.json";

export default function QuizPage() {
  const { quizId } = useParams();
  const navigate = useNavigate();
  
  const quiz = quizzesData.find(q => q.id === quizId);

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [score, setScore] = useState(0);

  if (!quiz) {
    return (
      <div className="min-h-screen bg-[#0a0a0f] flex items-center justify-center">
        <div className="text-white text-center">
          <h1 className="text-2xl mb-4">Quiz Not Found</h1>
          <Link to="/dashboard" className="text-teal-500 hover:text-teal-400">
            Return to Dashboard
          </Link>
        </div>
      </div>
    );
  }

  const handleAnswerSelect = (index: number) => {
    if (!showFeedback) {
      setSelectedAnswer(index);
    }
  };

  const handleSubmit = () => {
    if (selectedAnswer !== null) {
      setShowFeedback(true);
      if (selectedAnswer === quiz.questions[currentQuestion].correctAnswer) {
        setScore(score + 1);
      }
    }
  };

  const handleNext = () => {
    if (currentQuestion < quiz.questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setShowFeedback(false);
    } else {
      // Quiz complete
      navigate("/dashboard");
    }
  };

  const isCorrect = selectedAnswer === quiz.questions[currentQuestion].correctAnswer;
  const progress = ((currentQuestion + 1) / quiz.questions.length) * 100;

  return (
    <div className="min-h-screen bg-[#0a0a0f]">
      {/* Header */}
      <header className="border-b border-gray-800">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 py-4">
          <div className="flex items-center justify-between">
            <Link
              to={`/lesson/${quizId}`}
              className="flex items-center gap-2 text-gray-400 hover:text-teal-500 transition-colors"
            >
              <ArrowLeft className="h-5 w-5" />
              <span>Back to Lesson</span>
            </Link>
            <div className="flex items-center gap-2">
              <BookOpen className="h-5 w-5 text-teal-500" />
              <span className="text-white">STEM SmartStudy</span>
            </div>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-3xl px-4 sm:px-6 py-8 sm:py-12">
        {/* Progress */}
        <div className="mb-6 sm:mb-8">
          <div className="mb-3 flex items-center justify-between text-sm">
            <span className="text-gray-400">
              Question {currentQuestion + 1} of {quiz.questions.length}
            </span>
            <span className="text-gray-400">
              Score: {score}/{quiz.questions.length}
            </span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-[#18181b]">
            <div
              className="h-full bg-teal-500 transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Question Card */}
        <div className="mb-6 sm:mb-8 rounded-xl bg-[#18181b] p-6 sm:p-8">
          <h2 className="mb-6 sm:mb-8 text-xl sm:text-2xl text-white">
            {quiz.questions[currentQuestion].question}
          </h2>

          {/* Answer Options */}
          <div className="space-y-3">
            {quiz.questions[currentQuestion].options.map((option, index) => {
              const isSelected = selectedAnswer === index;
              const isCorrectAnswer = index === quiz.questions[currentQuestion].correctAnswer;
              const showCorrect = showFeedback && isCorrectAnswer;
              const showIncorrect = showFeedback && isSelected && !isCorrect;

              return (
                <button
                  key={index}
                  onClick={() => handleAnswerSelect(index)}
                  disabled={showFeedback}
                  className={`w-full rounded-lg p-3 sm:p-4 text-left transition-all ${
                    showCorrect
                      ? "bg-teal-500/20 ring-2 ring-teal-500"
                      : showIncorrect
                      ? "bg-red-500/20 ring-2 ring-red-500"
                      : isSelected
                      ? "bg-[#27272a] ring-2 ring-teal-500"
                      : "bg-[#27272a] hover:bg-[#3f3f46]"
                  } ${showFeedback ? "cursor-default" : "cursor-pointer"}`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm sm:text-base text-white">{option}</span>
                    {showCorrect && <CheckCircle2 className="h-4 sm:h-5 w-4 sm:w-5 text-teal-500" />}
                    {showIncorrect && <XCircle className="h-4 sm:h-5 w-4 sm:w-5 text-red-500" />}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Feedback */}
        {showFeedback && (
          <div
            className={`mb-6 sm:mb-8 rounded-xl p-4 sm:p-6 ${
              isCorrect
                ? "bg-teal-500/10 ring-1 ring-teal-500/20"
                : "bg-red-500/10 ring-1 ring-red-500/20"
            }`}
          >
            <div className="mb-3 flex items-center gap-2">
              {isCorrect ? (
                <>
                  <CheckCircle2 className="h-4 sm:h-5 w-4 sm:w-5 text-teal-500" />
                  <span className="text-base sm:text-lg text-teal-500">Correct!</span>
                </>
              ) : (
                <>
                  <XCircle className="h-4 sm:h-5 w-4 sm:w-5 text-red-500" />
                  <span className="text-base sm:text-lg text-red-500">Not quite</span>
                </>
              )}
            </div>
            <p className="text-sm sm:text-base text-gray-300">{quiz.questions[currentQuestion].explanation}</p>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex justify-end gap-3">
          {!showFeedback ? (
            <button
              onClick={handleSubmit}
              disabled={selectedAnswer === null}
              className={`rounded-lg px-4 sm:px-6 py-2 sm:py-3 text-sm sm:text-base transition-colors ${
                selectedAnswer === null
                  ? "bg-gray-700 text-gray-500 cursor-not-allowed"
                  : "bg-teal-500 text-white hover:bg-teal-600"
              }`}
            >
              Submit Answer
            </button>
          ) : (
            <button
              onClick={handleNext}
              className="rounded-lg bg-teal-500 px-4 sm:px-6 py-2 sm:py-3 text-sm sm:text-base text-white transition-colors hover:bg-teal-600"
            >
              {currentQuestion < quiz.questions.length - 1 ? "Next Question" : "Finish"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
