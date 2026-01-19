import { Event } from '@/lib/types'
import Link from 'next/link'
import { formatDate, formatCurrency } from '@/lib/utils-client'
import Image from 'next/image'

export function EventCard({ event }: { event: Event }) {
  const spotsLeft = event.available_tickets
  const soldPercentage = ((event.total_tickets - event.available_tickets) / event.total_tickets) * 100

  return (
    <Link href={`/events/${event.id}`}>
      <div className="group bg-white rounded-2xl p-3 border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
        {/* Event Image */}
        <div className="relative aspect-[4/3] rounded-xl overflow-hidden mb-4 bg-slate-100">
          {event.image_url ? (
            <Image
              src={event.image_url}
              alt={event.title}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-500"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center bg-secondary/30 text-secondary-foreground">
              <span className="text-4xl mb-2">🎫</span>
            </div>
          )}

          {event.category && (
            <div className="absolute top-3 left-3">
              <span className="px-3 py-1 rounded-full bg-white/95 backdrop-blur-sm text-xs font-bold text-slate-900 shadow-lg">
                {event.category}
              </span>
            </div>
          )}

          {/* Availability badge */}
          <div className="absolute top-3 right-3">
            {spotsLeft === 0 ? (
              <span className="px-3 py-1 rounded-full bg-red-500 text-white text-xs font-bold shadow-lg">Sold Out</span>
            ) : spotsLeft < 10 ? (
              <span className="px-3 py-1 rounded-full bg-orange-500 text-white text-xs font-bold shadow-lg">Only {spotsLeft} left</span>
            ) : null}
          </div>
        </div>

        {/* Event Info */}
        <div className="px-1 pb-2">
          <div className="flex justify-between items-start mb-2">
            <h3 className="font-bold text-lg text-slate-900 group-hover:text-primary transition-colors line-clamp-1 flex-1">
              {event.title}
            </h3>
            <span className="font-bold text-lg text-primary ml-3">
              {event.price > 0 ? formatCurrency(event.price) : 'Free'}
            </span>
          </div>

          <p className="text-slate-500 text-sm mb-4 font-medium flex items-center gap-2">
            <span>📅 {formatDate(event.start_date)}</span>
            <span className="w-1 h-1 rounded-full bg-slate-300"></span>
            <span className="truncate max-w-[120px]">{event.location}</span>
          </p>

          {/* Progress Bar (only if selling fast or partially sold) */}
          {(soldPercentage > 10 && spotsLeft > 0) && (
            <div className="space-y-1.5 mb-4">
              <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-slate-400">
                <span>Tickets Sold</span>
                <span className="text-primary">{soldPercentage.toFixed(0)}%</span>
              </div>
              <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary rounded-full transition-all duration-300"
                  style={{ width: `${soldPercentage}%` }}
                />
              </div>
            </div>
          )}

          <button className="w-full py-2.5 rounded-xl bg-slate-50 text-slate-900 font-bold text-sm group-hover:bg-primary group-hover:text-white transition-all duration-300">
            Get Tickets
          </button>
        </div>
      </div>
    </Link>
  )
}
