import { requireApproved } from '../../../../lib/auth'
import Navbar from '../../../components/Navbar'
import Footer from '../../../components/Footer'

export const metadata = { title: 'Coaching | Agent Portal | KW Partners' }

const methodItems = [
  'Access to Coaching Center & Google Drive resources',
  'Activity-driven competitions & accountability',
  'Guest speakers & hands-on skills training',
  'Individual 1-on-1 coaching sessions',
  'Private Coaching Facebook Group',
  'Role Play / Real Play script exercises',
  'Team coaching & weekly accountability sessions',
  'Business & 12-Month Marketing Planning',
  'Sample contracts & transaction walkthroughs',
  'Opportunities to earn leads through activity & attendance',
]

export default async function CoachingPage() {
  await requireApproved()

  return (
    <>
      <Navbar />
      <main>
        <div className="page-hero">
          <div className="container">
            <a href="/portal" className="section-label">← Back to Agent Portal</a>
            <h1>Coaching</h1>
            <p className="section-subtitle">
              Resources for KWRP Productivity / Development Coaching and KW MAPS Coaching clients.
            </p>
          </div>
        </div>

        <section className="section">
          <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: '36px' }}>
            <div className="cta-strip-grid">
              <div className="contact-form-card">
                <span className="section-label">In-House Program</span>
                <h2 style={{ fontSize: '26px', marginBottom: '12px' }}>Productivity &amp; Development Coaching</h2>
                <p style={{ color: 'var(--text-muted)', marginBottom: '20px', lineHeight: '1.7' }}>
                  Helping agents build a solid real estate foundation through knowledge, systems,
                  strategies, and accountability for a continually growing business of success and
                  significance. Contact Director of Development <strong>Johnny Camp</strong>{' '}
                  (404-626-5747 · johnnycamp77@gmail.com).
                </p>
                <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                  <a
                    href="https://drive.google.com/file/d/1oH6fF9xXgtw23bTvHJAT7UUY4rTIR6xO/view?usp=sharing"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-red btn-sm"
                  >
                    Development Coaching Passport ↗
                  </a>
                  <a
                    href="https://drive.google.com/drive/folders/177dWi59nJOrKiunw-1rFqL7GuyztJ0FN?usp=sharing"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-subtle btn-sm"
                  >
                    Coaching Video Folder ↗
                  </a>
                </div>
              </div>

              <div className="contact-form-card">
                <span className="section-label">KWRI Coaching</span>
                <h2 style={{ fontSize: '26px', marginBottom: '12px' }}>MAPS Coaching</h2>
                <p style={{ color: 'var(--text-muted)', marginBottom: '20px', lineHeight: '1.7' }}>
                  For capping and high-producing associates ready to scale teams, leadership, and
                  wealth with Keller Williams&apos; premier 1-on-1 and group coaching organization.
                </p>
                <a
                  href="https://mapscoaching.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-red btn-sm"
                >
                  Visit MAPS Coaching ↗
                </a>
              </div>
            </div>

            <div className="contact-form-card">
              <h3>The Coaching Method</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '14.5px' }}>
                Progressive, hands-on coaching covering every stage of building a predictable real
                estate business:
              </p>
              <ul className="check-list">
                {methodItems.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
