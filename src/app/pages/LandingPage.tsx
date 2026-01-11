import { Link } from "react-router-dom";
import { BookOpen, Target, TrendingUp } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#0a0a0f] text-foreground">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 py-12 sm:py-16">
        {/* Logo/Brand */}
        <div className="mb-16 sm:mb-20 text-center">
          <div className="mb-3 inline-flex items-center gap-2">
            <BookOpen className="h-6 sm:h-8 w-6 sm:w-8 text-teal-500" />
            <h1 className="text-2xl sm:text-3xl tracking-tight text-white">STEM SmartStudy</h1>
          </div>
          <p className="text-gray-400">Grade 12 Life Science</p>
        </div>

        {/* Hero Section */}
        <div className="mb-16 sm:mb-20 text-center">
          <h2 className="mb-4 sm:mb-6 text-3xl sm:text-4xl lg:text-5xl tracking-tight text-white">
            Master STEM exams
            <br />
            with focused, structured study
          </h2>
          <p className="mx-auto mb-8 sm:mb-10 max-w-xl sm:max-w-2xl text-lg sm:text-xl text-gray-400">
            A structured learning platform for high school STEM subjects — built to help students practice, test, and improve with clarity.
          </p>
          
          <Link
            to="/dashboard"
            className="inline-flex h-10 sm:h-12 items-center justify-center rounded-lg bg-teal-500 px-6 sm:px-8 text-sm sm:text-base text-white transition-colors hover:bg-teal-600"
          >
            Start Learning
          </Link>
          
          <p className="mt-4 text-sm text-gray-500">
            No account needed • Early access beta
          </p>
          
          <p className="mt-6 text-xs text-gray-500">
            Life Science (Grade 12) is currently available as our first beta subject.
          </p>
        </div>

        {/* Features */}
        <div className="grid gap-6 sm:gap-8 md:grid-cols-3">
          <div className="rounded-xl bg-[#18181b] p-6 sm:p-8">
            <Target className="mb-3 sm:mb-4 h-8 sm:h-10 w-8 sm:w-10 text-teal-500" />
            <h3 className="mb-2 sm:mb-3 text-lg sm:text-xl text-white">Exam-Focused</h3>
            <p className="text-sm sm:text-base text-gray-400">
              Lessons and practice are designed around real exam standards — not fluff.
            </p>
          </div>

          <div className="rounded-xl bg-[#18181b] p-6 sm:p-8">
            <TrendingUp className="mb-3 sm:mb-4 h-8 sm:h-10 w-8 sm:w-10 text-teal-500" />
            <h3 className="mb-2 sm:mb-3 text-lg sm:text-xl text-white">Practice & Test</h3>
            <p className="text-sm sm:text-base text-gray-400">
              Learn concepts, test yourself, and reinforce understanding through assessments.
            </p>
          </div>

          <div className="rounded-xl bg-[#18181b] p-6 sm:p-8">
            <BookOpen className="mb-3 sm:mb-4 h-8 sm:h-10 w-8 sm:w-10 text-teal-500" />
            <h3 className="mb-2 sm:mb-3 text-lg sm:text-xl text-white">Clear Structure</h3>
            <p className="text-sm sm:text-base text-gray-400">
              Organized content with a clear path from learning to mastery.
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-16 sm:mt-20 text-center">
          <p className="text-sm text-gray-500">
            More STEM subjects coming soon
          </p>
        </div>
      </div>
    </div>
  );
}
