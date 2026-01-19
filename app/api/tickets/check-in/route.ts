import { createRouteHandlerClient } from '@supabase/auth-helpers-nextjs'
import { cookies } from 'next/headers'
import { NextResponse } from 'next/server'

export async function POST(request: Request) {
    const supabase = createRouteHandlerClient({ cookies })
    const { ticketCode } = await request.json()

    if (!ticketCode) {
        return NextResponse.json({ error: 'Ticket code is required' }, { status: 400 })
    }

    // 1. Fetch the ticket
    const { data: ticket, error: fetchError } = await supabase
        .from('tickets')
        .select('*, events(title, start_date)')
        .or(`ticket_number.eq.${ticketCode},id.eq.${ticketCode}`) // Allow searching by ID or Ticket Number
        .single()

    if (fetchError || !ticket) {
        return NextResponse.json({ error: 'Ticket not found' }, { status: 404 })
    }

    // 2. Check if already checked in
    if (ticket.status === 'redeemed') {
        return NextResponse.json({
            error: 'Ticket already used',
            ticket: {
                ...ticket,
                event_title: ticket.events?.title
            }
        }, { status: 400 })
    }

    // 3. Update status to redeemed
    const { data: updatedTicket, error: updateError } = await supabase
        .from('tickets')
        .update({ status: 'redeemed', updated_at: new Date().toISOString() })
        .eq('id', ticket.id)
        .select()
        .single()

    if (updateError) {
        return NextResponse.json({ error: 'Failed to check in ticket' }, { status: 500 })
    }

    return NextResponse.json({
        success: true,
        ticket: {
            ...updatedTicket,
            event_title: ticket.events?.title,
            event_date: ticket.events?.start_date
        }
    })
}
