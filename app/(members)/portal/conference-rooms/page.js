import { requireApproved } from '../../../../lib/auth'
import Navbar from '../../../components/Navbar'
import Footer from '../../../components/Footer'

export const metadata = { title: 'Conference Rooms | Agent Portal | KW Partners' }

const rooms = [
  { name: 'The DEB', office: 'Woodstock Office', hours: 'Mon–Fri · 6:00 AM – 8:00 PM', email: 'Frontdesk406@kw.com' },
  { name: 'Small Training Room', office: 'Woodstock Office', hours: 'Mon–Fri · 6:00 AM – 8:00 PM', email: 'Frontdesk406@kw.com' },
  { name: 'Front Conference Room', office: 'Woodstock Office', hours: 'Mon–Fri · 6:00 AM – 8:00 PM', email: 'Frontdesk406@kw.com' },
  { name: 'Back Conference Room', office: 'Woodstock Office', hours: 'Mon–Fri · 6:00 AM – 8:00 PM', email: 'Frontdesk406@kw.com' },
  { name: 'Conference Room A – Canton', office: 'Canton Office', hours: 'Mon–Fri · 6:00 AM – 8:00 PM', email: 'frontdesk@kwcanton.com' },
  { name: 'Conference Room B – Canton', office: 'Canton Office', hours: 'Mon–Fri · 6:00 AM – 8:00 PM', email: 'frontdesk@kwcanton.com' },
]

export default async function ConferenceRoomsPage() {
  await requireApproved()

  return (
    <>
      <Navbar />
      <main>
        <div className="page-hero">
          <div className="container">
            <a href="/portal" className="section-label">← Back to Agent Portal</a>
            <h1>Conference Rooms &amp; Opportunity Agent</h1>
            <p className="section-subtitle">
              Reserve conference or training space at our Woodstock and Canton offices, or sign up
              for Opportunity Agent lead shifts.
            </p>
          </div>
        </div>

        <section className="section">
          <div className="container">
            <span className="section-label">Woodstock &amp; Canton</span>
            <h2 className="section-title">Book a Conference Room</h2>
            <p className="section-subtitle">
              1-hour booking blocks, Mon–Fri 6:00 AM – 8:00 PM. Reserve online with instant
              confirmation, or email front desk for special events.
            </p>
            <div style={{ margin: '18px 0 28px' }}>
              <a href="/rooms" className="btn btn-red">
                Open Live Room Booking Calendar →
              </a>
            </div>
            <div className="team-grid">
              {rooms.map((r) => (
                <div key={r.name} className="team-card">
                  <div className="team-role">{r.office}</div>
                  <div className="team-name">{r.name}</div>
                  <p style={{ fontSize: '13.5px', color: 'var(--text-muted)', marginBottom: '16px' }}>
                    {r.hours}
                  </p>
                  <a href="/rooms" className="btn btn-red btn-sm">
                    Book Online
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="opportunity-agent" className="section section-deep section-border">
          <div className="container" style={{ maxWidth: '820px' }}>
            <div className="contact-form-card">
              <span className="section-label">Inbound Leads</span>
              <h3>Register for Opportunity Agent</h3>
              <p style={{ color: 'var(--text-muted)', marginBottom: '20px', lineHeight: '1.7' }}>
                Review the Opportunity Agent guidelines and video overview, then reserve your
                front-desk lead shift with the Market Center.
              </p>
              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                <a
                  href="mailto:Frontdesk406@kw.com?subject=Opportunity%20Agent%20Shift%20Registration"
                  className="btn btn-red"
                >
                  Reserve Opportunity Agent Spot
                </a>
                <a
                  href="/downloads/Opportunity-Agent-Guide.pdf"
                  download
                  className="btn btn-subtle"
                >
                  ⬇ Opportunity Agent PDF
                </a>
                <a
                  href="https://docs.google.com/document/d/12Y0tlqhjwiIF3rCCkX5mh9Ux2kHgwudz2rFM2Jmv19U/edit?usp=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-subtle"
                >
                  Video &amp; Overview Doc ↗
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
