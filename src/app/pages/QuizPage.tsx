import React, { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Clock, CheckCircle } from 'lucide-react';
import { quizMap } from '../../quizzes';

interface QuizQuestion {
  id: string;
  type: 'multiple-choice' | 'short-answer' | 'table-completion' | 'diagram-label' | 'explanation' | 'challenge' | 'select-all-that-apply';
  question: string;
  options?: string[];
  correctAnswer?: string | number | number[];
  marks: number;
  explanation?: string;
}

interface QuestionResult {
  questionId: string;
  userAnswer: any;
  correctAnswer: any;
  isCorrect: boolean;
  marks: number;
  earnedMarks: number;
  explanation?: string;
}

export default function QuizPage() {
  const navigate = useNavigate();
  const { quizId } = useParams<{ quizId: string }>();
  const [answers, setAnswers] = useState<Record<string, any>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const quizConfig = quizId ? quizMap[quizId] : null;
  const quizData = quizConfig?.quiz || [];
  const totalMarks = quizData.reduce((sum, q) => sum + q.marks, 0);

  const handleAnswerChange = (questionId: string, answer: any) => {
    setAnswers(prev => ({ ...prev, [questionId]: answer }));
  };

  // Grading logic
  const gradeQuiz = () => {
    let totalScore = 0;
    const questionResults: QuestionResult[] = [];

    quizData.forEach((question) => {
      const userAnswer = answers[question.id];
      let isCorrect = false;
      let earnedMarks = 0;

      switch (question.type) {
        case 'multiple-choice':
          isCorrect = userAnswer === question.correctAnswer;
          earnedMarks = isCorrect ? question.marks : 0;
          break;
        case 'select-all-that-apply':
          const userSelections = Array.isArray(userAnswer) ? userAnswer : [];
          const correctSelections = Array.isArray(question.correctAnswer) ? question.correctAnswer : [];
          const allCorrectSelected = correctSelections.every((correct: number) => userSelections.includes(correct));
          const noIncorrectSelected = userSelections.every((selected: number) => correctSelections.includes(selected));
          isCorrect = allCorrectSelected && noIncorrectSelected;
          earnedMarks = isCorrect ? question.marks : 0;
          break;
        case 'short-answer':
          // Enhanced short answer grading with keyword checking
          const answer = userAnswer?.toLowerCase() || '';
          const normalizedAnswer = answer.replace(/[\s-]/g, '');
          let score = 0;

          if (question.question.includes('double-helix') || question.question.includes('biologically advantageous')) {
            // Explain why the double-helix structure is advantageous
            const patterns = [/stability/, /hydrogen\s*bonds/, /complementary/, /base\s*pairing/, /replication/, /protection/, /genetic\s*information/];
            const matches = patterns.filter(pattern => pattern.test(normalizedAnswer)).length;
            earnedMarks = Math.min(question.marks, Math.floor((matches / 4) * question.marks));
          } else if (question.question.includes('roles of DNA and RNA') || question.question.includes('protein synthesis')) {
            // Distinguish between DNA and RNA roles in protein synthesis
            const patterns = [/dna.*template/, /nucleus/, /mrna.*carry/, /cytoplasm/, /translation/, /ribosome/];
            const matches = patterns.filter(pattern => pattern.test(normalizedAnswer)).length;
            earnedMarks = Math.min(question.marks, Math.floor((matches / 4) * question.marks));
          } else if (question.question.includes('structure of a nucleotide') || question.id === 'sa1') {
            // CAPS: Describe the structure of a nucleotide
            const patterns = [/phosphate/, /deoxyribose/, /nitrogenous\s*base/];
            const matches = patterns.filter(pattern => pattern.test(normalizedAnswer)).length;
            earnedMarks = Math.floor((matches / patterns.length) * question.marks);
          } else if (question.question.includes('complementary base pairing') || question.id === 'sa2') {
            // CAPS: Explain the role of complementary base pairing in DNA replication
            const patterns = [/adenine.*thymine/, /guanine.*cytosine/, /template/, /replication/, /accurate/];
            const matches = patterns.filter(pattern => pattern.test(normalizedAnswer)).length;
            earnedMarks = Math.floor((matches / 3) * question.marks);
          } else if (question.id === 'sa3') {
            // Distinguish between purine and pyrimidine bases
            const purinePatterns = [/purine/, /adenine/, /guanine/, /double\s*ring/, /two\s*ring/];
            const pyrimidinePatterns = [/pyrimidine/, /cytosine/, /thymine/, /single\s*ring/, /one\s*ring/];
            const purineScore = purinePatterns.some(p => p.test(normalizedAnswer)) ? 1 : 0;
            const pyrimidineScore = pyrimidinePatterns.some(p => p.test(normalizedAnswer)) ? 1 : 0;
            earnedMarks = Math.floor(((purineScore + pyrimidineScore) / 2) * question.marks);
          } else if (question.id === 'sa4') {
            // State two differences between DNA and RNA
            const differencePatterns = [
              /double\s*stranded?/, /single\s*stranded?/,
              /deoxyribose/, /ribose/,
              /thymine/, /uracil/,
              /nucleus/, /cytoplasm/
            ];
            const matches = differencePatterns.filter(pattern => pattern.test(normalizedAnswer)).length;
            earnedMarks = Math.min(question.marks, Math.floor((matches / 4) * question.marks)); // Need at least 2 differences
          }

          isCorrect = earnedMarks === question.marks;
          break;
        case 'table-completion':
          // Check if key table fields are filled correctly (both DNA and RNA)
          if (question.id === 'table1') {
            // CAPS DNA vs RNA comparison table
            const tableFields = [
              { key: 'dna-structure', correct: ['double-stranded', 'double stranded'] },
              { key: 'rna-structure', correct: ['single-stranded', 'single stranded'] },
              { key: 'dna-sugar', correct: ['deoxyribose'] },
              { key: 'rna-sugar', correct: ['ribose'] },
              { key: 'dna-bases', correct: ['adenine', 'thymine', 'cytosine', 'guanine', 'a,t,c,g'] },
              { key: 'rna-bases', correct: ['adenine', 'uracil', 'cytosine', 'guanine', 'a,u,c,g'] },
              { key: 'dna-location', correct: ['nucleus'] },
              { key: 'rna-location', correct: ['nucleus', 'cytoplasm'] },
              { key: 'dna-function', correct: ['store', 'genetic', 'information'] },
              { key: 'rna-function', correct: ['protein', 'synthesis'] }
            ];
            const correctFields = tableFields.filter(field => {
              const answer = answers[field.key]?.toLowerCase() || '';
              return field.correct.some(correct => answer.includes(correct));
            }).length;
            earnedMarks = Math.floor((correctFields / tableFields.length) * question.marks);
          } else {
            // Original table grading for other quizzes
            const tableFields = [
              { key: 'dna-strands', correct: ['double', 'two', 'stranded'] },
              { key: 'rna-strands', correct: ['single', 'one', 'stranded'] },
              { key: 'dna-sugar', correct: ['deoxyribose'] },
              { key: 'rna-sugar', correct: ['ribose'] },
              { key: 'dna-bases', correct: ['adenine', 'thymine', 'cytosine', 'guanine', 'atcg'] },
              { key: 'rna-bases', correct: ['adenine', 'uracil', 'cytosine', 'guanine', 'aucg'] },
              { key: 'dna-location', correct: ['nucleus'] },
              { key: 'rna-location', correct: ['nucleus', 'cytoplasm'] },
              { key: 'dna-function', correct: ['store', 'genetic', 'information', 'template'] },
              { key: 'rna-function', correct: ['protein', 'synthesis', 'transcription', 'translation'] }
            ];
            const correctFields = tableFields.filter(field => {
              const answer = answers[field.key]?.toLowerCase() || '';
              return field.correct.some(correct => answer.includes(correct));
            }).length;
            earnedMarks = Math.floor((correctFields / tableFields.length) * question.marks);
          }
          isCorrect = earnedMarks === question.marks;
          break;
        case 'diagram-label':
          // Check if diagram components are labeled correctly
          if (question.id === 'diagram1') {
            // CAPS DNA nucleotide diagram
            const diagramComponents = [
              { label: 'phosphate-label', function: 'phosphate-function', correctLabel: ['phosphate'], correctFunction: ['phosphodiester', 'bonds', 'link', 'connect'] },
              { label: 'sugar-label', function: 'sugar-function', correctLabel: ['deoxyribose', 'sugar'], correctFunction: ['backbone', 'structural', 'support'] },
              { label: 'base-label', function: 'base-function', correctLabel: ['nitrogenous', 'base'], correctFunction: ['genetic', 'information', 'sequence', 'pairing'] }
            ];
            const correctComponents = diagramComponents.filter(comp => {
              const labelAnswer = answers[comp.label]?.toLowerCase() || '';
              const functionAnswer = answers[comp.function]?.toLowerCase() || '';
              const labelCorrect = comp.correctLabel.some(correct => labelAnswer.includes(correct));
              const functionCorrect = comp.correctFunction.some(correct => functionAnswer.includes(correct));
              return labelCorrect && functionCorrect;
            }).length;
            earnedMarks = Math.floor((correctComponents / diagramComponents.length) * question.marks);
          } else {
            // Original diagram grading for other quizzes
            const diagramComponents = [
              { label: 'component1-label', function: 'component1-function', correctLabel: ['deoxyribose', 'sugar'], correctFunction: ['backbone', 'structural', 'support'] },
              { label: 'component2-label', function: 'component2-function', correctLabel: ['phosphate'], correctFunction: ['link', 'connect', 'join', 'bond'] },
              { label: 'component3-label', function: 'component3-function', correctLabel: ['nitrogenous', 'base'], correctFunction: ['genetic', 'information', 'sequence', 'code'] }
            ];
            const correctComponents = diagramComponents.filter(comp => {
              const labelAnswer = answers[comp.label]?.toLowerCase() || '';
              const functionAnswer = answers[comp.function]?.toLowerCase() || '';
              const labelCorrect = comp.correctLabel.some(correct => labelAnswer.includes(correct));
              const functionCorrect = comp.correctFunction.some(correct => functionAnswer.includes(correct));
              return labelCorrect && functionCorrect;
            }).length;
            earnedMarks = Math.floor((correctComponents / diagramComponents.length) * question.marks);
          }
          isCorrect = earnedMarks === question.marks;
          break;
        case 'explanation':
          // Enhanced explanation grading with concept checking
          const explanation = userAnswer?.toLowerCase() || '';
          let explanationScore = 0;

          if (question.id === 'app1') {
            // CAPS: DNA base composition calculation
            const hasAdenine = explanation.includes('30') && explanation.includes('adenine');
            const hasThymine = explanation.includes('30') && explanation.includes('thymine');
            const hasGuanine = explanation.includes('20') && explanation.includes('guanine');
            const hasCytosine = explanation.includes('20') && explanation.includes('cytosine');
            const hasReasoning = explanation.includes('chargaff') || explanation.includes('complementary') || explanation.includes('a=t') || explanation.includes('g=c');
            explanationScore = (hasAdenine ? 1 : 0) + (hasThymine ? 1 : 0) + (hasGuanine ? 1 : 0) + (hasCytosine ? 1 : 0) + (hasReasoning ? 1 : 0);
            earnedMarks = Math.floor((explanationScore / 5) * question.marks);
          } else if (question.id === 'exp1') {
            // Explain why DNA double helix is suitable for storing genetic information
            const keyConcepts = ['stability', 'hydrogen bonds', 'complementary', 'base pairing', 'replication', 'protection', 'genetic information'];
            const normalizedExplanation = explanation.replace(/\s+/g, ' ').toLowerCase();
            explanationScore = keyConcepts.filter(concept => {
              const normalizedConcept = concept.replace(/\s+/g, ' ');
              return normalizedExplanation.includes(normalizedConcept);
            }).length;
            earnedMarks = Math.min(question.marks, Math.floor((explanationScore / 5) * question.marks));
          } else if (question.id === 'exp2') {
            // Describe the role of hydrogen bonds in DNA structure
            const keyConcepts = ['hydrogen bonds', 'complementary base', 'hold strands', 'unzip', 'replication', 'transcription'];
            const normalizedExplanation = explanation.replace(/\s+/g, ' ').toLowerCase();
            explanationScore = keyConcepts.filter(concept => {
              const normalizedConcept = concept.replace(/\s+/g, ' ');
              return normalizedExplanation.includes(normalizedConcept);
            }).length;
            earnedMarks = Math.min(question.marks, Math.floor((explanationScore / 4) * question.marks));
          }

          isCorrect = earnedMarks >= question.marks * 0.8; // 80% threshold for "correct"
          break;
        case 'challenge':
          // Enhanced DNA sequence grading
          if (question.id === 'challenge1') {
            // CAPS challenge: DNA sequence analysis
            const complementaryAnswer = answers['complementary-dna']?.toLowerCase().replace(/[^atcg]/g, '') || '';
            const mRNAAnswer = answers['mrna-sequence']?.toLowerCase().replace(/[^aucg]/g, '') || '';
            const antiparallelAnswer = answers['antiparallel-explanation']?.toLowerCase() || '';
            const mRNARoleAnswer = answers['mrna-role']?.toLowerCase() || '';

            // a) Complementary DNA: 5'-ATCGAT-3' should give 3'-TAGCTA-5'
            const expectedComplementary = 'tagcta';
            const complementaryCorrect = complementaryAnswer === expectedComplementary;
            const complementaryScore = complementaryCorrect ? 3 : 0;

            // b) mRNA: Should be 5'-AUCG AU-3' (replace T with U)
            const expectedMRNA = 'aucgau';
            const mRNACorrect = mRNAAnswer === expectedMRNA;
            const mRNAScore = mRNACorrect ? 3 : 0;

            // c) Antiparallel explanation
            const antiparallelCorrect = antiparallelAnswer.includes('5\'') && antiparallelAnswer.includes('3\'') && 
                                      (antiparallelAnswer.includes('opposite') || antiparallelAnswer.includes('antiparallel'));
            const antiparallelScore = antiparallelCorrect ? 3 : 0;

            // d) mRNA role in protein synthesis
            const mRNARoleCorrect = mRNARoleAnswer.includes('carry') && mRNARoleAnswer.includes('genetic') && 
                                   mRNARoleAnswer.includes('code') && mRNARoleAnswer.includes('cytoplasm') && 
                                   mRNARoleAnswer.includes('ribosome');
            const mRNARoleScore = mRNARoleCorrect ? 3 : 0;

            earnedMarks = complementaryScore + mRNAScore + antiparallelScore + mRNARoleScore;
          } else {
            // Original challenge grading
            const complementaryAnswer = answers['complementary-dna']?.toLowerCase().replace(/[^atcg]/g, '') || '';
            const mRNAAnswer = answers['mrna-sequence']?.toLowerCase().replace(/[^aucg]/g, '') || '';

            // Check complementary DNA: 5'-ATCGAT-3' should give 3'-TAGCTA-5' (reverse complement)
            const expectedComplementary = 'tagcta';
            const complementaryCorrect = complementaryAnswer === expectedComplementary || complementaryAnswer === expectedComplementary.split('').reverse().join('');
            const complementaryScore = complementaryCorrect ? 2.5 : 0;

            // Check mRNA: Should be 5'-AUCGUA-3' (replace T with U)
            const expectedMRNA = 'aucgua';
            const mRNACorrect = mRNAAnswer === expectedMRNA;
            const mRNAScore = mRNACorrect ? 2.5 : 0;

            earnedMarks = complementaryScore + mRNAScore;
          }
          isCorrect = earnedMarks === question.marks;
          break;
        default:
          earnedMarks = 0;
      }

      totalScore += earnedMarks;

      questionResults.push({
        questionId: question.id,
        userAnswer,
        correctAnswer: question.correctAnswer,
        isCorrect,
        marks: question.marks,
        earnedMarks,
        explanation: question.explanation
      });
    });

    return { totalScore, questionResults };
  };

  const handleSubmit = async () => {
    // Check for unanswered questions
    const unansweredQuestions = quizData.filter(q => {
      switch (q.type) {
        case 'multiple-choice':
        case 'short-answer':
        case 'explanation':
          return !answers[q.id]?.toString().trim();
        case 'select-all-that-apply':
          return !Array.isArray(answers[q.id]) || answers[q.id].length === 0;
        case 'table-completion':
          if (q.id === 'table1') {
            // CAPS DNA vs RNA table
            return !['dna-structure','rna-structure','dna-sugar','rna-sugar','dna-bases','rna-bases','dna-location','rna-location','dna-function','rna-function']
              .some(k => answers[k]?.toString().trim());
          } else {
            // Original table
            return !['dna-strands','rna-strands','dna-sugar','rna-sugar','dna-bases','rna-bases','dna-location','rna-location','dna-function','rna-function']
              .some(k => answers[k]?.toString().trim());
          }
        case 'diagram-label':
          if (q.id === 'diagram1') {
            // CAPS DNA nucleotide diagram
            return !['phosphate-label','phosphate-function','sugar-label','sugar-function','base-label','base-function']
              .some(k => answers[k]?.toString().trim());
          } else {
            // Original diagram
            return !['component1-label','component1-function','component2-label','component2-function','component3-label','component3-function']
              .some(k => answers[k]?.toString().trim());
          }
        case 'challenge':
          if (q.id === 'challenge1') {
            // CAPS challenge with multiple parts
            return !['complementary-dna','mrna-sequence','antiparallel-explanation','mrna-role']
              .every(k => answers[k]?.toString().trim());
          } else {
            // Original challenge
            return !answers['complementary-dna']?.toString().trim() || !answers['mrna-sequence']?.toString().trim();
          }
        default:
          return true;
      }
    });
    if (unansweredQuestions.length > 0) {
      const proceed = window.confirm(
        `You've left ${unansweredQuestions.length} question(s) unanswered. Submit anyway?`
      );
      if (!proceed) return;
    }

    setIsSubmitting(true);

    // Simulate processing time
    await new Promise(resolve => setTimeout(resolve, 2000));

    const { totalScore, questionResults } = gradeQuiz();

    // Calculate section breakdown
    const sectionBreakdown = [
      { 
        section: 'Multiple Choice', 
        score: questionResults.filter(q => q.questionId.startsWith('mcq')).reduce((sum, q) => sum + q.earnedMarks, 0), 
        maxScore: quizData.filter(q => q.type === 'multiple-choice').reduce((sum, q) => sum + q.marks, 0)
      },
      { 
        section: 'Select-All-That-Apply', 
        score: questionResults.filter(q => q.questionId.startsWith('sata')).reduce((sum, q) => sum + q.earnedMarks, 0), 
        maxScore: quizData.filter(q => q.type === 'select-all-that-apply').reduce((sum, q) => sum + q.marks, 0)
      },
      { 
        section: 'Short Answer', 
        score: questionResults.filter(q => q.questionId.startsWith('sa')).reduce((sum, q) => sum + q.earnedMarks, 0), 
        maxScore: quizData.filter(q => q.type === 'short-answer').reduce((sum, q) => sum + q.marks, 0)
      },
      { 
        section: 'Applied Challenge', 
        score: questionResults.find(q => q.questionId === 'challenge1')?.earnedMarks || 0, 
        maxScore: quizData.find(q => q.type === 'challenge')?.marks || 0
      }
    ].map(section => ({
      ...section,
      percentage: Math.round((section.score / section.maxScore) * 100)
    }));

    const percentage = Math.round((totalScore / totalMarks) * 100);
    const performance = percentage >= 80 ? 'excellent' : percentage >= 60 ? 'good' : 'needs-improvement';

    const resultsData = {
      quizTitle: "Lesson 1: DNA Structure and Function Quiz",
      totalScore,
      maxScore: totalMarks,
      percentage,
      performance,
      sectionBreakdown,
      questionResults,
      timeSpent: '18 minutes', // In real app, track actual time
      completedAt: new Date().toLocaleString()
    };

    setIsSubmitting(false);

    // Navigate to results page with data
    navigate(`/quiz/${quizId}/results`, { state: { results: resultsData } });
  };

  // If quiz not found, show coming soon message
  if (!quizConfig) {
    return (
      <div className="min-h-screen bg-[#0a0a0f] text-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 py-8">
          <div className="text-center py-16">
            <h1 className="text-3xl font-bold text-teal-400 mb-4">Quiz Coming Soon</h1>
            <p className="text-gray-400 mb-8">The quiz for this lesson is not yet available.</p>
            <Link
              to="/topics"
              className="inline-flex items-center gap-2 bg-teal-600 hover:bg-teal-700 text-white px-6 py-3 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Topics
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 py-8">
        {/* Header */}
        <div className="mb-8">
          <Link
            to="/lesson/ls-gr12-dna-genetic-information-lesson-1"
            className="flex items-center gap-2 text-gray-400 hover:text-teal-500 transition-colors mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Lesson
          </Link>

          <div className="bg-[#18181b] rounded-xl p-6 border border-gray-800">
            <h1 className="text-2xl font-bold text-teal-400 mb-2">{quizConfig.title}</h1>
            <div className="flex items-center gap-6 text-sm text-gray-400">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                <span>Estimated time: {quizConfig.estimatedTime}</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4" />
                <span>Total marks: {totalMarks}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Quiz Content */}
        <div className="space-y-8">
          {/* SECTION A: Multiple Choice Questions */}
          <div className="bg-[#18181b] rounded-xl p-6 border border-gray-800">
            <h2 className="text-xl font-semibold text-white mb-4">SECTION A: Multiple Choice Questions (5 × 1 = 5 marks)</h2>
            <div className="space-y-6">
              {quizData.filter(q => q.type === 'multiple-choice').map((question, index) => (
                <div key={question.id} className="space-y-3">
                  <p className="text-gray-300">
                    <span className="font-semibold text-teal-400">{index + 1}.</span> {question.question}
                  </p>
                  <div className="grid grid-cols-1 gap-2 ml-6">
                    {question.options?.map((option: string, optIndex: number) => (
                      <label key={optIndex} className="flex items-center gap-3 cursor-pointer hover:bg-gray-800/50 p-2 rounded">
                        <input
                          type="radio"
                          name={question.id}
                          value={optIndex}
                          onChange={(e) => handleAnswerChange(question.id, parseInt(e.target.value))}
                          className="text-teal-500 focus:ring-teal-500"
                          disabled={isSubmitting}
                        />
                        <span className="text-gray-300">{String.fromCharCode(65 + optIndex)}. {option}</span>
                      </label>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* SECTION C: Short Answer Questions */}
          <div className="bg-[#18181b] rounded-xl p-6 border border-gray-800">
            <h2 className="text-xl font-semibold text-white mb-4">SECTION C: Short Answer Questions (2 × 3 = 6 marks)</h2>
            <div className="space-y-6">
              {quizData.filter(q => q.type === 'short-answer').map((question, index) => (
                <div key={question.id} className="space-y-3">
                  <p className="text-gray-300">
                    <span className="font-semibold text-teal-400">{index + 1}.</span> {question.question} ({question.marks} marks)
                  </p>
                  <textarea
                    className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-white placeholder-gray-500 focus:border-teal-500 focus:ring-1 focus:ring-teal-500"
                    rows={3}
                    placeholder="Enter your answer here..."
                    onChange={(e) => handleAnswerChange(question.id, e.target.value)}
                    disabled={isSubmitting}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* SECTION D: Applied / Examiner Challenge */}
          <div className="bg-[#18181b] rounded-xl p-6 border border-gray-800">
            <h2 className="text-xl font-semibold text-white mb-4">SECTION D: Applied / Examiner Challenge ({quizData.filter(q => q.type === 'challenge').reduce((sum, q) => sum + q.marks, 0)} marks)</h2>
            <div className="space-y-6">
              {quizData.filter(q => q.type === 'challenge').map((question, index) => (
                <div key={question.id} className="space-y-3">
                  <p className="text-gray-300">
                    <span className="font-semibold text-teal-400">{index + 1}.</span> {question.question} ({question.marks} marks)
                  </p>
                  <textarea
                    className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-white placeholder-gray-500 focus:border-teal-500 focus:ring-1 focus:ring-teal-500"
                    rows={6}
                    placeholder="Enter your detailed answer here..."
                    onChange={(e) => handleAnswerChange(question.id, e.target.value)}
                    disabled={isSubmitting}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* SECTION B: Select-All-That-Apply Questions */}
          <div className="bg-[#18181b] rounded-xl p-6 border border-gray-800">
            <h2 className="text-xl font-semibold text-white mb-4">SECTION B: Select-All-That-Apply Questions (2 × 1 = 2 marks)</h2>
            <div className="space-y-6">
              {quizData.filter(q => q.type === 'select-all-that-apply').map((question, index) => (
                <div key={question.id} className="space-y-3">
                  <p className="text-gray-300">
                    <span className="font-semibold text-teal-400">{index + 1}.</span> {question.question}
                  </p>
                  <div className="grid grid-cols-1 gap-2 ml-6">
                    {question.options?.map((option: string, optIndex: number) => (
                      <label key={optIndex} className="flex items-center gap-3 cursor-pointer hover:bg-gray-800/50 p-2 rounded">
                        <input
                          type="checkbox"
                          name={question.id}
                          value={optIndex}
                          onChange={(e) => {
                            const currentAnswers = answers[question.id] || [];
                            const newAnswers = e.target.checked
                              ? [...currentAnswers, optIndex]
                              : currentAnswers.filter((a: number) => a !== optIndex);
                            handleAnswerChange(question.id, newAnswers);
                          }}
                          checked={(answers[question.id] || []).includes(optIndex)}
                          className="text-teal-500 focus:ring-teal-500"
                          disabled={isSubmitting}
                        />
                        <span className="text-gray-300">{String.fromCharCode(65 + optIndex)}. {option}</span>
                      </label>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* SECTION C: Comparison / Table Completion */}
          <div className="bg-[#18181b] rounded-xl p-6 border border-gray-800">
            <h2 className="text-xl font-semibold text-white mb-4">SECTION C: Comparison / Table Completion (6 marks)</h2>
            <div className="space-y-4">
              <p className="text-gray-300">Complete the table comparing DNA and RNA:</p>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse border border-gray-700">
                  <thead>
                    <tr className="bg-gray-800">
                      <th className="border border-gray-700 p-3 text-left text-white">Aspect</th>
                      <th className="border border-gray-700 p-3 text-left text-white">DNA</th>
                      <th className="border border-gray-700 p-3 text-left text-white">RNA</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="border border-gray-700 p-3 text-gray-300">Structure</td>
                      <td className="border border-gray-700 p-3">
                        <input
                          type="text"
                          className="w-full bg-gray-800 border border-gray-600 rounded px-2 py-1 text-white"
                          placeholder="Enter answer"
                          onChange={(e) => handleAnswerChange('dna-structure', e.target.value)}
                          disabled={isSubmitting}
                        />
                      </td>
                      <td className="border border-gray-700 p-3">
                        <input
                          type="text"
                          className="w-full bg-gray-800 border border-gray-600 rounded px-2 py-1 text-white"
                          onChange={(e) => handleAnswerChange('rna-structure', e.target.value)}
                          disabled={isSubmitting}
                        />
                      </td>
                    </tr>
                    <tr>
                      <td className="border border-gray-700 p-3 text-gray-300">Sugar</td>
                      <td className="border border-gray-700 p-3">
                        <input
                          type="text"
                          className="w-full bg-gray-800 border border-gray-600 rounded px-2 py-1 text-white"
                          placeholder="Enter answer"
                          onChange={(e) => handleAnswerChange('dna-sugar', e.target.value)}
                          disabled={isSubmitting}
                        />
                      </td>
                      <td className="border border-gray-700 p-3">
                        <input
                          type="text"
                          className="w-full bg-gray-800 border border-gray-600 rounded px-2 py-1 text-white"
                          onChange={(e) => handleAnswerChange('rna-sugar', e.target.value)}
                          disabled={isSubmitting}
                        />
                      </td>
                    </tr>
                    <tr>
                      <td className="border border-gray-700 p-3 text-gray-300">Nitrogenous bases</td>
                      <td className="border border-gray-700 p-3">
                        <input
                          type="text"
                          className="w-full bg-gray-800 border border-gray-600 rounded px-2 py-1 text-white"
                          placeholder="Enter answer"
                          onChange={(e) => handleAnswerChange('dna-bases', e.target.value)}
                          disabled={isSubmitting}
                        />
                      </td>
                      <td className="border border-gray-700 p-3">
                        <input
                          type="text"
                          className="w-full bg-gray-800 border border-gray-600 rounded px-2 py-1 text-white"
                          onChange={(e) => handleAnswerChange('rna-bases', e.target.value)}
                          disabled={isSubmitting}
                        />
                      </td>
                    </tr>
                    <tr>
                      <td className="border border-gray-700 p-3 text-gray-300">Location</td>
                      <td className="border border-gray-700 p-3">
                        <input
                          type="text"
                          className="w-full bg-gray-800 border border-gray-600 rounded px-2 py-1 text-white"
                          placeholder="Enter answer"
                          onChange={(e) => handleAnswerChange('dna-location', e.target.value)}
                          disabled={isSubmitting}
                        />
                      </td>
                      <td className="border border-gray-700 p-3">
                        <input
                          type="text"
                          className="w-full bg-gray-800 border border-gray-600 rounded px-2 py-1 text-white"
                          onChange={(e) => handleAnswerChange('rna-location', e.target.value)}
                          disabled={isSubmitting}
                        />
                      </td>
                    </tr>
                    <tr>
                      <td className="border border-gray-700 p-3 text-gray-300">Function</td>
                      <td className="border border-gray-700 p-3">
                        <input
                          type="text"
                          className="w-full bg-gray-800 border border-gray-600 rounded px-2 py-1 text-white"
                          placeholder="Enter answer"
                          onChange={(e) => handleAnswerChange('dna-function', e.target.value)}
                          disabled={isSubmitting}
                        />
                      </td>
                      <td className="border border-gray-700 p-3">
                        <input
                          type="text"
                          className="w-full bg-gray-800 border border-gray-600 rounded px-2 py-1 text-white"
                          onChange={(e) => handleAnswerChange('rna-function', e.target.value)}
                          disabled={isSubmitting}
                        />
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* SECTION E: Diagram-Based Question */}
          <div className="bg-[#18181b] rounded-xl p-6 border border-gray-800">
            <h2 className="text-xl font-semibold text-white mb-4">SECTION E: Diagram-Based Question (6 marks)</h2>
            <div className="space-y-4">
              <div className="bg-gray-800 border-2 border-dashed border-gray-600 rounded-lg p-8 text-center mb-4">
                <p className="text-gray-400">[DNA Nucleotide Diagram Placeholder]</p>
                <p className="text-sm text-gray-500 mt-2">Diagram showing DNA nucleotide structure</p>
              </div>
              <div className="space-y-3">
                <p className="text-gray-300">Refer to the DNA nucleotide diagram above. Label the three main components and state the function of each.</p>
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm text-gray-400 mb-2">Phosphate group:</label>
                      <input
                        type="text"
                        className="w-full bg-gray-800 border border-gray-600 rounded px-3 py-2 text-white"
                        placeholder="Label"
                        onChange={(e) => handleAnswerChange('phosphate-label', e.target.value)}
                        disabled={isSubmitting}
                      />
                      <textarea
                        className="w-full bg-gray-800 border border-gray-600 rounded px-3 py-2 text-white mt-2"
                        rows={2}
                        placeholder="Function"
                        onChange={(e) => handleAnswerChange('phosphate-function', e.target.value)}
                        disabled={isSubmitting}
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-gray-400 mb-2">Sugar (deoxyribose):</label>
                      <input
                        type="text"
                        className="w-full bg-gray-800 border border-gray-600 rounded px-3 py-2 text-white"
                        placeholder="Label"
                        onChange={(e) => handleAnswerChange('sugar-label', e.target.value)}
                        disabled={isSubmitting}
                      />
                      <textarea
                        className="w-full bg-gray-800 border border-gray-600 rounded px-3 py-2 text-white mt-2"
                        rows={2}
                        placeholder="Function"
                        onChange={(e) => handleAnswerChange('sugar-function', e.target.value)}
                        disabled={isSubmitting}
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-gray-400 mb-2">Nitrogenous base:</label>
                      <input
                        type="text"
                        className="w-full bg-gray-800 border border-gray-600 rounded px-3 py-2 text-white"
                        placeholder="Label"
                        onChange={(e) => handleAnswerChange('base-label', e.target.value)}
                        disabled={isSubmitting}
                      />
                      <textarea
                        className="w-full bg-gray-800 border border-gray-600 rounded px-3 py-2 text-white mt-2"
                        rows={2}
                        placeholder="Function"
                        onChange={(e) => handleAnswerChange('base-function', e.target.value)}
                        disabled={isSubmitting}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* SECTION F: Application / Examiner-Style Question */}
          <div className="bg-[#18181b] rounded-xl p-6 border border-gray-800">
            <h2 className="text-xl font-semibold text-white mb-4">SECTION F: Application / Examiner-Style Question (5 marks)</h2>
            <div className="space-y-6">
              {quizData.filter(q => q.type === 'explanation').map((question, index) => (
                <div key={question.id} className="space-y-3">
                  <p className="text-gray-300">
                    <span className="font-semibold text-teal-400">{index + 1}.</span> {question.question} ({question.marks} marks)
                  </p>
                  <textarea
                    className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-white placeholder-gray-500 focus:border-teal-500 focus:ring-1 focus:ring-teal-500"
                    rows={4}
                    placeholder="Enter your answer here..."
                    onChange={(e) => handleAnswerChange(question.id, e.target.value)}
                    disabled={isSubmitting}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* SECTION G: Challenge / Exam-Style Question */}
          <div className="bg-[#18181b] rounded-xl p-6 border border-gray-800">
            <h2 className="text-xl font-semibold text-white mb-4">SECTION G: Challenge / Exam-Style Question (12 marks)</h2>
            <div className="space-y-4">
              <p className="text-gray-300">Given the DNA sequence: 5'-ATCGAT-3'.</p>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm text-gray-400 mb-2">a) Write the complementary DNA strand. (3)</label>
                  <input
                    type="text"
                    className="w-full bg-gray-800 border border-gray-600 rounded px-3 py-2 text-white"
                    placeholder="Enter sequence"
                    onChange={(e) => handleAnswerChange('complementary-dna', e.target.value)}
                    disabled={isSubmitting}
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-2">b) Write the mRNA sequence transcribed from this DNA. (3)</label>
                  <input
                    type="text"
                    className="w-full bg-gray-800 border border-gray-600 rounded px-3 py-2 text-white"
                    placeholder="Enter sequence"
                    onChange={(e) => handleAnswerChange('mrna-sequence', e.target.value)}
                    disabled={isSubmitting}
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-2">c) Explain why the DNA strands are antiparallel. (3)</label>
                  <textarea
                    className="w-full bg-gray-800 border border-gray-600 rounded px-3 py-2 text-white"
                    rows={3}
                    placeholder="Enter explanation"
                    onChange={(e) => handleAnswerChange('antiparallel-explanation', e.target.value)}
                    disabled={isSubmitting}
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-2">d) State the role of mRNA in protein synthesis. (3)</label>
                  <textarea
                    className="w-full bg-gray-800 border border-gray-600 rounded px-3 py-2 text-white"
                    rows={3}
                    placeholder="Enter explanation"
                    onChange={(e) => handleAnswerChange('mrna-role', e.target.value)}
                    disabled={isSubmitting}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <div className="mt-8 flex justify-center">
          <button
            onClick={handleSubmit}
            disabled={isSubmitting}
            className={`font-semibold py-3 px-8 rounded-lg transition-colors ${
              isSubmitting
                ? 'bg-gray-600 cursor-not-allowed'
                : 'bg-teal-600 hover:bg-teal-700'
            } text-white`}
          >
            {isSubmitting ? (
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                Processing...
              </div>
            ) : (
              'Submit Quiz'
            )}
          </button>
        </div>
      </div>
    </div>
  );
}