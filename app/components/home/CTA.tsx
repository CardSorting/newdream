import Link from "next/link"

export default function CTA() {
  return (
    <section className="relative py-24 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(120,119,198,0.4),transparent_50%)]"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(236,72,153,0.3),transparent_50%)]"></div>
      
      {/* Animated background elements */}
      <div className="absolute top-10 left-10 w-24 h-24 bg-gradient-to-br from-purple-400/30 to-pink-400/30 rounded-full blur-xl animate-pulse"></div>
      <div className="absolute bottom-10 right-10 w-32 h-32 bg-gradient-to-br from-pink-400/30 to-red-400/30 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-gradient-to-br from-blue-400/20 to-purple-400/20 rounded-full blur-lg animate-pulse" style={{ animationDelay: '2s' }}></div>
      
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        {/* Badge */}
        <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-300/30 rounded-full px-6 py-2 mb-8 backdrop-blur-sm">
          <div className="w-2 h-2 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full animate-pulse"></div>
          <span className="text-purple-200 text-sm font-medium">Ready to Start?</span>
        </div>

        <h2 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
          <span className="bg-gradient-to-r from-white via-purple-200 to-white bg-clip-text text-transparent">
            Unleash Your
          </span>
          <br />
          <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-red-400 bg-clip-text text-transparent">
            Creative Vision
          </span>
        </h2>

        <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-4xl mx-auto leading-relaxed">
          Transform your ideas into <span className="text-purple-300 font-bold">stunning visual art</span> in seconds. 
          <br className="hidden sm:block" />
          Create, experiment, and bring your imagination to life — completely free.
        </p>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-12 max-w-3xl mx-auto">
          <div className="text-center">
            <div className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-2">
              100k+
            </div>
            <div className="text-sm text-purple-200">Images Generated</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold bg-gradient-to-r from-pink-400 to-red-400 bg-clip-text text-transparent mb-2">
              15+
            </div>
            <div className="text-sm text-purple-200">Product Mockups</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text text-transparent mb-2">
              24/7
            </div>
            <div className="text-sm text-purple-200">Creative Freedom</div>
          </div>
        </div>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
          <Link
            href="/auth/signin"
            className="group relative bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 text-white hover:from-purple-700 hover:via-pink-700 hover:to-red-700 px-10 py-5 rounded-2xl text-xl font-bold transition-all duration-300 shadow-2xl hover:shadow-purple-500/30 hover:scale-105 border border-white/20"
          >
            <span className="relative z-10 flex items-center space-x-2">
              <span>Start Creating Today</span>
              <svg className="w-6 h-6 group-hover:translate-x-1 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl"></div>
          </Link>
          
          <div className="text-center text-purple-200">
            <div className="flex items-center justify-center space-x-2 text-sm mb-1">
              <img src="https://images.unsplash.com/photo-1605810230434-7631ac76ec81?w=16&h=16&fit=crop&auto=format" alt="Fast setup" className="w-4 h-4 rounded-full" />
              <span>Setup in under 5 minutes</span>
            </div>
            <div className="flex items-center justify-center space-x-2 text-sm">
              <img src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=16&h=16&fit=crop&auto=format" alt="No credit card" className="w-4 h-4 rounded-full" />
              <span>No credit card required</span>
            </div>
          </div>
        </div>

        {/* Testimonial */}
        <div className="mt-16 max-w-2xl mx-auto">
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
            <div className="flex text-yellow-400 justify-center mb-4">
              {'★'.repeat(5)}
            </div>
            <p className="text-purple-100 italic text-lg leading-relaxed mb-4">
              &ldquo;I went from zero design experience to creating artwork I&apos;m genuinely proud of. The AI brings my wildest ideas to life in ways I never thought possible!&rdquo;
            </p>
            <div className="flex items-center justify-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full flex items-center justify-center text-white font-bold">
                M
              </div>
              <div className="text-left">
                <div className="text-white font-semibold">Maya Rodriguez</div>
                <div className="text-purple-300 text-sm">Visual Artist & Designer</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}