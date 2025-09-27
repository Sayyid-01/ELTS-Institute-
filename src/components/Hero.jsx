export default function Hero() {
  return (
    <section className="flex items-center min-h-screen px-8 bg-slate-900">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-white to-blue-400 bg-clip-text text-transparent">
            Master IELTS
          </h1>
          <p className="text-xl text-gray-300 leading-relaxed">
            Get personalized coaching with AI band score predictions, comprehensive practice tests, and expert feedback. Join thousands who've achieved their dream scores with our proven IELTS preparation system.
          </p>
          <button className="px-8 py-4 bg-blue-600 text-white rounded-full font-medium hover:bg-blue-700 hover:scale-105 transition-all shadow-lg">
            Start Now
          </button>
        </div>
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl blur-3xl opacity-20"></div>
          <img
            src="/hero__banner.jpg"
            alt="IELTS Banner"
            className="relative rounded-3xl shadow-2xl w-full"
          />
        </div>
      </div>
    </section>
  );
}