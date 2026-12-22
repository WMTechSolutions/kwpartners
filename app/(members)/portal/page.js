import { SignOutButton } from '@clerk/nextjs'
import { requireApproved } from '../../../lib/auth'
import { resourcesBySection, videosByCategory, youtubeId } from '../../../lib/data'
import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'
import AgentToolsDirectory from './AgentToolsDirectory'

export const metadata = { title: 'Agent Portal | Keller Williams Realty Partners' }

const portalSections = [
  {
    title: 'Resource Links',
    desc: 'Links to KW Command, Brokerbot, FMLS, GAMLS, KWRP Forms, FAQs, Bulk Mail, Trend Talk, and Agent Roster.',
    href: '/portal/resources',
    img: '/images/portal-resources.jpg',
    variant: 'red',
  },
  {
    title: 'Marketing & Advertising',
    desc: 'Download KWRP & KW Luxury logos, build custom Listing & Buyer Presentations, and review GREC/NAR/TCPA rules.',
    href: '/portal/marketing',
    img: '/images/portal-marketing.jpg',
    variant: 'black',
  },
  {
    title: 'Coaching',
    desc: 'Resources for Productivity / Development Coaching and MAPS Coaching clients.',
    href: '/portal/coaching',
    img: '/images/portal-coaching.jpg',
    variant: 'red',
  },
  {
    title: 'Video Library',
    desc: 'Compliance tips, Getting Paid at Closing (MCA), KWRP Tech, MC Classes, and Development Coaching videos.',
    href: '/portal/videos',
    img: '/images/portal-videos.jpg',
    variant: 'black',
  },
]

