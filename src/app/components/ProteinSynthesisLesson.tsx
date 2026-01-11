import React from 'react';

const ProteinSynthesisLesson: React.FC = () => {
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
              <span><strong>Define</strong> protein synthesis and state its importance</span>
            </li>
            <li className="flex gap-3">
              <span className="flex-shrink-0 mt-1.5 h-1.5 w-1.5 rounded-full bg-teal-500" />
              <span><strong>Describe</strong> the two stages of protein synthesis and their locations</span>
            </li>
            <li className="flex gap-3">
              <span className="flex-shrink-0 mt-1.5 h-1.5 w-1.5 rounded-full bg-teal-500" />
              <span><strong>Explain</strong> the process of transcription, including base pairing</span>
            </li>
            <li className="flex gap-3">
              <span className="flex-shrink-0 mt-1.5 h-1.5 w-1.5 rounded-full bg-teal-500" />
              <span><strong>Explain</strong> the process of translation at ribosomes</span>
            </li>
            <li className="flex gap-3">
              <span className="flex-shrink-0 mt-1.5 h-1.5 w-1.5 rounded-full bg-teal-500" />
              <span><strong>Distinguish</strong> between the roles of mRNA, tRNA, and rRNA</span>
            </li>
          </ul>
        </section>

        <div className="space-y-6 sm:space-y-8 text-gray-300 leading-relaxed">
          <section className="rounded-xl bg-[#18181b] p-4 sm:p-6">
            <h3 className="text-lg sm:text-xl text-white mb-3">1.3 Protein Synthesis</h3>
            <h4 className="text-base sm:text-lg text-teal-400 mb-3">1.3.1 Definition of Protein Synthesis</h4>
            <p className="mb-4">Protein synthesis is the process by which cells build proteins using the genetic information stored in DNA. It is essential for cell growth, repair, and the production of enzymes and hormones.</p>
            <p>Proteins are made up of amino acids linked in specific sequences determined by the DNA code.</p>
          </section>

          <section className="rounded-xl bg-[#18181b] p-4 sm:p-6">
            <h4 className="text-base sm:text-lg text-teal-400 mb-3">1.3.2 Overview of Protein Synthesis</h4>
            <p className="mb-4">Protein synthesis occurs in two main stages: transcription and translation.</p>
            <ul className="space-y-2 mb-4">
              <li className="flex gap-3">
                <span className="flex-shrink-0 mt-1.5 h-1.5 w-1.5 rounded-full bg-teal-500" />
                <span><strong>Transcription:</strong> Occurs in the nucleus, where DNA is used as a template to make mRNA.</span>
              </li>
              <li className="flex gap-3">
                <span className="flex-shrink-0 mt-1.5 h-1.5 w-1.5 rounded-full bg-teal-500" />
                <span><strong>Translation:</strong> Occurs at ribosomes in the cytoplasm, where mRNA is used to assemble amino acids into proteins.</span>
              </li>
            </ul>
          </section>

          <section className="rounded-xl bg-[#18181b] p-4 sm:p-6">
            <h4 className="text-base sm:text-lg text-teal-400 mb-3">1.3.3 Transcription</h4>
            <p className="mb-4">Transcription takes place in the nucleus. The DNA double helix unwinds and unzips at the gene to be transcribed.</p>
            <ul className="space-y-2 mb-4">
              <li className="flex gap-3">
                <span className="flex-shrink-0 mt-1.5 h-1.5 w-1.5 rounded-full bg-teal-500" />
                <span>One DNA strand acts as a template for mRNA synthesis.</span>
              </li>
              <li className="flex gap-3">
                <span className="flex-shrink-0 mt-1.5 h-1.5 w-1.5 rounded-full bg-teal-500" />
                <span>Free RNA nucleotides pair with the exposed DNA bases according to complementary base pairing rules: A–U, T–A, C–G, G–C.</span>
              </li>
              <li className="flex gap-3">
                <span className="flex-shrink-0 mt-1.5 h-1.5 w-1.5 rounded-full bg-teal-500" />
                <span>The mRNA strand is formed and moves out of the nucleus to the cytoplasm.</span>
              </li>
            </ul>

            {/* Diagram Placeholder */}
            <div className="flex justify-center mb-4">
              <div className="w-full max-w-md h-48 bg-gray-700 border border-gray-600 rounded flex items-center justify-center">
                <p className="text-gray-400 text-center">[SVG PLACEHOLDER: Transcription showing mRNA forming from DNA template in nucleus]</p>
              </div>
            </div>
            <p className="text-sm text-gray-400 italic text-center">Figure 1: Transcription process in the nucleus</p>
          </section>

          <section className="rounded-xl bg-[#18181b] p-4 sm:p-6">
            <h4 className="text-base sm:text-lg text-teal-400 mb-3">1.3.4 Translation</h4>
            <p className="mb-4">Translation occurs at ribosomes in the cytoplasm. The mRNA molecule attaches to a ribosome.</p>
            <ul className="space-y-2 mb-4">
              <li className="flex gap-3">
                <span className="flex-shrink-0 mt-1.5 h-1.5 w-1.5 rounded-full bg-teal-500" />
                <span>tRNA molecules bring specific amino acids to the ribosome.</span>
              </li>
              <li className="flex gap-3">
                <span className="flex-shrink-0 mt-1.5 h-1.5 w-1.5 rounded-full bg-teal-500" />
                <span>The anticodon on tRNA pairs with the complementary codon on mRNA.</span>
              </li>
              <li className="flex gap-3">
                <span className="flex-shrink-0 mt-1.5 h-1.5 w-1.5 rounded-full bg-teal-500" />
                <span>Amino acids are joined by peptide bonds to form a polypeptide chain.</span>
              </li>
              <li className="flex gap-3">
                <span className="flex-shrink-0 mt-1.5 h-1.5 w-1.5 rounded-full bg-teal-500" />
                <span>The process continues until a stop codon is reached, releasing the completed protein.</span>
              </li>
            </ul>

            {/* Diagram Placeholder */}
            <div className="flex justify-center mb-4">
              <div className="w-full max-w-md h-48 bg-gray-700 border border-gray-600 rounded flex items-center justify-center">
                <p className="text-gray-400 text-center">[SVG PLACEHOLDER: Translation at ribosome showing tRNA bringing amino acids]</p>
              </div>
            </div>
            <p className="text-sm text-gray-400 italic text-center">Figure 2: Translation process at the ribosome</p>
          </section>

          <section className="rounded-xl bg-[#18181b] p-4 sm:p-6">
            <h4 className="text-base sm:text-lg text-teal-400 mb-3">1.3.5 Role of RNA Types</h4>
            <p className="mb-4">Different types of RNA play specific roles in protein synthesis:</p>
            <ul className="space-y-2 mb-4">
              <li className="flex gap-3">
                <span className="flex-shrink-0 mt-1.5 h-1.5 w-1.5 rounded-full bg-teal-500" />
                <span><strong>mRNA (messenger RNA):</strong> Carries the genetic code from DNA in the nucleus to the ribosomes in the cytoplasm.</span>
              </li>
              <li className="flex gap-3">
                <span className="flex-shrink-0 mt-1.5 h-1.5 w-1.5 rounded-full bg-teal-500" />
                <span><strong>tRNA (transfer RNA):</strong> Transports specific amino acids to the ribosome and ensures correct pairing via anticodon-codon interaction.</span>
              </li>
              <li className="flex gap-3">
                <span className="flex-shrink-0 mt-1.5 h-1.5 w-1.5 rounded-full bg-teal-500" />
                <span><strong>rRNA (ribosomal RNA):</strong> Forms part of the ribosome structure and helps in the assembly of amino acids.</span>
              </li>
            </ul>
          </section>

          <section className="rounded-xl bg-teal-500/10 border border-teal-500/20 p-4 sm:p-6">
            <h4 className="text-base sm:text-lg text-teal-400 mb-3">Exam Tips</h4>
            <ul className="space-y-2">
              <li className="flex gap-3">
                <span className="flex-shrink-0 mt-1.5 h-1.5 w-1.5 rounded-full bg-teal-500" />
                <span>Memorise: Transcription in nucleus (DNA to mRNA), Translation in cytoplasm (mRNA to protein).</span>
              </li>
              <li className="flex gap-3">
                <span className="flex-shrink-0 mt-1.5 h-1.5 w-1.5 rounded-full bg-teal-500" />
                <span>Exams often ask to label diagrams or explain base pairing differences (DNA: A-T, RNA: A-U).</span>
              </li>
              <li className="flex gap-3">
                <span className="flex-shrink-0 mt-1.5 h-1.5 w-1.5 rounded-full bg-teal-500" />
                <span>Common mistake: Confusing transcription (DNA to RNA) with replication (DNA to DNA).</span>
              </li>
              <li className="flex gap-3">
                <span className="flex-shrink-0 mt-1.5 h-1.5 w-1.5 rounded-full bg-teal-500" />
                <span>Focus on RNA roles: mRNA message, tRNA transport, rRNA ribosome.</span>
              </li>
              <li className="flex gap-3">
                <span className="flex-shrink-0 mt-1.5 h-1.5 w-1.5 rounded-full bg-teal-500" />
                <span>Practise explaining the sequence: DNA → mRNA → protein.</span>
              </li>
            </ul>
          </section>

          <section className="rounded-xl bg-[#18181b] p-4 sm:p-6">
            <h4 className="text-base sm:text-lg text-teal-400 mb-3">1.3.6 Summary</h4>
            <p className="mb-4">Protein synthesis involves transcription in the nucleus, where DNA is copied into mRNA, and translation in the cytoplasm, where mRNA directs the assembly of amino acids into proteins at ribosomes.</p>
            <p>The three types of RNA (mRNA, tRNA, rRNA) each have distinct roles in ensuring accurate protein production from the genetic code.</p>
          </section>

          {/* Practice CTA is provided at the page level to avoid duplication */}
        </div>
      </div>
    </div>
  );
};

export default ProteinSynthesisLesson;