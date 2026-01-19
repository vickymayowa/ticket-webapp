import { getSupabaseServerClient } from '@/lib/supabase-server'
import { EventCard } from '@/components/event-card'
import { Header } from '@/components/header'
import { type Event } from '@/lib/types'
import Link from 'next/link'
import Image from 'next/image'

export default async function HomePage() {
  const supabase = await getSupabaseServerClient()

  const { data: events } = await supabase
    .from('events')
    .select('*')
    .gt('available_tickets', 0)
    .order('start_date', { ascending: true })
    .limit(12)

  return (
    <>
      <Header />
      <main className="bg-white">
        {/* Hero Section */}
        <section className="relative pt-20 pb-20 md:pt-32 md:pb-32 overflow-hidden">
          <div className="absolute top-0 right-0 -z-10 opacity-10">
            <svg viewBox="0 0 1000 1000" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-[800px] h-[800px] text-primary">
               <circle cx="500" cy="500" r="500" fill="currentColor"/>
            </svg>
          </div>
          
          <div className="container-tight">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-8 text-center lg:text-left">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary text-secondary-foreground text-sm font-medium">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                  </span>
                  The #1 Event Platform
                </div>
                
                <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-slate-900 leading-[1.1]">
                  Events made <span className="text-primary">easy</span> for everyone.
                </h1>
                
                <p className="text-xl text-slate-500 max-w-lg mx-auto lg:mx-0 leading-relaxed">
                  The simplest way to sell tickets, manage attendees, and get paid. 
                  Join thousands of creators hosting unforgettable experiences.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                  <Link href="/auth/signup">
                    <button className="w-full sm:w-auto px-8 py-4 bg-primary text-white rounded-xl font-bold hover:bg-primary/90 hover:scale-105 transition-all shadow-xl shadow-primary/20 text-lg">
                      Create an Event
                    </button>
                  </Link>
                  <Link href="#events">
                    <button className="w-full sm:w-auto px-8 py-4 bg-white border-2 border-slate-100 text-slate-700 rounded-xl font-bold hover:bg-slate-50 hover:border-slate-200 transition-all text-lg">
                      Discover Events
                    </button>
                  </Link>
                </div>

                <div className="pt-8 flex items-center justify-center lg:justify-start gap-8 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
                  {/* Placeholder logos for "Trusted by" */}
                  <div className="text-xl font-bold text-slate-400">Spotify</div>
                  <div className="text-xl font-bold text-slate-400">Uber</div>
                  <div className="text-xl font-bold text-slate-400">TechCrunch</div>
                </div>
              </div>

              <div className="relative h-[600px] hidden lg:block">
                <div className="absolute inset-0 bg-gradient-to-tr from-primary/5 to-transparent rounded-full blur-3xl transform translate-x-10 translate-y-10"></div>
                <div className="relative h-full w-full flex items-center justify-center animate-float">
                  <Image
                    src="/hero-mobile.png"
                    alt="Mobile Ticketing Experience"
                    width={500}
                    height={800}
                    className="object-contain drop-shadow-2xl hover:scale-105 transition-transform duration-500"
                    priority
                  />
                  
                  {/* Floating Elements */}
                  <div className="absolute -left-8 top-1/4 bg-white p-4 rounded-2xl shadow-xl flex items-center gap-3 animate-bounce-slow">
                    <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-600 text-xl font-bold">₦</div>
                    <div>
                      <p className="text-xs text-slate-500 font-bold uppercase">Revenue</p>
                      <p className="text-lg font-bold text-slate-900">+₦450.00</p>
                    </div>
                  </div>
                  
                  <div className="absolute -right-8 bottom-1/4 bg-white p-4 rounded-2xl shadow-xl flex items-center gap-3 animate-bounce-slow delay-700">
                    <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center text-purple-600 text-xl font-bold">🎟️</div>
                    <div>
                      <p className="text-xs text-slate-500 font-bold uppercase">Sold</p>
                      <p className="text-lg font-bold text-slate-900">120/150</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-24 bg-slate-50">
          <div className="container-tight">
            <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
              <h2 className="text-4xl font-bold text-slate-900">Everything you need to host</h2>
              <p className="text-lg text-slate-500">We provide all the tools to make your event a success, from ticketing to check-ins.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  icon: "🎫",
                  title: "Smart Ticketing",
                  desc: "Create multiple ticket types, set limits, and manage guest lists effortlessly.",
                  color: "bg-blue-50 text-blue-600"
                },
                {
                  icon: "💳",
                  title: "Secure Payments",
                  desc: "Accept payments from anywhere in the world. Instant payouts to your bank.",
                  color: "bg-green-50 text-green-600"
                },
                {
                  icon: "📊",
                  title: "Real-time Analytics",
                  desc: "Track sales, monitor traffic, and understand your audience with detailed insights.",
                  color: "bg-purple-50 text-purple-600"
                }
              ].map((feature, i) => (
                <div key={i} className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-slate-100">
                  <div className={`w-14 h-14 ${feature.color} rounded-2xl flex items-center justify-center text-2xl mb-6`}>
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h3>
                  <p className="text-slate-500 leading-relaxed">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Events */}
        <section id="events" className="py-24">
          <div className="container-tight">
            <div className="flex items-end justify-between mb-12">
              <div>
                <span className="text-primary font-bold tracking-wider uppercase text-sm mb-2 block">Discovery</span>
                <h2 className="text-4xl font-bold text-slate-900">Upcoming Events</h2>
              </div>
              <Link href="/events" className="hidden md:flex items-center gap-2 text-primary font-bold hover:gap-3 transition-all">
                View All Events <span>→</span>
              </Link>
            </div>

            {events && events.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {events.map((event: Event) => (
                  <EventCard key={event.id} event={event} />
                ))}
              </div>
            ) : (
              <div className="bg-slate-50 border-2 border-dashed border-slate-200 rounded-3xl p-16 text-center">
                <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center text-4xl mx-auto mb-6">📅</div>
                <h3 className="text-2xl font-bold text-slate-900 mb-2">No events found</h3>
                <p className="text-slate-500">Check back later or create your own event!</p>
              </div>
            )}
            
            <div className="mt-12 text-center md:hidden">
              <Link href="/events" className="inline-block px-6 py-3 bg-slate-100 text-slate-900 rounded-lg font-bold">
                View All Events
              </Link>
            </div>
          </div>
        </section>

        {/* CTA Footer */}
        <section className="py-24 bg-slate-900 text-white relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('/pattern.svg')] opacity-5"></div>
          <div className="container-tight relative z-10 text-center space-y-8">
            <h2 className="text-4xl md:text-5xl font-bold max-w-3xl mx-auto leading-tight">
              Ready to create your next experience?
            </h2>
            <p className="text-xl text-slate-400 max-w-2xl mx-auto">
              Join the fastest growing event platform. It's free to get started.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
              <Link href="/auth/signup">
                <button className="px-10 py-5 bg-primary hover:bg-primary/90 text-white rounded-xl font-bold text-lg transition-all hover:scale-105 shadow-xl shadow-primary/25">
                  Get Started for Free
                </button>
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  )
}
