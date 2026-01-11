import { QuizQuestion } from '../../app/pages/QuizPage';

export const capsGrade12Quiz: QuizQuestion[] = [
  // SECTION A: Multiple Choice Questions (5 × 1 = 5 marks)
  {
    id: 'mcq1',
    type: 'multiple-choice',
    question: 'Which of the following best defines nucleic acids?',
    options: [
      'Proteins that catalyse biochemical reactions',
      'Carbohydrates that provide structural support',
      'Polymers of nucleotides that store and transmit genetic information',
      'Lipids that form cell membranes'
    ],
    correctAnswer: 2,
    marks: 1,
    explanation: 'Nucleic acids are polymers of nucleotides that store and transmit genetic information.'
  },
  {
    id: 'mcq2',
    type: 'multiple-choice',
    question: 'Which component of a nucleotide is responsible for the formation of phosphodiester bonds?',
    options: [
      'Nitrogenous base',
      'Pentose sugar',
      'Phosphate group',
      'Hydrogen bond'
    ],
    correctAnswer: 2,
    marks: 1,
    explanation: 'The phosphate group forms phosphodiester bonds between nucleotides.'
  },
  {
    id: 'mcq3',
    type: 'multiple-choice',
    question: 'Which nitrogenous bases are classified as pyrimidines?',
    options: [
      'Adenine and guanine',
      'Cytosine and thymine',
      'Adenine and cytosine',
      'Guanine and thymine'
    ],
    correctAnswer: 1,
    marks: 1,
    explanation: 'Cytosine and thymine are pyrimidines; adenine and guanine are purines.'
  },
  {
    id: 'mcq4',
    type: 'multiple-choice',
    question: 'The double helix structure of DNA is maintained by which type of bonds between the nitrogenous bases?',
    options: [
      'Ionic bonds',
      'Covalent bonds',
      'Hydrogen bonds',
      'Peptide bonds'
    ],
    correctAnswer: 2,
    marks: 1,
    explanation: 'Hydrogen bonds maintain the double helix structure between complementary base pairs.'
  },
  {
    id: 'mcq5',
    type: 'multiple-choice',
    question: 'Which type of RNA carries the genetic code from the nucleus to the cytoplasm?',
    options: [
      'mRNA',
      'tRNA',
      'rRNA',
      'snRNA'
    ],
    correctAnswer: 0,
    marks: 1,
    explanation: 'mRNA (messenger RNA) carries the genetic code from the nucleus to the cytoplasm.'
  },

  // SECTION B: Select-All-That-Apply Questions (2 × 1 = 2 marks)
  {
    id: 'sata1',
    type: 'select-all-that-apply',
    question: 'Select ALL the statements that correctly describe the structure of DNA.',
    options: [
      'It consists of two antiparallel strands',
      'The strands are held together by covalent bonds',
      'It forms a double helix',
      'The sugar-phosphate backbone is on the outside'
    ],
    correctAnswer: [0, 2, 3],
    marks: 1,
    explanation: 'DNA has two antiparallel strands forming a double helix, with the sugar-phosphate backbone on the outside. The strands are held by hydrogen bonds, not covalent bonds.'
  },
  {
    id: 'sata2',
    type: 'select-all-that-apply',
    question: 'Select ALL the differences between DNA and RNA.',
    options: [
      'DNA is double-stranded, RNA is single-stranded',
      'DNA contains thymine, RNA contains uracil',
      'DNA has deoxyribose sugar, RNA has ribose sugar',
      'DNA is found in the nucleus, RNA is found in the cytoplasm'
    ],
    correctAnswer: [0, 1, 2],
    marks: 1,
    explanation: 'DNA is double-stranded while RNA is single-stranded; DNA has thymine and deoxyribose, RNA has uracil and ribose. Both can be found in nucleus and cytoplasm depending on type.'
  },

  // SECTION C: Short Answer Questions (2 × 3 = 6 marks)
  {
    id: 'sa1',
    type: 'short-answer',
    question: 'Describe the structure of a nucleotide, including its three main components. (3)',
    marks: 3,
    explanation: 'A nucleotide consists of: (1) a phosphate group, (2) a pentose sugar, and (3) a nitrogenous base.'
  },
  {
    id: 'sa2',
    type: 'short-answer',
    question: 'Explain the role of complementary base pairing in DNA replication. (3)',
    marks: 3,
    explanation: 'Complementary base pairing ensures accurate replication: adenine pairs with thymine, guanine with cytosine. This allows each strand to serve as a template for the synthesis of a new complementary strand.'
  },

  // SECTION D: Comparison / Table Completion (6 marks)
  {
    id: 'table1',
    type: 'table-completion',
    question: 'Complete the table comparing DNA and RNA. (6)',
    marks: 6,
    explanation: 'DNA: double-stranded, deoxyribose, thymine, nucleus, stores genetic information. RNA: single-stranded, ribose, uracil, nucleus/cytoplasm, involved in protein synthesis.'
  },

  // SECTION E: Diagram-Based Question (6 marks)
  {
    id: 'diagram1',
    type: 'diagram-label',
    question: 'Study the diagram of a DNA nucleotide below. Label the components and state the function of each. (6)',
    marks: 6,
    explanation: 'Phosphate group: forms phosphodiester bonds. Deoxyribose: pentose sugar that forms backbone. Nitrogenous base: determines sequence and base pairing.'
  },

  // SECTION F: Application / Examiner-Style Question (5 marks)
  {
    id: 'app1',
    type: 'explanation',
    question: 'A DNA sample has a base composition of 30% adenine. Calculate the percentages of the other bases and explain your reasoning. (5)',
    marks: 5,
    explanation: 'Adenine = 30%, thymine = 30% (complementary pairing). Guanine = 20%, cytosine = 20% (total 100%). Reasoning: Chargaff\'s rules - A=T, G=C.'
  },

  // SECTION G: Challenge / Exam-Style Question (12 marks)
  {
    id: 'challenge1',
    type: 'challenge',
    question: 'Given the DNA sequence: 5\'-ATCGAT-3\'. (12)\na) Write the complementary DNA strand. (3)\nb) Write the mRNA sequence transcribed from this DNA. (3)\nc) Explain why the DNA strands are antiparallel. (3)\nd) State the role of mRNA in protein synthesis. (3)',
    marks: 12,
    explanation: 'a) 3\'-TAGCTA-5\'. b) 5\'-AUCG AU-3\'. c) One strand runs 5\'→3\', the other 3\'→5\', allowing proper base pairing. d) mRNA carries genetic code from nucleus to ribosomes in cytoplasm for translation.'
  }
];