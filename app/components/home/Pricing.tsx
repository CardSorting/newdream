import Link from "next/link"

export default function Pricing() {
  const popularProducts = [
    { name: "T-Shirts", image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=80&h=80&fit=crop&auto=format", description: "Classic unisex tees", gradient: "from-blue-500 to-indigo-600" },
    { name: "Mugs", image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=80&h=80&fit=crop&auto=format", description: "11oz ceramic mugs", gradient: "from-purple-500 to-pink-600" },
    { name: "Phone Cases", image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=80&h=80&fit=crop&auto=format", description: "Protective phone covers", gradient: "from-cyan-500 to-blue-600" },
    { name: "Posters", image: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=80&h=80&fit=crop&auto=format", description: "High-quality art prints", gradient: "from-emerald-500 to-teal-600" },
    { name: "Hoodies", image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=80&h=80&fit=crop&auto=format", description: "Premium pullover hoodies", gradient: "from-indigo-500 to-purple-600" },
    { name: "Stickers", image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=80&h=80&fit=crop&auto=format", description: "Vinyl die-cut stickers", gradient: "from-pink-500 to-rose-600" },
    { name: "Tote Bags", image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=80&h=80&fit=crop&auto=format", description: "Eco-friendly canvas bags", gradient: "from-teal-500 to-cyan-600" },
    { name: "Notebooks", image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=80&h=80&fit=crop&auto=format", description: "Spiral-bound journals", gradient: "from-orange-500 to-amber-600" },
    { name: "Gaming Playmats", image: "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=80&h=80&fit=crop&auto=format", description: "Large gaming mouse pads", gradient: "from-red-500 to-pink-600" },
  ]

  return (
    <section className="py-24 bg-gradient-to-br from-white via-purple-50/10 to-white relative">
      {/* Background decorations */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_40%_20%,rgba(120,119,198,0.03),transparent_50%)] pointer-events-none"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_60%_80%,rgba(236,72,153,0.03),transparent_50%)] pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20">
          <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-purple-500/10 to-pink-500/10 border border-purple-200/50 rounded-full px-6 py-2 mb-8">
            <span className="text-purple-600 font-medium">Popular Products</span>
          </div>
          
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-slate-800 via-purple-600 to-slate-800 bg-clip-text text-transparent">
              Your Art, Everywhere
            </span>
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Turn your AI creations into best-selling products. Each design can be applied to any product — 
            <span className="text-purple-600 font-semibold"> one artwork, endless possibilities.</span>
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {popularProducts.map((product, index) => (
            <div
              key={index}
              className="group relative bg-white/70 backdrop-blur-sm rounded-2xl p-8 border border-white/50 shadow-lg hover:shadow-2xl transition-all duration-500 hover:scale-105 hover:-translate-y-2"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              {/* Background gradient on hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${product.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300 rounded-2xl`}></div>
              
              {/* Content */}
              <div className="relative z-10 text-center">
                {/* Product Icon */}
                <div className={`w-20 h-20 mx-auto mb-6 bg-gradient-to-br ${product.gradient} rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300 overflow-hidden`}>
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-16 h-16 object-cover rounded-xl"
                  />
                </div>

                {/* Product Name */}
                <h3 className="text-xl font-bold text-slate-800 mb-3 group-hover:text-slate-900 transition-colors duration-300">
                  {product.name}
                </h3>

                {/* Description */}
                <p className="text-slate-600 leading-relaxed group-hover:text-slate-700 transition-colors duration-300 mb-4">
                  {product.description}
                </p>

                {/* Popular Badge */}
                <div className="inline-flex items-center space-x-1 bg-gradient-to-r from-green-50 to-emerald-50 text-green-700 px-3 py-1.5 rounded-full text-xs font-semibold border border-green-200">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                  <span>Popular Choice</span>
                </div>
              </div>

              {/* Decorative elements */}
              <div className="absolute top-3 right-3 w-12 h-12 bg-gradient-to-br from-white/20 to-transparent rounded-full blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className={`absolute -bottom-1 -right-1 w-16 h-16 bg-gradient-to-tl ${product.gradient} opacity-5 group-hover:opacity-15 rounded-full blur-xl transition-opacity duration-700`}></div>
            </div>
          ))}
        </div>

        {/* More Products Hint */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-slate-500/10 to-slate-600/10 border border-slate-200/50 rounded-full px-6 py-3">
            <span className="text-slate-600 font-medium">+ Many more products available in the app</span>
          </div>
        </div>

        {/* Summary Stats */}
        <div className="mt-12 text-center">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-8 max-w-2xl mx-auto">
            <div className="text-center">
              <div className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
                15+
              </div>
              <div className="text-sm text-slate-600">Product Types</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent mb-2">
                ∞
              </div>
              <div className="text-sm text-slate-600">Design Possibilities</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent mb-2">
                180+
              </div>
              <div className="text-sm text-slate-600">Countries</div>
            </div>
          </div>
        </div>

        {/* Final CTA */}
        <div className="mt-16 text-center">
          <Link
            href="/auth/signin"
            className="group inline-flex items-center space-x-2 bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 text-white hover:from-purple-700 hover:via-pink-700 hover:to-red-700 px-10 py-4 rounded-2xl text-lg font-bold transition-all duration-300 shadow-2xl hover:shadow-purple-500/25 hover:scale-105 border border-white/20"
          >
            <span>Start Creating on These Products</span>
            <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  )
}