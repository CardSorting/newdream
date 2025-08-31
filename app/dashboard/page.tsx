import { redirect } from "next/navigation"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import Link from "next/link"

export default async function Dashboard() {
  const session = await getServerSession(authOptions)

  if (!session) {
    redirect("/")
  }

  const dashboardCards = [
    {
      title: 'Generate Images',
      description: 'Create stunning AI-powered artwork with custom prompts',
      href: '/generate',
      image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=64&h=64&fit=crop&auto=format',
      gradient: 'from-purple-500 to-pink-500',
      bgGradient: 'from-purple-50 to-pink-50'
    },
    {
      title: 'My Gallery',
      description: 'Browse and manage your collection of generated images',
      href: '/gallery',
      image: 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=64&h=64&fit=crop&auto=format',
      gradient: 'from-blue-500 to-cyan-500',
      bgGradient: 'from-blue-50 to-cyan-50'
    },
    {
      title: 'Product Mockups',
      description: 'Transform your art into professional product designs',
      href: '/mockup',
      image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=64&h=64&fit=crop&auto=format',
      gradient: 'from-emerald-500 to-teal-500',
      bgGradient: 'from-emerald-50 to-teal-50'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-purple-50/20 to-slate-50 relative">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_25%,rgba(120,119,198,0.05),transparent_50%)] pointer-events-none"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_75%,rgba(236,72,153,0.05),transparent_50%)] pointer-events-none"></div>
      
      <main className="max-w-7xl mx-auto py-8 sm:px-6 lg:px-8 relative z-10">
        <div className="px-4 sm:px-0">
          {/* Welcome Header */}
          <div className="mb-12 text-center">
            <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 bg-clip-text text-transparent mb-4">
              Welcome back, Creator! 
            </h1>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Ready to bring your imagination to life? Choose your creative journey below.
            </p>
          </div>

          {/* Dashboard Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {dashboardCards.map((card, index) => (
              <Link
                key={card.href}
                href={card.href}
                className="group relative block overflow-hidden rounded-2xl bg-white/70 backdrop-blur-sm border border-white/50 shadow-xl hover:shadow-2xl transition-all duration-500 hover:scale-[1.02] hover:-translate-y-2"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Background Gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${card.bgGradient} opacity-50 group-hover:opacity-70 transition-opacity duration-300`}></div>
                
                {/* Content */}
                <div className="relative p-8">
                  {/* Icon */}
                  <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-r ${card.gradient} shadow-lg mb-6 group-hover:scale-110 transition-all duration-300 overflow-hidden`}>
                    <img 
                      src={card.image} 
                      alt={card.title}
                      className="w-12 h-12 object-cover rounded-xl"
                    />
                  </div>

                  {/* Text Content */}
                  <h2 className="text-2xl font-bold text-slate-800 mb-4 group-hover:text-slate-900 transition-colors duration-300">
                    {card.title}
                  </h2>
                  <p className="text-slate-600 leading-relaxed group-hover:text-slate-700 transition-colors duration-300">
                    {card.description}
                  </p>

                  {/* Arrow Icon */}
                  <div className="mt-6 flex items-center text-sm font-semibold text-slate-500 group-hover:text-slate-700 transition-colors duration-300">
                    <span>Get Started</span>
                    <svg 
                      className="ml-2 w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-300" 
                      fill="none" 
                      viewBox="0 0 24 24" 
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </div>
                </div>

                {/* Decorative elements */}
                <div className="absolute top-4 right-4 w-20 h-20 bg-gradient-to-br from-white/20 to-transparent rounded-full blur-xl group-hover:scale-150 transition-transform duration-500"></div>
                <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-gradient-to-tl from-white/10 to-transparent rounded-full blur-2xl group-hover:scale-125 transition-transform duration-700"></div>
              </Link>
            ))}
          </div>

          {/* Stats or Additional Content */}
          <div className="mt-16 text-center">
            <div className="inline-flex items-center space-x-2 px-6 py-3 bg-white/50 backdrop-blur-sm rounded-full border border-white/50 shadow-lg">
              <div className="w-2 h-2 bg-gradient-to-r from-green-400 to-emerald-400 rounded-full animate-pulse"></div>
              <span className="text-sm font-medium text-slate-600">All systems ready</span>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
