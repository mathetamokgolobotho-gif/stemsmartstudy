import { Link } from "react-router-dom";
import { BookOpen, ArrowRight, TrendingUp } from "lucide-react";
import topicsData from "../../data/topics.json";

export default function DashboardPage() {
  const topics = topicsData;

  const continueLesson = topics.find(t => t.progress > 0 && t.progress < 100) || topics[0];
  const overallProgress = Math.round(
    topics.reduce((sum, t) => sum + t.progress, 0) / topics.length
  );

  return (
    <div className="min-h-screen bg-[#0a0a0f]">
      {/* Header */}
      <header className="border-b border-gray-800">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-4">
          <div className="flex items-center justify-between">
            <Link to="/dashboard" className="flex items-center gap-2">
              <BookOpen className="h-5 sm:h-6 w-5 sm:w-6 text-teal-500" />
              <span className="text-lg sm:text-xl text-white">STEM SmartStudy</span>
            </Link>
            <Link
              to="/progress"
              className="flex items-center gap-2 rounded-lg bg-[#18181b] px-3 sm:px-4 py-2 text-sm text-gray-300 transition-colors hover:bg-[#27272a]"
            >
              <TrendingUp className="h-4 w-4" />
              Progress
            </Link>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-8 sm:py-12">
        {/* Welcome Section */}
        <div className="mb-8 sm:mb-12">
          <h1 className="mb-2 text-2xl sm:text-3xl text-white">Welcome back</h1>
          <p className="text-sm sm:text-base text-gray-400">Ready to continue your study session?</p>
        </div>

        {/* Overall Progress */}
        <div className="mb-8 sm:mb-12 rounded-xl bg-[#18181b] p-6 sm:p-8">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg sm:text-xl text-white">Overall Progress</h2>
            <span className="text-xl sm:text-2xl text-teal-500">{overallProgress}%</span>
          </div>
          <div className="h-3 overflow-hidden rounded-full bg-[#27272a]">
            <div
              className="h-full bg-teal-500 transition-all duration-300"
              style={{ width: `${overallProgress}%` }}
            />
          </div>
        </div>

        {/* Continue Learning */}
        <div className="mb-6 sm:mb-8">
          <h2 className="mb-3 sm:mb-4 text-lg sm:text-xl text-white">Continue where you left off</h2>
          <Link
            to={`/topics/${continueLesson.id}`}
            className="group flex items-center justify-between rounded-xl bg-teal-500/10 p-4 sm:p-6 ring-1 ring-teal-500/20 transition-all hover:bg-teal-500/15"
          >
            <div>
              <h3 className="mb-1 text-base sm:text-lg text-white">{continueLesson.name}</h3>
              <p className="text-sm text-gray-400">
                {Math.round(continueLesson.progress / 100 * continueLesson.estimatedLessons)} of {continueLesson.estimatedLessons} lessons completed
              </p>
            </div>
            <ArrowRight className="h-5 w-5 text-teal-500 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Topic Cards */}
        <div>
          <h2 className="mb-3 sm:mb-4 text-lg sm:text-xl text-white">All Topics</h2>
          <div className="grid gap-3 sm:gap-4 md:grid-cols-2 lg:grid-cols-3">
            {topics.map((topic) => {
              if (topic.comingSoon) {
                return (
                  <div
                    key={topic.id}
                    className="rounded-xl bg-[#18181b] p-4 sm:p-6 opacity-60 cursor-not-allowed relative"
                  >
                    <div className="absolute inset-0 rounded-xl bg-yellow-900/20 border border-yellow-600/50"></div>
                    <div className="relative z-10">
                      <div className="mb-3 sm:mb-4 flex items-start justify-between">
                        <h3 className="text-base sm:text-lg text-white">
                          {topic.name}
                        </h3>
                        <span className="text-sm text-gray-400">0%</span>
                      </div>

                      <div className="mb-3 h-2 overflow-hidden rounded-full bg-[#27272a]">
                        <div
                          className="h-full bg-gray-500 transition-all duration-300"
                          style={{ width: `0%` }}
                        />
                      </div>

                      <p className="text-sm text-yellow-300 font-semibold mb-2">
                        Coming Soon
                      </p>
                      <p className="text-xs text-yellow-200/70">
                        This topic is under development and will be available shortly.
                      </p>
                      <p className="text-sm text-gray-400 mt-2">
                        0 / 0 lessons
                      </p>
                    </div>
                  </div>
                );
              }

              return (
                <Link
                  key={topic.id}
                  to={`/topics/${topic.id}`}
                  className="group rounded-xl bg-[#18181b] p-4 sm:p-6 transition-all hover:bg-[#27272a]"
                >
                  <div className="mb-3 sm:mb-4 flex items-start justify-between">
                    <h3 className="text-base sm:text-lg text-white group-hover:text-teal-500 transition-colors">
                      {topic.name}
                    </h3>
                    <span className="text-sm text-gray-400">{topic.progress}%</span>
                  </div>

                  <div className="mb-3 h-2 overflow-hidden rounded-full bg-[#27272a]">
                    <div
                      className="h-full bg-teal-500 transition-all duration-300"
                      style={{ width: `${topic.progress}%` }}
                    />
                  </div>

                  <p className="text-sm text-gray-400">
                    {Math.round(topic.progress / 100 * topic.estimatedLessons)} / {topic.estimatedLessons} lessons
                  </p>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
