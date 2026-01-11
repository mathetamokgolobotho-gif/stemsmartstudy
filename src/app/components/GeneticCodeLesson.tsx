import React from 'react';
import { ArrowLeft, Clock } from 'lucide-react';

const GeneticCodeLesson: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white">
      <div className="mx-auto w-full max-w-3xl px-4 sm:px-6 py-8 sm:py-12">
        {/* Header */}
        <div className="mb-6 text-center">
          <h1 className="text-2xl font-bold text-teal-400 mb-2">STEM SmartStudy</h1>
          <div className="flex items-center justify-center gap-2 text-sm text-gray-400">
            <span>DNA and Genetic Information</span>
          </div>
        </div>

        {/* Learning Objectives */}
        <div className="mb-8 rounded-xl bg-[#18181b] p-6">
          <h2 className="text-xl font-semibold text-white mb-4">Learning Objectives</h2>
          <p className="text-gray-300 mb-4">By the end of this lesson, learners should be able to:</p>
          <ul className="list-disc list-inside space-y-2 text-gray-300">
            <li>Define the genetic code</li>
            <li>Explain the meaning of codons and anticodons</li>
            <li>Interpret a genetic code (codon) table</li>
            <li>Apply codon knowledge to determine amino acid sequences</li>
          </ul>
        </div>

        {/* Content */}
        <div className="space-y-6">
          {/* 1.4.1 Definition of the Genetic Code */}
          <section>
            <h2 className="mb-4 text-xl text-white">1.4.1 Definition of the Genetic Code</h2>
            <div className="rounded-xl bg-[#18181b] p-6">
              <p className="text-gray-300 mb-4">
                The genetic code is the set of rules by which sequences of bases in mRNA determine the sequence of amino acids in a protein.
              </p>
              <h4 className="font-semibold text-white mb-2">Properties of the genetic code:</h4>
              <ul className="list-disc list-inside space-y-1 text-gray-300">
                <li><strong className="text-teal-400">Universal:</strong> The same code is used by almost all organisms</li>
                <li><strong className="text-teal-400">Degenerate:</strong> Most amino acids are coded by more than one codon</li>
                <li><strong className="text-teal-400">Non-overlapping:</strong> Each base is part of only one codon</li>
              </ul>
            </div>
          </section>

          {/* 1.4.2 Codons and Anticodons */}
          <section>
            <h2 className="mb-4 text-xl text-white">1.4.2 Codons and Anticodons</h2>
            <div className="rounded-xl bg-[#18181b] p-6">
              <ul className="list-disc list-inside space-y-2 text-gray-300">
                <li>A <strong className="text-teal-400">codon</strong> is a triplet of bases on mRNA</li>
                <li>An <strong className="text-teal-400">anticodon</strong> is a complementary triplet of bases on tRNA</li>
                <li>Codons and anticodons pair during translation at the ribosome</li>
              </ul>

              {/* SVG Placeholder */}
              <div className="bg-gray-800 border-2 border-dashed border-gray-600 rounded-lg p-8 text-center mt-4">
                <svg className="w-full h-48 mx-auto" viewBox="0 0 400 200">
                  <text x="200" y="100" textAnchor="middle" className="fill-gray-400 text-lg">
                    [SVG PLACEHOLDER: mRNA codons pairing with tRNA anticodons at a ribosome]
                  </text>
                </svg>
                <p className="text-sm text-gray-500 mt-2">Figure 1: Codon–anticodon pairing during translation</p>
              </div>
            </div>
          </section>

          {/* 1.4.3 Start and Stop Codons */}
          <section>
            <h2 className="mb-4 text-xl text-white">1.4.3 Start and Stop Codons</h2>
            <div className="rounded-xl bg-[#18181b] p-6">
              <ul className="list-disc list-inside space-y-2 text-gray-300">
                <li><strong className="text-teal-400">AUG</strong> is the start codon (codes for methionine)</li>
                <li><strong className="text-teal-400">Stop codons:</strong> UAA, UAG, UGA</li>
                <li>Start and stop codons control the initiation and termination of protein synthesis</li>
              </ul>
            </div>
          </section>

          {/* 1.4.4 The Genetic Code (Codon) Table */}
          <section>
            <h2 className="mb-4 text-xl text-white">1.4.4 The Genetic Code (Codon) Table</h2>
            <div className="rounded-xl bg-[#18181b] p-6">
              <p className="text-gray-300 mb-4">
                The codon table shows which amino acids are coded by different mRNA triplets.
              </p>

              <div>
                <h4 className="font-semibold text-white mb-2">How to read a codon table:</h4>
                <ul className="list-disc list-inside space-y-1 text-gray-300">
                  <li>First base (left column)</li>
                  <li>Second base (top row)</li>
                  <li>Third base (right column)</li>
                </ul>
                <p className="text-sm text-gray-400 mt-2">
                  Note: The table uses mRNA codons, not DNA codons.
                </p>
              </div>

              {/* SVG Placeholder for Codon Table */}
              <div className="bg-gray-800 border-2 border-dashed border-gray-600 rounded-lg p-8 text-center mt-4">
                <svg className="w-full h-64 mx-auto" viewBox="0 0 400 300">
                  <text x="200" y="150" textAnchor="middle" className="fill-gray-400 text-lg">
                    [SVG PLACEHOLDER: Standard genetic code table using mRNA codons]
                  </text>
                </svg>
                <p className="text-sm text-gray-500 mt-2">Figure 2: Genetic code table showing amino acids coded by mRNA codons</p>
              </div>
            </div>
          </section>

          {/* 1.4.5 Application: Determining Amino Acid Sequences */}
          <section>
            <h2 className="mb-4 text-xl text-white">1.4.5 Application: Determining Amino Acid Sequences</h2>
            <div className="rounded-xl bg-[#18181b] p-6">
              <p className="text-gray-300 mb-4">
                Example: Given the mRNA base sequence: AUG UUU GGU UAA
              </p>

              <div className="bg-teal-900/20 p-4 rounded-lg border border-teal-500/20">
                <h4 className="font-semibold text-teal-400 mb-2">Worked Example:</h4>
                <ol className="list-decimal list-inside space-y-2 text-gray-300">
                  <li>Identify the start codon: AUG (Methionine)</li>
                  <li>Read codons in triplets: AUG UUU GGU UAA</li>
                  <li>Use codon table:
                    <ul className="list-disc list-inside ml-6 mt-1">
                      <li>AUG → Methionine (Met)</li>
                      <li>UUU → Phenylalanine (Phe)</li>
                      <li>GGU → Glycine (Gly)</li>
                      <li>UAA → Stop</li>
                    </ul>
                  </li>
                  <li>Amino acid sequence: Met-Phe-Gly</li>
                </ol>
              </div>
            </div>
          </section>
        </div>

        {/* Exam Tips */}
        <div className="mt-8 rounded-xl bg-[#18181b] p-6">
          <h2 className="text-xl font-semibold text-orange-400 mb-4">Exam Tips</h2>
          <div className="space-y-4">
            <div>
              <h4 className="font-semibold text-white mb-2">Common learner errors:</h4>
              <ul className="list-disc list-inside space-y-1 text-gray-300">
                <li>Using DNA codons instead of mRNA codons</li>
                <li>Forgetting to start translation at AUG</li>
                <li>Misreading the codon table (wrong base positions)</li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-white mb-2">How codon tables are tested:</h4>
              <ul className="list-disc list-inside space-y-1 text-gray-300">
                <li>Data-response questions requiring amino acid sequence determination</li>
                <li>Multiple-choice questions on codon properties</li>
                <li>Questions linking codons to protein synthesis</li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-white mb-2">Typical question phrasing:</h4>
              <ul className="list-disc list-inside space-y-1 text-gray-300">
                <li>"Use the codon table to determine the amino acid sequence..."</li>
                <li>"Explain why the genetic code is described as degenerate"</li>
                <li>"Identify the start and stop codons"</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Summary */}
        <div className="mt-8 rounded-xl bg-[#18181b] p-6">
          <h2 className="text-xl font-semibold text-white mb-4">Summary</h2>
          <ul className="list-disc list-inside space-y-2 text-gray-300">
            <li>The genetic code is the set of rules determining amino acid sequences from mRNA</li>
            <li>Codons are mRNA triplets; anticodons are complementary tRNA triplets</li>
            <li>AUG is the start codon; UAA, UAG, UGA are stop codons</li>
            <li>The genetic code enables accurate protein synthesis</li>
          </ul>
        </div>

        {/* Practice CTA */}
        <div className="mt-8 rounded-xl bg-[#18181b] p-6 text-center">
          <h3 className="mb-3 text-xl text-white">Ready to practise?</h3>
          <p className="mb-4 text-gray-400">
            Test your understanding with practice questions
          </p>
          <button className="inline-flex items-center gap-2 rounded-lg bg-teal-500 px-6 py-3 text-white transition-colors hover:bg-teal-600">
            Start Practice
          </button>
        </div>
      </div>
    </div>
  );
};

export default GeneticCodeLesson;