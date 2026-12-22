'use client'
import { useState, useEffect, useMemo } from 'react'

export default function RealEstateNewsContent() {
  const [category, setCategory] = useState('recent')
  const [localCity, setLocalCity] = useState('Woodstock GA')
  const [articles, setArticles] = useState([])
  const [rateInfo, setRateInfo] = useState(null)
  const [selected, setSelected] = useState(null)
  const [loading, setLoading] = useState(true)
  const [platform, setPlatform] = useState('social')
  const [profile, setProfile] = useState({
    name: 'Jane Smith',
    brokerage: 'Keller Williams Realty Partners',
    city: 'Woodstock, GA',
    phone: '678-555-0192',
    website: 'janesmith.kw.com',
    median: '$465,000',
    dom: '28 days',
  })
  const [toast, setToast] = useState('')

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('kwrp_news_profile_v1') || 'null')
      if (saved) setProfile((p) => ({ ...p, ...saved }))
    } catch {}
  }, [])

  function updateProfile(k, v) {
    setProfile((p) => {
      const next = { ...p, [k]: v }
      try { localStorage.setItem('kwrp_news_profile_v1', JSON.stringify(next)) } catch {}
      return next
    })
  }

  async function loadNews(cat = category, cityArg = localCity) {
    setLoading(true)
    try {
      const qs = new URLSearchParams({ category: cat, ...(cat === 'local' ? { city: cityArg } : {}) })
      const res = await fetch(`/api/tools/real-estate-news?${qs}`)
      const data = await res.json()
      setArticles(data.articles || [])
      if (data.rateInfo) setRateInfo(data.rateInfo)
      if (data.articles?.length) setSelected(data.articles[0])
    } catch {
      setArticles([])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadNews(category, localCity)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [category])

  const generated = useMemo(() => {
    if (!selected) return { social: '', linkedin: '', email: '' }
    const rateLine = rateInfo ? `Current 30-year fixed average (FRED): ${rateInfo.rate} (as of ${rateInfo.date}).` : ''
    const localLine = `Locally in ${profile.city}, we're seeing median prices near ${profile.median} and ~${profile.dom} on market.`

    const social = `📰 Real Estate News Worth Watching:\n"${selected.title}"\n\n${selected.summary || ''}\n\nWhat does this mean for ${profile.city} buyers & sellers? ${localLine} ${rateLine}\n\nHave questions about how headlines affect your next move? Send me a message or call ${profile.phone}.\n\nSource: ${selected.source}\n— ${profile.name} | ${profile.brokerage}\n#RealEstateNews #HousingMarket #${profile.city.replace(/[^A-Za-z]/g, '')} #KWPartners`

    const linkedin = `Headline: ${selected.title} (${selected.source})\n\n${selected.summary || ''}\n\nMy takeaway for ${profile.city}:\nNational housing headlines rarely tell the whole neighborhood story. ${localLine} ${rateLine}\n\nIf you're planning a move in the next 6–12 months and want a data-backed strategy tailored to your price point, let's connect: ${profile.website} | ${profile.phone}\n\nRead full article: ${selected.link}`

    const email = `Subject: Quick ${profile.city} Housing Update: ${selected.title}\n\nHi [First Name],\n\nI saw a real estate headline today that I thought you'd find helpful:\n\n"${selected.title}" (${selected.source})\n${selected.summary || ''}\nRead more: ${selected.link}\n\nHow it connects to ${profile.city}:\n${localLine}\n${rateLine}\n\nIf you're curious what your home's current equity looks like—or want to talk through buyer/seller strategy for this season—just hit reply.\n\nWarmly,\n${profile.name}\n${profile.brokerage}\n${profile.phone} · ${profile.website}`

    return { social, linkedin, email }
  }, [selected, profile, rateInfo])

  async function copy(text, label) {
    await navigator.clipboard.writeText(text)
    setToast(`Copied ${label}!`)
    setTimeout(() => setToast(''), 2200)
  }

  return (
    <div>
      <div className="tools-filter-bar">
        <div className="tools-tabs">
          {[
            ['recent', 'Recent News'],
            ['residential', 'Residential'],
            ['luxury', 'Luxury'],
            ['commercial', 'Commercial'],
            ['local', 'Local News'],
          ].map(([id, lbl]) => (
            <button key={id} type="button" onClick={() => setCategory(id)} className={`tools-tab${category === id ? ' tools-tab-active' : ''}`}>
              {lbl}
            </button>
          ))}
        </div>
        {rateInfo && (
          <span className="tool-status tool-status-live">
            FRED 30-Yr Fixed: {rateInfo.rate} ({rateInfo.date})
          </span>
        )}
      </div>

      {category === 'local' && (
        <div style={{ display: 'flex', gap: '10px', marginBottom: '20px', maxWidth: '480px' }}>
          <input className="form-input" value={localCity} onChange={(e) => setLocalCity(e.target.value)} placeholder="City, ST (e.g. Woodstock GA)" />
          <button type="button" className="btn btn-red" onClick={() => loadNews('local', localCity)}>Search</button>
        </div>
      )}

      <div className="tool-workspace tool-workspace-wide">
        <div className="tool-panel">
          <div className="tool-item-head">
            <h2 style={{ margin: 0, border: 'none', padding: 0 }}>Today&apos;s Headlines</h2>
            <button type="button" className="btn btn-subtle btn-sm" onClick={() => loadNews(category, localCity)}>Refresh</button>
          </div>

          {loading ? (
            <p style={{ color: 'var(--text-muted)', padding: '20px 0' }}>Loading live RSS feeds…</p>
          ) : articles.length === 0 ? (
            <p style={{ color: 'var(--text-muted)', padding: '20px 0' }}>No articles returned right now—try another category or click Refresh.</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', maxHeight: '460px', overflowY: 'auto' }}>
              {articles.map((a) => {
                const active = selected?.title === a.title
                return (
                  <button
                    key={a.title}
                    type="button"
                    onClick={() => setSelected(a)}
                    style={{
                      textAlign: 'left',
                      padding: '12px 14px',
                      borderRadius: '6px',
                      cursor: 'pointer',
                      background: active ? 'rgba(180,1,1,0.18)' : 'var(--bg-deep)',
                      border: active ? '1px solid var(--red-bright)' : '1px solid var(--border)',
                      color: '#fff',
                    }}
                  >
                    <div style={{ fontSize: '11px', color: 'var(--red-bright)', fontWeight: 700, marginBottom: '4px' }}>
                      {a.source} {a.date ? `· ${a.date}` : ''}
                    </div>
                    <div style={{ fontSize: '14px', fontWeight: 600, lineHeight: 1.35 }}>{a.title}</div>
                  </button>
                )
              })}
            </div>
          )}

          <div className="tool-divider" />
          <h3>Your Profile &amp; Local Stats</h3>
          <div className="form-row">
            <div className="form-field">
              <label className="form-label">Name</label>
              <input className="form-input" value={profile.name} onChange={(e) => updateProfile('name', e.target.value)} />
            </div>
            <div className="form-field">
              <label className="form-label">City</label>
              <input className="form-input" value={profile.city} onChange={(e) => updateProfile('city', e.target.value)} />
            </div>
            <div className="form-field">
              <label className="form-label">Phone</label>
              <input className="form-input" value={profile.phone} onChange={(e) => updateProfile('phone', e.target.value)} />
            </div>
            <div className="form-field">
              <label className="form-label">Local Median Price</label>
              <input className="form-input" value={profile.median} onChange={(e) => updateProfile('median', e.target.value)} />
            </div>
          </div>
        </div>

        <div className="tool-panel tool-panel-sticky">
          <div className="tool-item-head">
            <h2 style={{ margin: 0, border: 'none', padding: 0 }}>Generated Post</h2>
            <div className="tool-btn-row">
              {selected?.link && (
                <a href={selected.link} target="_blank" rel="noopener noreferrer" className="btn btn-subtle btn-sm">
                  Read Source ↗
                </a>
              )}
              <button type="button" className="btn btn-red btn-sm" onClick={() => copy(generated[platform], platform)}>
                Copy
              </button>
            </div>
          </div>

          <div className="tool-chip-grid" style={{ marginBottom: '14px' }}>
            {[
              ['social', 'Instagram / Facebook'],
              ['linkedin', 'LinkedIn'],
              ['email', 'Client Email'],
            ].map(([id, lbl]) => (
              <button key={id} type="button" onClick={() => setPlatform(id)} className={`tool-chip${platform === id ? ' tool-chip-active' : ''}`}>
                {lbl}
              </button>
            ))}
          </div>

          <div className="tool-output-box" style={{ fontFamily: 'inherit', minHeight: '300px' }}>
            {generated[platform] || 'Select an article on the left to generate branded posts.'}
          </div>
        </div>
      </div>

      {toast && <div className="tool-toast">{toast}</div>}
    </div>
  )
}
