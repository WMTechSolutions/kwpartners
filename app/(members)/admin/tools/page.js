import { requireStaff } from '../../../../lib/auth'
import { LEADERSHIP_TOOLS } from '../../../lib/toolsCatalog'

export const metadata = { title: 'Leadership Tools | Admin | KW Partners' }

export default async function AdminToolsPage() {
  await requireStaff()

  return (
    <div>
      <p className="section-subtitle" style={{ marginBottom: '28px' }}>
        Private Market Center leadership &amp; growth tools — hidden from the public site and
        standard agent portal.
      </p>

      <div className="tools-grid">
        {LEADERSHIP_TOOLS.map((tool) => (
          <a key={tool.slug} href={`/admin/tools/${tool.slug}`} className="tool-card">
            <div className="tool-card-top">
              <span className="tool-card-cat">{tool.category}</span>
              <span className="tool-card-badge">Leadership</span>
            </div>
            <h3>{tool.name}</h3>
            <p>{tool.summary}</p>
            <span className="tool-card-cta">Open Tool →</span>
          </a>
        ))}
      </div>
    </div>
  )
}
