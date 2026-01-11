import React, { useState, useEffect } from 'react';
import { ArrowLeft, Clock, CheckCircle, XCircle, AlertCircle, Trophy, Target, BookOpen, ChevronRight, ChevronLeft } from 'lucide-react';

interface Question {
  id: string;
  type: 'mcq' | 'short-answer' | 'extended';
  section: string;
  question: string;
  options?: string[];
  correctAnswer?: string | string[];
  keywords?: string[];
  marks: number;
  topic: string;
}

interface AssessmentResult {
  totalScore: number;
  percentage: number;
  readinessStatus: string;
  topicBreakdown: { [key: string]: { correct: number; total: number; percentage: number } };
  feedback: string[];
  strengths: string[];
  improvements: string[];
}

const TopicMasteryAssessment: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState<'entry' | 'assessment' | 'results'>('entry');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<{ [key: string]: string }>({});
  const [assessmentResult, setAssessmentResult] = useState<AssessmentResult | null>(null);
  const [startTime, setStartTime] = useState<Date | null>(null);

  const questions: Question[] = [
    // Section A: Concept Accuracy (15 MCQs, 20 marks)
    {
      id: 'mcq1',
      type: 'mcq',
      section: 'A',
      question: 'Which of the following best describes the structure of DNA?',
      options: [
        'A single-stranded molecule with ribose sugar',
        'A double helix with complementary base pairing',
        'A triple helix with phosphate backbones',
        'A circular molecule found in mitochondria'
      ],
      correctAnswer: 'A double helix with complementary base pairing',
      marks: 1,
      topic: 'DNA Structure'
    },
    {
      id: 'mcq2',
      type: 'mcq',
      section: 'A',
      question: 'During DNA replication, which enzyme is responsible for unwinding the double helix?',
      options: ['DNA polymerase', 'DNA ligase', 'DNA helicase', 'RNA polymerase'],
      correctAnswer: 'DNA helicase',
      marks: 1,
      topic: 'DNA Replication'
    },
    {
      id: 'mcq3',
      type: 'mcq',
      section: 'A',
      question: 'Where does transcription occur in eukaryotic cells?',
      options: ['Cytoplasm', 'Nucleus', 'Ribosomes', 'Golgi apparatus'],
      correctAnswer: 'Nucleus',
      marks: 1,
      topic: 'Protein Synthesis'
    },
    {
      id: 'mcq4',
      type: 'mcq',
      section: 'A',
      question: 'Which codon signals the start of protein synthesis?',
      options: ['UAA', 'AUG', 'UGA', 'UAG'],
      correctAnswer: 'AUG',
      marks: 1,
      topic: 'Genetic Code'
    },
    {
      id: 'mcq5',
      type: 'mcq',
      section: 'A',
      question: 'Which type of mutation involves the addition or deletion of nucleotides?',
      options: ['Point mutation', 'Frameshift mutation', 'Silent mutation', 'Missense mutation'],
      correctAnswer: 'Frameshift mutation',
      marks: 1,
      topic: 'Mutations'
    },
    {
      id: 'mcq6',
      type: 'mcq',
      section: 'A',
      question: 'What are different forms of the same gene called?',
      options: ['Chromosomes', 'Alleles', 'Codons', 'Anticodons'],
      correctAnswer: 'Alleles',
      marks: 1,
      topic: 'Chromosomes, Genes & Alleles'
    },
    {
      id: 'mcq7',
      type: 'mcq',
      section: 'A',
      question: 'DNA fingerprinting is primarily used for:',
      options: ['Gene therapy', 'Identifying individuals', 'Creating vaccines', 'Tissue culture'],
      correctAnswer: 'Identifying individuals',
      marks: 1,
      topic: 'DNA Technology'
    },
    {
      id: 'mcq8',
      type: 'mcq',
      section: 'A',
      question: 'Which nitrogenous bases pair together in DNA?',
      options: ['A-T and C-G', 'A-C and T-G', 'A-G and C-T', 'A-U and C-G'],
      correctAnswer: 'A-T and C-G',
      marks: 1,
      topic: 'DNA Structure'
    },
    {
      id: 'mcq9',
      type: 'mcq',
      section: 'A',
      question: 'What is the role of tRNA in protein synthesis?',
      options: ['Carries amino acids to ribosomes', 'Contains genetic information', 'Forms ribosomes', 'Unwinds DNA'],
      correctAnswer: 'Carries amino acids to ribosomes',
      marks: 1,
      topic: 'Protein Synthesis'
    },
    {
      id: 'mcq10',
      type: 'mcq',
      section: 'A',
      question: 'Which of the following is a stop codon?',
      options: ['AUG', 'UUU', 'UAA', 'CCC'],
      correctAnswer: 'UAA',
      marks: 1,
      topic: 'Genetic Code'
    },
    {
      id: 'mcq11',
      type: 'mcq',
      section: 'A',
      question: 'Chromosomal mutations include:',
      options: ['Base substitution only', 'Deletion, duplication, and translocation', 'Silent mutations only', 'Point mutations only'],
      correctAnswer: 'Deletion, duplication, and translocation',
      marks: 1,
      topic: 'Mutations'
    },
    {
      id: 'mcq12',
      type: 'mcq',
      section: 'A',
      question: 'Homologous chromosomes:',
      options: ['Are identical in structure and function', 'Carry the same genes but may have different alleles', 'Are found only in gametes', 'Contain only recessive alleles'],
      correctAnswer: 'Carry the same genes but may have different alleles',
      marks: 1,
      topic: 'Chromosomes, Genes & Alleles'
    },
    {
      id: 'mcq13',
      type: 'mcq',
      section: 'A',
      question: 'GMOs are created by:',
      options: ['Natural selection', 'Inserting genes from one organism into another', 'Chemical synthesis', 'Radiation exposure'],
      correctAnswer: 'Inserting genes from one organism into another',
      marks: 1,
      topic: 'DNA Technology'
    },
    {
      id: 'mcq14',
      type: 'mcq',
      section: 'A',
      question: 'DNA replication is described as semi-conservative because:',
      options: ['Only one strand is replicated', 'Each new DNA molecule contains one original and one new strand', 'Replication occurs in both directions', 'It requires RNA primers'],
      correctAnswer: 'Each new DNA molecule contains one original and one new strand',
      marks: 1,
      topic: 'DNA Replication'
    },
    {
      id: 'mcq15',
      type: 'mcq',
      section: 'A',
      question: 'The genetic code is:',
      options: ['Universal across all organisms', 'Different for plants and animals', 'Only found in prokaryotes', 'Limited to 20 amino acids'],
      correctAnswer: 'Universal across all organisms',
      marks: 1,
      topic: 'Genetic Code'
    },

    // Section B: Structured Responses (5 short-answer, 12 marks)
    {
      id: 'sa1',
      type: 'short-answer',
      section: 'B',
      question: 'State two differences between DNA and RNA. (4 marks)',
      keywords: ['DNA is double-stranded', 'RNA is single-stranded', 'DNA contains deoxyribose', 'RNA contains ribose', 'DNA contains thymine', 'RNA contains uracil'],
      marks: 4,
      topic: 'DNA Structure'
    },
    {
      id: 'sa2',
      type: 'short-answer',
      section: 'B',
      question: 'Explain the role of DNA helicase in DNA replication. (2 marks)',
      keywords: ['unwinds', 'separates', 'double helix', 'strands'],
      marks: 2,
      topic: 'DNA Replication'
    },
    {
      id: 'sa3',
      type: 'short-answer',
      section: 'B',
      question: 'Distinguish between transcription and translation. (3 marks)',
      keywords: ['transcription', 'DNA to mRNA', 'nucleus', 'translation', 'mRNA to protein', 'ribosomes', 'cytoplasm'],
      marks: 3,
      topic: 'Protein Synthesis'
    },
    {
      id: 'sa4',
      type: 'short-answer',
      section: 'B',
      question: 'Explain how a base substitution mutation can affect protein structure. (3 marks)',
      keywords: ['changes codon', 'different amino acid', 'alters protein', 'structure', 'function'],
      marks: 3,
      topic: 'Mutations'
    },
    {
      id: 'sa5',
      type: 'short-answer',
      section: 'B',
      question: 'State two advantages and one disadvantage of GMOs. (3 marks)',
      keywords: ['increased yield', 'pest resistance', 'improved nutrition', 'ethical concerns', 'environmental impact', 'health risks'],
      marks: 3,
      topic: 'DNA Technology'
    },

    // Section C: Applied Biology (1 extended, 8 marks)
    {
      id: 'ext1',
      type: 'extended',
      section: 'C',
      question: 'A mutation occurs in a gene that codes for an enzyme involved in haemoglobin production. Explain how this mutation could lead to sickle cell anaemia, including the biological processes involved. (8 marks)',
      keywords: ['DNA mutation', 'base substitution', 'changes codon', 'different amino acid', 'haemoglobin structure', 'red blood cells', 'sickle shape', 'anaemia', 'transcription', 'translation', 'protein synthesis'],
      marks: 8,
      topic: 'Integration'
    }
  ];

  const totalQuestions = questions.length;
  const mcqCount = questions.filter(q => q.type === 'mcq').length;
  const shortAnswerCount = questions.filter(q => q.type === 'short-answer').length;
  const extendedCount = questions.filter(q => q.type === 'extended').length;

  const startAssessment = () => {
    setStartTime(new Date());
    setCurrentScreen('assessment');
  };

  const handleAnswerChange = (questionId: string, answer: string) => {
    setAnswers(prev => ({ ...prev, [questionId]: answer }));
  };

  const goToNextQuestion = () => {
    if (currentQuestionIndex < totalQuestions - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      submitAssessment();
    }
  };

  const goToPreviousQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const gradeAssessment = (): AssessmentResult => {
    let totalScore = 0;
    const topicBreakdown: { [key: string]: { correct: number; total: number; score: number } } = {};

    questions.forEach(question => {
      if (!topicBreakdown[question.topic]) {
        topicBreakdown[question.topic] = { correct: 0, total: 0, score: 0 };
      }
      topicBreakdown[question.topic].total += question.marks;

      const userAnswer = answers[question.id] || '';

      if (question.type === 'mcq') {
        if (userAnswer === question.correctAnswer) {
          totalScore += question.marks;
          topicBreakdown[question.topic].score += question.marks;
        }
      } else if (question.type === 'short-answer' || question.type === 'extended') {
        const keywords = question.keywords || [];
        let matchedKeywords = 0;
        keywords.forEach(keyword => {
          if (userAnswer.toLowerCase().includes(keyword.toLowerCase())) {
            matchedKeywords++;
          }
        });

        // Award marks based on keyword matches (simplified grading)
        const percentageCorrect = matchedKeywords / keywords.length;
        const marksAwarded = Math.round(percentageCorrect * question.marks);
        totalScore += marksAwarded;
        topicBreakdown[question.topic].score += marksAwarded;
      }
    });

    const percentage = Math.round((totalScore / 40) * 100);

    // Calculate topic breakdown percentages
    const topicBreakdownWithPercentages = Object.keys(topicBreakdown).reduce((acc, topic) => {
      acc[topic] = {
        correct: topicBreakdown[topic].score,
        total: topicBreakdown[topic].total,
        percentage: Math.round((topicBreakdown[topic].score / topicBreakdown[topic].total) * 100)
      };
      return acc;
    }, {} as { [key: string]: { correct: number; total: number; percentage: number } });

    // Determine readiness status
    let readinessStatus = 'Needs Review';
    if (percentage >= 80) readinessStatus = 'Exam Ready';
    else if (percentage >= 60) readinessStatus = 'Developing';

    // Generate feedback
    const feedback = [];
    const strengths = [];
    const improvements = [];

    Object.keys(topicBreakdownWithPercentages).forEach(topic => {
      const topicResult = topicBreakdownWithPercentages[topic];
      if (topicResult.percentage >= 80) {
        strengths.push(`Strong understanding of ${topic.toLowerCase()}`);
      } else if (topicResult.percentage >= 60) {
        feedback.push(`Good foundation in ${topic.toLowerCase()}, but needs reinforcement`);
      } else {
        improvements.push(`Focus on ${topic.toLowerCase()} concepts`);
      }
    });

    return {
      totalScore,
      percentage,
      readinessStatus,
      topicBreakdown: topicBreakdownWithPercentages,
      feedback,
      strengths,
      improvements
    };
  };

  const submitAssessment = () => {
    const result = gradeAssessment();
    setAssessmentResult(result);
    setCurrentScreen('results');
  };

  const currentQuestion = questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / totalQuestions) * 100;

  if (currentScreen === 'entry') {
    return (
      <div className="min-h-screen bg-[#0a0a0f] text-white">
        <div className="mx-auto w-full max-w-4xl px-4 sm:px-6 py-8 sm:py-12">
          {/* Header */}
          <div className="mb-8 text-center">
            <div className="mb-4">
              <Trophy className="w-16 h-16 text-teal-400 mx-auto mb-4" />
              <h1 className="text-3xl font-bold text-teal-400 mb-2">Topic Mastery Assessment</h1>
              <p className="text-xl text-gray-300 mb-2">DNA & Genetic Information</p>
              <div className="flex items-center justify-center gap-4 text-sm text-gray-400">
                <span>Grade 12 Life Sciences</span>
                <span>•</span>
                <span>40 marks</span>
              </div>
            </div>
          </div>

          {/* Assessment Overview */}
          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <div className="bg-[#18181b] rounded-xl p-6">
              <h2 className="text-xl font-semibold text-white mb-4">Assessment Structure</h2>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-gray-300">Section A: Concept Accuracy</span>
                  <span className="text-teal-400">20 marks</span>
                </div>
                <div className="text-sm text-gray-400 ml-4">15 Multiple-choice questions</div>

                <div className="flex justify-between items-center">
                  <span className="text-gray-300">Section B: Structured Responses</span>
                  <span className="text-teal-400">12 marks</span>
                </div>
                <div className="text-sm text-gray-400 ml-4">5 Short-answer questions</div>

                <div className="flex justify-between items-center">
                  <span className="text-gray-300">Section C: Applied Biology</span>
                  <span className="text-teal-400">8 marks</span>
                </div>
                <div className="text-sm text-gray-400 ml-4">1 Extended-response question</div>
              </div>
            </div>

            <div className="bg-[#18181b] rounded-xl p-6">
              <h2 className="text-xl font-semibold text-white mb-4">What to Expect</h2>
              <ul className="space-y-2 text-gray-300">
                <li className="flex items-start gap-2">
                  <Target className="w-4 h-4 text-teal-400 mt-0.5 flex-shrink-0" />
                  <span>One question at a time with progress tracking</span>
                </li>
                <li className="flex items-start gap-2">
                  <BookOpen className="w-4 h-4 text-teal-400 mt-0.5 flex-shrink-0" />
                  <span>CAPS-aligned questions testing all topics</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-teal-400 mt-0.5 flex-shrink-0" />
                  <span>Instant results with detailed feedback</span>
                </li>
                <li className="flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 text-teal-400 mt-0.5 flex-shrink-0" />
                  <span>No answers shown during assessment</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Topics Covered */}
          <div className="bg-[#18181b] rounded-xl p-6 mb-8">
            <h2 className="text-xl font-semibold text-white mb-4">Topics Assessed</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {[
                'DNA Structure',
                'DNA Replication',
                'Protein Synthesis',
                'Genetic Code',
                'Mutations',
                'Chromosomes, Genes & Alleles',
                'DNA Technology'
              ].map(topic => (
                <div key={topic} className="bg-teal-900/20 rounded-lg p-3 text-center">
                  <span className="text-sm text-teal-400">{topic}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Start Button */}
          <div className="text-center">
            <button
              onClick={startAssessment}
              className="inline-flex items-center gap-3 rounded-xl bg-teal-500 px-8 py-4 text-white text-lg font-semibold transition-colors hover:bg-teal-600"
            >
              Begin Assessment
              <ChevronRight className="w-5 h-5" />
            </button>
            <p className="text-sm text-gray-400 mt-3">
              Once started, you cannot go back. Ensure you have 40-45 minutes available.
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (currentScreen === 'assessment') {
    return (
      <div className="min-h-screen bg-[#0a0a0f] text-white">
        <div className="mx-auto w-full max-w-4xl px-4 sm:px-6 py-8 sm:py-12">
          {/* Progress Header */}
          <div className="mb-8">
            <div className="flex justify-between items-center mb-4">
              <span className="text-sm text-gray-400">
                Question {currentQuestionIndex + 1} of {totalQuestions}
              </span>
              <span className="text-sm text-gray-400">
                Section {currentQuestion.section}
              </span>
            </div>

            {/* Progress Bar */}
            <div className="w-full bg-gray-700 rounded-full h-2 mb-4">
              <div
                className="bg-teal-500 h-2 rounded-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              ></div>
            </div>

            <div className="flex justify-between text-xs text-gray-400">
              <span>Section A: MCQs (1-{mcqCount})</span>
              <span>Section B: Short Answer ({mcqCount + 1}-{mcqCount + shortAnswerCount})</span>
              <span>Section C: Extended ({totalQuestions})</span>
            </div>
          </div>

          {/* Question Card */}
          <div className="bg-[#18181b] rounded-xl p-6 mb-8">
            <div className="mb-4">
              <span className="inline-block bg-teal-900/20 text-teal-400 px-3 py-1 rounded-full text-sm font-medium mb-3">
                {currentQuestion.topic} • {currentQuestion.marks} mark{currentQuestion.marks !== 1 ? 's' : ''}
              </span>
              <h2 className="text-xl font-semibold text-white mb-4">
                {currentQuestion.question}
              </h2>
            </div>

            {/* Answer Input */}
            {currentQuestion.type === 'mcq' && currentQuestion.options ? (
              <div className="space-y-3">
                {currentQuestion.options.map((option, index) => (
                  <label key={index} className="flex items-center gap-3 p-3 rounded-lg border border-gray-600 hover:border-teal-500 cursor-pointer transition-colors">
                    <input
                      type="radio"
                      name={currentQuestion.id}
                      value={option}
                      checked={answers[currentQuestion.id] === option}
                      onChange={(e) => handleAnswerChange(currentQuestion.id, e.target.value)}
                      className="text-teal-500 focus:ring-teal-500"
                    />
                    <span className="text-gray-300">{option}</span>
                  </label>
                ))}
              </div>
            ) : (
              <textarea
                value={answers[currentQuestion.id] || ''}
                onChange={(e) => handleAnswerChange(currentQuestion.id, e.target.value)}
                placeholder="Type your answer here..."
                className="w-full h-32 bg-gray-800 border border-gray-600 rounded-lg p-4 text-white placeholder-gray-400 focus:border-teal-500 focus:ring-1 focus:ring-teal-500 resize-none"
                rows={currentQuestion.type === 'extended' ? 8 : 4}
              />
            )}
          </div>

          {/* Navigation */}
          <div className="flex justify-between">
            <button
              onClick={goToPreviousQuestion}
              disabled={currentQuestionIndex === 0}
              className="flex items-center gap-2 px-6 py-3 rounded-lg border border-gray-600 text-gray-400 hover:border-teal-500 hover:text-teal-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-4 h-4" />
              Previous
            </button>

            <button
              onClick={goToNextQuestion}
              className="flex items-center gap-2 px-6 py-3 rounded-lg bg-teal-500 text-white hover:bg-teal-600 transition-colors"
            >
              {currentQuestionIndex === totalQuestions - 1 ? 'Submit Assessment' : 'Next'}
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (currentScreen === 'results' && assessmentResult) {
    return (
      <div className="min-h-screen bg-[#0a0a0f] text-white">
        <div className="mx-auto w-full max-w-4xl px-4 sm:px-6 py-8 sm:py-12">
          {/* Header */}
          <div className="text-center mb-8">
            <Trophy className="w-16 h-16 text-teal-400 mx-auto mb-4" />
            <h1 className="text-3xl font-bold text-teal-400 mb-2">Assessment Complete</h1>
            <p className="text-xl text-gray-300">Topic Mastery Assessment Results</p>
          </div>

          {/* Score Overview */}
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <div className="bg-[#18181b] rounded-xl p-6 text-center">
              <div className="text-4xl font-bold text-teal-400 mb-2">{assessmentResult.totalScore}/40</div>
              <div className="text-gray-400">Total Score</div>
            </div>

            <div className="bg-[#18181b] rounded-xl p-6 text-center">
              <div className="text-4xl font-bold text-teal-400 mb-2">{assessmentResult.percentage}%</div>
              <div className="text-gray-400">Mastery Level</div>
            </div>

            <div className="bg-[#18181b] rounded-xl p-6 text-center">
              <div className={`text-xl font-bold mb-2 ${
                assessmentResult.readinessStatus === 'Exam Ready' ? 'text-green-400' :
                assessmentResult.readinessStatus === 'Developing' ? 'text-yellow-400' : 'text-red-400'
              }`}>
                {assessmentResult.readinessStatus}
              </div>
              <div className="text-gray-400">Readiness Status</div>
            </div>
          </div>

          {/* Topic Breakdown */}
          <div className="bg-[#18181b] rounded-xl p-6 mb-8">
            <h2 className="text-xl font-semibold text-white mb-4">Topic Performance</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {Object.keys(assessmentResult.topicBreakdown).map(topic => {
                const topicData = assessmentResult.topicBreakdown[topic];
                return (
                  <div key={topic} className="bg-gray-800 rounded-lg p-4">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-gray-300 font-medium">{topic}</span>
                      <span className="text-teal-400 font-semibold">{topicData.correct}/{topicData.total}</span>
                    </div>
                    <div className="w-full bg-gray-700 rounded-full h-2">
                      <div
                        className="bg-teal-500 h-2 rounded-full"
                        style={{ width: `${topicData.percentage}%` }}
                      ></div>
                    </div>
                    <div className="text-right text-sm text-gray-400 mt-1">{topicData.percentage}%</div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Feedback */}
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div className="bg-[#18181b] rounded-xl p-6">
              <h2 className="text-xl font-semibold text-green-400 mb-4 flex items-center gap-2">
                <CheckCircle className="w-5 h-5" />
                Strengths
              </h2>
              <ul className="space-y-2">
                {assessmentResult.strengths.map((strength, index) => (
                  <li key={index} className="text-gray-300 flex items-start gap-2">
                    <span className="text-green-400 mt-1">•</span>
                    {strength}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-[#18181b] rounded-xl p-6">
              <h2 className="text-xl font-semibold text-orange-400 mb-4 flex items-center gap-2">
                <Target className="w-5 h-5" />
                Areas for Improvement
              </h2>
              <ul className="space-y-2">
                {assessmentResult.improvements.map((improvement, index) => (
                  <li key={index} className="text-gray-300 flex items-start gap-2">
                    <span className="text-orange-400 mt-1">•</span>
                    {improvement}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Actionable Feedback */}
          <div className="bg-[#18181b] rounded-xl p-6 mb-8">
            <h2 className="text-xl font-semibold text-white mb-4">Next Steps</h2>
            <div className="space-y-3 text-gray-300">
              {assessmentResult.feedback.map((item, index) => (
                <p key={index}>{item}</p>
              ))}
              <p>Consider reviewing the core lessons and practicing with additional questions to strengthen your understanding.</p>
            </div>
          </div>

          {/* Navigation */}
          <div className="text-center">
            <button
              onClick={() => window.location.reload()}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-teal-500 text-white hover:bg-teal-600 transition-colors mr-4"
            >
              Retake Assessment
            </button>
            <button
              onClick={() => window.history.back()}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-gray-600 text-gray-400 hover:border-teal-500 hover:text-teal-500 transition-colors"
            >
              Back to Lessons
            </button>
          </div>
        </div>
      </div>
    );
  }

  return null;
};

export default TopicMasteryAssessment;