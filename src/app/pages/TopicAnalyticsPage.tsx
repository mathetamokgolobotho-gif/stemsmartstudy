import { Link, useParams } from "react-router-dom";
import { ArrowLeft, BookOpen, TrendingUp, BarChart3, Clock, CheckCircle2, Circle } from "lucide-react";

export default function TopicAnalyticsPage() {
  const { topicSlug } = useParams();

  // Sample data structure - in a real app, this would be fetched based on topicSlug
  const topicAnalytics = {
    id: "dna-genetic-information",
    name: "DNA and Genetic Information",
    overallProgress: 45,
    totalLessons: 8,
    completedLessons: 3,
    inProgressLessons: 2,
    notStartedLessons: 3,
    estimatedDuration: "10 hours",
    actualTimespent: "4 hours 30 minutes",
    difficulty: "intermediate",
    lessons: [
      {
        id: 1,
        title: "DNA Structure and Function",
        status: "completed",
        progress: 100,
        duration: "25 min",
        timeSpent: "28 min",
        mastery: 85,
        sectionScores: [
          { section: "Introduction to DNA", score: 90 },
          { section: "Components of DNA", score: 85 },
          { section: "Double Helix Structure", score: 80 },
          { section: "Complementary Base Pairing", score: 85 },
        ],
        completedAt: "Jan 8, 2026",
      },
      {
        id: 2,
        title: "DNA Replication",
        status: "completed",
        progress: 100,
        duration: "25 min",
        timeSpent: "32 min",
        mastery: 78,
        sectionScores: [
          { section: "Overview of DNA Replication", score: 75 },
          { section: "Steps of DNA Replication", score: 80 },
          { section: "Enzymes and Proteins Involved", score: 75 },
          { section: "Semi-Conservative Replication", score: 80 },
        ],
        completedAt: "Jan 9, 2026",
      },
      {
        id: 3,
        title: "Genetic Code and Protein Synthesis",
        status: "in-progress",
        progress: 60,
        duration: "30 min",
        timeSpent: "18 min",
        mastery: 62,
        sectionScores: [
          { section: "Transcription Process", score: 65 },
          { section: "Translation Mechanism", score: 60 },
          { section: "Codons and Anticodons", score: null },
        ],
        lastAccessedAt: "Jan 11, 2026",
      },
      {
        id: 4,
        title: "Gene Expression and Regulation",
        status: "in-progress",
        progress: 40,
        duration: "30 min",
        timeSpent: "12 min",
        mastery: 45,
        sectionScores: [
          { section: "Gene Expression Overview", score: 50 },
          { section: "Transcriptional Regulation", score: 40 },
          { section: "Post-Transcriptional Modification", score: null },
        ],
        lastAccessedAt: "Jan 10, 2026",
      },
      {
        id: 5,
        title: "Mutations and Genetic Variation",
        status: "not-started",
        progress: 0,
        duration: "28 min",
        timeSpent: "0 min",
        mastery: 0,
        sectionScores: [],
      },
      {
        id: 6,
        title: "Biotechnology Applications",
        status: "not-started",
        progress: 0,
        duration: "30 min",
        timeSpent: "0 min",
        mastery: 0,
        sectionScores: [],
      },
      {
        id: 7,
        title: "Chapter Summary and Key Terms",
        status: "not-started",
        progress: 0,
        duration: "20 min",
        timeSpent: "0 min",
        mastery: 0,
        sectionScores: [],
      },
      {
        id: 8,
        title: "Practice Exam Questions",
        status: "not-started",
        progress: 0,
        duration: "45 min",
        timeSpent: "0 min",
        mastery: 0,
        sectionScores: [],
      },
    ],
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle2 className="w-5 h-5 text-teal-500" />;
      case "in-progress":
        return <Circle className="w-5 h-5 text-yellow-500 fill-yellow-500" />;
      default:
        return <Circle className="w-5 h-5 text-gray-600" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-teal-500/10 border-teal-500/30";
      case "in-progress":
        return "bg-yellow-500/10 border-yellow-500/30";
      default:
        return "bg-gray-800/50 border-gray-700/50";
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0f]">
      {/* Header */}
      <header className="border-b border-gray-800">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-4">
          <div className="flex items-center justify-between">
            <Link
              to="/progress"
              className="flex items-center gap-2 text-gray-400 hover:text-teal-500 transition-colors"
            >
              <ArrowLeft className="h-5 w-5" />
              <span>Back to Progress</span>
            </Link>
            <Link to="/dashboard" className="flex items-center gap-2">
              <BookOpen className="h-5 w-5 text-teal-500" />
              <span className="text-white">STEM SmartStudy</span>
            </Link>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-8 sm:py-12">
        {/* Topic Header */}
        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl text-white mb-2">{topicAnalytics.name}</h1>
          <p className="text-gray-400">{topicAnalytics.difficulty} • {topicAnalytics.estimatedDuration} estimated</p>
        </div>

        {/* Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {/* Overall Progress */}
          <div className="rounded-xl bg-[#18181b] border border-gray-800 p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-teal-500/10">
                <TrendingUp className="h-5 w-5 text-teal-500" />
              </div>
              <span className="text-gray-400 text-sm">Overall Progress</span>
            </div>
            <p className="text-3xl text-teal-400 font-bold">{topicAnalytics.overallProgress}%</p>
            <p className="text-gray-500 text-sm mt-2">{topicAnalytics.completedLessons} of {topicAnalytics.totalLessons} lessons</p>
          </div>

          {/* Completed Lessons */}
          <div className="rounded-xl bg-[#18181b] border border-gray-800 p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-teal-500/10">
                <CheckCircle2 className="h-5 w-5 text-teal-500" />
              </div>
              <span className="text-gray-400 text-sm">Completed</span>
            </div>
            <p className="text-3xl text-teal-400 font-bold">{topicAnalytics.completedLessons}</p>
            <p className="text-gray-500 text-sm mt-2">lessons finished</p>
          </div>

          {/* In Progress */}
          <div className="rounded-xl bg-[#18181b] border border-gray-800 p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-yellow-500/10">
                <Circle className="h-5 w-5 text-yellow-500 fill-yellow-500" />
              </div>
              <span className="text-gray-400 text-sm">In Progress</span>
            </div>
            <p className="text-3xl text-yellow-400 font-bold">{topicAnalytics.inProgressLessons}</p>
            <p className="text-gray-500 text-sm mt-2">lessons started</p>
          </div>

          {/* Time Spent */}
          <div className="rounded-xl bg-[#18181b] border border-gray-800 p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-purple-500/10">
                <Clock className="h-5 w-5 text-purple-500" />
              </div>
              <span className="text-gray-400 text-sm">Time Spent</span>
            </div>
            <p className="text-3xl text-purple-400 font-bold">4.5h</p>
            <p className="text-gray-500 text-sm mt-2">of {topicAnalytics.estimatedDuration}</p>
          </div>
        </div>

        {/* Detailed Lessons Breakdown */}
        <div className="rounded-xl bg-[#18181b] border border-gray-800 p-6">
          <div className="flex items-center gap-3 mb-6">
            <BarChart3 className="h-6 w-6 text-teal-500" />
            <h2 className="text-xl sm:text-2xl text-white">Lesson-by-Lesson Analytics</h2>
          </div>

          <div className="space-y-4">
            {topicAnalytics.lessons.map((lesson, index) => (
              <div
                key={lesson.id}
                className={`rounded-lg border p-6 transition-all ${getStatusColor(lesson.status)}`}
              >
                {/* Lesson Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-start gap-4 flex-1">
                    <div className="mt-1">{getStatusIcon(lesson.status)}</div>
                    <div className="flex-1">
                      <h3 className="text-lg text-white font-semibold mb-1">
                        Lesson {index + 1}: {lesson.title}
                      </h3>
                      <div className="flex flex-wrap gap-4 text-sm text-gray-400">
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          <span>Duration: {lesson.duration}</span>
                        </div>
                        {lesson.status !== "not-started" && (
                          <>
                            <span>Time Spent: {lesson.timeSpent}</span>
                            <span>Mastery: <span className="text-teal-400 font-semibold">{lesson.mastery}%</span></span>
                          </>
                        )}
                        {lesson.completedAt && (
                          <span className="text-gray-500">Completed: {lesson.completedAt}</span>
                        )}
                        {lesson.lastAccessedAt && lesson.status === "in-progress" && (
                          <span className="text-gray-500">Last accessed: {lesson.lastAccessedAt}</span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Progress Bar */}
                  <div className="w-32 ml-4">
                    <div className="text-right text-sm text-gray-400 mb-2">{lesson.progress}%</div>
                    <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                      <div
                        className={`h-full transition-all ${
                          lesson.status === "completed"
                            ? "bg-teal-500"
                            : lesson.status === "in-progress"
                            ? "bg-yellow-500"
                            : "bg-gray-600"
                        }`}
                        style={{ width: `${lesson.progress}%` }}
                      />
                    </div>
                  </div>
                </div>

                {/* Section Scores */}
                {lesson.sectionScores.length > 0 && (
                  <div className="mt-4 pt-4 border-t border-gray-700/50">
                    <p className="text-sm text-gray-400 mb-3 font-semibold">Section Performance:</p>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                      {lesson.sectionScores.map((sectionScore, idx) => (
                        <div key={idx} className="bg-black/30 rounded-lg p-3">
                          <p className="text-sm text-gray-300 mb-2">{sectionScore.section}</p>
                          {sectionScore.score !== null ? (
                            <div className="flex items-center gap-2">
                              <div className="flex-1 h-2 bg-gray-700 rounded-full overflow-hidden">
                                <div
                                  className={`h-full ${
                                    sectionScore.score >= 80
                                      ? "bg-teal-500"
                                      : sectionScore.score >= 60
                                      ? "bg-yellow-500"
                                      : "bg-orange-500"
                                  }`}
                                  style={{ width: `${sectionScore.score}%` }}
                                />
                              </div>
                              <span className="text-sm font-semibold text-gray-300 w-8 text-right">
                                {sectionScore.score}%
                              </span>
                            </div>
                          ) : (
                            <p className="text-sm text-gray-500 italic">Not yet completed</p>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Recommendations */}
        <div className="mt-8 rounded-xl bg-teal-900/20 border border-teal-600/50 p-6">
          <h3 className="text-lg text-teal-300 font-semibold mb-4">Recommendations</h3>
          <ul className="space-y-2 text-gray-300 text-sm">
            <li className="flex gap-3">
              <span className="text-teal-400 font-bold">•</span>
              <span>Continue with "Gene Expression and Regulation" - you've made good progress on the previous lessons</span>
            </li>
            <li className="flex gap-3">
              <span className="text-teal-400 font-bold">•</span>
              <span>Review "Complementary Base Pairing" section in Lesson 1 - it will help with understanding gene expression</span>
            </li>
            <li className="flex gap-3">
              <span className="text-teal-400 font-bold">•</span>
              <span>You're on pace to complete this topic in approximately 3-4 more hours of study</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
