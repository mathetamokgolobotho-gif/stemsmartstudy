import React from 'react';
import dnaImage from './assets/dna.png';
import dnaSimplifiedImage from './assets/dnasimplified.png';
import rnaImage from './assets/rna.png';

const NucleicAcidsLesson: React.FC = () => {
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
                  <span><strong>Define</strong> nucleic acids</span>
            </li>
            <li className="flex gap-3">
              <span className="flex-shrink-0 mt-1.5 h-1.5 w-1.5 rounded-full bg-teal-500" />
                  <span><strong>Describe</strong> the structure of a nucleotide</span>
            </li>
            <li className="flex gap-3">
              <span className="flex-shrink-0 mt-1.5 h-1.5 w-1.5 rounded-full bg-teal-500" />
                  <span><strong>Explain</strong> the structure of DNA and RNA</span>
            </li>
            <li className="flex gap-3">
              <span className="flex-shrink-0 mt-1.5 h-1.5 w-1.5 rounded-full bg-teal-500" />
                  <span><strong>Compare</strong> DNA and RNA in terms of structure and function</span>
            </li>
          </ul>
        </section>

        <div className="space-y-6 sm:space-y-8 text-gray-300 leading-relaxed">
          <section className="rounded-xl bg-[#18181b] p-4 sm:p-6">
            <h3 className="text-lg sm:text-xl text-white mb-3">1.1 The Structure of DNA and RNA</h3>
            <h4 className="text-base sm:text-lg text-teal-400 mb-3">1.1.1 Introduction to Nucleic Acids</h4>
            <p className="mb-4">Nucleic acids are organic molecules that store and transmit genetic information in living organisms. The two main types of nucleic acids are DNA (deoxyribonucleic acid) and RNA (ribonucleic acid).</p>
            <p className="mb-4">DNA is found in the nucleus of the cell and contains genetic information that controls cell activities and inheritance. RNA is involved in protein synthesis and is found in both the nucleus and the cytoplasm.</p>
            <p>Both DNA and RNA are composed of smaller structural units called nucleotides.</p>
          </section>

          <section className="rounded-xl bg-[#18181b] p-4 sm:p-6">
            <h4 className="text-base sm:text-lg text-teal-400 mb-3">1.1.2 Structure of a Nucleotide</h4>
            <p className="mb-4">A nucleotide is the basic structural unit of nucleic acids. Each nucleotide consists of three components:</p>
            <ul className="space-y-2 mb-4">
              <li className="flex gap-3">
                <span className="flex-shrink-0 mt-1.5 h-1.5 w-1.5 rounded-full bg-teal-500" />
                <span><strong>Phosphate group:</strong> Forms part of the sugar-phosphate backbone of the nucleic acid</span>
              </li>
              <li className="flex gap-3">
                <span className="flex-shrink-0 mt-1.5 h-1.5 w-1.5 rounded-full bg-teal-500" />
                <span><strong>Sugar molecule:</strong> Deoxyribose in DNA or ribose in RNA</span>
              </li>
              <li className="flex gap-3">
                <span className="flex-shrink-0 mt-1.5 h-1.5 w-1.5 rounded-full bg-teal-500" />
                <span><strong>Nitrogenous base:</strong> Contains genetic information and includes the bases A, T, G, and C</span>
              </li>
            </ul>

            {/* Nucleotide Diagram - Using dnasimplified.png */}
            <div className="flex justify-center mb-4">
              <img 
                src={dnaSimplifiedImage} 
                alt="Diagram of a nucleotide showing phosphate group, sugar, and nitrogenous base" 
                className="max-w-full h-auto border border-gray-600 rounded"
              />
            </div>
            <p className="text-sm text-gray-400 italic text-center">Figure 1: Structure of a DNA nucleotide</p>
          </section>

          <section className="rounded-xl bg-[#18181b] p-4 sm:p-6">
            <h4 className="text-base sm:text-lg text-teal-400 mb-3">1.1.3 Nitrogenous Bases</h4>
            <p className="mb-4">Nitrogenous bases are the components of nucleotides that carry genetic information. They are classified into two groups:</p>
            <table className="w-full border-collapse border border-gray-600 mb-4">
              <thead>
                <tr className="bg-gray-700">
                  <th className="border border-gray-600 p-2 text-white">Type</th>
                  <th className="border border-gray-600 p-2 text-white">DNA Bases</th>
                  <th className="border border-gray-600 p-2 text-white">RNA Bases</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-gray-600 p-2 text-gray-300 font-medium">Purines (double ring)</td>
                  <td className="border border-gray-600 p-2 text-gray-300">Adenine (A), Guanine (G)</td>
                  <td className="border border-gray-600 p-2 text-gray-300">Adenine (A), Guanine (G)</td>
                </tr>
                <tr>
                  <td className="border border-gray-600 p-2 text-gray-300 font-medium">Pyrimidines (single ring)</td>
                  <td className="border border-gray-600 p-2 text-gray-300">Thymine (T), Cytosine (C)</td>
                  <td className="border border-gray-600 p-2 text-gray-300">Uracil (U), Cytosine (C)</td>
                </tr>
              </tbody>
            </table>
            <p className="text-sm text-gray-400 italic">Table 1: Nitrogenous bases in DNA and RNA</p>
          </section>

          <section className="rounded-xl bg-[#18181b] p-4 sm:p-6">
            <h4 className="text-base sm:text-lg text-teal-400 mb-3">1.1.4 Structure of DNA</h4>
            <p className="mb-4">DNA is a double-stranded molecule arranged in the shape of a double helix. The two strands run in opposite directions and are described as antiparallel.</p>
            <p className="mb-4">Nitrogenous bases pair specifically according to complementary base pairing rules:</p>
            <ul className="space-y-2 mb-4">
              <li className="flex gap-3">
                <span className="flex-shrink-0 mt-1.5 h-1.5 w-1.5 rounded-full bg-teal-500" />
                <span>Adenine pairs with Thymine (A–T)</span>
              </li>
              <li className="flex gap-3">
                <span className="flex-shrink-0 mt-1.5 h-1.5 w-1.5 rounded-full bg-teal-500" />
                <span>Guanine pairs with Cytosine (G–C)</span>
              </li>
            </ul>
            <p className="mb-4">Hydrogen bonds hold the complementary base pairs together, while the sugar-phosphate backbone provides structural support.</p>
            <p>The DNA molecule consists of two sugar-phosphate backbones on the outside, with paired nitrogenous bases forming the inner structure.</p>

            {/* DNA Double Helix Diagram - Using dna.png */}
            <div className="flex justify-center mb-4">
              <img 
                src={dnaImage} 
                alt="Diagram of DNA double helix showing base pairing" 
                className="max-w-full h-auto border border-gray-600 rounded"
              />
            </div>
            <p className="text-sm text-gray-400 italic text-center">Figure 2: DNA double helix with base pairing (A–T, G–C)</p>
          </section>

          <section className="rounded-xl bg-[#18181b] p-4 sm:p-6">
            <h4 className="text-base sm:text-lg text-teal-400 mb-3">1.1.5 Structure of RNA</h4>
            <p className="mb-4">RNA is usually a single-stranded nucleic acid, although it may fold into complex shapes. The sugar present in RNA is ribose, which contains one more oxygen atom than deoxyribose found in DNA.</p>
            <p className="mb-4">RNA contains the nitrogenous bases Adenine, Guanine, Cytosine, and Uracil (U) instead of Thymine. RNA molecules are generally shorter than DNA molecules and perform several functions within the cell.</p>
            <p>The three main types of RNA are:</p>
            <ul className="space-y-2 mb-4">
              <li className="flex gap-3">
                <span className="flex-shrink-0 mt-1.5 h-1.5 w-1.5 rounded-full bg-teal-500" />
                <span>mRNA (messenger RNA)</span>
              </li>
              <li className="flex gap-3">
                <span className="flex-shrink-0 mt-1.5 h-1.5 w-1.5 rounded-full bg-teal-500" />
                <span>tRNA (transfer RNA)</span>
              </li>
              <li className="flex gap-3">
                <span className="flex-shrink-0 mt-1.5 h-1.5 w-1.5 rounded-full bg-teal-500" />
                <span>rRNA (ribosomal RNA)</span>
              </li>
            </ul>

            {/* RNA Strand Diagram - Using rna.png */}
            <div className="flex justify-center mb-4">
              <img 
                src={rnaImage} 
                alt="Diagram of RNA single strand" 
                className="max-w-full h-auto border border-gray-600 rounded"
              />
            </div>
            <p className="text-sm text-gray-400 italic text-center">Figure 3: RNA single strand showing bases (U instead of T)</p>
          </section>

          <section className="rounded-xl bg-[#18181b] p-4 sm:p-6">
            <h4 className="text-base sm:text-lg text-teal-400 mb-3">1.1.6 Comparison of DNA and RNA</h4>
            <h5 className="font-semibold mb-2 text-white">Similarities</h5>
            <ul className="space-y-2 mb-6">
              <li className="flex gap-3">
                <span className="flex-shrink-0 mt-1.5 h-1.5 w-1.5 rounded-full bg-teal-500" />
                <span>Both are nucleic acids composed of nucleotides</span>
              </li>
              <li className="flex gap-3">
                <span className="flex-shrink-0 mt-1.5 h-1.5 w-1.5 rounded-full bg-teal-500" />
                <span>Both contain the bases Adenine, Guanine, and Cytosine</span>
              </li>
              <li className="flex gap-3">
                <span className="flex-shrink-0 mt-1.5 h-1.5 w-1.5 rounded-full bg-teal-500" />
                <span>Both have a sugar-phosphate backbone</span>
              </li>
              <li className="flex gap-3">
                  <span className="flex-shrink-0 mt-1.5 h-1.5 w-1.5 rounded-full bg-teal-500" />
                  <span>Both play a role in the storage and transmission of genetic information</span>
                </li>
            </ul>

            <h5 className="font-semibold mb-2 text-white">Differences</h5>
            <table className="w-full border-collapse border border-gray-600 mb-4">
              <thead>
                <tr className="bg-gray-700">
                  <th className="border border-gray-600 p-2 text-white">Feature</th>
                  <th className="border border-gray-600 p-2 text-white">DNA</th>
                  <th className="border border-gray-600 p-2 text-white">RNA</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-gray-600 p-2 text-gray-300 font-medium">Strand</td>
                  <td className="border border-gray-600 p-2 text-gray-300">Double-stranded</td>
                  <td className="border border-gray-600 p-2 text-gray-300">Single-stranded</td>
                </tr>
                <tr>
                  <td className="border border-gray-600 p-2 text-gray-300 font-medium">Sugar</td>
                  <td className="border border-gray-600 p-2 text-gray-300">Deoxyribose</td>
                  <td className="border border-gray-600 p-2 text-gray-300">Ribose</td>
                </tr>
                <tr>
                  <td className="border border-gray-600 p-2 text-gray-300 font-medium">Bases</td>
                  <td className="border border-gray-600 p-2 text-gray-300">A, T, G, C</td>
                  <td className="border border-gray-600 p-2 text-gray-300">A, U, G, C</td>
                </tr>
                <tr>
                  <td className="border border-gray-600 p-2 text-gray-300 font-medium">Location</td>
                  <td className="border border-gray-600 p-2 text-gray-300">Nucleus</td>
                  <td className="border border-gray-600 p-2 text-gray-300">Nucleus and cytoplasm</td>
                </tr>
                <tr>
                  <td className="border border-gray-600 p-2 text-gray-300 font-medium">Function</td>
                  <td className="border border-gray-600 p-2 text-gray-300">Stores genetic information</td>
                  <td className="border border-gray-600 p-2 text-gray-300">Involved in protein synthesis</td>
                </tr>
              </tbody>
            </table>
            <p className="text-sm text-gray-400 italic">Table 2: Structural and functional differences between DNA and RNA</p>
          </section>

          <section className="rounded-xl bg-teal-500/10 border border-teal-500/20 p-4 sm:p-6">
            <h4 className="text-base sm:text-lg text-teal-400 mb-3">Exam Tips</h4>
            <ul className="space-y-2">
              <li className="flex gap-3">
                <span className="flex-shrink-0 mt-1.5 h-1.5 w-1.5 rounded-full bg-teal-500" />
                <span>Remember that Adenine pairs with Thymine in DNA, while Uracil replaces Thymine in RNA</span>
              </li>
              <li className="flex gap-3">
                <span className="flex-shrink-0 mt-1.5 h-1.5 w-1.5 rounded-full bg-teal-500" />
                <span>Focus on key structural differences such as strand number and sugar type</span>
              </li>
              <li className="flex gap-3">
                <span className="flex-shrink-0 mt-1.5 h-1.5 w-1.5 rounded-full bg-teal-500" />
                <span>Examination questions often require identification or labelling of diagrams</span>
              </li>
              <li className="flex gap-3">
                <span className="flex-shrink-0 mt-1.5 h-1.5 w-1.5 rounded-full bg-teal-500" />
                <span>Practise drawing simple diagrams of nucleotides, DNA, and RNA</span>
              </li>
              <li className="flex gap-3">
                <span className="flex-shrink-0 mt-1.5 h-1.5 w-1.5 rounded-full bg-teal-500" />
                <span>Understand the different functions of DNA and RNA</span>
              </li>
            </ul>
          </section>

          <section className="rounded-xl bg-[#18181b] p-4 sm:p-6">
            <h4 className="text-base sm:text-lg text-teal-400 mb-3">1.1.7 Summary</h4>
            <p className="mb-4">Nucleic acids, namely DNA and RNA, are essential molecules that store and transmit genetic information. DNA is a double-stranded helix containing deoxyribose sugar and complementary base pairing (A–T and G–C). RNA is single-stranded, contains ribose sugar, and uses Uracil instead of Thymine.</p>
            <p>Both DNA and RNA are composed of nucleotides made up of a phosphate group, a sugar, and a nitrogenous base. An understanding of these structures is essential for explaining inheritance and protein synthesis.</p>
          </section>

          {/* Practice CTA is provided at the page level to avoid duplication */}
        </div>
      </div>
    </div>
  );
};

export default NucleicAcidsLesson;