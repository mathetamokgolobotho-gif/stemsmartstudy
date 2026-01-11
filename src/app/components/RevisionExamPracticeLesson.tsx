import React from 'react';
import { ArrowLeft, Clock } from 'lucide-react';

const RevisionExamPracticeLesson: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white">
      <div className="mx-auto w-full max-w-3xl px-4 sm:px-6 py-8 sm:py-12">
        {/* Header */}
        <div className="mb-6 text-center">
          <button className="flex items-center gap-2 text-gray-400 hover:text-teal-500 transition-colors mb-4">
            <ArrowLeft className="w-4 h-4" />
            Back to Lessons
          </button>

          <h1 className="text-2xl font-bold text-teal-400 mb-2">STEM SmartStudy</h1>
          <p className="text-gray-400 mb-3">Revision & Exam Practice</p>
          <div className="flex items-center justify-center gap-2 text-sm text-gray-400">
            <span>DNA and Genetic Information</span>
          </div>
        </div>

        <div className="mb-4 flex items-center justify-center gap-3 text-sm text-gray-400">
          <span>Lesson 8</span>
          <span>•</span>
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4" />
            <span>30 min</span>
          </div>
        </div>

        {/* Learning Objectives */}
        <div className="mb-8 rounded-xl bg-[#18181b] p-6">
          <h2 className="text-xl font-semibold text-white mb-4">Learning Objectives</h2>
          <p className="text-gray-300 mb-4">By the end of this lesson, learners should be able to:</p>
          <ul className="list-disc list-inside space-y-2 text-gray-300">
            <li>Revise key concepts from DNA structure to DNA technology</li>
            <li>Apply knowledge to exam-style questions</li>
            <li>Identify relationships between DNA processes</li>
            <li>Demonstrate exam readiness through practice questions</li>
          </ul>
        </div>

        {/* Key Concepts Recap */}
        <div className="mb-8 rounded-xl bg-[#18181b] p-6">
          <h2 className="text-xl font-semibold text-white mb-4">Key Concepts Recap</h2>

          <div className="space-y-4">
            <div>
              <h3 className="font-semibold text-teal-400 mb-2">DNA Structure and Function</h3>
              <ul className="list-disc list-inside space-y-1 text-gray-300 text-sm">
                <li>DNA is a double helix made of nucleotides</li>
                <li>Nucleotides contain deoxyribose, phosphate, and nitrogenous bases</li>
                <li>Complementary base pairing: A-T, C-G</li>
                <li>DNA carries genetic information and enables protein synthesis</li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-teal-400 mb-2">DNA Replication</h3>
              <ul className="list-disc list-inside space-y-1 text-gray-300 text-sm">
                <li>Semi-conservative replication produces two identical DNA molecules</li>
                <li>Each new molecule contains one original and one new strand</li>
                <li>Enzymes: DNA helicase, DNA polymerase, DNA ligase</li>
                <li>Ensures genetic continuity during cell division</li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-teal-400 mb-2">Protein Synthesis</h3>
              <ul className="list-disc list-inside space-y-1 text-gray-300 text-sm">
                <li>Transcription: DNA → mRNA in nucleus</li>
                <li>Translation: mRNA → protein at ribosomes</li>
                <li>mRNA, tRNA, and rRNA involved</li>
                <li>Codons on mRNA pair with anticodons on tRNA</li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-teal-400 mb-2">Genetic Code, Codons, and Anticodons</h3>
              <ul className="list-disc list-inside space-y-1 text-gray-300 text-sm">
                <li>Genetic code: Rules for mRNA → amino acid translation</li>
                <li>Codon: Triplet of bases on mRNA</li>
                <li>Anticodon: Complementary triplet on tRNA</li>
                <li>AUG = start codon; UAA, UAG, UGA = stop codons</li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-teal-400 mb-2">Mutations</h3>
              <ul className="list-disc list-inside space-y-1 text-gray-300 text-sm">
                <li>Gene mutations: Base substitution, insertion, deletion</li>
                <li>Chromosomal mutations: Deletion, duplication, inversion, translocation</li>
                <li>Can be harmful, beneficial, or neutral</li>
                <li>Lead to protein changes and genetic variation</li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-teal-400 mb-2">Chromosomes, Genes, and Alleles</h3>
              <ul className="list-disc list-inside space-y-1 text-gray-300 text-sm">
                <li>Chromosomes: DNA-protein structures in nucleus</li>
                <li>Genes: DNA segments coding for proteins</li>
                <li>Alleles: Different forms of the same gene</li>
                <li>Alleles occupy same locus on homologous chromosomes</li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-teal-400 mb-2">DNA Technology</h3>
              <ul className="list-disc list-inside space-y-1 text-gray-300 text-sm">
                <li>DNA fingerprinting: Unique patterns for identification</li>
                <li>GMOs: Organisms with genes from other species</li>
                <li>Applications: Forensics, paternity, improved crops</li>
                <li>Ethical concerns and environmental impacts</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Concept Linking & Flow */}
        <div className="mb-8 rounded-xl bg-[#18181b] p-6">
          <h2 className="text-xl font-semibold text-white mb-4">Concept Linking & Flow</h2>

          <div className="space-y-4">
            <div>
              <h3 className="font-semibold text-teal-400 mb-2">DNA → Replication → Protein Synthesis</h3>
              <p className="text-gray-300 text-sm">
                DNA structure enables accurate replication, producing identical copies for cell division. DNA replication ensures genetic information is passed to daughter cells, enabling protein synthesis through transcription and translation.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-teal-400 mb-2">Codons → Amino Acids → Proteins → Traits</h3>
              <p className="text-gray-300 text-sm">
                Codons on mRNA specify amino acid sequences. Amino acids form polypeptides (proteins). Proteins determine organism traits and functions.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-teal-400 mb-2">Mutations → Protein Changes → Variation</h3>
              <p className="text-gray-300 text-sm">
                Mutations alter DNA sequence, changing codons and amino acids. Altered proteins lead to different traits, creating variation for natural selection and evolution.
              </p>
            </div>

            {/* SVG Placeholder */}
            <div className="bg-gray-800 border-2 border-dashed border-gray-600 rounded-lg p-8 text-center mt-4">
              <svg className="w-full h-48 mx-auto" viewBox="0 0 400 200">
                <text x="200" y="100" textAnchor="middle" className="fill-gray-400 text-lg">
                  [SVG PLACEHOLDER: DNA processes overview diagram]
                </text>
              </svg>
              <p className="text-sm text-gray-500 mt-2">Figure 1: Overview of DNA processes and relationships</p>
            </div>
          </div>
        </div>

        {/* Exam-Style Practice Questions */}
        <div className="mb-8 rounded-xl bg-[#18181b] p-6">
          <h2 className="text-xl font-semibold text-white mb-4">Exam-Style Practice Questions</h2>

          <div className="space-y-6">
            <div>
              <h3 className="font-semibold text-teal-400 mb-2">Multiple-Choice Question</h3>
              <p className="text-gray-300 mb-2">Which of the following best describes the genetic code?</p>
              <ul className="list-disc list-inside space-y-1 text-gray-300 text-sm ml-4">
                <li>A) A sequence of amino acids in a protein</li>
                <li>B) The set of rules for DNA replication</li>
                <li>C) The rules by which mRNA codons specify amino acids</li>
                <li>D) The process of protein synthesis</li>
              </ul>
              <p className="text-teal-400 text-sm mt-2">Answer: C (2 marks)</p>
            </div>

            <div>
              <h3 className="font-semibold text-teal-400 mb-2">Short-Answer Question</h3>
              <p className="text-gray-300 mb-2">State two differences between DNA and RNA. (4 marks)</p>
              <div className="bg-teal-900/20 p-3 rounded border border-teal-500/20">
                <p className="text-gray-300 text-sm">Model Answer:</p>
                <ul className="list-disc list-inside text-gray-300 text-sm mt-1">
                  <li>DNA is double-stranded; RNA is single-stranded (2 marks)</li>
                  <li>DNA contains deoxyribose; RNA contains ribose (2 marks)</li>
                </ul>
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-teal-400 mb-2">Data-Response Question</h3>
              <p className="text-gray-300 mb-2">The diagram below shows DNA fingerprint patterns. Explain why samples A and B could be from the same individual. (3 marks)</p>
              <div className="bg-gray-800 border-2 border-dashed border-gray-600 rounded-lg p-8 text-center mb-3">
                <svg className="w-full h-32 mx-auto" viewBox="0 0 400 150">
                  <text x="200" y="75" textAnchor="middle" className="fill-gray-400 text-lg">
                    [SVG PLACEHOLDER: DNA fingerprint comparison]
                  </text>
                </svg>
              </div>
              <div className="bg-teal-900/20 p-3 rounded border border-teal-500/20">
                <p className="text-gray-300 text-sm">Model Answer:</p>
                <p className="text-gray-300 text-sm mt-1">Samples A and B show identical band patterns, indicating they come from the same individual. DNA fingerprinting produces unique patterns for each person (except identical twins). (3 marks)</p>
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-teal-400 mb-2">Extended-Response Question</h3>
              <p className="text-gray-300 mb-2">Discuss the advantages and disadvantages of genetically modified organisms (GMOs). (8 marks)</p>
              <div className="bg-teal-900/20 p-3 rounded border border-teal-500/20">
                <p className="text-gray-300 text-sm">Model Answer Structure:</p>
                <ul className="list-disc list-inside text-gray-300 text-sm mt-1">
                  <li>Introduction: Define GMOs (2 marks)</li>
                  <li>Advantages: Increased yield, pest resistance, nutritional improvement (3 marks)</li>
                  <li>Disadvantages: Ethical concerns, environmental impact, health risks (3 marks)</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Worked Examples */}
        <div className="mb-8 rounded-xl bg-[#18181b] p-6">
          <h2 className="text-xl font-semibold text-white mb-4">Worked Examples</h2>

          <div className="space-y-6">
            <div>
              <h3 className="font-semibold text-teal-400 mb-2">Codon Table Question</h3>
              <p className="text-gray-300 mb-2">Use the codon table to determine the amino acid sequence for mRNA: AUG UUU GGU UAA</p>
              <div className="bg-gray-800 border-2 border-dashed border-gray-600 rounded-lg p-8 text-center mb-3">
                <svg className="w-full h-32 mx-auto" viewBox="0 0 400 150">
                  <text x="200" y="75" textAnchor="middle" className="fill-gray-400 text-lg">
                    [SVG PLACEHOLDER: Codon table]
                  </text>
                </svg>
              </div>
              <div className="bg-teal-900/20 p-3 rounded border border-teal-500/20">
                <p className="text-gray-300 text-sm">Answer: Met-Phe-Gly (AUG = Met, UUU = Phe, GGU = Gly, UAA = Stop)</p>
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-teal-400 mb-2">DNA Fingerprint Interpretation</h3>
              <p className="text-gray-300 mb-2">Explain why DNA fingerprinting can be used to identify suspects in criminal investigations.</p>
              <div className="bg-teal-900/20 p-3 rounded border border-teal-500/20">
                <p className="text-gray-300 text-sm">Answer: DNA fingerprinting produces unique patterns of DNA fragments for each individual (except identical twins). By comparing patterns from crime scene samples with suspect samples, investigators can identify or eliminate suspects based on pattern matching.</p>
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-teal-400 mb-2">Mutation-to-Protein Explanation</h3>
              <p className="text-gray-300 mb-2">Explain how a base substitution mutation in DNA can affect protein structure.</p>
              <div className="bg-teal-900/20 p-3 rounded border border-teal-500/20">
                <p className="text-gray-300 text-sm">Answer: A base substitution changes one nucleotide in DNA. During transcription, this creates a different mRNA codon. During translation, this codon may specify a different amino acid. The altered amino acid sequence changes protein structure and function.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Common Exam Mistakes */}
        <div className="mb-8 rounded-xl bg-[#18181b] p-6">
          <h2 className="text-xl font-semibold text-orange-400 mb-4">Common Exam Mistakes</h2>
          <ul className="list-disc list-inside space-y-2 text-gray-300">
            <li>Confusing DNA and RNA structures (e.g., saying DNA is single-stranded)</li>
            <li>Forgetting that DNA replication is semi-conservative</li>
            <li>Mixing up transcription and translation locations</li>
            <li>Using DNA codons instead of mRNA codons in codon table questions</li>
            <li>Not distinguishing between gene mutations and chromosomal mutations</li>
            <li>Confusing genes with alleles</li>
            <li>Describing DNA fingerprinting as "DNA cloning"</li>
            <li>Giving opinions instead of biological reasons for GMO advantages/disadvantages</li>
          </ul>
        </div>

        {/* Exam Tips & Marking Guidance */}
        <div className="mb-8 rounded-xl bg-[#18181b] p-6">
          <h2 className="text-xl font-semibold text-white mb-4">Exam Tips & Marking Guidance</h2>

          <div className="space-y-4">
            <div>
              <h3 className="font-semibold text-teal-400 mb-2">Mark Allocation</h3>
              <ul className="list-disc list-inside space-y-1 text-gray-300 text-sm">
                <li>Definitions: 1-2 marks (must include key terms)</li>
                <li>Explanations: 3-4 marks (definition + process)</li>
                <li>Data-response: Marks for correct interpretation and reasoning</li>
                <li>Essays: Introduction (2), body (4-6), conclusion (2)</li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-teal-400 mb-2">Answer Structure for Full Marks</h3>
              <ul className="list-disc list-inside space-y-1 text-gray-300 text-sm">
                <li>Start with definition or direct answer</li>
                <li>Explain biological processes step-by-step</li>
                <li>Use correct CAPS terminology consistently</li>
                <li>Link concepts (e.g., DNA → protein → trait)</li>
                <li>Support statements with biological reasoning</li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-teal-400 mb-2">CAPS-Style Examiner Language</h3>
              <ul className="list-disc list-inside space-y-1 text-gray-300 text-sm">
                <li>"Explain the role of..." (requires process description)</li>
                <li>"Discuss the advantages and disadvantages..." (balanced argument)</li>
                <li>"Use the codon table to..." (application required)</li>
                <li>"Distinguish between..." (clear differences needed)</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Final Summary */}
        <div className="mb-8 rounded-xl bg-[#18181b] p-6">
          <h2 className="text-xl font-semibold text-white mb-4">Final Summary</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div>
              <h3 className="font-semibold text-teal-400 mb-2">DNA Fundamentals</h3>
              <ul className="list-disc list-inside space-y-1 text-gray-300">
                <li>Double helix structure with complementary base pairing</li>
                <li>Semi-conservative replication ensures genetic continuity</li>
                <li>Transcription (nucleus) and translation (ribosomes) produce proteins</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-teal-400 mb-2">Genetic Information</h3>
              <ul className="list-disc list-inside space-y-1 text-gray-300">
                <li>Genetic code: mRNA codons specify amino acids</li>
                <li>Mutations create variation for evolution</li>
                <li>Chromosomes carry genes; alleles show variation</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-teal-400 mb-2">Applications</h3>
              <ul className="list-disc list-inside space-y-1 text-gray-300">
                <li>DNA fingerprinting for identification</li>
                <li>GMOs for improved agriculture</li>
                <li>Ethical considerations in genetic technology</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-teal-400 mb-2">Exam Focus</h3>
              <ul className="list-disc list-inside space-y-1 text-gray-300">
                <li>Link DNA processes to protein synthesis</li>
                <li>Apply knowledge to data-response questions</li>
                <li>Use precise CAPS terminology</li>
              </ul>
            </div>
          </div>
        </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default RevisionExamPracticeLesson;