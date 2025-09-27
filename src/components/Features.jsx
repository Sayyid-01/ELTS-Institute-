import { useState } from "react";

const features = [
  { 
    title: "Speaking Practice", 
    desc: "Live sessions with certified trainers for real-time feedback and confidence building.",
    details: "Join interactive speaking sessions with IELTS-certified trainers who provide instant feedback on pronunciation, fluency, grammar, and vocabulary. Practice all three parts of the IELTS speaking test in a supportive environment. Get personalized tips to overcome nervousness and build confidence for exam day."
  },
  { 
    title: "Mock Tests", 
    desc: "Complete practice exams that simulate actual IELTS conditions and timing.",
    details: "Take full-length practice tests that mirror the exact format, timing, and difficulty of the real IELTS exam. Each mock test includes Listening, Reading, Writing, and Speaking components. Receive detailed performance analytics and identify areas for improvement before your actual test date."
  },
  { 
    title: "AI Band Score", 
    desc: "Instant AI-powered analysis with detailed feedback on all four skills.",
    details: "Our advanced AI system evaluates your performance across all four IELTS skills and provides accurate band score predictions. Get instant feedback on grammar, vocabulary, coherence, pronunciation, and task achievement. Track your progress over time with detailed analytics and improvement suggestions."
  },
  { 
    title: "Expert Guidance", 
    desc: "Personalized study plans and strategies from IELTS specialists.",
    details: "Work with experienced IELTS instructors who create customized study plans based on your current level and target score. Access proven strategies for each section, time management techniques, and insider tips from experts who understand the exam inside out."
  }
];

export default function Features() {
  const [selectedFeature, setSelectedFeature] = useState(null);
  return (
    <section className="py-20 px-8 bg-slate-900">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-4xl font-bold bg-gradient-to-r from-white to-blue-400 bg-clip-text text-transparent mb-16">
          Comprehensive IELTS Preparation
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((f, i) => (
            <div 
              key={i} 
              onClick={() => setSelectedFeature(f)}
              className="group p-8 bg-slate-800/50 backdrop-blur border border-slate-700/50 rounded-2xl hover:bg-slate-700/50 hover:border-blue-500/50 transition-all duration-300 cursor-pointer"
            >
              <h3 className="text-xl font-semibold text-blue-400 mb-4 group-hover:text-blue-300 transition-colors">
                {f.title}
              </h3>
              <p className="text-gray-300 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>

        {selectedFeature && (
          <div 
            className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50"
            onClick={() => setSelectedFeature(null)}
          >
            <div 
              className="bg-slate-800 border border-slate-600 rounded-3xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-3xl font-bold text-blue-400">
                  {selectedFeature.title}
                </h3>
                <button 
                  onClick={() => setSelectedFeature(null)}
                  className="text-gray-400 hover:text-white text-2xl w-8 h-8 flex items-center justify-center rounded-full hover:bg-slate-700 transition-colors"
                >
                  ×
                </button>
              </div>
              <p className="text-gray-300 text-lg leading-relaxed">
                {selectedFeature.details}
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}