import Navbar from './components/Navbar'
import Footer from './components/Footer'
import EventCard from './components/EventCard'
import { upcomingEvents } from '../lib/data'

export const revalidate = 60

const TRAINING_CALENDAR_URL =
  'https://calendar.google.com/calendar/u/0/embed?src=training.kwrp@gmail.com&ctz=America/New_York'

const fallbackEvents = [
  {
    title: 'Market Center Orientation',
    date: 'Monthly · Woodstock',
    location: 'Keller Williams Realty Partners',
    category: 'Onboarding',
    rsvp: '/contact',
  },
  {
    title: 'From Chaos to Command w/ Wesley Manning',
    date: 'Weekly Tech Class',
    location: 'Zoom & Woodstock',
    category: 'KW Command',
    rsvp: '/calendar',
  },
  {
    title: 'Fierce Conversations: Mastering Conversations That Matter',
    date: 'Upcoming Workshop',
    location: 'Keller Williams Realty Partners',
    category: 'Training',
    rsvp: '/calendar',
  },
  {
    title: 'Begin Your Career in Real Estate at KWRP!',
    date: 'Career Night',
    location: 'Woodstock Office',
    category: 'Career Night',
    rsvp: '/contact',
  },
  {
    title: "The Buyer's Brokerage Agreement Unveiled",
    date: 'Compliance Workshop',
    location: 'Keller Williams Realty Partners',
    category: 'Compliance',
    rsvp: '/calendar',
  },
  {
    title: 'Mortgage 101 w/ Supreme Lending',
    date: 'Partner Class',
    location: 'Keller Williams Realty Partners',
    category: 'Alliance Partner',
    rsvp: '/calendar',
  },
]

const kwriSeries = [
  {
    title: 'Ignite & New Agent Launch',
    desc: 'Hands-on training designed to spark immediate production and build lasting daily habits.',
    href: '/portal',
    cta: 'Open Agent Portal',
  },
  {
    title: 'Command & Tech Workshops',
    desc: 'Live weekly sessions with our Market Center Tech Trainer covering SmartPlans, Designs, and CRM mastery.',
    href: '/calendar',
    cta: 'View Training Calendar',
  },
  {
    title: 'Open House Dibs',
    desc: 'Claim, host, and share Cherokee County open houses across our Market Center network.',
    href: 'https://kwcherokee.ohdibs.com/',
    cta: 'Check Out OH Dibs',
    external: true,
  },
]

export default async function Home() {
  const events = await upcomingEvents(6)

  return (
    <>
      <Navbar />
      <main>
        {/* Full-width kwcherokee.com aerial neighborhood hero */}
        <section className="kw-hero">
          <div className="kw-hero-overlay" />
          <div className="kw-hero-inner">
            <img
              src="/images/kw-tagline-lockup.png"
              alt="KW — Where Entrepreneurs Thrive"
              className="kw-hero-lockup"
              width={958}
              height={101}
            />
            <p className="kw-hero-sub">Woodstock &amp; Canton, Georgia</p>
          </div>
        </section>

        {/* Two-column CTA strip matching kwcherokee.com */}
        <section className="cta-strip">
          <div className="container">
            <div className="cta-strip-grid">
              <div className="cta-strip-card">
                <h2>Interested in a career in real estate?</h2>
                <p>
                  Discover how Keller Williams Realty Partners supports new and experienced agents
                  with training, coaching, and technology.
                </p>
                <a href="/contact" className="btn btn-red">
                  Learn More
                </a>
              </div>

              <div className="cta-strip-card">
                <h2>Check out our amazing services!</h2>
                <p>
                  Explore our preferred alliance partners, marketing support, and local real estate
                  resources across Cherokee County.
                </p>
                <a href="/vendors" className="btn btn-red">
                  Our Services
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Upcoming Events and Classes */}
        <section className="section" id="events">
          <div className="container">
            <div className="events-header">
              <h2 className="section-title section-title-center">Upcoming Events and Classes</h2>
              <p className="section-subtitle section-subtitle-center">
                Stay plugged into live workshops, compliance training, networking, and career
                nights at our Woodstock and Canton offices.
              </p>
              <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap', marginTop: '18px' }}>
                <a href="/calendar" className="btn btn-red">
                  View Full Calendar
                </a>
                <a href="/events" className="btn btn-outline">
                  All Events &amp; RSVPs
                </a>
              </div>
            </div>

            {events.length > 0 ? (
              <div className="events-grid">
                {events.map((e) => (
                  <EventCard key={e.id} event={e} />
                ))}
              </div>
            ) : (
              <div className="events-grid">
                {fallbackEvents.map((e, i) => (
                  <div key={i} className="event-card">
                    <div className="event-card-bar" />
                    <div className="event-card-body" style={{ flexDirection: 'column', gap: '6px' }}>
                      <div className="event-date">{e.category}</div>
                      <h3 className="event-title">{e.title}</h3>
                      <div className="event-meta">
                        <span>{e.date}</span>
                        <span>{e.location}</span>
                      </div>
                      <a href={e.rsvp} className="event-rsvp">
                        Learn More →
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* KWRI Training Series */}
        <section className="section section-deep section-border">
          <div className="container">
            <span className="section-label">Agent Development</span>
            <h2 className="section-title">KWRI Training &amp; Market Center Resources</h2>
            <p className="section-subtitle">
              From Ignite and Command labs to conference room reservations and open house tools.
            </p>
            <div className="training-grid">
              {kwriSeries.map((item) => (
                <div key={item.title} className="training-card">
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                  <a
                    href={item.href}
                    target={item.external ? '_blank' : undefined}
                    rel={item.external ? 'noopener noreferrer' : undefined}
                    className="btn btn-outline-red btn-sm"
                  >
                    {item.cta}
                  </a>
                </div>
              ))}
            </div>
            <div style={{ marginTop: '24px' }}>
              <a
                href={TRAINING_CALENDAR_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-subtle btn-sm"
              >
                Open Google Training Calendar ↗
              </a>
            </div>
          </div>
        </section>

        {/* Career CTA Banner */}
        <section className="career-banner">
          <div className="container career-banner-inner">
            <div>
              <h2>Ready to Build Your Real Estate Business?</h2>
              <p>Connect with our leadership team and discover what KWRP can do for your career.</p>
            </div>
            <a href="/contact" className="btn btn-outline btn-lg" style={{ flexShrink: 0 }}>
              Get In Touch
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
