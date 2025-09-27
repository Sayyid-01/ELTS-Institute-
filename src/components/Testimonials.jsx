
const testimonials = [
  { 
    name: "Aisha Khan", 
    review: "I scored 7.5 thanks to their comprehensive mock tests and expert guidance! The realistic practice sessions and AI feedback made all the difference.",
    score: "7.5"
  },
  { 
    name: "Rahul Sharma", 
    review: "The AI feedback system revolutionized my writing skills. I improved from 6.0 to 7.5 in writing within just 6 weeks of focused practice.",
    score: "8.0"
  },
  { 
    name: "Sophia Chen", 
    review: "Amazing teachers, supportive community, and the most effective IELTS prep program. I felt fully prepared and confident on exam day.",
    score: "7.0"
  }
];

export default function Testimonials() {
  return (
    <section className="py-20 px-8 bg-slate-900">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-4xl font-bold bg-gradient-to-r from-white to-blue-400 bg-clip-text text-transparent mb-16">
          Success Stories
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <div 
              key={i} 
              className="p-8 bg-slate-800/50 backdrop-blur border border-slate-700/50 rounded-2xl hover:bg-slate-700/50 hover:border-blue-500/50 transition-all duration-300"
            >
              <div className="flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full mx-auto mb-6 text-white text-xl font-bold">
                {t.score}
              </div>
              <p className="text-gray-300 text-lg leading-relaxed mb-6 italic">
                "{t.review}"
              </p>
              <h4 className="text-blue-400 font-semibold text-xl">
                — {t.name}
              </h4>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}