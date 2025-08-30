"use client"

import { getProviders, signIn } from "next-auth/react"
import { useState, useEffect } from "react"
import Link from "next/link"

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
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
      <div className="max-w-md mx-auto bg-white rounded-lg shadow-lg p-8">
        <h1 className="text-2xl font-bold text-center text-gray-900 mb-6">
          Sign In
        </h1>

        <div className="space-y-4">
          {Object.values(availableProviders).map((provider) => (
            <button
              key={provider.id}
              onClick={() => signIn(provider.id, { callbackUrl: "/dashboard" })}
              className="w-full flex items-center justify-center px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <span className="ml-2">Sign in with {provider.name}</span>
            </button>
          ))}
        </div>

        <div className="mt-6 text-center">
          <Link href="/" className="text-blue-600 hover:text-blue-800">
            ← Back to Home
          </Link>
        </div>
      </div>
    </div>
  )
}
