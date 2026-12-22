import { requireApproved } from '../../../../lib/auth'
import Navbar from '../../../components/Navbar'
import Footer from '../../../components/Footer'

export const metadata = { title: 'Important FAQs | Agent Portal | KW Partners' }

const contacts = [
  {
    title: 'GSCCCA.org (Deeds & Plats)',
    lines: ['Username: kellerwilliamsrp', 'Password: stonecroft722'],
    href: 'https://www.gsccca.org/',
    linkLabel: 'Open gsccca.org ↗',
  },
  {
    title: 'KWRP Marketing Approval',
    lines: ['getapproved@kwcherokee.com', '678-569-4011'],
    href: 'mailto:getapproved@kwcherokee.com',
    linkLabel: 'Email Compliance',
  },
  {
    title: 'Managing Broker Legal',
    lines: ['brokersupport@kwcherokee.com', '770-594-4055'],
    href: 'mailto:brokersupport@kwcherokee.com',
    linkLabel: 'Email Broker Support',
  },
  {
    title: 'FMLS',
    lines: ['www.firstmls.com', '404-255-8660'],
    href: 'https://firstmls.com/',
    linkLabel: 'Visit FMLS ↗',
  },
  {
    title: 'GAMLS',
    lines: ['www.gamls.com', '770-493-9000'],
    href: 'https://www.gamls.com/',
    linkLabel: 'Visit GAMLS ↗',
  },
  {
    title: 'Supra Lock Boxes',
    lines: ['www.suprakey.com', '678-290-9493'],
    href: 'https://www.suprakey.com/',
    linkLabel: 'Visit SupraKey ↗',
  },
  {
    title: 'GREC (Georgia Real Estate Commission)',
    lines: ['www.grec.state.ga.us', '404-656-3916'],
    href: 'https://www.grec.state.ga.us/',
    linkLabel: 'Visit GREC ↗',
  },
  {
    title: 'KW Helpdesk',
    lines: ['support@kw.com', '512-306-7191'],
    href: 'mailto:support@kw.com',
    linkLabel: 'Email KW Support',
  },
  {
    title: 'KWRP Tech Training & Support',
    lines: ['Wesley Manning · wesley@kwcherokee.com', '678-304-9906'],
    href: 'mailto:wesley@kwcherokee.com',
    linkLabel: 'Email Wesley',
  },
]

export default async function PortalFaqsPage() {
  await requireApproved()

  return (
    <>
      <Navbar />
      <main>
        <div className="page-hero">
          <div className="container">
            <a href="/portal/resources" className="section-label">← Back to Resource Links</a>
            <h1>Important FAQs &amp; Office Codes</h1>
            <p className="section-subtitle">
              Market Center firm numbers, compliance contacts, MLS help desks, and shared office
              logins for KWRP associates.
            </p>
          </div>
        </div>

        <section className="section">
          <div className="container">
            <div className="faq-stat-row">
              <div className="faq-stat-box">
                <span>GREC Firm Number</span>
                <strong>H-64730</strong>
              </div>
              <div className="faq-stat-box">
                <span>Tax ID (EIN)</span>
                <strong>45-4295964</strong>
              </div>
              <div className="faq-stat-box">
                <span>HUD NAID</span>
                <strong>PLTNUM5964</strong>
              </div>
            </div>

            <h2 className="section-title" style={{ fontSize: '28px' }}>
              Helpful Numbers, Emails &amp; Websites
            </h2>
            <div className="team-grid">
              {contacts.map((c) => {
                const external = c.href.startsWith('http')
                return (
                  <div key={c.title} className="team-card">
                    <div className="team-name" style={{ fontSize: '17px' }}>{c.title}</div>
                    <div className="team-links" style={{ marginBottom: '14px' }}>
                      {c.lines.map((line) => (
                        <span key={line} className="team-phone">{line}</span>
                      ))}
                    </div>
                    <a
                      href={c.href}
                      target={external ? '_blank' : undefined}
                      rel={external ? 'noopener noreferrer' : undefined}
                      className="btn btn-subtle btn-sm"
                    >
                      {c.linkLabel}
                    </a>
                  </div>
                )
              })}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
