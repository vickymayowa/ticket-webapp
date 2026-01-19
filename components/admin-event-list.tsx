'use client'

import { useEffect, useState } from 'react'
import { Event } from '@/lib/types'
import { formatDate, formatCurrency } from '@/lib/utils-client'
import { Button } from '@/components/ui/button'
import { AdminEventListSkeleton } from '@/components/admin-event-skeleton'
import { Calendar, MapPin, MoreHorizontal, Trash2, Ticket, X } from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export function AdminEventList() {
  const [events, setEvents] = useState<Event[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null)
  const [showDrawer, setShowDrawer] = useState(false)

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const response = await fetch('/api/events')
        const data = await response.json()
        setEvents(data)
      } catch (error) {
        console.error('Error fetching events:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchEvents()
  }, [])

  const handleEditEvent = (event: Event) => {
    setSelectedEvent(event)
    setShowDrawer(true)
  }

  const handleCloseDrawer = () => {
    setShowDrawer(false)
    setSelectedEvent(null)
  }

  const handleDeleteEvent = async (eventId: string) => {
    if (!confirm('Are you sure you want to delete this event?')) return
    try {
      const res = await fetch('/api/events', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: eventId })
      })
      if (!res.ok) throw new Error('Failed to delete')
      setEvents(prev => prev.filter(e => e.id !== eventId))
    } catch (err) {
      console.error('Delete error:', err)
      alert('Could not delete event')
    }
  }

  if (loading) {
    return <AdminEventListSkeleton />
  }

  return (
    <div className="relative">
      <div className="space-y-4">
        {events.length === 0 ? (
          <div className="bg-white rounded-2xl border border-dashed border-slate-200 p-12 text-center">
            <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4">
              <Calendar className="w-8 h-8 text-slate-400" />
            </div>
            <p className="text-lg text-slate-500 font-medium">No events created yet</p>
            <p className="text-sm text-slate-400">Get started by creating your first event.</p>
          </div>
        ) : (
          <div className="grid gap-4">
            {events.map((event) => (
              <div key={event.id} className="bg-white rounded-xl border border-slate-100 p-5 flex flex-col md:flex-row md:items-center justify-between gap-6 hover:shadow-md transition-all group">
                <div className="flex-1">
                  <h3 className="font-bold text-lg text-slate-900 group-hover:text-primary transition-colors">{event.title}</h3>
                  <div className="flex items-center gap-4 mt-2 text-sm text-slate-500">
                    <span className="flex items-center gap-1.5">
                      <Calendar className="w-4 h-4 text-slate-400" />
                      {formatDate(event.start_date)}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <MapPin className="w-4 h-4 text-slate-400" />
                      {event.location}
                    </span>
                  </div>

                  <div className="mt-4 flex items-center gap-4 max-w-md">
                    <div className="flex-1">
                      <div className="flex justify-between text-xs mb-1.5 font-medium">
                        <span className="text-slate-500">
                          {event.total_tickets - event.available_tickets} / {event.total_tickets} Sold
                        </span>
                        <span className="text-primary">
                          {(((event.total_tickets - event.available_tickets) / event.total_tickets) * 100).toFixed(0)}%
                        </span>
                      </div>
                      <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-primary rounded-full"
                          style={{ width: `${(((event.total_tickets - event.available_tickets) / event.total_tickets) * 100)}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between md:justify-end gap-6 min-w-[200px]">
                  <div className="text-right">
                    <p className="font-bold text-xl text-slate-900">
                      {formatCurrency(event.price)}
                    </p>
                    <p className="text-xs text-slate-500 font-medium">per ticket</p>
                  </div>

                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm" onClick={() => handleEditEvent(event)} className="hidden md:flex">
                      Manage
                    </Button>

                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <MoreHorizontal className="w-4 h-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => handleEditEvent(event)}>
                          <Ticket className="w-4 h-4 mr-2" /> View Details
                        </DropdownMenuItem>
                        <DropdownMenuItem className="text-red-600 focus:text-red-600" onClick={() => handleDeleteEvent(event.id)}>
                          <Trash2 className="w-4 h-4 mr-2" /> Delete Event
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Drawer */}
      <div
        className={`fixed inset-y-0 right-0 w-full max-w-md bg-white shadow-2xl p-6 overflow-y-auto z-50 transform transition-transform duration-300 ease-in-out ${showDrawer ? 'translate-x-0' : 'translate-x-full'}`}
      >
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-slate-900">Event Details</h2>
          <Button size="icon" variant="ghost" onClick={handleCloseDrawer} className="rounded-full hover:bg-slate-100">
            <X className="w-5 h-5" />
          </Button>
        </div>

        {selectedEvent && (
          <div className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-900">Event Title</label>
              <input
                type="text"
                defaultValue={selectedEvent.title}
                className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-900">Location</label>
              <input
                type="text"
                defaultValue={selectedEvent.location}
                className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-900">Start Date</label>
              <input
                type="datetime-local"
                defaultValue={new Date(selectedEvent.start_date).toISOString().slice(0, 16)}
                className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-900">Price</label>
                <input
                  type="number"
                  defaultValue={selectedEvent.price}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-900">Capacity</label>
                <input
                  type="number"
                  defaultValue={selectedEvent.total_tickets}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm"
                />
              </div>
            </div>

            <div className="flex gap-3 pt-6 border-t border-slate-100">
              <Button className="flex-1 bg-primary font-bold h-12 rounded-xl">Save Changes</Button>
              <Button variant="outline" onClick={handleCloseDrawer} className="flex-1 h-12 rounded-xl">Cancel</Button>
            </div>
          </div>
        )}
      </div>

      {/* Drawer backdrop */}
      {showDrawer && (
        <div
          className="fixed inset-0 bg-slate-900/20 backdrop-blur-sm z-40 transition-opacity"
          onClick={handleCloseDrawer}
        />
      )}
    </div>
  )
}
