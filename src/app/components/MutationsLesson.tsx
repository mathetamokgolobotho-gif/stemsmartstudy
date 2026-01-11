import React from 'react';
import { ArrowLeft, Clock } from 'lucide-react';

const MutationsLesson: React.FC = () => {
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

        <div className="mb-4 flex items-center justify-center gap-3 text-sm text-gray-400">
          <span>Lesson 5</span>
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
            <li>Define a mutation</li>
            <li>Distinguish between gene mutations and chromosomal mutations</li>
            <li>Explain how mutations occur</li>
            <li>Describe the effects of mutations on protein synthesis</li>
            <li>State the role of mutations in genetic variation and evolution</li>
          </ul>
        </div>

        {/* Content */}
        <div className="space-y-6">
          {/* 1.5.1 Definition of a Mutation */}
          <section>
            <h2 className="mb-4 text-xl text-white">1.5.1 Definition of a Mutation</h2>
            <div className="rounded-xl bg-[#18181b] p-6">
              <p className="text-gray-300 mb-4">
                A mutation is a permanent change in DNA.
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-300">
                <li>Mutations may occur spontaneously</li>
                <li>Mutations may be caused by mutagens</li>
                <li>Mutagens are agents that increase mutation rate</li>
              </ul>
            </div>
          </section>

          {/* 1.5.2 Causes of Mutations */}
          <section>
            <h2 className="mb-4 text-xl text-white">1.5.2 Causes of Mutations</h2>
            <div className="rounded-xl bg-[#18181b] p-6">
              <h4 className="font-semibold text-white mb-2">Mutations can occur due to:</h4>
              <ul className="list-disc list-inside space-y-2 text-gray-300">
                <li><strong className="text-teal-400">Errors during DNA replication</strong></li>
                <li><strong className="text-teal-400">Mutagens:</strong>
                  <ul className="list-disc list-inside ml-6 mt-1">
                    <li>Radiation (UV light, X-rays)</li>
                    <li>Chemicals (certain drugs, pollutants)</li>
                  </ul>
                </li>
              </ul>
              <p className="text-gray-300 mt-4">
                These factors can alter DNA structure during replication or cause damage to existing DNA.
              </p>
            </div>
          </section>

          {/* 1.5.3 Gene Mutations */}
          <section>
            <h2 className="mb-4 text-xl text-white">1.5.3 Gene Mutations</h2>
            <div className="rounded-xl bg-[#18181b] p-6">
              <p className="text-gray-300 mb-4">
                A gene mutation is a change in the nucleotide sequence of a single gene.
              </p>

              <h4 className="font-semibold text-white mb-2">Types of gene mutations:</h4>
              <ul className="list-disc list-inside space-y-2 text-gray-300">
                <li><strong className="text-teal-400">Base substitution:</strong> One base is replaced by another</li>
                <li><strong className="text-teal-400">Insertion:</strong> One or more bases are added</li>
                <li><strong className="text-teal-400">Deletion:</strong> One or more bases are removed</li>
              </ul>

              <p className="text-gray-300 mt-4">
                A change in a codon can result in a different amino acid being incorporated into the protein.
              </p>

              {/* SVG Placeholder */}
              <div className="bg-gray-800 border-2 border-dashed border-gray-600 rounded-lg p-8 text-center mt-4">
                <svg className="w-full h-48 mx-auto" viewBox="0 0 400 200">
                  <text x="200" y="100" textAnchor="middle" className="fill-gray-400 text-lg">
                    [SVG PLACEHOLDER: Base substitution mutation affecting a codon and amino acid]
                  </text>
                </svg>
                <p className="text-sm text-gray-500 mt-2">Figure 1: Gene mutation showing base substitution</p>
              </div>
            </div>
          </section>

          {/* 1.5.4 Chromosomal Mutations */}
          <section>
            <h2 className="mb-4 text-xl text-white">1.5.4 Chromosomal Mutations</h2>
            <div className="rounded-xl bg-[#18181b] p-6">
              <p className="text-gray-300 mb-4">
                A chromosomal mutation is a change in the structure or number of chromosomes.
              </p>

              <h4 className="font-semibold text-white mb-2">Types of chromosomal mutations:</h4>
              <ul className="list-disc list-inside space-y-2 text-gray-300">
                <li><strong className="text-teal-400">Deletion:</strong> A section of chromosome is lost</li>
                <li><strong className="text-teal-400">Duplication:</strong> A section of chromosome is repeated</li>
                <li><strong className="text-teal-400">Inversion:</strong> A section of chromosome is reversed</li>
                <li><strong className="text-teal-400">Translocation:</strong> A section of a chromosome breaks off and attaches to a different chromosome</li>
              </ul>

              <p className="text-gray-300 mt-4">
                These mutations involve large sections of DNA and affect multiple genes.
              </p>

              {/* SVG Placeholder */}
              <div className="bg-gray-800 border-2 border-dashed border-gray-600 rounded-lg p-8 text-center mt-4">
                <svg className="w-full h-48 mx-auto" viewBox="0 0 400 200">
                  <text x="200" y="100" textAnchor="middle" className="fill-gray-400 text-lg">
                    [SVG PLACEHOLDER: Chromosome showing deletion, duplication, inversion]
                  </text>
                </svg>
                <p className="text-sm text-gray-500 mt-2">Figure 2: Chromosomal mutations</p>
              </div>
            </div>
          </section>

          {/* 1.5.5 Effects of Mutations */}
          <section>
            <h2 className="mb-4 text-xl text-white">1.5.5 Effects of Mutations</h2>
            <div className="rounded-xl bg-[#18181b] p-6">
              <p className="text-gray-300 mb-4">
                Mutations can have different effects on organisms:
              </p>

              <ul className="list-disc list-inside space-y-2 text-gray-300">
                <li><strong className="text-teal-400">Harmful:</strong> May cause genetic disorders</li>
                <li><strong className="text-teal-400">Beneficial:</strong> May provide advantages in certain environments</li>
                <li><strong className="text-teal-400">Neutral:</strong> May have no noticeable effect</li>
              </ul>

              <h4 className="font-semibold text-white mb-2 mt-4">Mutations can lead to:</h4>
              <ul className="list-disc list-inside space-y-2 text-gray-300">
                <li>Changes in protein structure and function</li>
                <li>Genetic disorders (e.g., sickle cell anaemia)</li>
                <li>Variation within populations</li>
              </ul>

              <div className="bg-teal-900/20 p-4 rounded-lg border border-teal-500/20 mt-4">
                <h4 className="font-semibold text-teal-400 mb-2">Example:</h4>
                <p className="text-gray-300">
                  A base substitution in the haemoglobin gene results in abnormal haemoglobin, causing sickle cell anaemia.
                </p>
              </div>
            </div>
          </section>

          {/* 1.5.6 Importance of Mutations */}
          <section>
            <h2 className="mb-4 text-xl text-white">1.5.6 Importance of Mutations</h2>
            <div className="rounded-xl bg-[#18181b] p-6">
              <p className="text-gray-300 mb-4">
                Mutations play a crucial role in evolution:
              </p>

              <ul className="list-disc list-inside space-y-2 text-gray-300">
                <li><strong className="text-teal-400">Genetic variation:</strong> Mutations create diversity in populations</li>
                <li><strong className="text-teal-400">Natural selection:</strong> Beneficial mutations may be selected for</li>
                <li><strong className="text-teal-400">Evolution:</strong> Mutations provide the raw material for evolutionary change</li>
              </ul>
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
                <li>Confusing gene mutations with chromosomal mutations</li>
                <li>Forgetting that mutations can be beneficial or neutral</li>
                <li>Not linking mutations to changes in protein synthesis</li>
                <li>Misunderstanding the role of mutagens</li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-white mb-2">How mutations are tested:</h4>
              <ul className="list-disc list-inside space-y-1 text-gray-300">
                <li>Multiple-choice questions on types and causes</li>
                <li>Data-response questions linking mutations to protein changes</li>
                <li>Essay questions on the role in evolution</li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-white mb-2">Typical question phrasing:</h4>
              <ul className="list-disc list-inside space-y-1 text-gray-300">
                <li>"Distinguish between gene and chromosomal mutations"</li>
                <li>"Explain how a base substitution can affect protein synthesis"</li>
                <li>"Discuss the importance of mutations in evolution"</li>
                <li>"State the effects of mutagens on DNA"</li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-white mb-2">Key link to remember:</h4>
              <p className="text-gray-300">
                DNA → codon change → amino acid change → protein change → phenotype change
              </p>
            </div>
          </div>
        </div>

        {/* Summary */}
        <div className="mt-8 rounded-xl bg-[#18181b] p-6">
          <h2 className="text-xl font-semibold text-white mb-4">Summary</h2>
          <ul className="list-disc list-inside space-y-2 text-gray-300">
            <li>A mutation is a permanent change in DNA, caused by replication errors or mutagens</li>
            <li>Gene mutations affect single genes; chromosomal mutations affect chromosome structure</li>
            <li>Mutations can alter proteins, causing disorders or providing variation</li>
            <li>Mutations are essential for genetic variation and evolution</li>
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

export default MutationsLesson;