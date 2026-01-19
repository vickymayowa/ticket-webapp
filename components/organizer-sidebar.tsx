"use client"

import { useState } from "react"
import { LayoutDashboard, Calendar, Settings, LogOut, Menu, Ticket, BarChart3, QrCode, User, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useAuth } from '@/lib/auth-context'

const navigationItems = [
    {
        label: "Overview",
        icon: LayoutDashboard,
        href: "/organizer",
    },
    {
        label: "Events",
        icon: Calendar,
        href: "/organizer/events",
    },
    {
        label: "Check-in",
        icon: QrCode,
        href: "/organizer/check-in",
    },
    {
        label: "Analytics",
        icon: BarChart3,
        href: "/organizer/sales", // mapping to the sales view
    },
]

const settingsItems = [
    {
        label: "Settings",
        icon: Settings,
        href: "/organizer/settings",
    },
]

interface OrganizerSidebarProps {
    className?: string
}

export function OrganizerSidebar({ className }: OrganizerSidebarProps) {
    const [isOpen, setIsOpen] = useState(true)
    const pathname = usePathname()
    const router = useRouter()
    const { signOut } = useAuth()

    const toggleSidebar = () => {
        setIsOpen(!isOpen)
    }

    const handleLogout = async () => {
        await signOut()
        router.push('/')
    }

    return (
        <>
            {/* Mobile Toggle Button */}
            <Button variant="ghost" size="icon" className="fixed top-20 left-4 z-40 lg:hidden" onClick={toggleSidebar}>
                {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>

            {/* Sidebar */}
            <aside
                className={cn(
                    "fixed left-0 top-20 z-30 h-[calc(100vh-5rem)] bg-white border-r border-slate-100 transition-all duration-300 ease-in-out flex flex-col shadow-sm",
                    isOpen ? "w-64" : "w-0 lg:w-20",
                    "lg:static lg:translate-x-0",
                    isOpen ? "translate-x-0" : "-translate-x-full",
                    className,
                )}
            >
                {/* Navigation Section */}
                <nav className="flex-1 px-3 py-6 space-y-1">
                    <p
                        className={cn(
                            "px-4 text-xs font-bold text-slate-400 uppercase tracking-widest mb-4 transition-opacity duration-300",
                            !isOpen && "lg:hidden",
                        )}
                    >
                        Menu
                    </p>
                    {navigationItems.map((item) => {
                        const Icon = item.icon
                        const isActive = pathname === item.href
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={cn(
                                    "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group relative",
                                    isActive
                                        ? "bg-primary/5 text-primary font-semibold"
                                        : "text-slate-600 hover:bg-slate-50 hover:text-slate-900",
                                )}
                            >
                                <Icon className={cn("w-5 h-5 flex-shrink-0 transition-colors", isActive ? "text-primary" : "text-slate-400 group-hover:text-slate-600")} />
                                <span className={cn("text-sm transition-opacity duration-300", !isOpen && "lg:hidden")}>
                                    {item.label}
                                </span>
                                {isActive && (
                                    <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-primary rounded-r-full" />
                                )}
                            </Link>
                        )
                    })}
                </nav>

                {/* Settings Section */}
                <div className="px-3 py-4 border-t border-slate-100 space-y-1">
                    {settingsItems.map((item) => {
                        const Icon = item.icon
                        const isActive = pathname === item.href
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={cn(
                                    "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group",
                                    isActive
                                        ? "bg-slate-100 text-slate-900"
                                        : "text-slate-600 hover:bg-slate-50 hover:text-slate-900",
                                )}
                            >
                                <Icon className="w-5 h-5 flex-shrink-0 text-slate-400 group-hover:text-slate-600" />
                                <span className={cn("text-sm transition-opacity duration-300", !isOpen && "lg:hidden")}>
                                    {item.label}
                                </span>
                            </Link>
                        )
                    })}

                    {/* Logout Button */}
                    <button
                        onClick={handleLogout}
                        className={cn(
                            "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 text-slate-600 hover:bg-red-50 hover:text-red-600 group",
                        )}
                    >
                        <LogOut className="w-5 h-5 flex-shrink-0 text-slate-400 group-hover:text-red-500" />
                        <span className={cn("text-sm transition-opacity duration-300", !isOpen && "lg:hidden")}>
                            Logout
                        </span>
                    </button>
                </div>
            </aside>

            {/* Overlay for mobile */}
            {isOpen && <div className="fixed inset-0 bg-black/20 z-20 lg:hidden backdrop-blur-sm" onClick={() => setIsOpen(false)} />}
        </>
    )
}
