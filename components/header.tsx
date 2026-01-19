'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/lib/auth-context'
import { LogOut, TicketIcon, Briefcase, User, CalendarDays } from 'lucide-react'

export function Header() {
  const { user, loading, signOut } = useAuth()

  const handleLogout = async () => {
    try {
      await signOut()
    } catch (error) {
      console.log(error)
    }
  }

  //  Show skeleton loader while fetching user data
  if (loading) {
    return (
      <header className="bg-white border-b border-slate-100 sticky top-0 z-50 h-20">
        <div className="container-tight h-full flex justify-between items-center">
          {/* Left skeleton */}
          <div className="animate-pulse flex items-center gap-3">
            <div className="w-10 h-10 bg-slate-100 rounded-xl"></div>
            <div className="flex flex-col gap-1">
              <div className="w-24 h-4 bg-slate-100 rounded"></div>
            </div>
          </div>

          {/* Right buttons skeleton */}
          <div className="flex items-center gap-4">
            <div className="w-20 h-10 bg-slate-100 rounded-xl animate-pulse"></div>
            <div className="w-20 h-10 bg-slate-100 rounded-xl animate-pulse"></div>
          </div>
        </div>
      </header>
    )
  }

  return (
    <header className="bg-white/90 backdrop-blur-xl border-b border-slate-100 sticky top-0 z-50 h-20 transition-all">
      <div className="container-tight h-full flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-primary to-purple-600 flex items-center justify-center text-white shadow-lg shadow-primary/20 group-hover:shadow-primary/40 transition-all duration-300 group-hover:scale-105">
            <CalendarDays className="w-5 h-5" />
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-bold text-slate-900 tracking-tight leading-none group-hover:text-primary transition-colors">
              EventHub
            </span>
          </div>
        </Link>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          <Link href="/events" className="text-sm font-semibold text-slate-600 hover:text-primary transition-colors">
            Discover
          </Link>
          <Link href="/pricing" className="text-sm font-semibold text-slate-600 hover:text-primary transition-colors">
            Pricing
          </Link>

          {user && (
            <>
              <Link
                href="/my-tickets"
                className="text-sm font-semibold text-slate-600 hover:text-primary transition-colors flex items-center gap-2"
              >
                My Tickets
              </Link>

              {(user.role === 'organizer' || user.role === 'admin') && (
                <Link
                  href="/organizer"
                  className="text-sm font-semibold text-slate-600 hover:text-primary transition-colors flex items-center gap-2"
                >
                  Dashboard
                </Link>
              )}
            </>
          )}
        </nav>

        {/* Right section */}
        <div className="flex items-center gap-4">
          {user ? (
            <div className="flex items-center gap-3">
              {/* User preview */}
              <div className="hidden md:flex items-center gap-3 pl-4 border-l border-slate-100">
                <div className="flex flex-col items-end">
                  <span className="text-sm font-bold text-slate-900 leading-tight">{user.first_name || 'User'}</span>
                  <span className="text-[10px] uppercase font-bold text-primary tracking-wider">{user.role}</span>
                </div>
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-sm font-bold text-primary ring-2 ring-white shadow-sm">
                  {user.first_name?.[0] || user.email[0].toUpperCase()}
                </div>
              </div>

              {/* Logout */}
              <button
                onClick={handleLogout}
                className="flex items-center justify-center w-10 h-10 rounded-full text-slate-400 hover:text-red-500 hover:bg-red-50 transition-all"
                title="Sign Out"
              >
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          ) : (
            <>
              <Link href="/auth/login">
                <Button variant="ghost" className="font-bold text-slate-600 hover:text-slate-900 hover:bg-slate-50">
                  Log In
                </Button>
              </Link>
              <Link href="/auth/signup">
                <Button className="font-bold bg-primary hover:bg-primary/90 text-white shadow-lg shadow-primary/20 rounded-xl px-6">
                  Get Started
                </Button>
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  )
}
