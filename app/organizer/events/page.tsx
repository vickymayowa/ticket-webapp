'use client'

import { useState } from 'react'
import { Plus, Search, Calendar, MapPin, MoreHorizontal, Edit, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import Link from 'next/link'
import { AdminEventList } from '@/components/admin-event-list'

export default function EventsPage() {
    return (
        <div className="container mx-auto px-6 py-10 max-w-7xl">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Events</h1>
                    <p className="text-slate-500">Manage your events, edit details, and track performance.</p>
                </div>

                <div className="flex items-center gap-3">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <Input placeholder="Search events..." className="pl-10 w-full md:w-64" />
                    </div>
                    <Link href="/organizer/events/new">
                        <Button className="bg-primary text-white font-bold shadow-lg shadow-primary/20 hover:bg-primary/90">
                            <Plus className="w-5 h-5 mr-2" />
                            Create Event
                        </Button>
                    </Link>
                </div>
            </div>

            <AdminEventList />
        </div>
    )
}
