import Link from 'next/link'
import { CalendarDays } from 'lucide-react'

export default function AuthLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <div className="min-h-screen grid lg:grid-cols-2">
            {/* Left Side - Branding & Visuals */}
            <div className="hidden lg:flex relative flex-col justify-between bg-zinc-900 p-12 text-white overflow-hidden">
                {/* Background Pattern */}
                <div className="absolute inset-0 z-0 opacity-20">
                    <div className="absolute top-0 -left-1/4 w-full h-full bg-gradient-to-br from-primary via-purple-500 to-transparent blur-3xl rounded-full" />
                    <div className="absolute bottom-0 -right-1/4 w-full h-full bg-gradient-to-tl from-teal-500 via-blue-500 to-transparent blur-3xl rounded-full" />
                </div>

                <div className="relative z-10 flex items-center gap-2">
                    <div className="w-10 h-10 rounded-xl bg-white/10 backdrop-blur flex items-center justify-center">
                        <CalendarDays className="w-6 h-6 text-white" />
                    </div>
                    <span className="text-xl font-bold tracking-tight">EventHub</span>
                </div>

                <div className="relative z-10 max-w-lg">
                    <blockquote className="space-y-4">
                        <p className="text-2xl font-medium leading-relaxed">
                            &ldquo;EventHub has completely transformed how we manage our concerts. The ticketing analytics and check-in tools are world-class.&rdquo;
                        </p>
                        <footer className="text-sm text-zinc-400">
                            <cite className="font-semibold text-white not-italic">Alex Rivera</cite>
                            <span className="mx-2">·</span>
                            <span>Event Director at SoundWave</span>
                        </footer>
                    </blockquote>
                </div>

                <div className="relative z-10 text-sm text-zinc-500">
                    &copy; {new Date().getFullYear()} EventHub Inc.
                </div>
            </div>

            {/* Right Side - Form Content */}
            <div className="flex flex-col justify-center items-center p-6 md:p-12 relative bg-white">
                <div className="absolute top-6 right-6 md:top-12 md:right-12">
                    <Link href="/" className="text-sm font-semibold text-slate-600 hover:text-primary transition-colors">
                        Back to website
                    </Link>
                </div>
                <div className="w-full max-w-md space-y-6">
                    {children}
                </div>
            </div>
        </div>
    )
}
