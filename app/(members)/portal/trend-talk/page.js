import { requireApproved } from '../../../../lib/auth'
import Navbar from '../../../components/Navbar'
import Footer from '../../../components/Footer'

export const metadata = { title: 'TREND TALK | Agent Portal | KW Partners' }

const quarters = [
  {
    period: '3rd Quarter – 2026',
    items: [
      { label: 'Chartmasters Editable Market Slides', href: 'https://chartmasterservices.com/', note: 'External' },
      { label: "Misty's Q3 2026 Slides (PDF)", href: 'https://www.kwcherokee.com/_files/ugd/5cc6d9_d3fec6391251415bac542e8c3f86e329.pdf', note: 'PDF' },
    ],
  },
  {
    period: '2nd Quarter – 2026',
    items: [
      { label: '2Q 26 Atlanta Toolkit (ZIP)', href: 'https://www.kwcherokee.com/_files/archives/5cc6d9_2d2a656ec13c4f439fa24ab18f930365.zip?dn=2Q%2026%20Atl%20Toolkit.zip', note: 'ZIP' },
      { label: '2Q 26 Quarterly Reports (ZIP)', href: 'https://www.kwcherokee.com/_files/archives/5cc6d9_470caa0957eb4f24a37102ba47ffebf0.zip?dn=2Q%2026%20Quarterly%20Reports.zip', note: 'ZIP' },
      { label: '2Q 26 Combined Quarterly Highlights (PDF)', href: 'https://www.kwcherokee.com/_files/ugd/5cc6d9_a648dd7f48a14c94a6958cbe6cb5e394.pdf', note: 'PDF' },
      { label: '2Q 26 Combined Quarterly Highlights (PPTX)', href: 'https://www.kwcherokee.com/_files/ugd/5cc6d9_2fa356824bf84bd79460f2b3213523bb.pptx?dn=2Q%2026%20COMBINED%20Quarterly%20Highlights.pptx', note: 'PPTX' },
      { label: '2Q 26 Metro Atlanta Summaries (PDF)', href: 'https://www.kwcherokee.com/_files/ugd/5cc6d9_70cf7adc7c2f4a73a60b79c1746516c5.pdf', note: 'PDF' },
      { label: '2Q 26 Metro Atlanta Summaries (PPTX)', href: 'https://www.kwcherokee.com/_files/ugd/5cc6d9_a064cd6629b34d3c84b11c0727ad8935.pptx?dn=2Q%2026%20Metro%20Atlanta%20Summaries.pptx', note: 'PPTX' },
    ],
  },
  {
    period: '1st Quarter – 2026',
    items: [
      { label: '1Q 26 Atlanta Toolkit (ZIP)', href: 'https://www.kwcherokee.com/_files/archives/5cc6d9_b1d9d9bf8d8c479d9760e5b6f1bbaa3d.zip?dn=1Q%2026%20Atl%20Toolkit.zip', note: 'ZIP' },
      { label: '1Q 26 Quarterly Reports (ZIP)', href: 'https://www.kwcherokee.com/_files/archives/5cc6d9_d2cea073d22840938ceec760e060d3b3.zip?dn=1Q%2026%20Quarterly%20Reports.zip', note: 'ZIP' },
      { label: '1Q 26 Combined Quarterly Highlights (PDF)', href: 'https://www.kwcherokee.com/_files/ugd/5cc6d9_392b193d7a3348d189015479807df45b.pdf', note: 'PDF' },
      { label: '1Q 26 Combined Quarterly Highlights (PPTX)', href: 'https://www.kwcherokee.com/_files/ugd/5cc6d9_f25583f386d949dea3e425281e72a9cd.pptx?dn=1Q%2026%20COMBINED%20Quarterly%20Highlights.pptx', note: 'PPTX' },
    ],
  },
]

export default async function TrendTalkPage() {
  await requireApproved()

  return (
    <>
      <Navbar />
      <main>
        <div className="page-hero">
          <div className="container">
            <a href="/portal/resources" className="section-label">← Back to Resource Links</a>
            <h1>TREND TALK</h1>
            <p className="section-subtitle">
              Quarterly Metro Atlanta &amp; Cherokee County market updates presented by Operating
              Principal Stephanie Nielsen—plus editable slide decks you can customize for clients.
            </p>
          </div>
        </div>

        <section className="section">
          <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
            {quarters.map((q) => (
              <div key={q.period}>
                <h2 style={{ fontSize: '24px', marginBottom: '6px' }}>{q.period}</h2>
                <div className="resource-grid" style={{ gridTemplateColumns: 'repeat(2, 1fr)' }}>
                  {q.items.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="resource-btn"
                    >
                      <span>{item.label}</span>
                      <span style={{ color: 'var(--red-bright)' }}>↗</span>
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
