import { EventForm } from '@/components/event-form'
import { Button } from '@/components/ui/button'
import { ChevronLeft } from 'lucide-react'
import Link from 'next/link'

export default function CreateEventPage() {
    return (
        <div className="container mx-auto px-6 py-10 max-w-4xl">
            <div className="mb-8">
                <Link href="/organizer/events" className="inline-flex items-center text-sm font-semibold text-slate-500 hover:text-primary mb-4 transition-colors">
                    <ChevronLeft className="w-4 h-4 mr-1" />
                    Back to Events
                </Link>
                <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Create New Event</h1>
                <p className="text-slate-500 mt-1">Fill in the details below to publish your event.</p>
            </div>

            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 md:p-8">
                <EventForm />
            </div>
        </div>
    )
}
