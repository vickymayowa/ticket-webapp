
import { Metadata } from 'next'
import { OrganizerSidebar } from "@/components/organizer-sidebar"

export const metadata: Metadata = {
  title: 'Event Dashboard - EventHub',
  description: 'Manage your events and tickets',
}

export default function OrganizerLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex">
      <main className="py-8 flex">
        <OrganizerSidebar />
        {children}
      </main>
    </div>
  )
}
