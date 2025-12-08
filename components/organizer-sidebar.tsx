"use client"

import { useState } from "react"
import { BarChart3, Calendar, Cog, LogOut, Menu, Ticket, TrendingUp, User, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const navigationItems = [
    {
        label: "Dashboard",
        icon: TrendingUp,
        href: "/organizer/dashboard",
    },
    {
        label: "Events",
        icon: Calendar,
        href: "/organizer/events",
    },
    {
        label: "Tickets",
        icon: Ticket,
        href: "/organizer/tickets",
    },
    {
        label: "Analytics",
        icon: BarChart3,
        href: "/organizer/analytics",
    },
]

const settingsItems = [
    {
        label: "Settings",
        icon: Cog,
        href: "/organizer/settings",
    },
    {
        label: "Profile",
        icon: User,
        href: "/organizer/profile",
    },
]

interface OrganizerSidebarProps {
    className?: string
    onNavigate?: (href: string) => void
}

export function OrganizerSidebar({ className, onNavigate }: OrganizerSidebarProps) {
    const [isOpen, setIsOpen] = useState(true)
    const [activeItem, setActiveItem] = useState("dashboard")

    const handleNavigate = (href: string, id: string) => {
        setActiveItem(id)
        onNavigate?.(href)
    }

    const toggleSidebar = () => {
        setIsOpen(!isOpen)
    }

    return (
        <>
            {/* Mobile Toggle Button */}
            <Button variant="ghost" size="icon" className="fixed top-4 left-4 z-50 lg:hidden" onClick={toggleSidebar}>
                {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>

            {/* Sidebar */}
            <aside
                className={cn(
                    "fixed left-0 top-0 z-40 h-screen bg-sidebar text-sidebar-foreground border-r border-sidebar-border transition-all duration-300 ease-in-out flex flex-col",
                    isOpen ? "w-64" : "w-0 lg:w-20",
                    "lg:static lg:translate-x-0",
                    isOpen ? "translate-x-0" : "-translate-x-full",
                    className,
                )}
            >
                {/* Logo Section */}
                <div className="flex items-center justify-center h-20 border-b border-sidebar-border px-4">
                    <div className="flex items-center gap-3 w-full">
                        <div className="w-10 h-10 rounded-lg bg-sidebar-primary flex items-center justify-center flex-shrink-0">
                            <Ticket className="w-6 h-6 text-sidebar-primary-foreground" />
                        </div>
                        <div className={cn("transition-opacity duration-300", !isOpen && "lg:hidden")}>
                            <p className="font-bold text-sm text-sidebar-foreground">Ticketing</p>
                        </div>
                    </div>
                </div>

                {/* Navigation Section */}
                <nav className="flex-1 px-4 py-6 space-y-2">
                    <p
                        className={cn(
                            "text-xs font-semibold text-sidebar-foreground/60 uppercase tracking-wide mb-4 transition-opacity duration-300",
                            !isOpen && "lg:hidden",
                        )}
                    >
                        Main Menu
                    </p>
                    {navigationItems.map((item) => {
                        const Icon = item.icon
                        const isActive = activeItem === item.label.toLowerCase().replace(" ", "-")
                        return (
                            <button
                                key={item.label}
                                onClick={() => handleNavigate(item.href, item.label.toLowerCase().replace(" ", "-"))}
                                className={cn(
                                    "w-full flex items-center gap-3 px-3 py-3 rounded-lg transition-all duration-200 group",
                                    isActive
                                        ? "bg-sidebar-primary text-sidebar-primary-foreground"
                                        : "text-sidebar-foreground hover:bg-sidebar-accent/20",
                                )}
                            >
                                <Icon className="w-5 h-5 flex-shrink-0" />
                                <span className={cn("text-sm font-medium transition-opacity duration-300", !isOpen && "lg:hidden")}>
                                    {item.label}
                                </span>
                            </button>
                        )
                    })}
                </nav>

                {/* Settings Section */}
                <div className="px-4 py-4 border-t border-sidebar-border space-y-2">
                    <p
                        className={cn(
                            "text-xs font-semibold text-sidebar-foreground/60 uppercase tracking-wide mb-4 transition-opacity duration-300",
                            !isOpen && "lg:hidden",
                        )}
                    >
                        Account
                    </p>
                    {settingsItems.map((item) => {
                        const Icon = item.icon
                        const isActive = activeItem === item.label.toLowerCase()
                        return (
                            <button
                                key={item.label}
                                onClick={() => handleNavigate(item.href, item.label.toLowerCase())}
                                className={cn(
                                    "w-full flex items-center gap-3 px-3 py-3 rounded-lg transition-all duration-200",
                                    isActive
                                        ? "bg-sidebar-primary text-sidebar-primary-foreground"
                                        : "text-sidebar-foreground hover:bg-sidebar-accent/20",
                                )}
                            >
                                <Icon className="w-5 h-5 flex-shrink-0" />
                                <span className={cn("text-sm font-medium transition-opacity duration-300", !isOpen && "lg:hidden")}>
                                    {item.label}
                                </span>
                            </button>
                        )
                    })}

                    {/* Logout Button */}
                    <button
                        className={cn(
                            "w-full flex items-center gap-3 px-3 py-3 rounded-lg transition-all duration-200 text-sidebar-foreground hover:bg-destructive/10 hover:text-destructive",
                        )}
                    >
                        <LogOut className="w-5 h-5 flex-shrink-0" />
                        <span className={cn("text-sm font-medium transition-opacity duration-300", !isOpen && "lg:hidden")}>
                            Logout
                        </span>
                    </button>
                </div>
            </aside>

            {/* Overlay for mobile */}
            {isOpen && <div className="fixed inset-0 bg-black/50 z-30 lg:hidden" onClick={() => setIsOpen(false)} />}
        </>
    )
}
