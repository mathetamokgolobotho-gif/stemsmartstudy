import { Link, useParams } from "react-router-dom";
import { ArrowLeft, BookOpen, Clock, CheckCircle2, Circle } from "lucide-react";
import lessonsData from "../../data/lessons.json";
import topicsData from "../../data/topics.json";

/**
 * TEMP pilot progress store
 */
const lessonProgress: Record<string, boolean> = {};

export default function TopicSelectionPage() {
  const { topicId } = useParams<{ topicId: string }>();

  const currentTopic = topicsData.find(t => t.id === topicId);
  
  if (!currentTopic) {
    return (
      <div className="min-h-screen bg-[#0a0a0f] flex items-center justify-center">
        <div className="text-white text-center">
          <h1 className="text-2xl mb-4">Topic Not Found</h1>
          <Link to="/dashboard" className="text-teal-500 hover:text-teal-400">
            Return to Dashboard
          </Link>
        </div>
      </div>
    );
  }

  const lessons = lessonsData
    .filter(
      lesson =>
        lesson.topicId === topicId
    )
    .sort((a, b) => a.order - b.order);

  const completedLessons = lessons.filter(
    lesson => lessonProgress[lesson.id]
  ).length;

  const progress =
    lessons.length === 0
      ? 0
      : Math.round((completedLessons / lessons.length) * 100);

  const firstIncompleteLessonId =
    lessons.find(l => !lessonProgress[l.id])?.id ?? null;

  return (
    <div className="min-h-screen bg-[#0a0a0f]">
      <header className="border-b border-gray-800">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 py-4">
          <div className="flex items-center justify-between">
            <Link
              to="/dashboard"
              className="flex items-center gap-2 text-gray-400 hover:text-teal-500"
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

      <div className="mx-auto max-w-4xl px-4 sm:px-6 py-8 sm:py-12">
        <div className="mb-8 sm:mb-12">
          <h1 className="mb-3 sm:mb-4 text-3xl sm:text-4xl text-white">
            {currentTopic.name}
          </h1>
          <p className="mb-4 sm:mb-6 text-sm sm:text-base text-gray-400">
            {currentTopic.description}
          </p>

          <div className="rounded-xl bg-[#18181b] p-4 sm:p-6">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-sm sm:text-base text-gray-400">Your Progress</span>
              <span className="text-lg sm:text-xl text-teal-500">
                {progress}%
              </span>
            </div>

            <div className="h-3 rounded-full bg-[#27272a] overflow-hidden">
              <div
                className="h-full bg-teal-500 transition-all"
                style={{ width: `${progress}%` }}
              />
            </div>

            <p className="mt-3 text-sm text-gray-400">
              {completedLessons} of {lessons.length} lessons completed
            </p>
          </div>
        </div>

        <h2 className="mb-4 sm:mb-6 text-xl sm:text-2xl text-white">Lessons</h2>

        <div className="space-y-3">
          {lessons.map(lesson => {
            const isCompleted = !!lessonProgress[lesson.id];
            const isCurrent = lesson.id === firstIncompleteLessonId;

            return (
              <Link
                key={lesson.id}
                to={`/lesson/${lesson.id}`}
                className="group flex items-center gap-3 sm:gap-4 rounded-xl bg-[#18181b] p-4 sm:p-6 hover:bg-[#27272a]"
              >
                <div>
                  {isCompleted ? (
                    <CheckCircle2 className="h-5 sm:h-6 w-5 sm:w-6 text-teal-500" />
                  ) : (
                    <Circle className="h-5 sm:h-6 w-5 sm:w-6 text-gray-600" />
                  )}
                </div>

                <div className="flex-1">
                  <div className="mb-1 flex items-center gap-3">
                    <span className="text-xs sm:text-sm text-gray-500">
                      Lesson {lesson.order}
                    </span>

                    {isCurrent && (
                      <span className="rounded-full bg-teal-500/10 px-2 py-0.5 text-xs text-teal-500">
                        Current
                      </span>
                    )}
                  </div>

                  <h3 className="text-base sm:text-lg text-white group-hover:text-teal-500">
                    {lesson.title}
                  </h3>
                </div>

                <div className="flex items-center gap-2 text-gray-400">
                  <Clock className="h-4 w-4" />
                  <span className="text-sm">{lesson.duration}</span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
