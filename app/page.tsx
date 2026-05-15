'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'

// Helper function to get a specific cookie by name
function getCookie(name: string): string | undefined {
  if (typeof document === 'undefined') return undefined
  const value = `; ${document.cookie}`
  const parts = value.split(`; ${name}=`)
  if (parts.length === 2) return parts.pop()?.split(';').shift()
}

export default function Home() {
  const router = useRouter()

  useEffect(() => {
    // 1. Read token or role cookie from the browser
    // You can name this cookie whatever your auth system uses (e.g., 'token' or 'userRole')
    const token = getCookie('token')
    const userRole = getCookie('role') // Replace 'role' with your actual cookie name if different

    // 2. If no token exists, redirect to login page immediately
    if (!token) {
      router.replace('/login')
      return
    }

    // 3. If token exists, redirect based on user role
    if (userRole === 'SuperAdmin') {
      router.replace('/super-admin')
    } else if (userRole === 'SchoolAdmin') {
      router.replace('/school-admin')
    } else if (userRole === 'Teacher') {
      router.replace('/teacher')
    } else if (userRole === 'Student') {
      router.replace('/student')
    } else {
      // Fallback route for standard/other users
      router.replace('/dashboard')
    }
  }, [router])

  // While redirecting, show a simple loading state
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black min-h-screen">
      <main className="flex flex-col items-center gap-4 text-center">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-zinc-950 dark:border-zinc-50" />
        <h1 className="text-xl font-medium tracking-tight text-black dark:text-zinc-50">
          Redirecting to your workspace...
        </h1>
      </main>
    </div>
  )
}