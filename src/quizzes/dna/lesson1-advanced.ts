import { QuizQuestion } from '../../app/pages/QuizPage';

export const dnaLesson1AdvancedQuiz: QuizQuestion[] = [
  // SECTION A: Multiple Choice Questions
  {
    id: 'mcq1',
    type: 'multiple-choice',
    question: 'A student claims that RNA nucleotides contain deoxyribose sugar. This misconception likely arises from confusion between which two cellular processes?',
    options: ['DNA replication and transcription', 'Transcription and translation', 'DNA replication and protein synthesis', 'Translation and protein folding'],
    correctAnswer: 1,
    marks: 1,
    explanation: 'RNA nucleotides contain ribose sugar, not deoxyribose. The misconception arises from confusing transcription (DNA to RNA) with translation (RNA to protein), where both involve RNA but different sugar types.'
  },
  {
    id: 'mcq2',
    type: 'multiple-choice',
    question: 'In a DNA molecule, the sequence 5\'-ATCG-3\' on one strand would pair with which sequence on the complementary strand?',
    options: ['5\'-TAGC-3\'', '3\'-TAGC-5\'', '5\'-CGAT-3\'', '3\'-CGAT-5\''],
    correctAnswer: 1,
    marks: 1,
    explanation: 'Complementary base pairing requires the complementary strand to be antiparallel. A pairs with T, T with A, C with G, G with C. The 5\'-ATCG-3\' sequence pairs with 3\'-TAGC-5\', written as 3\'-TAGC-5\' to show directionality.'
  },
  {
    id: 'mcq3',
    type: 'multiple-choice',
    question: 'The structural stability of DNA\'s double helix is most dependent on which property of the molecule?',
    options: ['The hydrophobic nature of the nitrogenous bases', 'The strength of phosphodiester bonds', 'The specificity of hydrogen bonding between base pairs', 'The rigidity of the deoxyribose sugar rings'],
    correctAnswer: 2,
    marks: 1,
    explanation: 'While phosphodiester bonds provide backbone strength, the double helix stability comes from specific hydrogen bonding between complementary base pairs (A-T, C-G). The bases\' hydrophobic nature drives them inward, but hydrogen bonds determine pairing specificity.'
  },
  {
    id: 'mcq4',
    type: 'multiple-choice',
    question: 'Which statement best explains why thymine is found in DNA but not RNA?',
    options: ['Thymine provides greater structural stability than uracil', 'Thymine is more efficient at base pairing than uracil', 'DNA requires thymine for replication accuracy', 'Thymine protects DNA from enzymatic degradation'],
    correctAnswer: 2,
    marks: 1,
    explanation: 'DNA replication requires high accuracy. Thymine\'s methyl group provides better base-pairing discrimination than uracil, reducing replication errors. RNA, synthesized quickly and transiently, can tolerate uracil\'s slightly lower fidelity.'
  },
  {
    id: 'mcq5',
    type: 'multiple-choice',
    question: 'A mutation replaces guanine with adenine in a DNA sequence. This change would most likely affect which biological process?',
    options: ['DNA replication', 'Transcription', 'Translation', 'Protein folding'],
    correctAnswer: 1,
    marks: 1,
    explanation: 'The G to A change alters the base sequence read during transcription. If the mutation creates a new codon, it may change the amino acid sequence during translation. DNA replication and protein folding are less directly affected by single base changes.'
  },

  // SECTION B: Select-All-That-Apply
  {
    id: 'sata1',
    type: 'select-all-that-apply',
    question: 'Which of the following statements correctly describe differences between DNA and RNA? Select all that apply.',
    options: [
      'DNA contains thymine while RNA contains uracil',
      'DNA is double-stranded while RNA is usually single-stranded',
      'DNA uses deoxyribose sugar while RNA uses ribose sugar',
      'DNA functions primarily as genetic material while RNA has multiple roles',
      'DNA is found only in the nucleus while RNA is found throughout the cell'
    ],
    correctAnswer: [0, 1, 2, 3],
    marks: 1,
    explanation: 'DNA and RNA differ in base composition (T vs U), structure (double vs single-stranded), sugar type (deoxyribose vs ribose), and function (genetic storage vs multiple roles). Both can be found in nucleus and cytoplasm depending on RNA type.'
  },
  {
    id: 'sata2',
    type: 'select-all-that-apply',
    question: 'Which properties of nucleotide structure are essential for DNA\'s function as genetic material? Select all that apply.',
    options: [
      'The phosphate groups provide the negative charge needed for DNA-protein interactions',
      'The deoxyribose sugar contributes to the molecule\'s stability in aqueous environments',
      'The nitrogenous bases determine the genetic code through their sequence',
      'The phosphodiester bonds allow the molecule to form a double helix',
      'The nucleotide monomers can be easily assembled and disassembled during replication'
    ],
    correctAnswer: [0, 2, 4],
    marks: 1,
    explanation: 'The phosphate groups enable DNA-protein binding for replication and transcription. Base sequence carries genetic information. Easy assembly/disassembly supports replication and repair. Sugar stability and phosphodiester bonds are important but not uniquely essential for genetic function.'
  },

  // SECTION C: Short Answer Questions
  {
    id: 'sa1',
    type: 'short-answer',
    question: 'Explain why the double-helix structure of DNA is biologically advantageous for storing genetic information.',
    marks: 3,
    explanation: 'The double-helix provides structural stability through hydrogen bonding and base stacking, protecting genetic information. Complementary base pairing enables accurate replication. The antiparallel structure allows efficient unwinding during replication and transcription.'
  },
  {
    id: 'sa2',
    type: 'short-answer',
    question: 'Distinguish between the roles of DNA and RNA in protein synthesis, including where each molecule acts.',
    marks: 3,
    explanation: 'DNA serves as the genetic template in the nucleus, providing the code for protein synthesis. Messenger RNA (mRNA) carries this code from nucleus to cytoplasm. Transfer RNA (tRNA) and ribosomal RNA (rRNA) facilitate translation in ribosomes within the cytoplasm.'
  },

  // SECTION D: Applied / Examiner Challenge
  {
    id: 'challenge1',
    type: 'challenge',
    question: 'A researcher isolates nucleic acids from a cell sample and finds both DNA and RNA present. The DNA shows a base composition of 30% guanine, while the RNA shows 25% guanine. Explain these observations in terms of nucleic acid structure and function, including why the percentages differ.',
    marks: 5,
    explanation: 'DNA base composition follows Chargaff\'s rules: guanine = cytosine, adenine = thymine. 30% guanine means 30% cytosine, 20% adenine, 20% thymine. RNA base composition varies by function and is not constrained by complementary pairing. The lower guanine in RNA reflects its diverse roles and lack of strict base pairing requirements compared to DNA\'s genetic storage function.'
  }
];