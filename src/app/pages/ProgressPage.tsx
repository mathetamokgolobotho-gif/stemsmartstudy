import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, BookOpen, TrendingUp, Trophy, Target, ChevronRight } from "lucide-react";

export default function ProgressPage() {
  const navigate = useNavigate();

  const topics = [
    { name: "DNA and Genetic Information", mastery: 45, strength: true, slug: "dna-genetic-information" },
    { name: "Cell Division: Meiosis", mastery: 0, strength: false, comingSoon: true },
    { name: "Modes of Reproduction in Vertebrate Animals", mastery: 0, strength: false, comingSoon: true },
    { name: "Reproduction in Humans", mastery: 0, strength: false, comingSoon: true },
    { name: "Principles of Genetics and Patterns of Inheritance", mastery: 0, strength: false, comingSoon: true },
    { name: "Human Interaction and Response to Environmental Stimuli", mastery: 0, strength: false, comingSoon: true },
    { name: "Endocrine Regulation and Homeostasis in Humans", mastery: 0, strength: false, comingSoon: true },
    { name: "Environmental Responses in Plants", mastery: 0, strength: false, comingSoon: true },
    { name: "Natural Selection and Evolutionary Change", mastery: 0, strength: false, comingSoon: true },
    { name: "The Evolutionary History of Humans", mastery: 0, strength: false, comingSoon: true },
  ];

  const overallMastery = Math.round(
    topics.reduce((sum, t) => sum + t.mastery, 0) / topics.length
  );

  const strengths = topics.filter(t => t.strength && !t.comingSoon);
  const areasForImprovement = topics.filter(t => !t.strength && !t.comingSoon && t.mastery < 60);
  const comingSoonTopics = topics.filter(t => t.comingSoon);

  return (
    <div className="min-h-screen bg-[#0a0a0f]">
      {/* Header */}
      <header className="border-b border-gray-800">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 py-4">
          <div className="flex items-center justify-between">
            <Link
              to="/dashboard"
              className="flex items-center gap-2 text-gray-400 hover:text-teal-500 transition-colors"
            >
              <ArrowLeft className="h-5 w-5" />
              <span>Back to Dashboard</span>
            </Link>
            <Link to="/dashboard" className="flex items-center gap-2">
              <BookOpen className="h-5 w-5 text-teal-500" />
              <span className="text-white">STEM SmartStudy</span>
            </Link>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-5xl px-4 sm:px-6 py-8 sm:py-12">
        {/* Page Header */}
        <div className="mb-8 sm:mb-12">
          <h1 className="mb-2 text-3xl sm:text-4xl text-white">Your Progress</h1>
          <p className="text-sm sm:text-base text-gray-400">Track your learning journey</p>
        </div>

        {/* Overall Mastery */}
        <div className="mb-8 sm:mb-12 rounded-xl bg-[#18181b] p-6 sm:p-8">
          <div className="mb-4 sm:mb-6 flex items-center gap-3">
            <div className="flex h-10 sm:h-12 w-10 sm:w-12 items-center justify-center rounded-full bg-teal-500/10">
              <TrendingUp className="h-5 sm:h-6 w-5 sm:w-6 text-teal-500" />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl text-white">Overall Mastery</h2>
              <p className="text-sm sm:text-base text-gray-400">Across all topics</p>
            </div>
          </div>

          <div className="mb-4 flex items-end justify-between">
            <span className="text-4xl sm:text-5xl text-teal-500">{overallMastery}%</span>
            <span className="text-sm sm:text-base text-gray-400">Keep going!</span>
          </div>

          <div className="h-3 sm:h-4 overflow-hidden rounded-full bg-[#27272a]">
            <div
              className="h-full bg-teal-500 transition-all duration-300"
              style={{ width: `${overallMastery}%` }}
            />
          </div>
        </div>

        {/* Strengths */}
        <div className="mb-8 sm:mb-12">
          <div className="mb-4 sm:mb-6 flex items-center gap-3">
            <div className="flex h-8 sm:h-10 w-8 sm:w-10 items-center justify-center rounded-full bg-teal-500/10">
              <Trophy className="h-4 sm:h-5 w-4 sm:w-5 text-teal-500" />
            </div>
            <h2 className="text-xl sm:text-2xl text-white">Your Strengths</h2>
          </div>

          {strengths.length > 0 ? (
            <div className="grid gap-3 sm:gap-4 md:grid-cols-2">
              {strengths.map((topic) => (
                <div
                  key={topic.name}
                  className="rounded-xl bg-[#18181b] p-4 sm:p-6"
                >
                  <div className="mb-3 flex items-center justify-between">
                    <h3 className="text-base sm:text-lg text-white">{topic.name}</h3>
                    <span className="text-sm sm:text-base text-teal-500">{topic.mastery}%</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-[#27272a]">
                    <div
                      className="h-full bg-teal-500"
                      style={{ width: `${topic.mastery}%` }}
                    />
                  </div>
                  <p className="mt-3 text-sm text-gray-400">
                    You're doing great in this topic
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-xl bg-[#18181b] p-6 sm:p-8 text-center">
              <p className="text-sm sm:text-base text-gray-400">
                Complete more lessons to identify your strengths
              </p>
            </div>
          )}
        </div>

        {/* Areas for Improvement */}
        <div className="mb-8 sm:mb-12">
          <div className="mb-4 sm:mb-6 flex items-center gap-3">
            <div className="flex h-8 sm:h-10 w-8 sm:w-10 items-center justify-center rounded-full bg-yellow-500/10">
              <Target className="h-4 sm:h-5 w-4 sm:w-5 text-yellow-500" />
            </div>
            <h2 className="text-xl sm:text-2xl text-white">Focus Areas</h2>
          </div>

          {areasForImprovement.length > 0 ? (
            <div className="grid gap-3 sm:gap-4 md:grid-cols-2">
              {areasForImprovement.map((topic) => (
                <div
                  key={topic.name}
                  className="rounded-xl bg-[#18181b] p-4 sm:p-6"
                >
                  <div className="mb-3 flex items-center justify-between">
                    <h3 className="text-base sm:text-lg text-white">{topic.name}</h3>
                    <span className="text-sm sm:text-base text-gray-400">{topic.mastery}%</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-[#27272a]">
                    <div
                      className="h-full bg-yellow-500"
                      style={{ width: `${topic.mastery}%` }}
                    />
                  </div>
                  <p className="mt-3 text-sm text-gray-400">
                    More practice will help improve this area
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-xl bg-[#18181b] p-6 sm:p-8 text-center">
              <p className="text-sm sm:text-base text-gray-400">
                You're doing well across all topics!
              </p>
            </div>
          )}
        </div>

        {/* Topic Mastery Overview */}
        <div>
          <h2 className="mb-4 sm:mb-6 text-xl sm:text-2xl text-white">Topic Mastery Overview</h2>
          <div className="space-y-3 sm:space-y-4">
            {topics.filter(t => !t.comingSoon).map((topic) => (
              <button
                key={topic.name}
                onClick={() => navigate(`/topic-analytics/${topic.slug}`)}
                className="rounded-xl bg-[#18181b] p-4 sm:p-6 w-full text-left hover:bg-[#27272a] transition-colors"
              >
                <div className="mb-3 flex items-center justify-between">
                  <h3 className="text-base sm:text-lg text-white">{topic.name}</h3>
                  <div className="flex items-center gap-3">
                    <span className={`text-base sm:text-lg ${
                      topic.mastery >= 70
                        ? "text-teal-500"
                        : topic.mastery >= 40
                        ? "text-yellow-500"
                        : "text-gray-400"
                    }`}>
                      {topic.mastery}%
                    </span>
                    <ChevronRight className="w-5 h-5 text-gray-500" />
                  </div>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-[#27272a]">
                  <div
                    className={`h-full transition-all duration-300 ${
                      topic.mastery >= 70
                        ? "bg-teal-500"
                        : topic.mastery >= 40
                        ? "bg-yellow-500"
                        : "bg-gray-600"
                    }`}
                    style={{ width: `${topic.mastery}%` }}
                  />
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Coming Soon Topics */}
        {comingSoonTopics.length > 0 && (
          <div className="mt-8 sm:mt-12">
            <h2 className="mb-4 sm:mb-6 text-xl sm:text-2xl text-white">Upcoming Topics</h2>
            <div className="rounded-xl bg-yellow-900/30 border border-yellow-600/50 p-6 sm:p-8">
              <p className="text-yellow-300 font-semibold mb-4">Coming Soon: These topics are under development and will be available shortly.</p>
              <div className="grid gap-3 sm:gap-4 md:grid-cols-2">
                {comingSoonTopics.map((topic) => (
                  <div
                    key={topic.name}
                    className="rounded-lg bg-[#18181b] p-4 opacity-60 cursor-not-allowed"
                  >
                    <h3 className="text-base sm:text-lg text-gray-300">{topic.name}</h3>
                    <p className="text-sm text-gray-500 mt-2">0 / 0 lessons</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
