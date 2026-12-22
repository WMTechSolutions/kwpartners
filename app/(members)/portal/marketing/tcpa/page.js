import { requireApproved } from '../../../../../lib/auth'
import Navbar from '../../../../components/Navbar'
import Footer from '../../../../components/Footer'

export const metadata = { title: 'TCPA & Do Not Call Guidelines | Agent Portal | KW Partners' }

const tcpaDocs = [
  { label: 'Consent Guide Flowchart (PDF)', href: '/downloads/tcpa/Consent-Guide-Flowchart.pdf' },
  { label: 'TCPA Compliance Pointers (PDF)', href: '/downloads/tcpa/TCPA-Compliance-Pointers.pdf' },
  { label: 'TCPA Compliance Tips for Texting Consumers (PDF)', href: '/downloads/tcpa/TCPA-Texting-Consumers.pdf' },
  { label: 'TCPA Compliance Tips for Calling FSBOs & Expireds (PDF)', href: '/downloads/tcpa/TCPA-Calling-FSBOs-Expireds.pdf' },
]

const tcpaRules = [
  {
    title: 'Auto Dialers (ATDS)',
    body: 'Do not use an automatic telephone dialing system to make calls or texts without obtaining prior express written consent.',
  },
  {
    title: 'Artificial Voice / Prerecorded / Ringless Voicemails',
    body: 'Never leave artificial voice, prerecorded messages, or ringless voicemails without obtaining prior express written consent.',
  },
  {
    title: 'Caller Disclosures',
    body: 'Telemarketing calls must identify the caller, the brokerage/entity on whose behalf the call is made, and a contact phone number or address.',
  },
  {
    title: 'Call Time Restrictions',
    body: 'The TCPA prohibits telemarketing calls and texts before 8:00 AM or after 9:00 PM local time at the consumer’s location.',
  },
  {
    title: 'State Telemarketing Laws & Consent Records',
    body: 'Follow applicable Georgia and federal DNC rules, and keep a written record of consumer consent and the date obtained.',
  },
  {
    title: 'Check & Honor All DNC Lists',
    body: 'Scrub against National, State, Market Center, and your internal DNC lists before calling or texting, sync at least every 31 days, and maintain a written DNC policy.',
  },
]

export default async function TcpaPage() {
  await requireApproved()

  return (
    <>
      <Navbar />
      <main>
        <div className="page-hero">
          <div className="container">
            <a href="/portal/marketing" className="section-label">← Back to Marketing &amp; Advertising</a>
            <h1>TCPA &amp; Do Not Call Guidelines</h1>
            <p className="section-subtitle">
              Telephone Consumer Protection Act (TCPA) rules, downloadable compliance checklists,
              and KWRP&apos;s National Do Not Call Registry account access.
            </p>
          </div>
        </div>

        <section className="section">
          <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: '36px' }}>
            <div className="info-callout">
              <h3>Important Compliance Warning</h3>
              <p>
                The TCPA regulates calls and texts to cell phones and landlines, including Do Not
                Call (DNC) rules. Violations can carry statutory damages of $500 to $1,500 per
                call/text. Never call or text a number on any DNC list, and never use an autodialer,
                artificial voice, or prerecorded message without proper prior express written
                consent.
              </p>
            </div>

            <div>
              <h2 className="section-title" style={{ fontSize: '26px' }}>Compliance Guides (PDF)</h2>
              <div className="resource-grid" style={{ gridTemplateColumns: 'repeat(2, 1fr)' }}>
                {tcpaDocs.map((d) => (
                  <a key={d.label} href={d.href} download className="resource-btn">
                    <span>{d.label}</span>
                    <span style={{ color: 'var(--red-bright)' }}>⬇</span>
                  </a>
                ))}
              </div>
              <div style={{ marginTop: '16px' }}>
                <a
                  href="https://www.kwconnect.com/page/dnc"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline-red btn-sm"
                >
                  Open Keller Williams TCPA Resource Page ↗
                </a>
              </div>
            </div>

            <div className="contact-form-card">
              <h3>KWRP National Do Not Call Registry Account</h3>
              <div className="faq-stat-row" style={{ marginBottom: '16px' }}>
                <div className="faq-stat-box">
                  <span>Organization ID (Choose Downloader)</span>
                  <strong style={{ fontSize: '20px' }}>10297552-20665</strong>
                </div>
                <div className="faq-stat-box">
                  <span>Password</span>
                  <strong style={{ fontSize: '20px' }}>KWpartners/2023</strong>
                </div>
                <div className="faq-stat-box">
                  <span>Covered Area Codes</span>
                  <strong style={{ fontSize: '20px' }}>404, 470, 678, 706, 770</strong>
                </div>
              </div>
              <p style={{ fontSize: '13.5px', color: 'var(--text-muted)' }}>
                As an individual agent, you can also set up a free account on{' '}
                <a
                  href="https://www.donotcall.gov/"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: 'var(--white)', textDecoration: 'underline' }}
                >
                  donotcall.gov
                </a>{' '}
                and choose up to 5 area codes at no cost.
              </p>
            </div>

            <div>
              <h2 className="section-title" style={{ fontSize: '26px' }}>TCPA &amp; DNC Key Rules</h2>
              <div className="team-grid">
                {tcpaRules.map((r) => (
                  <div key={r.title} className="team-card">
                    <div className="team-name" style={{ fontSize: '17px' }}>{r.title}</div>
                    <p style={{ fontSize: '14px', color: 'var(--text-muted)' }}>{r.body}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
