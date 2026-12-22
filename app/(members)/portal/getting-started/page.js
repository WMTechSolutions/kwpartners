import { requireApproved } from '../../../../lib/auth'
import Navbar from '../../../components/Navbar'
import Footer from '../../../components/Footer'

export const metadata = { title: 'Just Getting Started | Agent Portal | KW Partners' }

const sections = [
  {
    title: 'What do I need to do?',
    links: [
      { label: 'Development Coaching Passport', href: 'https://drive.google.com/file/d/1oH6fF9xXgtw23bTvHJAT7UUY4rTIR6xO/view?usp=sharing' },
      { label: 'KWRP Passport', href: 'https://drive.google.com/file/d/13c9KxKBVlLoaq-THNCvBxQ99B5X4Ncd-/view?usp=sharing' },
    ],
  },
  {
    title: 'What is different about KW?',
    links: [
      { label: 'Kellerisms', href: 'https://docs.google.com/document/d/10I3cW4qu__8XcmrpDRvTNMtadEll8qor6_Qpr4CcDww/edit?usp=sharing' },
      { label: 'Leadership Team', href: '/about', internal: true },
      { label: 'Agent Leadership Council (ALC)', href: '/about', internal: true },
    ],
  },
  {
    title: 'I need to get contracts signed!',
    links: [
      { label: 'Getting Started Tech Videos', href: '/portal/videos#tech', internal: true },
      { label: 'Getting Started Compliance Videos', href: '/portal/videos#compliance', internal: true },
      { label: 'KWRP Forms Library (18 Forms)', href: '/portal/forms', internal: true },
    ],
  },
  {
    title: 'Websites & Systems You Need',
    links: [
      { label: 'KW Command', href: 'https://console.command.kw.com/login' },
      { label: 'Brokerbot (KWRP AI Chat)', href: 'https://app.brokerbot.ai/kw-partners/chat' },
      { label: 'OH Dibs', href: 'https://kwcherokee.ohdibs.com/' },
      { label: 'Agent Roster', href: 'https://docs.google.com/spreadsheets/d/1Ki3QICYGwAKQa15opbC17aw7LDa9fBCHaF8PD8Xz9yY/edit#gid=1429366163' },
      { label: 'Training Calendar', href: 'https://calendar.google.com/calendar/u/0/embed?src=training.kwrp@gmail.com&ctz=America/New_York' },
      { label: 'Opportunity Agent Guide (PDF)', href: '/downloads/Opportunity-Agent-Guide.pdf', internal: true },
      { label: 'FMLS', href: 'https://firstmls.com/' },
      { label: 'GAMLS', href: 'https://www.gamls.com/' },
      { label: 'TREND TALK Market Reports', href: '/portal/trend-talk', internal: true },
      { label: 'GAR Website', href: 'https://garealtor.com/' },
      { label: 'ShowingTime', href: 'https://www.showingtime.com/' },
      { label: 'GSCCCA', href: 'https://www.gsccca.org/' },
      { label: 'Earnnest', href: 'https://earnnest.com/' },
      { label: 'BULK Mail Program', href: '/portal/bulk-mail', internal: true },
    ],
  },
]

export default async function GettingStartedPage() {
  await requireApproved()

  return (
    <>
      <Navbar />
      <main>
        <div className="page-hero">
          <div className="container">
            <a href="/portal" className="section-label">← Back to Agent Portal</a>
            <h1>Just Getting Started!</h1>
            <p className="section-subtitle">
              Whether you are brand new or an experienced producer, here is everything you need to
              get rolling at Keller Williams Realty Partners.
            </p>
          </div>
        </div>

        <section className="section">
          <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: '44px' }}>
            {sections.map((sec) => (
              <div key={sec.title}>
                <h2 style={{ fontSize: '24px', marginBottom: '6px' }}>{sec.title}</h2>
                <div className="resource-grid">
                  {sec.links.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      target={link.internal ? undefined : '_blank'}
                      rel={link.internal ? undefined : 'noopener noreferrer'}
                      className="resource-btn"
                    >
                      <span>{link.label}</span>
                      <span style={{ color: 'var(--red-bright)' }}>{link.internal ? '→' : '↗'}</span>
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
