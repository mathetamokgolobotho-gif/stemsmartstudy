import React from 'react';
import { ArrowLeft, Clock } from 'lucide-react';

const DNATechnologyLesson: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white">
      <div className="mx-auto w-full max-w-3xl px-4 sm:px-6 py-8 sm:py-12">
        {/* Header */}
        <div className="mb-6 text-center">

          <h1 className="text-2xl font-bold text-teal-400 mb-2">STEM SmartStudy</h1>
          <p className="text-gray-400 mb-3">DNA and Genetic Information</p>
        </div>

        <div className="mb-4 flex items-center justify-center gap-3 text-sm text-gray-400">
          <span>Lesson 7</span>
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
            <li>Define DNA technology</li>
            <li>Explain the basic principles of DNA fingerprinting</li>
            <li>State the uses of DNA fingerprinting</li>
            <li>Define genetically modified organisms (GMOs)</li>
            <li>Explain how GMOs are produced (basic overview)</li>
            <li>Discuss advantages and disadvantages of GMOs</li>
          </ul>
        </div>

        {/* Content */}
        <div className="space-y-6">
          {/* 7.1 Definition of DNA Technology */}
          <section>
            <h2 className="mb-4 text-xl text-white">7.1 Definition of DNA Technology</h2>
            <div className="rounded-xl bg-[#18181b] p-6">
              <p className="text-gray-300 mb-4">
                DNA technology is the use of DNA analysis and manipulation for practical purposes.
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-300">
                <li>DNA technology relies on the uniqueness of DNA</li>
                <li>DNA technology includes techniques like DNA fingerprinting and genetic modification</li>
              </ul>
            </div>
          </section>

          {/* 7.2 DNA Fingerprinting */}
          <section>
            <h2 className="mb-4 text-xl text-white">7.2 DNA Fingerprinting</h2>
            <div className="rounded-xl bg-[#18181b] p-6">
              <p className="text-gray-300 mb-4">
                DNA fingerprinting is a technique that analyses patterns of DNA fragments to identify individuals.
              </p>

              <h4 className="font-semibold text-white mb-2">Basic principles:</h4>
              <ul className="list-disc list-inside space-y-2 text-gray-300">
                <li>DNA fragments differ between individuals</li>
                <li>Patterns of DNA fragments can be compared</li>
                <li>No two individuals (except identical twins) have the same DNA fingerprint</li>
              </ul>

              <h4 className="font-semibold text-white mb-2 mt-4">Uses of DNA fingerprinting:</h4>
              <ul className="list-disc list-inside space-y-2 text-gray-300">
                <li>Forensic investigations (crime scenes)</li>
                <li>Paternity testing</li>
                <li>Identifying human remains</li>
              </ul>

              {/* SVG Placeholder */}
              <div className="bg-gray-800 border-2 border-dashed border-gray-600 rounded-lg p-8 text-center mt-4">
                <svg className="w-full h-48 mx-auto" viewBox="0 0 400 200">
                  <text x="200" y="100" textAnchor="middle" className="fill-gray-400 text-lg">
                    [SVG PLACEHOLDER: DNA fingerprint band pattern comparison]
                  </text>
                </svg>
                <p className="text-sm text-gray-500 mt-2">Figure 1: DNA fingerprint patterns from different individuals</p>
              </div>
            </div>
          </section>

          {/* 7.3 Genetically Modified Organisms (GMOs) */}
          <section>
            <h2 className="mb-4 text-xl text-white">7.3 Genetically Modified Organisms (GMOs)</h2>
            <div className="rounded-xl bg-[#18181b] p-6">
              <p className="text-gray-300 mb-4">
                A genetically modified organism (GMO) is an organism that contains genes from another organism.
              </p>

              <h4 className="font-semibold text-white mb-2">How GMOs are produced:</h4>
              <ol className="list-decimal list-inside space-y-2 text-gray-300">
                <li>Desired gene is identified</li>
                <li>Gene is inserted into another organism</li>
                <li>Organism expresses new characteristic</li>
              </ol>

              {/* SVG Placeholder */}
              <div className="bg-gray-800 border-2 border-dashed border-gray-600 rounded-lg p-8 text-center mt-4">
                <svg className="w-full h-48 mx-auto" viewBox="0 0 400 200">
                  <text x="200" y="100" textAnchor="middle" className="fill-gray-400 text-lg">
                    [SVG PLACEHOLDER: Gene transfer from one organism to another]
                  </text>
                </svg>
                <p className="text-sm text-gray-500 mt-2">Figure 2: Production of a genetically modified organism</p>
              </div>
            </div>
          </section>

          {/* 7.4 Advantages and Disadvantages of GMOs */}
          <section>
            <h2 className="mb-4 text-xl text-white">7.4 Advantages and Disadvantages of GMOs</h2>
            <div className="rounded-xl bg-[#18181b] p-6">
              <h4 className="font-semibold text-teal-400 mb-2">Advantages:</h4>
              <ul className="list-disc list-inside space-y-2 text-gray-300 mb-4">
                <li>Increased crop yield</li>
                <li>Resistance to pests or disease</li>
                <li>Improved nutritional value</li>
              </ul>

              <h4 className="font-semibold text-orange-400 mb-2">Disadvantages:</h4>
              <ul className="list-disc list-inside space-y-2 text-gray-300">
                <li>Ethical concerns</li>
                <li>Possible environmental impact</li>
                <li>Unknown long-term health effects</li>
              </ul>
            </div>
          </section>
        </div>

        {/* Exam Tips */}
        <div className="mt-8 rounded-xl bg-[#18181b] p-6">
          <h2 className="text-xl font-semibold text-orange-400 mb-4">Exam Tips</h2>
          <div className="space-y-4">
            <div>
              <h4 className="font-semibold text-white mb-2">DNA fingerprinting questions:</h4>
              <ul className="list-disc list-inside space-y-1 text-gray-300">
                <li>Often appear as data-response questions</li>
                <li>Learners must match DNA band patterns</li>
                <li>State reasons for matching or non-matching samples</li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-white mb-2">GMOs are commonly tested in:</h4>
              <ul className="list-disc list-inside space-y-1 text-gray-300">
                <li>Short questions</li>
                <li>Essay questions requiring advantages vs disadvantages</li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-white mb-2">Common learner errors:</h4>
              <ul className="list-disc list-inside space-y-1 text-gray-300">
                <li>Confusing DNA fingerprinting with cloning</li>
                <li>Giving opinions without biological justification</li>
                <li>Describing laboratory procedures in unnecessary detail</li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-white mb-2">Typical exam phrasing:</h4>
              <ul className="list-disc list-inside space-y-1 text-gray-300">
                <li>"Explain how DNA fingerprinting can be used to identify a suspect"</li>
                <li>"Discuss the advantages and disadvantages of GMOs"</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Summary */}
        <div className="mt-8 rounded-xl bg-[#18181b] p-6">
          <h2 className="text-xl font-semibold text-white mb-4">Summary</h2>
          <ul className="list-disc list-inside space-y-2 text-gray-300">
            <li>DNA technology involves analysing and manipulating DNA</li>
            <li>DNA fingerprinting uses unique DNA patterns for identification</li>
            <li>GMOs are organisms with altered genetic material</li>
            <li>DNA technology has important benefits but also ethical concerns</li>
          </ul>
        </div>

        {/* Practice CTA */}
        <div className="mt-8 rounded-xl bg-[#18181b] p-6 text-center">
          <h3 className="mb-3 text-xl text-white">Ready to practise?</h3>
          <p className="mb-4 text-gray-400">
            Test your understanding with practice questions.
          </p>
          <button className="inline-flex items-center gap-2 rounded-lg bg-teal-500 px-6 py-3 text-white transition-colors hover:bg-teal-600">
            Start Practice
          </button>
        </div>
      </div>
    </div>
  );
};

export default DNATechnologyLesson;