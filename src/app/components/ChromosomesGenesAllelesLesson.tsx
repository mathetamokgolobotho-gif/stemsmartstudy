import React from 'react';
import { ArrowLeft, Clock } from 'lucide-react';

const ChromosomesGenesAllelesLesson: React.FC = () => {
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
          <span>Lesson 6</span>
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
            <li>Define chromosomes, genes, and alleles</li>
            <li>Explain the relationship between chromosomes, genes, and DNA</li>
            <li>Distinguish clearly between genes and alleles</li>
            <li>Use correct terminology to describe homologous chromosomes</li>
            <li>Apply knowledge of alleles to inheritance-related exam questions</li>
          </ul>
        </div>

        {/* Content */}
        <div className="space-y-6">
          {/* 1.6.1 Chromosomes */}
          <section>
            <h2 className="mb-4 text-xl text-white">1.6.1 Chromosomes</h2>
            <div className="rounded-xl bg-[#18181b] p-6">
              <p className="text-gray-300 mb-4">
                Chromosomes are structures made of DNA and proteins that carry genetic information.
              </p>

              <ul className="list-disc list-inside space-y-2 text-gray-300">
                <li>Chromosomes are made of DNA and proteins (histones)</li>
                <li>Chromosomes are found in the nucleus of cells</li>
                <li>Homologous chromosomes are pairs of chromosomes that carry the same genes</li>
                <li>Homologous chromosomes may carry different alleles for the same genes</li>
              </ul>

              {/* SVG Placeholder */}
              <div className="bg-gray-800 border-2 border-dashed border-gray-600 rounded-lg p-8 text-center mt-4">
                <svg className="w-full h-48 mx-auto" viewBox="0 0 400 200">
                  <text x="200" y="100" textAnchor="middle" className="fill-gray-400 text-lg">
                    [SVG PLACEHOLDER: Homologous chromosome pair showing same gene loci]
                  </text>
                </svg>
                <p className="text-sm text-gray-500 mt-2">Figure 1: Homologous chromosomes</p>
              </div>
            </div>
          </section>

          {/* 1.6.2 Genes */}
          <section>
            <h2 className="mb-4 text-xl text-white">1.6.2 Genes</h2>
            <div className="rounded-xl bg-[#18181b] p-6">
              <p className="text-gray-300 mb-4">
                A gene is a specific segment of DNA that codes for a particular protein.
              </p>

              <ul className="list-disc list-inside space-y-2 text-gray-300">
                <li>Genes are segments of DNA that code for proteins</li>
                <li>Genes occupy fixed positions called loci on chromosomes</li>
                <li>Genes determine specific traits in organisms</li>
              </ul>

              {/* SVG Placeholder */}
              <div className="bg-gray-800 border-2 border-dashed border-gray-600 rounded-lg p-8 text-center mt-4">
                <svg className="w-full h-48 mx-auto" viewBox="0 0 400 200">
                  <text x="200" y="100" textAnchor="middle" className="fill-gray-400 text-lg">
                    [SVG PLACEHOLDER: Gene shown as a segment on a chromosome]
                  </text>
                </svg>
                <p className="text-sm text-gray-500 mt-2">Figure 2: Gene on a chromosome</p>
              </div>
            </div>
          </section>

          {/* 1.6.3 Alleles */}
          <section>
            <h2 className="mb-4 text-xl text-white">1.6.3 Alleles</h2>
            <div className="rounded-xl bg-[#18181b] p-6">
              <p className="text-gray-300 mb-4">
                Alleles are different forms of the same gene.
              </p>

              <ul className="list-disc list-inside space-y-2 text-gray-300">
                <li>Alleles are alternative forms of a gene</li>
                <li>Alleles may be dominant or recessive</li>
                <li>Alleles are found at the same locus on homologous chromosomes</li>
              </ul>

              {/* SVG Placeholder */}
              <div className="bg-gray-800 border-2 border-dashed border-gray-600 rounded-lg p-8 text-center mt-4">
                <svg className="w-full h-48 mx-auto" viewBox="0 0 400 200">
                  <text x="200" y="100" textAnchor="middle" className="fill-gray-400 text-lg">
                    [SVG PLACEHOLDER: Homologous chromosomes showing different alleles at same locus]
                  </text>
                </svg>
                <p className="text-sm text-gray-500 mt-2">Figure 3: Alleles on homologous chromosomes</p>
              </div>
            </div>
          </section>

          {/* 1.6.4 Relationship Between Chromosomes, Genes, and Alleles */}
          <section>
            <h2 className="mb-4 text-xl text-white">1.6.4 Relationship Between Chromosomes, Genes, and Alleles</h2>
            <div className="rounded-xl bg-[#18181b] p-6">
              <p className="text-gray-300 mb-4">
                The relationship between chromosomes, genes, and alleles forms a hierarchy:
              </p>

              <ul className="list-disc list-inside space-y-2 text-gray-300">
                <li><strong className="text-teal-400">Chromosome:</strong> Structure made of DNA and proteins</li>
                <li><strong className="text-teal-400">DNA:</strong> Molecule that contains genetic information</li>
                <li><strong className="text-teal-400">Gene:</strong> Segment of DNA that codes for a protein</li>
                <li><strong className="text-teal-400">Alleles:</strong> Different forms of the same gene</li>
              </ul>

              {/* SVG Placeholder */}
              <div className="bg-gray-800 border-2 border-dashed border-gray-600 rounded-lg p-8 text-center mt-4">
                <svg className="w-full h-48 mx-auto" viewBox="0 0 400 200">
                  <text x="200" y="100" textAnchor="middle" className="fill-gray-400 text-lg">
                    [SVG PLACEHOLDER: Hierarchical diagram showing chromosome → DNA → gene → alleles]
                  </text>
                </svg>
                <p className="text-sm text-gray-500 mt-2">Figure 4: Relationship hierarchy</p>
              </div>
            </div>
          </section>

          {/* 1.6.5 Exam Application */}
          <section>
            <h2 className="mb-4 text-xl text-white">1.6.5 Exam Application</h2>
            <div className="rounded-xl bg-[#18181b] p-6">
              <p className="text-gray-300 mb-4">
                Example: A pair of homologous chromosomes carries the alleles B and b at the same locus.
              </p>

              <div className="bg-teal-900/20 p-4 rounded-lg border border-teal-500/20">
                <h4 className="font-semibold text-teal-400 mb-2">Model Answer:</h4>
                <p className="text-gray-300 mb-2">
                  This means that the two chromosomes are homologous (they carry the same genes).
                </p>
                <p className="text-gray-300 mb-2">
                  The alleles B and b are different forms of the same gene.
                </p>
                <p className="text-gray-300">
                  These alleles are located at the same position (locus) on each chromosome.
                </p>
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
                <li>Confusing genes with alleles</li>
                <li>Not understanding that alleles are different forms of the same gene</li>
                <li>Misusing the term "locus" or "loci"</li>
                <li>Forgetting that homologous chromosomes carry the same genes</li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-white mb-2">Typical exam phrasing:</h4>
              <ul className="list-disc list-inside space-y-1 text-gray-300">
                <li>"Distinguish between a gene and an allele"</li>
                <li>"Explain the relationship between chromosomes and genes"</li>
                <li>"Describe homologous chromosomes"</li>
                <li>"Explain what is meant by alleles"</li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-white mb-2">Marking tips:</h4>
              <ul className="list-disc list-inside space-y-1 text-gray-300">
                <li>Definition alone = partial marks</li>
                <li>Definition + explanation = full marks</li>
                <li>Use correct terminology consistently</li>
                <li>Link concepts clearly (e.g., alleles at same locus)</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Summary */}
        <div className="mt-8 rounded-xl bg-[#18181b] p-6">
          <h2 className="text-xl font-semibold text-white mb-4">Summary</h2>
          <ul className="list-disc list-inside space-y-2 text-gray-300">
            <li>Chromosomes are structures made of DNA and proteins that carry genes</li>
            <li>Genes are segments of DNA that code for proteins and determine traits</li>
            <li>Alleles are different forms of the same gene</li>
            <li>Alleles occupy the same locus on homologous chromosomes</li>
          </ul>
        </div>

        {/* Practice CTA */}
        <div className="mt-8 rounded-xl bg-[#18181b] p-6 text-center">
          <h3 className="mb-3 text-xl text-white">Ready to practise?</h3>
          <p className="mb-4 text-gray-400">
            Test your understanding with practice questions below.
          </p>
          <button className="inline-flex items-center gap-2 rounded-lg bg-teal-500 px-6 py-3 text-white transition-colors hover:bg-teal-600">
            Start Practice
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChromosomesGenesAllelesLesson;