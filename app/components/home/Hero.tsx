import Link from "next/link"

export default function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 py-24 overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(120,119,198,0.3),transparent_50%)]"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(236,72,153,0.2),transparent_50%)]"></div>
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-purple-500/50 to-transparent"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center">
          {/* Badge */}
          <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-purple-500/10 to-pink-500/10 border border-purple-300/30 rounded-full px-6 py-2 mb-8 backdrop-blur-sm">
            <div className="w-2 h-2 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full animate-pulse"></div>
            <span className="text-purple-200 text-sm font-medium">AI-Powered Mood Board Creator</span>
          </div>

          {/* Main heading */}
          <h1 className="text-5xl md:text-7xl font-bold mb-8 leading-tight">
            <span className="bg-gradient-to-r from-white via-purple-200 to-white bg-clip-text text-transparent">
              Build Inspiring
            </span>
            <br />
            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-red-400 bg-clip-text text-transparent">
              Mood Boards
            </span>
          </h1>

          {/* Subheading */}
          <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-4xl mx-auto leading-relaxed">
            Curate stunning mood boards with AI-generated designs to inspire your product mockups.
            <span className="text-purple-300"> Colors, textures, patterns, and concepts</span> — 
            fuel your creativity with endless visual inspiration.
          </p>

          {/* Product showcase icons */}
          <div className="flex justify-center items-center space-x-6 mb-12 text-4xl">
            {[
              { image: "https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=64&h=64&fit=crop&auto=format", alt: "Color palette" },
              { image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=64&h=64&fit=crop&auto=format", alt: "Textures" },
              { image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=64&h=64&fit=crop&auto=format", alt: "Patterns" },
              { image: "https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=64&h=64&fit=crop&auto=format", alt: "Design concepts" },
              { image: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=64&h=64&fit=crop&auto=format", alt: "Product sketches" },
              { image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=64&h=64&fit=crop&auto=format", alt: "Inspiration elements" }
            ].map((product, index) => (
              <div 
                key={index}
                className="w-16 h-16 bg-white/10 backdrop-blur-sm rounded-2xl flex items-center justify-center hover:scale-110 transition-all duration-300 border border-white/20 overflow-hidden"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <img 
                  src={product.image} 
                  alt={product.alt}
                  className="w-12 h-12 object-cover rounded-xl filter drop-shadow-lg"
                />
              </div>
            ))}
          </div>

          {/* CTA buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              href="/auth/signin"
              className="group relative bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 text-white hover:from-purple-700 hover:via-pink-700 hover:to-red-700 px-10 py-4 rounded-2xl text-lg font-bold transition-all duration-300 shadow-2xl hover:shadow-purple-500/25 hover:scale-105 border border-white/20"
            >
              <span className="relative z-10">Start Creating Your Mood Board</span>
              <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl"></div>
            </Link>
            
            <Link
              href="#features"
              className="group relative bg-white/10 backdrop-blur-sm text-white hover:bg-white/20 px-10 py-4 rounded-2xl text-lg font-medium transition-all duration-300 border border-white/30 hover:border-white/50 hover:scale-105"
            >
              <span className="flex items-center space-x-2">
                <span>See How It Works</span>
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </span>
            </Link>
          </div>

          {/* Social proof */}
          <div className="mt-16 flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-8 text-purple-200">
            <div className="flex items-center space-x-2">
              <div className="flex -space-x-2">
                {[1,2,3,4].map(i => (
                  <div key={i} className="w-8 h-8 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full border-2 border-slate-900 flex items-center justify-center text-xs text-white font-bold">
                    {String.fromCharCode(64 + i)}
                  </div>
                ))}
              </div>
              <span className="text-sm">1,000+ designers inspired</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="flex text-yellow-400">
                {'★'.repeat(5)}
              </div>
              <span className="text-sm">4.9/5 designer satisfaction</span>
            </div>
          </div>
        </div>
      </div>

      {/* Floating elements */}
      <div className="absolute top-1/4 left-10 w-20 h-20 bg-gradient-to-br from-purple-400/20 to-pink-400/20 rounded-full blur-xl animate-pulse"></div>
      <div className="absolute bottom-1/4 right-10 w-32 h-32 bg-gradient-to-br from-pink-400/20 to-red-400/20 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '1s' }}></div>
    </section>
  )
}
