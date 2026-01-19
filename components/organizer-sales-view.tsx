'use client'

import { useEffect, useState } from 'react'
import { Card } from '@/components/ui/card'
import { TrendingUp, Ticket, DollarSign, ArrowUpRight } from 'lucide-react'
import { formatCurrency } from '@/lib/utils-client'

interface EventSales {
    event_id: string
    event_title: string
    event_date: string
    ticket_price: number | null
    total_capacity: number
    tickets_sold: number
    tickets_remaining: number
    total_revenue: number | null
    tickets: any[]
}

export function OrganizerSalesView() {
    const [sales, setSales] = useState<EventSales[]>([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const fetchSales = async () => {
            try {
                const response = await fetch('/api/organizer/sales')
                const data = await response.json()

                // Convert numeric-like strings into real numbers
                const cleaned = data.map((item: any) => ({
                    ...item,
                    ticket_price: Number(item.ticket_price ?? 0),
                    total_capacity: Number(item.total_capacity ?? 0),
                    tickets_sold: Number(item.tickets_sold ?? 0),
                    tickets_remaining: Number(item.tickets_remaining ?? 0),
                    total_revenue: Number(item.total_revenue ?? 0),
                }))
                setSales(cleaned)
            } catch (error) {
                console.error('Error fetching sales:', error)
            } finally {
                setLoading(false)
            }
        }

        fetchSales()
    }, [])


    if (loading) {
        return (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-pulse">
                {[1, 2, 3].map((i) => (
                    <div key={i} className="h-32 bg-slate-100 rounded-2xl"></div>
                ))}
            </div>
        )
    }

    const totalRevenue = sales.reduce((sum, event) => sum + (event.total_revenue ?? 0), 0)
    const totalTicketsSold = sales.reduce((sum, event) => sum + event.tickets_sold, 0)

    return (
        <div className="space-y-8">
            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
                    <div className="flex items-center justify-between mb-4">
                        <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                            <DollarSign className="w-5 h-5" />
                        </div>
                        <span className="text-xs font-bold text-green-600 bg-green-50 px-2 py-1 rounded-full flex items-center gap-1">
                            <ArrowUpRight className="w-3 h-3" /> +12%
                        </span>
                    </div>
                    <div>
                        <p className="text-sm font-medium text-slate-500">Total Revenue</p>
                        <p className="text-3xl font-bold text-slate-900 mt-1">
                            {formatCurrency(totalRevenue)}
                        </p>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
                    <div className="flex items-center justify-between mb-4">
                        <div className="w-10 h-10 bg-blue-50 rounded-full flex items-center justify-center text-blue-600">
                            <Ticket className="w-5 h-5" />
                        </div>
                    </div>
                    <div>
                        <p className="text-sm font-medium text-slate-500">Tickets Sold</p>
                        <p className="text-3xl font-bold text-slate-900 mt-1">
                            {totalTicketsSold.toLocaleString()}
                        </p>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
                    <div className="flex items-center justify-between mb-4">
                        <div className="w-10 h-10 bg-purple-50 rounded-full flex items-center justify-center text-purple-600">
                            <TrendingUp className="w-5 h-5" />
                        </div>
                    </div>
                    <div>
                        <p className="text-sm font-medium text-slate-500">Active Events</p>
                        <p className="text-3xl font-bold text-slate-900 mt-1">
                            {sales.length}
                        </p>
                    </div>
                </div>
            </div>

            {/* Event Sales Details */}
            <div className="space-y-4">
                <h3 className="text-xl font-bold text-slate-900">
                    Live Performance
                </h3>

                {sales.length === 0 ? (
                    <div className="bg-white p-12 text-center rounded-2xl border border-dashed border-slate-200">
                        <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4">
                            <TrendingUp className="w-8 h-8 text-slate-400" />
                        </div>
                        <h4 className="text-lg font-bold text-slate-900 mb-1">No Sales Data Yet</h4>
                        <p className="text-slate-500">Create events and start selling tickets to see your sales data here.</p>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {sales.map((event) => {
                            const soldPercentage = event.total_capacity > 0
                                ? (event.tickets_sold / event.total_capacity) * 100
                                : 0

                            return (
                                <div key={event.event_id} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all">
                                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                                        <div>
                                            <h4 className="text-lg font-bold text-slate-900">
                                                {event.event_title}
                                            </h4>
                                            <p className="text-sm text-slate-500 font-medium mt-1">
                                                {new Date(event.event_date).toLocaleDateString(undefined, {
                                                    weekday: 'short', year: 'numeric', month: 'short', day: 'numeric'
                                                })}
                                            </p>
                                        </div>
                                        <div className="text-left md:text-right bg-slate-50 px-4 py-2 rounded-xl">
                                            <p className="text-sm text-slate-500 font-medium">Revenue</p>
                                            <p className="text-xl font-bold text-primary">
                                                {formatCurrency(event.total_revenue ?? 0)}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                                        <div>
                                            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Sold</p>
                                            <p className="text-lg font-bold text-slate-900">{event.tickets_sold}</p>
                                        </div>
                                        <div>
                                            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Remaining</p>
                                            <p className="text-lg font-bold text-slate-900">{event.tickets_remaining}</p>
                                        </div>
                                        <div>
                                            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Capacity</p>
                                            <p className="text-lg font-bold text-slate-900">{event.total_capacity}</p>
                                        </div>
                                        <div>
                                            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Price</p>
                                            <p className="text-lg font-bold text-slate-900">{formatCurrency(event.ticket_price ?? 0)}</p>
                                        </div>
                                    </div>

                                    <div>
                                        <div className="flex items-center justify-between mb-2">
                                            <p className="text-xs font-bold text-slate-500 uppercase">Sales Goal</p>
                                            <p className="text-sm font-bold text-primary">{soldPercentage.toFixed(0)}%</p>
                                        </div>
                                        <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                                            <div
                                                className="bg-primary h-full rounded-full transition-all duration-500"
                                                style={{ width: `${soldPercentage}%` }}
                                            />
                                        </div>
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                )}
            </div>
        </div>
    )
}
