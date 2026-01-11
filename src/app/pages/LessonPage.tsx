import { Link, useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, BookOpen, Clock, ArrowRight } from "lucide-react";
import { InlineMath, BlockMath } from "react-katex";
import "katex/dist/katex.min.css";
import lessonsData from "../../data/lessons.json";
import NucleicAcidsLesson from "../components/NucleicAcidsLesson";
import DNAReplicationLesson from "../components/DNAReplicationLesson";
import ProteinSynthesisLesson from "../components/ProteinSynthesisLesson";
import GeneticCodeLesson from "../components/GeneticCodeLesson";
import MutationsLesson from "../components/MutationsLesson";
import ChromosomesGenesAllelesLesson from "../components/ChromosomesGenesAllelesLesson";
import DNATechnologyLesson from "../components/DNATechnologyLesson";
import TopicMasteryAssessment from "../components/TopicMasteryAssessment";

// Helper to ensure content is always an array
const toArray = (content: string | string[]) => Array.isArray(content) ? content : [content];

// Reusable bullet list component
const BulletList: React.FC<{ items: string[] }> = ({ items }) => (
  <div className="space-y-3 sm:space-y-3">
    {items.map((item, i) => (
      <div key={i} className="flex gap-3">
        <span className="flex-shrink-0 mt-1 sm:mt-1.5 h-1.5 w-1.5 rounded-full bg-teal-500" />
        <span className="text-sm sm:text-base">{item}</span>
      </div>
    ))}
  </div>
);

// Function to render text with inline math
const renderTextWithInlineMath = (text: string) => {
  // Split by $...$ and map chunks
  const parts = text.split(/(\$[^$]+\$)/g);
  return parts.map((chunk, i) => chunk.startsWith("$") ? (
    <InlineMath
      key={i}
      math={chunk.slice(1, -1)}
      errorColor="#f00"
    />
  ) : (
    <span key={i}>{chunk}</span>
  ));
};

export default function LessonPage() {
  const { lessonId } = useParams();
  const navigate = useNavigate();

  const lesson = lessonsData.find((l) => l.id === lessonId);

  if (!lesson) {
    return (
      <div className="min-h-screen bg-[#0a0a0f] flex items-center justify-center px-4">
        <div className="text-white text-center">
          <h1 className="text-xl sm:text-2xl mb-4">Lesson Not Found</h1>
          <Link
            to="/dashboard"
            className="text-teal-500 hover:text-teal-400 transition-colors min-h-[44px] py-3 px-4 inline-block"
          >
            Return to Dashboard
          </Link>
        </div>
      </div>
    );
  }

  const sections = lesson.content?.sections || [];

  return (
    <div className="min-h-screen bg-[#0a0a0f]">
      <header className="border-b border-gray-800">
        <div className="mx-auto w-full max-w-3xl px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-between">
          <Link
            to={`/topics/${lesson.topicId}`}
            className="flex items-center gap-2 text-gray-400 hover:text-teal-500 transition-colors min-h-[44px] py-2"
          >
            <ArrowLeft className="h-5 w-5" />
            <span>Back to Lessons</span>
          </Link>
          <div className="flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-teal-500" />
          </div>
        </div>
      </header>

      <div className="mx-auto w-full max-w-3xl px-4 sm:px-6 py-6 sm:py-8 md:py-12">
        {/* Lesson Header */}
        <div className="mb-6 sm:mb-8 md:mb-12">
          <div className="mb-4 sm:mb-4 flex items-center gap-3 text-sm text-gray-400">
            <span>Lesson {lesson.order}</span>
            <span>•</span>
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4" />
              <span>{lesson.duration}</span>
            </div>
          </div>
          <h1 className="mb-4 sm:mb-6 text-2xl sm:text-3xl md:text-4xl text-white leading-tight">{lesson.title}</h1>
        </div>

        {/* Lesson Content */}
        {lessonId === "ls-gr12-dna-genetic-information-lesson-1" ? (
          <NucleicAcidsLesson />
        ) : lessonId === "ls-gr12-dna-genetic-information-lesson-2" ? (
          <DNAReplicationLesson />
        ) : lessonId === "ls-gr12-dna-genetic-information-lesson-3" ? (
          <ProteinSynthesisLesson />
        ) : lessonId === "ls-gr12-dna-genetic-information-lesson-4" ? (
          <GeneticCodeLesson />
        ) : lessonId === "ls-gr12-dna-genetic-information-lesson-5" ? (
          <MutationsLesson />
        ) : lessonId === "ls-gr12-dna-genetic-information-lesson-6" ? (
          <ChromosomesGenesAllelesLesson />
        ) : lessonId === "ls-gr12-dna-genetic-information-lesson-7" ? (
          <DNATechnologyLesson />
        ) : lessonId === "ls-gr12-dna-genetic-information-lesson-8" ? (
          <TopicMasteryAssessment />
        ) : (
          <div className="mb-6 sm:mb-8 md:mb-12 space-y-4 sm:space-y-6 md:space-y-8 text-gray-300 leading-relaxed">
            {sections.map((section, index) => (
              <section key={index}>
                <h2 className="mb-3 sm:mb-4 text-lg sm:text-xl md:text-2xl text-white">{section.title}</h2>

                {section.type === "text-with-formula" && (
                  <p className="mb-4 sm:mb-4">
                    {renderTextWithInlineMath(String(section.content))}
                  </p>
                )}

                {section.type === "formulas" && (
                  <div className="space-y-3 sm:space-y-4">
                    {toArray(section.content).map((formula, i) => (
                      <div
                        key={i}
                        className="rounded-xl bg-[#18181b] p-4 sm:p-6 text-center overflow-x-auto"
                      >
                        <BlockMath
                          math={formula}
                          errorColor="#f00"
                        />
                      </div>
                    ))}
                  </div>
                )}

                {section.type === "example-steps" && (
                  <div className="rounded-xl bg-[#18181b] p-4 sm:p-6">
                    <BulletList items={toArray(section.content)} />
                  </div>
                )}

                {section.type === "list" && (
                  <BulletList items={toArray(section.content)} />
                )}
              </section>
            ))}
          </div>
        )}
      </div>

      {/* Practice CTA for Lesson 1 */}
      {lessonId === "ls-gr12-dna-genetic-information-lesson-1" && (
        <div className="mx-auto w-full max-w-3xl px-4 sm:px-6 pb-6 sm:pb-8 md:pb-12">
          <div className="mt-6 sm:mt-8 bg-gradient-to-r from-teal-900/30 to-purple-900/30 rounded-xl p-6 sm:p-8 border border-teal-600/50 text-center">
            <h3 className="text-lg sm:text-xl font-semibold text-teal-300 mb-3 sm:mb-4">Ready to practise?</h3>
            <p className="text-gray-300 mb-5 sm:mb-6 text-sm sm:text-base">Test your understanding with practice questions.</p>
            <Link
              to="/quiz/dna-caps-grade12"
              className="inline-block bg-teal-600 hover:bg-teal-700 text-white font-semibold py-3 px-6 sm:py-3 sm:px-6 rounded-lg transition-colors min-h-[44px] text-sm sm:text-base"
            >
              Start Practice
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
