"use client"

import { getProviders, signIn } from "next-auth/react"
import { useState, useEffect } from "react"
import Link from "next/link"
import {
  SiGoogle,
  SiGithub,
  SiFacebook,
  SiX,
  SiApple,
  SiDiscord
} from "react-icons/si"
import { FaLock } from "react-icons/fa"

type Provider = {
  id: string
  name: string
  type: string
  signinUrl: string
  callbackUrl: string
}

type Providers = Record<string, Provider>

export default function SignIn({ providers }: { providers: Providers | null }) {
  const [availableProviders, setAvailableProviders] = useState<Providers | null>(null)

  useEffect(() => {
    if (providers) {
      setAvailableProviders(providers)
    } else {
      getProviders().then(setAvailableProviders)
    }
  }, [providers])

  if (!availableProviders) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-4 border-purple-400" style={{ borderTopColor: 'transparent' }}></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(120,119,198,0.3),transparent_50%)]"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(236,72,153,0.2),transparent_50%)]"></div>

      {/* Floating elements */}
      <div className="absolute top-1/4 left-10 w-20 h-20 bg-gradient-to-br from-purple-400/20 to-pink-400/20 rounded-full blur-xl animate-pulse"></div>
      <div className="absolute bottom-1/4 right-10 w-32 h-32 bg-gradient-to-br from-pink-400/20 to-red-400/20 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '1s' }}></div>

      <div className="relative z-10 max-w-md mx-auto bg-white/15 backdrop-blur-lg rounded-2xl shadow-2xl border border-white/20 p-8 ring-1 ring-white/10">
        <div className="text-center mb-8">
          <div className="w-12 h-12 bg-gradient-to-br from-purple-400 via-pink-400 to-red-400 rounded-xl flex items-center justify-center mx-auto mb-4 shadow-lg">
            <span className="text-white font-bold">AI</span>
          </div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-white via-purple-200 to-white bg-clip-text text-transparent mb-2">
            Welcome Back
          </h1>
          <p className="text-gray-400">Sign in to continue creating amazing mood boards</p>
        </div>

        <div className="space-y-4">
          {Object.values(availableProviders).map((provider) => {
            const getProviderIcon = (providerName: string) => {
              switch (providerName.toLowerCase()) {
                case 'google':
                  return <SiGoogle className="w-5 h-5" />
                case 'github':
                  return <SiGithub className="w-5 h-5" />
                case 'facebook':
                  return <SiFacebook className="w-5 h-5" />
                case 'twitter':
                case 'x':
                  return <SiX className="w-5 h-5" />
                case 'apple':
                  return <SiApple className="w-5 h-5" />
                case 'discord':
                  return <SiDiscord className="w-5 h-5" />
                default:
                  return <FaLock className="w-5 h-5" />
              }
            }

            return (
              <button
                key={provider.id}
                onClick={() => signIn(provider.id, { callbackUrl: "/dashboard" })}
                className="group relative w-full flex items-center justify-center px-6 py-4 bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 text-white hover:from-purple-700 hover:via-pink-700 hover:to-red-700 rounded-xl font-semibold transition-all duration-300 shadow-xl hover:shadow-purple-500/25 hover:scale-105 border border-white/20 overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <span className="relative z-10 flex items-center space-x-3">
                  {getProviderIcon(provider.name)}
                  <span>Sign in with {provider.name}</span>
                </span>
              </button>
            )
          })}
        </div>

        {/* Trust Signals */}
        <div className="mt-8 pt-6 border-t border-white/10">
          <div className="grid grid-cols-2 gap-4 text-center">
            <div className="flex items-center justify-center space-x-2">
              <div className="flex text-yellow-400">
                {'★'.repeat(5)}
              </div>
              <div>
                <div className="text-sm font-semibold text-white">4.9/5</div>
                <div className="text-xs text-gray-400">Rating</div>
              </div>
            </div>
            <div className="flex items-center justify-center space-x-2">
              <div className="w-6 h-6 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-xs">✓</span>
              </div>
              <div>
                <div className="text-sm font-semibold text-white">1000+</div>
                <div className="text-xs text-gray-400">Designers</div>
              </div>
            </div>
          </div>
        </div>

        {/* Security & Features */}
        <div className="mt-6 space-y-3">
          <div className="flex items-center space-x-3 text-sm text-gray-400">
            <div className="w-5 h-5 bg-gradient-to-br from-green-400 to-blue-400 rounded-full flex items-center justify-center">
              <span className="text-white text-xs">🔒</span>
            </div>
            <span>Secure OAuth authentication</span>
          </div>
          <div className="flex items-center space-x-3 text-sm text-gray-400">
            <div className="w-5 h-5 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full flex items-center justify-center">
              <span className="text-white text-xs">✨</span>
            </div>
            <span>AI-powered mood board creation</span>
          </div>
          <div className="flex items-center space-x-3 text-sm text-gray-400">
            <div className="w-5 h-5 bg-gradient-to-br from-blue-400 to-cyan-400 rounded-full flex items-center justify-center">
              <span className="text-white text-xs">🎨</span>
            </div>
            <span>Unlimited creative inspiration</span>
          </div>
        </div>

        <div className="mt-8 text-center">
          <Link href="/" className="inline-flex items-center space-x-2 text-purple-300 hover:text-purple-200 transition-colors duration-300 group">
            <svg className="w-4 h-4 group-hover:-translate-x-1 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span>Back to Home</span>
          </Link>
        </div>
      </div>
    </div>
  )
}
