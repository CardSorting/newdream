"use client"

import { useSession, signIn } from "next-auth/react"
import UserMenu from "./navigation/UserMenu"

export function AuthButton() {
  const { data: session, status } = useSession()

  if (status === "loading") {
    return <div className="w-8 h-8 bg-gray-200 rounded-full animate-pulse"></div>
  }

  if (session) {
    return <UserMenu />
  }

  return (
    <button
      onClick={() => signIn()}
      className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
    >
      Sign In
    </button>
  )
}
