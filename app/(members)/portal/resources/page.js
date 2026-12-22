import { requireApproved } from '../../../../lib/auth'
import { RESOURCE_LINKS } from '../../../lib/toolsCatalog'
import Navbar from '../../../components/Navbar'
import Footer from '../../../components/Footer'

export const metadata = { title: 'Resource Links | Agent Portal | KW Partners' }

export default async function PortalResourcesPage() {
  await requireApproved()

  const groups = Array.from(new Set(RESOURCE_LINKS.map((r) => r.group)))

  return (
    <>
      <Navbar />
      <main>
        <div className="page-hero">
          <div className="container">
            <a href="/portal" className="section-label" style={{ display: 'inline-block' }}>
              ← Back to Agent Portal
            </a>
            <h1>Resource Links</h1>
            <p className="section-subtitle">
              Quick links to KW Command, MLS portals, KWRP office calendars, compliance resources,
              and KW ecosystem platforms.
            </p>
          </div>
        </div>

        <section className="section">
          <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: '44px' }}>
            {groups.map((group) => (
              <div key={group}>
                <h2 style={{ fontSize: '22px', marginBottom: '6px' }}>{group}</h2>
                <div className="resource-grid">
                  {RESOURCE_LINKS.filter((r) => r.group === group).map((link) => (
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
