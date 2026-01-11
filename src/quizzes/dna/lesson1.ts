import { QuizQuestion } from '../../app/pages/QuizPage';

export const dnaLesson1Quiz: QuizQuestion[] = [
  // SECTION A: Multiple Choice Questions
  {
    id: 'mcq1',
    type: 'multiple-choice',
    question: 'Which of the following is NOT a component of a DNA nucleotide?',
    options: ['Deoxyribose sugar', 'Phosphate group', 'Nitrogenous base', 'Ribose sugar'],
    correctAnswer: 3,
    marks: 1,
    explanation: 'DNA nucleotides contain deoxyribose sugar, not ribose sugar. Ribose is found in RNA nucleotides.'
  },
  {
    id: 'mcq2',
    type: 'multiple-choice',
    question: 'Which nitrogenous base pairs with thymine in DNA?',
    options: ['Adenine', 'Cytosine', 'Guanine', 'Uracil'],
    correctAnswer: 0,
    marks: 1,
    explanation: 'Adenine (A) pairs with thymine (T) through complementary base pairing in DNA.'
  },
  {
    id: 'mcq3',
    type: 'multiple-choice',
    question: 'The DNA double helix is held together by:',
    options: ['Covalent bonds', 'Hydrogen bonds', 'Ionic bonds', 'Peptide bonds'],
    correctAnswer: 1,
    marks: 1,
    explanation: 'Hydrogen bonds between complementary base pairs hold the two DNA strands together.'
  },
  {
    id: 'mcq4',
    type: 'multiple-choice',
    question: 'Which of the following is a purine base?',
    options: ['Cytosine', 'Thymine', 'Adenine', 'Uracil'],
    correctAnswer: 2,
    marks: 1,
    explanation: 'Adenine is a purine base. Purines have a double-ring structure.'
  },
  {
    id: 'mcq5',
    type: 'multiple-choice',
    question: 'DNA is located in which cellular organelle?',
    options: ['Mitochondria', 'Nucleus', 'Ribosome', 'Endoplasmic reticulum'],
    correctAnswer: 1,
    marks: 1,
    explanation: 'DNA is primarily located in the nucleus of eukaryotic cells.'
  },
  {
    id: 'mcq6',
    type: 'multiple-choice',
    question: 'The sugar-phosphate backbone of DNA is:',
    options: ['Hydrophilic', 'Hydrophobic', 'Amphipathic', 'Neutral'],
    correctAnswer: 0,
    marks: 1,
    explanation: 'The sugar-phosphate backbone is hydrophilic due to the phosphate groups.'
  },
  {
    id: 'mcq7',
    type: 'multiple-choice',
    question: 'Which enzyme is responsible for DNA replication?',
    options: ['DNA polymerase', 'RNA polymerase', 'Helicase', 'Ligase'],
    correctAnswer: 0,
    marks: 1,
    explanation: 'DNA polymerase adds nucleotides during DNA replication.'
  },
  {
    id: 'mcq8',
    type: 'multiple-choice',
    question: 'The genetic code is stored in DNA as:',
    options: ['Proteins', 'Sequences of nucleotides', 'Amino acids', 'Carbohydrates'],
    correctAnswer: 1,
    marks: 1,
    explanation: 'The genetic code is stored as sequences of nucleotides in DNA.'
  },

  // SECTION B: Short Answer Questions
  {
    id: 'sa1',
    type: 'short-answer',
    question: 'Define a nucleotide and state its three main components.',
    marks: 3,
    explanation: 'A nucleotide is the building block of nucleic acids. It consists of a deoxyribose sugar, a phosphate group, and a nitrogenous base.'
  },
  {
    id: 'sa2',
    type: 'short-answer',
    question: 'Distinguish between purine and pyrimidine bases.',
    marks: 2,
    explanation: 'Purine bases (adenine and guanine) have a double-ring structure, while pyrimidine bases (cytosine and thymine) have a single-ring structure.'
  },
  {
    id: 'sa3',
    type: 'short-answer',
    question: 'Explain complementary base pairing in DNA.',
    marks: 3,
    explanation: 'Complementary base pairing refers to the specific pairing of adenine with thymine (A-T) and cytosine with guanine (C-G) through hydrogen bonds.'
  },
  {
    id: 'sa4',
    type: 'short-answer',
    question: 'State two differences between DNA and RNA.',
    marks: 2,
    explanation: 'DNA is double-stranded while RNA is single-stranded. DNA contains deoxyribose sugar while RNA contains ribose sugar.'
  },

  // SECTION C: Comparison / Table Completion
  {
    id: 'table1',
    type: 'table-completion',
    question: 'Complete the table comparing DNA and RNA:',
    marks: 6,
    explanation: 'DNA: Double-stranded, Deoxyribose, A-T-C-G, Nucleus, Stores genetic information. RNA: Single-stranded, Ribose, A-U-C-G, Nucleus/Cytoplasm, Protein synthesis.'
  },

  // SECTION D: Diagram-Based Questions
  {
    id: 'diagram1',
    type: 'diagram-label',
    question: 'Refer to the DNA nucleotide diagram. Label the three main components and state the function of each.',
    marks: 6,
    explanation: '1. Deoxyribose sugar: Provides structural backbone. 2. Phosphate group: Links nucleotides together. 3. Nitrogenous base: Determines genetic information.'
  },

  // SECTION E: Application & Explanation
  {
    id: 'exp1',
    type: 'explanation',
    question: 'Explain why the DNA double helix structure is suitable for storing genetic information.',
    marks: 4,
    explanation: 'The double helix structure provides stability through hydrogen bonds and complementary base pairing, allowing accurate replication and protection of genetic information.'
  },
  {
    id: 'exp2',
    type: 'explanation',
    question: 'Describe the role of hydrogen bonds in DNA structure.',
    marks: 3,
    explanation: 'Hydrogen bonds between complementary base pairs hold the two DNA strands together, allowing the helix to unzip during replication and transcription.'
  },

  // SECTION F: Challenge / Exam-Style Question
  {
    id: 'challenge1',
    type: 'challenge',
    question: 'Given the DNA template strand sequence: 5\'-ATCGAT-3\', write the complementary strand and the mRNA sequence that would be transcribed.',
    marks: 5,
    explanation: 'Complementary DNA strand: 3\'-TAGCTA-5\'. mRNA sequence: 5\'-AUCGUA-3\' (transcription replaces T with U).'
  }
];