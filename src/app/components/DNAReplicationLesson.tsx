import React from 'react';

const DNAReplicationLesson: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white">
      <div className="mx-auto w-full max-w-3xl px-4 sm:px-6 py-8 sm:py-12">
        {/* Header */}
        <div className="mb-6 text-center">
          <h1 className="text-2xl font-bold text-teal-400 mb-2">STEM SmartStudy</h1>
          <h2 className="text-xl sm:text-2xl text-gray-300 mb-6">Nucleic Acids</h2>
        </div>

        {/* Learning Objectives */}
        <section className="rounded-xl bg-[#18181b] p-4 sm:p-6 mb-6">
          <h3 className="text-lg sm:text-xl text-white mb-4">Learning Objectives</h3>
          <p className="text-gray-300 mb-3">By the end of this lesson, learners should be able to:</p>
          <ul className="space-y-2">
            <li className="flex gap-3">
              <span className="flex-shrink-0 mt-1.5 h-1.5 w-1.5 rounded-full bg-teal-500" />
              <span><strong>Define</strong> DNA replication</span>
            </li>
            <li className="flex gap-3">
              <span className="flex-shrink-0 mt-1.5 h-1.5 w-1.5 rounded-full bg-teal-500" />
              <span><strong>Explain</strong> the purpose and timing of DNA replication</span>
            </li>
            <li className="flex gap-3">
              <span className="flex-shrink-0 mt-1.5 h-1.5 w-1.5 rounded-full bg-teal-500" />
              <span><strong>Describe</strong> the step-by-step process of DNA replication</span>
            </li>
            <li className="flex gap-3">
              <span className="flex-shrink-0 mt-1.5 h-1.5 w-1.5 rounded-full bg-teal-500" />
              <span><strong>Explain</strong> semi-conservative replication and complementary base pairing</span>
            </li>
          </ul>
        </section>

        <div className="space-y-6 sm:space-y-8 text-gray-300 leading-relaxed">
          <section className="rounded-xl bg-[#18181b] p-4 sm:p-6">
            <h3 className="text-lg sm:text-xl text-white mb-3">1.2 DNA Replication</h3>
            <h4 className="text-base sm:text-lg text-teal-400 mb-3">1.2.1 Definition of DNA Replication</h4>
            <p className="mb-4">DNA replication is the process by which a cell makes an identical copy of its DNA before cell division. This ensures that each daughter cell receives the same genetic information as the parent cell.</p>
            <p>Replication occurs during the S phase of the cell cycle, in the nucleus of eukaryotic cells. It is essential for growth, repair, and reproduction.</p>
          </section>

          <section className="rounded-xl bg-[#18181b] p-4 sm:p-6">
            <h4 className="text-base sm:text-lg text-teal-400 mb-3">1.2.2 Purpose of DNA Replication</h4>
            <p className="mb-4">The primary purpose of DNA replication is to produce two identical DNA molecules from one original molecule. This allows genetic information to be passed accurately to daughter cells during mitosis or meiosis.</p>
            <p>Without replication, cells could not divide properly, leading to incomplete genetic material in offspring cells.</p>
          </section>

          <section className="rounded-xl bg-[#18181b] p-4 sm:p-6">
            <h4 className="text-base sm:text-lg text-teal-400 mb-3">1.2.3 Step-by-Step Process of DNA Replication</h4>
            <p className="mb-4">DNA replication involves several key steps, facilitated by enzymes such as helicase and DNA polymerase. The process begins at specific points called origins of replication.</p>
            <ol className="space-y-3 mb-4 list-decimal list-inside">
              <li><strong>DNA unwinds and unzips:</strong> The double helix unwinds, and hydrogen bonds between complementary bases break, separating the two strands.</li>
              <li><strong>Free nucleotides pair with exposed bases:</strong> Each exposed base on the template strands pairs with its complementary free nucleotide (A with T, G with C).</li>
              <li><strong>DNA polymerase joins nucleotides:</strong> The enzyme DNA polymerase catalyses the formation of phosphodiester bonds, linking the nucleotides into a new strand.</li>
              <li><strong>Formation of two identical DNA molecules:</strong> Two complete DNA molecules are formed, each consisting of one original strand and one newly synthesised strand.</li>
            </ol>

            {/* Diagram Placeholder */}
            <div className="flex justify-center mb-4">
              <div className="w-full max-w-md h-48 bg-gray-700 border border-gray-600 rounded flex items-center justify-center">
                <p className="text-gray-400 text-center">[SVG PLACEHOLDER: DNA double helix unzipping at replication fork, showing helicase enzyme]</p>
              </div>
            </div>
            <p className="text-sm text-gray-400 italic text-center">Figure 1: DNA replication fork showing unwinding and unzipping</p>
          </section>

          <section className="rounded-xl bg-[#18181b] p-4 sm:p-6">
            <h4 className="text-base sm:text-lg text-teal-400 mb-3">1.2.4 Complementary Base Pairing in Replication</h4>
            <p className="mb-4">During replication, free nucleotides in the nucleus pair with the exposed bases on the template strands according to complementary base pairing rules:</p>
            <ul className="space-y-2 mb-4">
              <li className="flex gap-3">
                <span className="flex-shrink-0 mt-1.5 h-1.5 w-1.5 rounded-full bg-teal-500" />
                <span>Adenine (A) pairs with Thymine (T)</span>
              </li>
              <li className="flex gap-3">
                <span className="flex-shrink-0 mt-1.5 h-1.5 w-1.5 rounded-full bg-teal-500" />
                <span>Guanine (G) pairs with Cytosine (C)</span>
              </li>
            </ul>
            <p>This ensures the new strand is an exact complement of the template strand.</p>

            {/* Diagram Placeholder */}
            <div className="flex justify-center mb-4">
              <div className="w-full max-w-md h-48 bg-gray-700 border border-gray-600 rounded flex items-center justify-center">
                <p className="text-gray-400 text-center">[SVG PLACEHOLDER: Free nucleotides pairing with template strands, showing A-T and G-C pairing]</p>
              </div>
            </div>
            <p className="text-sm text-gray-400 italic text-center">Figure 2: Complementary base pairing during DNA replication</p>
          </section>

          <section className="rounded-xl bg-[#18181b] p-4 sm:p-6">
            <h4 className="text-base sm:text-lg text-teal-400 mb-3">1.2.5 Semi-Conservative Replication</h4>
            <p className="mb-4">DNA replication is semi-conservative, meaning each new DNA molecule consists of one original (parental) strand and one newly synthesised strand. This was proven by the Meselson-Stahl experiment.</p>
            <p>This mechanism ensures genetic continuity while allowing for accurate copying of the genetic code.</p>
          </section>

          <section className="rounded-xl bg-teal-500/10 border border-teal-500/20 p-4 sm:p-6">
            <h4 className="text-base sm:text-lg text-teal-400 mb-3">Exam Tips</h4>
            <ul className="space-y-2">
              <li className="flex gap-3">
                <span className="flex-shrink-0 mt-1.5 h-1.5 w-1.5 rounded-full bg-teal-500" />
                <span>Memorise the steps: unwind, unzip, pair, join. Do not confuse with transcription.</span>
              </li>
              <li className="flex gap-3">
                <span className="flex-shrink-0 mt-1.5 h-1.5 w-1.5 rounded-full bg-teal-500" />
                <span>Exams often ask to label replication diagrams or explain semi-conservative nature.</span>
              </li>
              <li className="flex gap-3">
                <span className="flex-shrink-0 mt-1.5 h-1.5 w-1.5 rounded-full bg-teal-500" />
                <span>Common mistake: Thinking replication produces four strands instead of two molecules.</span>
              </li>
              <li className="flex gap-3">
                <span className="flex-shrink-0 mt-1.5 h-1.5 w-1.5 rounded-full bg-teal-500" />
                <span>Focus on enzymes: Helicase unwinds, DNA polymerase joins nucleotides.</span>
              </li>
              <li className="flex gap-3">
                <span className="flex-shrink-0 mt-1.5 h-1.5 w-1.5 rounded-full bg-teal-500" />
                <span>Practise explaining why complementary pairing ensures accuracy.</span>
              </li>
            </ul>
          </section>

          <section className="rounded-xl bg-[#18181b] p-4 sm:p-6">
            <h4 className="text-base sm:text-lg text-teal-400 mb-3">1.2.6 Summary</h4>
            <p className="mb-4">DNA replication is the semi-conservative process that produces identical copies of DNA during the S phase. It involves unwinding the double helix, complementary base pairing, and enzyme-catalysed joining of nucleotides. This ensures accurate transmission of genetic information to daughter cells.</p>
            <p>Key concepts include the role of enzymes, complementary base pairing (A-T, G-C), and the semi-conservative mechanism.</p>
          </section>

          {/* Practice CTA is provided at the page level to avoid duplication */}
        </div>
      </div>
    </div>
  );
};

export default DNAReplicationLesson;