export default function Features() {
  const features = [
    {
      image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=120&h=120&fit=crop&auto=format",
      title: "AI Image Generation",
      description: "Create unique artwork using text prompts powered by AI. Generate multiple variations instantly.",
      highlight: "Powered by Leading AI Technologies"
    },
    {
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=120&h=120&fit=crop&auto=format",
      title: "Product Mockup Generator", 
      description: "Visualize your designs on 15+ different products including t-shirts, mugs, phone cases, posters and more.",
      highlight: "See your art come to life"
    },
    {
      image: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=120&h=120&fit=crop&auto=format",
      title: "Image Gallery & Management",
      description: "Organize all your AI-generated images in one place. Download, edit, or create custom designs from your collection.",
      highlight: "Never lose your creations"
    },
    {
      image: "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=120&h=120&fit=crop&auto=format",
      title: "Multiple Art Styles",
      description: "Generate artwork in various styles - from realistic photos to abstract art, illustrations, and digital designs.",
      highlight: "Express your unique vision"
    },
    {
      image: "https://images.unsplash.com/photo-1581833971358-2c8b550f87b3?w=120&h=120&fit=crop&auto=format",
      title: "High-Resolution Downloads",
      description: "Download your generated images in high quality formats, perfect for printing or digital use.",
      highlight: "Print-ready quality"
    },
    {
      image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=120&h=120&fit=crop&auto=format",
      title: "Custom Prompt Control",
      description: "Fine-tune your results with detailed prompts. Specify colors, styles, moods, and artistic techniques for precise outcomes.",
      highlight: "Your vision, your way"
    }
  ]

  return (
    <section id="features" className="py-24 bg-gradient-to-br from-slate-50 via-purple-50/20 to-slate-50 relative">
      {/* Background decorations */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(120,119,198,0.05),transparent_50%)] pointer-events-none"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_70%,rgba(236,72,153,0.05),transparent_50%)] pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20">
          <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-purple-500/10 to-pink-500/10 border border-purple-200/50 rounded-full px-6 py-2 mb-8">
            <span className="text-purple-600 font-medium">How It Works</span>
          </div>
          
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-slate-800 via-purple-600 to-slate-800 bg-clip-text text-transparent">
              Create. Visualize. Perfect.
            </span>
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Everything you need to generate AI artwork and see how it looks on real products. 
            <span className="text-purple-600 font-semibold"> Turn your ideas into visual reality.</span>
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {features.map((feature, index) => {
            const isPrimary = index < 3; // First 3 cards are primary features
            const isHighlighted = index === 1; // Second card (Product Mockup) is the main feature
            
            return (
              <div 
                key={index} 
                className={`group relative transition-all duration-500 ${
                  isHighlighted 
                    ? 'lg:scale-105 lg:z-20' 
                    : isPrimary 
                      ? 'lg:z-10' 
                      : 'lg:z-0'
                }`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className={`relative rounded-3xl border transition-all duration-500 ${
                  isHighlighted
                    ? 'bg-white/90 backdrop-blur-md border-purple-200/60 shadow-2xl hover:shadow-3xl p-10 hover:scale-[1.03] hover:-translate-y-3'
                    : isPrimary
                      ? 'bg-white/80 backdrop-blur-sm border-white/60 shadow-xl hover:shadow-2xl p-8 hover:scale-[1.02] hover:-translate-y-2'
                      : 'bg-white/70 backdrop-blur-sm border-white/50 shadow-lg hover:shadow-xl p-7 hover:scale-[1.01] hover:-translate-y-1'
                }`}>
                  
                  {/* Enhanced background gradient for highlighted card */}
                  {isHighlighted && (
                    <div className="absolute inset-0 bg-gradient-to-br from-purple-50/80 via-pink-50/60 to-orange-50/40 opacity-60 group-hover:opacity-80 transition-opacity duration-300 rounded-3xl"></div>
                  )}
                  
                  {/* Standard background gradient */}
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-50/50 via-pink-50/30 to-orange-50/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-3xl"></div>
                  
                  {/* Content */}
                  <div className="relative z-10">
                    {/* Image with enhanced sizing for different levels */}
                    <div className={`bg-gradient-to-br from-purple-100 to-pink-100 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg overflow-hidden ${
                      isHighlighted 
                        ? 'w-20 h-20 mb-8' 
                        : isPrimary 
                          ? 'w-18 h-18 mb-7' 
                          : 'w-16 h-16 mb-6'
                    }`}>
                      <img 
                        src={feature.image} 
                        alt={feature.title}
                        className="w-full h-full object-cover rounded-xl"
                      />
                    </div>

                    {/* Title with hierarchical sizing */}
                    <h3 className={`font-bold text-slate-800 group-hover:text-slate-900 transition-colors duration-300 ${
                      isHighlighted 
                        ? 'text-3xl mb-6' 
                        : isPrimary 
                          ? 'text-2xl mb-5' 
                          : 'text-xl mb-4'
                    }`}>
                      {feature.title}
                    </h3>

                    {/* Description with varied sizing */}
                    <p className={`text-slate-600 leading-relaxed group-hover:text-slate-700 transition-colors duration-300 ${
                      isHighlighted 
                        ? 'text-lg mb-6' 
                        : isPrimary 
                          ? 'text-base mb-5' 
                          : 'text-base mb-4'
                    }`}>
                      {feature.description}
                    </p>

                    {/* Highlight badge with enhanced styling for different levels */}
                    <div className={`inline-flex items-center space-x-2 rounded-full border border-purple-200/50 ${
                      isHighlighted
                        ? 'bg-gradient-to-r from-purple-500/15 to-pink-500/15 px-5 py-3'
                        : 'bg-gradient-to-r from-purple-500/10 to-pink-500/10 px-4 py-2'
                    }`}>
                      <div className={`bg-gradient-to-r from-purple-400 to-pink-400 rounded-full ${
                        isHighlighted ? 'w-2.5 h-2.5' : 'w-2 h-2'
                      }`}></div>
                      <span className={`font-semibold text-purple-700 ${
                        isHighlighted ? 'text-base' : 'text-sm'
                      }`}>{feature.highlight}</span>
                    </div>
                  </div>

                  {/* Enhanced decorative elements */}
                  <div className={`absolute top-4 right-4 bg-gradient-to-br from-white/20 to-transparent rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${
                    isHighlighted ? 'w-20 h-20' : 'w-16 h-16'
                  }`}></div>
                  <div className={`absolute -bottom-2 -right-2 bg-gradient-to-tl from-purple-100/20 to-transparent rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 ${
                    isHighlighted ? 'w-24 h-24' : 'w-20 h-20'
                  }`}></div>
                  
                  {/* Special accent for highlighted card */}
                  {isHighlighted && (
                    <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 rounded-3xl opacity-20 group-hover:opacity-30 transition-opacity duration-300 -z-10"></div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Process flow */}
        <div className="mt-24 relative">
          <div className="text-center mb-16">
            <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-emerald-500/10 to-teal-500/10 border border-emerald-200/50 rounded-full px-6 py-2 mb-6">
              <span className="text-emerald-600 font-medium">How It Works</span>
            </div>
            <h3 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-slate-800 via-emerald-600 to-slate-800 bg-clip-text text-transparent mb-4">
              From Idea to Mockup in Minutes
            </h3>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              See your creative vision come to life on real products
            </p>
          </div>

          <div className="relative max-w-5xl mx-auto">
            {/* Connection Lines */}
            <div className="hidden md:block absolute top-20 left-1/2 transform -translate-x-1/2 w-full h-0.5">
              <div className="flex items-center justify-between px-24">
                <div className="w-32 h-0.5 bg-gradient-to-r from-transparent via-purple-300 to-purple-300"></div>
                <div className="w-32 h-0.5 bg-gradient-to-r from-purple-300 via-pink-300 to-pink-300"></div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6 lg:gap-8">
              {[
                { 
                  step: "1", 
                  title: "Create AI Art", 
                  desc: "Type your ideas and watch AI transform them into stunning, professional artwork in seconds",
                  image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=120&h=120&fit=crop&auto=format",
                  gradient: "from-purple-500 to-violet-600",
                  bgGradient: "from-purple-50 to-violet-50",
                  time: "~30 seconds"
                },
                { 
                  step: "2", 
                  title: "Choose Products", 
                  desc: "Pick from 15+ product types and instantly preview your design on t-shirts, mugs, phone cases & more",
                  image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=120&h=120&fit=crop&auto=format",
                  gradient: "from-pink-500 to-rose-600",
                  bgGradient: "from-pink-50 to-rose-50",
                  time: "~2 minutes"
                },
                { 
                  step: "3", 
                  title: "Download & Use", 
                  desc: "Download your mockups in high resolution. Use them for portfolios, presentations, or print-on-demand platforms",
                  image: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=120&h=120&fit=crop&auto=format",
                  gradient: "from-emerald-500 to-teal-600",
                  bgGradient: "from-emerald-50 to-teal-50",
                  time: "~1 minute"
                }
              ].map((item, index) => {
                const isHighlighted = index === 1; // Middle step (Choose Products) is highlighted
                const isPrimary = index === 0 || index === 2; // First and last steps
                
                return (
                  <div key={index} className={`group relative transition-all duration-500 ${
                    isHighlighted 
                      ? 'md:scale-110 md:z-20' 
                      : 'md:z-10'
                  }`}>
                    <div className={`relative rounded-3xl border transition-all duration-500 text-center ${
                      isHighlighted
                        ? 'bg-white/90 backdrop-blur-md border-white/70 shadow-2xl hover:shadow-3xl p-10 hover:scale-105 hover:-translate-y-3'
                        : 'bg-white/80 backdrop-blur-sm border-white/60 shadow-xl hover:shadow-2xl p-8 hover:scale-105 hover:-translate-y-2'
                    }`}>
                      
                      {/* Enhanced background gradient for highlighted step */}
                      {isHighlighted && (
                        <div className={`absolute inset-0 bg-gradient-to-br ${item.bgGradient} opacity-40 group-hover:opacity-60 transition-opacity duration-300 rounded-3xl`}></div>
                      )}
                      
                      {/* Background gradient */}
                      <div className={`absolute inset-0 bg-gradient-to-br ${item.bgGradient} opacity-0 group-hover:opacity-60 transition-opacity duration-300 rounded-3xl`}></div>
                      
                      {/* Content */}
                      <div className="relative z-10">
                        {/* Step number with image - enhanced sizing */}
                        <div className={`relative mx-auto ${isHighlighted ? 'mb-8' : 'mb-6'}`}>
                          <div className={`bg-gradient-to-br ${item.gradient} rounded-2xl flex items-center justify-center shadow-xl group-hover:scale-110 transition-all duration-300 mx-auto overflow-hidden ${
                            isHighlighted ? 'w-24 h-24' : 'w-20 h-20'
                          }`}>
                            <img 
                              src={item.image} 
                              alt={item.title}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className={`absolute -top-2 -right-2 bg-white border-2 border-slate-200 rounded-full flex items-center justify-center font-bold text-slate-700 shadow-lg ${
                            isHighlighted ? 'w-10 h-10 text-base' : 'w-8 h-8 text-sm'
                          }`}>
                            {item.step}
                          </div>
                        </div>

                        {/* Time badge - enhanced for highlighted */}
                        <div className={`inline-flex items-center space-x-1 text-slate-600 rounded-full font-semibold ${
                          isHighlighted 
                            ? 'bg-slate-100/80 px-4 py-2 text-sm mb-6' 
                            : 'bg-slate-100 px-3 py-1 text-xs mb-4'
                        }`}>
                          <div className={`bg-slate-400 rounded-full ${isHighlighted ? 'w-2 h-2' : 'w-1.5 h-1.5'}`}></div>
                          <span>{item.time}</span>
                        </div>

                        {/* Title - hierarchical sizing */}
                        <h4 className={`font-bold text-slate-800 group-hover:text-slate-900 transition-colors duration-300 ${
                          isHighlighted 
                            ? 'text-2xl mb-6' 
                            : 'text-xl mb-4'
                        }`}>
                          {item.title}
                        </h4>

                        {/* Description - enhanced sizing */}
                        <p className={`text-slate-600 leading-relaxed group-hover:text-slate-700 transition-colors duration-300 ${
                          isHighlighted ? 'text-lg' : 'text-base'
                        }`}>
                          {item.desc}
                        </p>
                      </div>

                      {/* Arrow for next step - enhanced */}
                      {index < 2 && (
                        <div className={`hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2 transition-all duration-300 ${
                          isHighlighted ? 'scale-110' : ''
                        }`}>
                          <div className={`bg-white border-2 border-slate-200 rounded-full flex items-center justify-center shadow-lg ${
                            isHighlighted ? 'w-10 h-10' : 'w-8 h-8'
                          }`}>
                            <svg className={`text-slate-400 ${isHighlighted ? 'w-5 h-5' : 'w-4 h-4'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                          </div>
                        </div>
                      )}

                      {/* Enhanced decorative elements */}
                      <div className={`absolute top-4 right-4 bg-gradient-to-br from-white/20 to-transparent rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${
                        isHighlighted ? 'w-16 h-16' : 'w-12 h-12'
                      }`}></div>
                      
                      {/* Special accent for highlighted step */}
                      {isHighlighted && (
                        <div className="absolute -inset-0.5 bg-gradient-to-r from-pink-300 via-purple-300 to-pink-300 rounded-3xl opacity-20 group-hover:opacity-30 transition-opacity duration-300 -z-10"></div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Total time */}
          <div className="mt-12 text-center">
            <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-green-500/10 to-emerald-500/10 border border-green-200/50 rounded-full px-6 py-3">
              <div className="w-2 h-2 bg-gradient-to-r from-green-400 to-emerald-400 rounded-full animate-pulse"></div>
              <span className="text-green-700 font-semibold">From prompt to mockup: Under 4 minutes</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