function External({ href, children, className }) {
  const ext = /^https?:/.test(href)
  return (
    <a
      href={href}
      className={className}
      {...(ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {children}
    </a>
  )
}

export default async function PortalPage() {
  const viewer = await requireApproved()
  const [resources, videos] = await Promise.all([resourcesBySection(), videosByCategory()])
  const extraResources = Object.entries(resources).flatMap(([section, items]) =>
    (items ?? []).map((r) => ({ ...r, section }))
  )
  const videoCategories = Object.keys(videos)

  return (
    <>
      <Navbar />
      <main>
        {viewer.isStaff && (
          <div className="admin-badge-bar" style={{ marginTop: 'var(--nav-h)' }}>
            <div className="container admin-badge-inner">
              <span>Signed in as Leadership ({viewer.name}) — viewing the Agent Portal.</span>
              <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                <a href="/admin" className="btn btn-red btn-sm">
                  Open Admin Panel →
                </a>
                <a href="/admin/tools" className="btn btn-outline btn-sm">
                  Leadership Tools
                </a>
              </div>
            </div>
          </div>
        )}

        {/* Signature kwcherokee.com overlapping Welcome Agents hero */}
        <section
          className="portal-hero-wrap"
          style={viewer.isStaff ? { marginTop: 0 } : undefined}
        >
          <div className="container">
            <div className="portal-hero-grid">
              <div className="portal-hero-photo">
                <img src="/images/portal-red-door.jpg" alt="Welcome to KWRP" />
              </div>
              <div className="portal-hero-card">
                <span className="section-label">Welcome, {viewer.name}</span>
                <h1>Welcome Agents</h1>
                <p>
                  This is your KWRP Resource Page. Here you&apos;ll find easy links to resources,
                  benefits, manuals, downloadable KWRP logos, presentation editors, conference room
                  booking, and all the in-house marketing tools you need from the Market Center to
                  run your business.
                </p>
                <div className="portal-hero-actions">
                  <a href="/portal/getting-started" className="btn btn-red btn-pill">
                    Just Getting Started
                  </a>
                  <a href="#agent-tools" className="btn btn-outline btn-pill">
                    Explore 14 Tools
                  </a>
                  <SignOutButton redirectUrl="/">
                    <button type="button" className="btn btn-subtle btn-pill">
                      Sign Out
                    </button>
                  </SignOutButton>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Clean 3-column quick actions strip */}
        <section className="portal-quick-strip">
          <div className="container">
            <div className="portal-quick-grid">
              <div className="portal-quick-box">
                <h2>Book a Conference Room</h2>
                <p>
                  Reserve any of our 6 Woodstock &amp; Canton rooms (The DEB, Training Room,
                  Conference Rooms) with live availability.
                </p>
                <div className="portal-quick-btns">
                  <a href="/rooms" className="btn btn-red btn-sm">
                    Book a Room
                  </a>
                  <a href="/portal/conference-rooms" className="btn btn-subtle btn-sm">
                    Room Guide
                  </a>
                </div>
              </div>

              <div className="portal-quick-box">
                <h2>Open Houses &amp; Calendar</h2>
                <p>Book Cherokee County open houses on OH Dibs or browse our training calendar.</p>
                <div className="portal-quick-btns">
                  <a
                    href="https://kwcherokee.ohdibs.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-red btn-sm"
                  >
                    Check Out OH Dibs!
                  </a>
                  <a href="/calendar" className="btn btn-subtle btn-sm">
                    Training Calendar
                  </a>
                </div>
              </div>

              <div className="portal-quick-box">
                <h2>Opportunity Agent</h2>
                <p>Register for Opportunity Agent shifts and review the program guide.</p>
                <div className="portal-quick-btns">
                  <a href="/portal/conference-rooms#opportunity-agent" className="btn btn-red btn-sm">
                    Opportunity Agent
                  </a>
                  <a
                    href="/downloads/Opportunity-Agent-Guide.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-subtle btn-sm"
                  >
                    Program PDF
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Signature 2x2 red/black split photo cards */}
        <section className="section">
          <div className="container">
            <div className="portal-split-grid">
              {portalSections.map((s) => (
                <a
                  key={s.title}
                  href={s.href}
                  className={`portal-split-card portal-split-${s.variant}`}
                >
                  <div className="portal-split-left">
                    <div>
                      <h3>{s.title}</h3>
                      <p>{s.desc}</p>
                    </div>
                    <span className="portal-split-cta">Click to Access →</span>
                  </div>
                  <div className="portal-split-photo">
                    <img src={s.img} alt={s.title} />
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* In-House KWRP Marketing & Business Tools (14 Tools) */}
        <section id="agent-tools" className="section section-deep section-border">
          <div className="container">
            <span className="section-label">In-House KWRP Suite</span>
            <h2 className="section-title">Agent Marketing &amp; Business Tools</h2>
            <p className="section-subtitle" style={{ marginBottom: '28px' }}>
              Everything you need for social media, geographic farming, CMAs, review requests,
              SmartPlans, local content, and annual business planning—built directly into your KWRP
              portal.
            </p>
            <AgentToolsDirectory />
          </div>
        </section>

        {/* Staff-Managed Dynamic Portal Resources (added via /admin/content) */}
        {extraResources.length > 0 && (
          <section className="section section-border">
            <div className="container">
              <span className="section-label">Market Center Updates</span>
              <h2 className="section-title">Additional Staff-Posted Resources</h2>
              <div className="portal-grid" style={{ marginTop: '24px' }}>
                {extraResources.map((r) => (
                  <External key={r.id} href={r.url} className="portal-link">
                    <strong>{r.title}</strong>
                    {r.description && <span>{r.description}</span>}
                  </External>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Staff-Managed Dynamic Portal Videos (added via /admin/content) */}
        {videoCategories.length > 0 && (
          <section className="section section-deep section-border">
            <div className="container">
              <span className="section-label">Latest Recordings</span>
              <h2 className="section-title">Recent Market Center Videos</h2>
              {videoCategories.map((cat) => (
                <div key={cat} style={{ marginTop: '28px' }}>
                  <h3 style={{ marginBottom: '14px', fontSize: '20px' }}>{cat}</h3>
                  <div className="video-grid">
                    {videos[cat].map((v) => {
                      const id = youtubeId(v.youtube_url)
                      return id ? (
                        <div key={v.id} className="video-card">
                          <iframe
                            src={`https://www.youtube.com/embed/${id}`}
                            title={v.title}
                            allowFullScreen
                          />
                          <p>{v.title}</p>
                        </div>
                      ) : null
                    })}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  )
}
