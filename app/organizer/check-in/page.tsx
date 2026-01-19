'use client'

import { useState } from 'react'
import { QrCode, Search, CheckCircle2, XCircle, RefreshCcw } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card } from '@/components/ui/card'
import { formatDate } from '@/lib/utils-client'

export default function CheckInPage() {
    const [ticketCode, setTicketCode] = useState('')
    const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error' | 'already_used'>('idle')
    const [ticketData, setTicketData] = useState<any>(null)
    const [errorMsg, setErrorMsg] = useState('')

    const handleCheckIn = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!ticketCode) return

        setStatus('loading')
        setTicketData(null)
        setErrorMsg('')

        try {
            const res = await fetch('/api/tickets/check-in', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ ticketCode }),
            })

            const data = await res.json()

            if (res.ok) {
                setStatus('success')
                setTicketData(data.ticket)
            } else {
                if (data.error === 'Ticket already used') {
                    setStatus('already_used')
                    setTicketData(data.ticket)
                } else {
                    setStatus('error')
                    setErrorMsg(data.error || 'Check-in failed')
                }
            }
        } catch (err) {
            console.error(err)
            setStatus('error')
            setErrorMsg('Network error. Please try again.')
        }
    }

    const reset = () => {
        setTicketCode('')
        setStatus('idle')
        setTicketData(null)
        setErrorMsg('')
    }

    return (
        <div className="container mx-auto px-4 py-8 max-w-2xl">
            <div className="mb-8 text-center">
                <h1 className="text-3xl font-bold text-slate-900 mb-2">Event Check-in</h1>
                <p className="text-slate-500">Enter ticket ID or scan QR code to validate entry.</p>
            </div>

            <Card className="p-6 md:p-8 bg-white shadow-lg border-slate-100 mb-8">
                <form onSubmit={handleCheckIn} className="relative">
                    <div className="flex gap-3">
                        <div className="relative flex-1">
                            <QrCode className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                            <Input
                                placeholder="Enter Ticket ID / Number"
                                className="pl-10 h-12 text-lg"
                                value={ticketCode}
                                onChange={(e) => setTicketCode(e.target.value)}
                                autoFocus
                            />
                        </div>
                        <Button
                            type="submit"
                            className="h-12 px-6 bg-primary hover:bg-primary/90 text-white font-bold"
                            disabled={status === 'loading' || !ticketCode}
                        >
                            {status === 'loading' ? 'Checking...' : 'Check In'}
                        </Button>
                    </div>
                </form>
            </Card>

            {/* Results View */}
            {status !== 'idle' && (
                <div className="animate-in fade-in slide-in-from-bottom-4 duration-300">

                    {/* Success State */}
                    {status === 'success' && (
                        <Card className="p-8 border-l-8 border-l-green-500 bg-green-50/50 shadow-md">
                            <div className="flex flex-col items-center text-center space-y-4">
                                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">
                                    <CheckCircle2 className="w-10 h-10 text-green-600" />
                                </div>
                                <div>
                                    <h2 className="text-2xl font-bold text-green-700">Valid Ticket!</h2>
                                    <p className="text-green-600 font-medium">Check-in Successful</p>
                                </div>

                                <div className="bg-white p-6 rounded-xl border border-green-100 w-full mt-4 space-y-3">
                                    <div className="grid grid-cols-2 gap-4 text-left">
                                        <div>
                                            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Event</span>
                                            <p className="font-bold text-slate-900">{ticketData?.event_title}</p>
                                        </div>
                                        <div>
                                            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Date</span>
                                            <p className="font-bold text-slate-900">{formatDate(ticketData?.event_date)}</p>
                                        </div>
                                        <div>
                                            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Ticket Holder</span>
                                            <p className="font-bold text-slate-900">User ID: {ticketData?.user_id.slice(0, 8)}...</p>
                                        </div>
                                        <div>
                                            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Type</span>
                                            <p className="font-bold text-slate-900 capitalize">Standard Entry</p>
                                        </div>
                                    </div>
                                </div>

                                <Button onClick={reset} variant="outline" className="mt-4 gap-2">
                                    <RefreshCcw className="w-4 h-4" />
                                    Check Next Guest
                                </Button>
                            </div>
                        </Card>
                    )}

                    {/* Already Used State */}
                    {status === 'already_used' && (
                        <Card className="p-8 border-l-8 border-l-orange-500 bg-orange-50/50 shadow-md">
                            <div className="flex flex-col items-center text-center space-y-4">
                                <div className="w-20 h-20 bg-orange-100 rounded-full flex items-center justify-center">
                                    <XCircle className="w-10 h-10 text-orange-600" />
                                </div>
                                <div>
                                    <h2 className="text-2xl font-bold text-orange-700">Ticket Already Used</h2>
                                    <p className="text-orange-600 font-medium">This ticket has already been checked in.</p>
                                </div>

                                <div className="bg-white p-6 rounded-xl border border-orange-100 w-full mt-4">
                                    <p className="text-slate-500 text-sm">Event: <span className="font-bold text-slate-900">{ticketData?.event_title}</span></p>
                                    {ticketData?.updated_at && (
                                        <p className="text-slate-500 text-sm mt-1">Checked in at: <span className="font-bold text-slate-900">{new Date(ticketData.updated_at).toLocaleString()}</span></p>
                                    )}
                                </div>

                                <Button onClick={reset} variant="outline" className="mt-4 border-orange-200 text-orange-700 hover:bg-orange-100">
                                    Scan Another
                                </Button>
                            </div>
                        </Card>
                    )}

                    {/* Error State */}
                    {status === 'error' && (
                        <Card className="p-8 border-l-8 border-l-red-500 bg-red-50/50 shadow-md">
                            <div className="flex flex-col items-center text-center space-y-4">
                                <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center">
                                    <XCircle className="w-10 h-10 text-red-600" />
                                </div>
                                <div>
                                    <h2 className="text-2xl font-bold text-red-700">Invalid Ticket</h2>
                                    <p className="text-red-600 font-medium">{errorMsg}</p>
                                </div>

                                <Button onClick={reset} variant="outline" className="mt-4 border-red-200 text-red-700 hover:bg-red-100">
                                    Try Again
                                </Button>
                            </div>
                        </Card>
                    )}

                </div>
            )}
        </div>
    )
}
