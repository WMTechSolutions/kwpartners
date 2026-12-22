'use client'
import { useState, useEffect, useMemo } from 'react'

const SAMPLE_OH = [
  { id: 1, address: '124 Towne Lake Pkwy, Woodstock, GA', price: '$549,900', beds: '4', baths: '3', date: 'Saturday, May 18', time: '1:00 PM – 4:00 PM', listingAgent: 'Jane Smith', host: 'Alex Carter', phone: '678-555-0141' },
  { id: 2, address: '88 Riverstone Blvd, Canton, GA', price: '$429,000', beds: '3', baths: '2.5', date: 'Sunday, May 19', time: '2:00 PM – 4:00 PM', listingAgent: 'Bob Wolf', host: '', phone: '678-555-0188' },
]

export default function OpenHouseHub() {
  const [list, setList] = useState(SAMPLE_OH)
  const [draft, setDraft] = useState({ address: '', price: '', beds: '4', baths: '3', date: 'Saturday', time: '1:00 PM – 4:00 PM', listingAgent: '', host: '', phone: '' })
  const [hostEmail, setHostEmail] = useState('Frontdesk406@kw.com')
  const [toast, setToast] = useState('')

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('kwrp_open_houses_v1') || 'null')
      if (Array.isArray(saved) && saved.length) setList(saved)
    } catch {}
  }, [])

  useEffect(() => {
    try {
      localStorage.setItem('kwrp_open_houses_v1', JSON.stringify(list))
    } catch {}
  }, [list])

  function addOpenHouse(e) {
    e.preventDefault()
    if (!draft.address.trim()) return
    setList((p) => [{ ...draft, id: Date.now() }, ...p])
    setDraft({ address: '', price: '', beds: '4', baths: '3', date: 'Saturday', time: '1:00 PM – 4:00 PM', listingAgent: '', host: '', phone: '' })
  }

  const leaderboard = useMemo(() => {
    const counts = {}
    list.forEach((o) => {
      if (o.host?.trim()) counts[o.host.trim()] = (counts[o.host.trim()] || 0) + 1
    })
    return Object.entries(counts).sort((a, b) => b[1] - a[1])
  }, [list])

  const digest = useMemo(() => {
    return (
      `KWRP WEEKEND OPEN HOUSE DIGEST\n==============================\n\n` +
      list
        .map(
          (o) =>
            `🏡 ${o.address} — ${o.price} (${o.beds}bd/${o.baths}ba)\n   When: ${o.date} · ${o.time}\n   Host: ${o.host || 'NEEDS HOST — email ' + hostEmail} | Listing Agent: ${o.listingAgent}`
        )
        .join('\n\n')
    )
  }, [list, hostEmail])

  async function copyDigest() {
    await navigator.clipboard.writeText(digest)
    setToast('Copied weekend Open House digest!')
    setTimeout(() => setToast(''), 2200)
  }

  return (
    <div className="tool-workspace tool-workspace-wide">
      <div className="tool-panel">
        <h2>Add Open House</h2>
        <form onSubmit={addOpenHouse}>
          <div className="form-field">
            <label className="form-label">Property Address *</label>
            <input className="form-input" value={draft.address} onChange={(e) => setDraft((p) => ({ ...p, address: e.target.value }))} placeholder="123 Main St, Woodstock, GA" required />
          </div>
          <div className="form-row">
            <div className="form-field">
              <label className="form-label">Price</label>
              <input className="form-input" value={draft.price} onChange={(e) => setDraft((p) => ({ ...p, price: e.target.value }))} placeholder="$495,000" />
            </div>
            <div className="form-field">
              <label className="form-label">Beds / Baths</label>
              <div style={{ display: 'flex', gap: '8px' }}>
                <input className="form-input" value={draft.beds} onChange={(e) => setDraft((p) => ({ ...p, beds: e.target.value }))} />
                <input className="form-input" value={draft.baths} onChange={(e) => setDraft((p) => ({ ...p, baths: e.target.value }))} />
              </div>
            </div>
          </div>
          <div className="form-row">
            <div className="form-field">
              <label className="form-label">Date</label>
              <input className="form-input" value={draft.date} onChange={(e) => setDraft((p) => ({ ...p, date: e.target.value }))} />
            </div>
            <div className="form-field">
              <label className="form-label">Time</label>
              <input className="form-input" value={draft.time} onChange={(e) => setDraft((p) => ({ ...p, time: e.target.value }))} />
            </div>
          </div>
          <div className="form-row">
            <div className="form-field">
              <label className="form-label">Listing Agent</label>
              <input className="form-input" value={draft.listingAgent} onChange={(e) => setDraft((p) => ({ ...p, listingAgent: e.target.value }))} />
            </div>
            <div className="form-field">
              <label className="form-label">Host Agent (blank = Needs Host)</label>
              <input className="form-input" value={draft.host} onChange={(e) => setDraft((p) => ({ ...p, host: e.target.value }))} />
            </div>
          </div>
          <button type="submit" className="btn btn-red" style={{ width: '100%' }}>+ Add to Weekend Board</button>
        </form>

        <div className="tool-divider" />
        <div className="form-field">
          <label className="form-label">Host Coverage Email</label>
          <input className="form-input" value={hostEmail} onChange={(e) => setHostEmail(e.target.value)} />
        </div>
        <div className="tool-btn-row">
          <button type="button" className="btn btn-subtle btn-sm" onClick={copyDigest}>Copy Weekend Digest</button>
          <a href="https://kwcherokee.ohdibs.com/" target="_blank" rel="noopener noreferrer" className="btn btn-outline-red btn-sm">Open OH Dibs ↗</a>
        </div>
      </div>

      <div className="tool-card-stack">
        <div className="tool-panel">
          <h2>Weekly Open House Board ({list.length})</h2>
          <div className="tool-card-stack">
            {list.map((o) => {
              const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(o.address)}`
              return (
                <div key={o.id} className="tool-item-card">
                  <div className="tool-item-head">
                    <div>
                      <span className="tool-cat-tag">{o.date} · {o.time}</span>
                      <h3 style={{ marginTop: '3px' }}>{o.address}</h3>
                    </div>
                    <div className="tool-btn-row">
                      <a href={mapUrl} target="_blank" rel="noopener noreferrer" className="btn btn-subtle btn-sm">Map ↗</a>
                      <button type="button" className="btn btn-subtle btn-sm" onClick={() => setList((p) => p.filter((x) => x.id !== o.id))}>✕</button>
                    </div>
                  </div>
                  <p style={{ fontSize: '14px', color: 'var(--text-muted)', marginBottom: '10px' }}>
                    <strong style={{ color: '#fff' }}>{o.price}</strong> · {o.beds} Beds / {o.baths} Baths · Listing Agent: {o.listingAgent || 'KWRP'}
                  </p>
                  {o.host ? (
                    <span className="tool-status tool-status-live">Hosted by {o.host}</span>
                  ) : (
                    <a
                      href={`mailto:${hostEmail}?subject=Open%20House%20Host%20Request:%20${encodeURIComponent(o.address)}`}
                      className="btn btn-red btn-sm"
                    >
                      Needs Host — Volunteer via Email
                    </a>
                  )}
                </div>
              )
            })}
          </div>
        </div>

        {leaderboard.length > 0 && (
          <div className="tool-panel">
            <h3>Top Open House Hosts Leaderboard</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {leaderboard.map(([name, count], idx) => (
                <div key={name} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 14px', background: '#141414', borderRadius: '4px', border: '1px solid var(--border)' }}>
                  <strong>#{idx + 1} {name}</strong>
                  <span style={{ color: '#86efac', fontWeight: 700 }}>{count} open house{count > 1 ? 's' : ''}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {toast && <div className="tool-toast">{toast}</div>}
    </div>
  )
}
