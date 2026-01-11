import { useNavigate } from "react-router-dom";
import { BookOpen, Lock } from "lucide-react";

export default function GradeSelectionPage() {
  const navigate = useNavigate();

  const grades = [
    { number: 10, available: false },
    { number: 11, available: false },
    { number: 12, available: true },
  ];

  const handleGradeSelect = (gradeNumber: number, available: boolean) => {
    if (available) {
      navigate("/dashboard");
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0f] px-4 sm:px-6 py-12 sm:py-16">
      <div className="mx-auto max-w-2xl">
        {/* Header */}
        <div className="mb-8 sm:mb-12 text-center">
          <div className="mb-3 inline-flex items-center gap-2">
            <BookOpen className="h-6 sm:h-7 w-6 sm:w-7 text-teal-500" />
            <span className="text-xl sm:text-2xl text-white">STEM SmartStudy</span>
          </div>
        </div>

        <h1 className="mb-3 sm:mb-4 text-center text-2xl sm:text-3xl text-white">
          Select your grade
        </h1>
        <p className="mb-8 sm:mb-12 text-center text-sm sm:text-base text-gray-400">
          Choose your current grade to get started
        </p>

        {/* Grade Cards */}
        <div className="space-y-3 sm:space-y-4">
          {grades.map((grade) => (
            <button
              key={grade.number}
              onClick={() => handleGradeSelect(grade.number, grade.available)}
              disabled={!grade.available}
              className={`w-full rounded-xl p-6 sm:p-8 text-left transition-all ${
                grade.available
                  ? "bg-[#18181b] hover:bg-[#27272a] cursor-pointer ring-1 ring-transparent hover:ring-teal-500"
                  : "bg-[#18181b]/40 cursor-not-allowed opacity-60"
              }`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="mb-2 text-xl sm:text-2xl text-white">
                    Grade {grade.number}
                  </h2>
                  {grade.available ? (
                    <p className="text-sm sm:text-base text-gray-400">Life Science</p>
                  ) : (
                    <div className="flex items-center gap-2 text-gray-500">
                      <Lock className="h-4 w-4" />
                      <span className="text-sm sm:text-base">Coming soon</span>
                    </div>
                  )}
                </div>

                {grade.available && (
                  <div className="flex h-10 sm:h-12 w-10 sm:w-12 items-center justify-center rounded-full bg-teal-500/10">
                    <div className="h-2 sm:h-3 w-2 sm:w-3 rounded-full bg-teal-500" />
                  </div>
                )}
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
