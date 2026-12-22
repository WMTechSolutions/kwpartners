'use client'
import { useState, useMemo, useEffect } from 'react'

const SAMPLE_COMPS = [
  { id: 1, include: true, status: 'Sold', address: '118 Eagle Watch Dr, Woodstock', price: 545000, beds: 4, baths: 3, sqft: 2780, year: 2004, dist: 0.4, dom: 19 },
  { id: 2, include: true, status: 'Sold', address: '402 Towne Lake Hills S, Woodstock', price: 518000, beds: 4, baths: 2.5, sqft: 2560, year: 2001, dist: 0.6, dom: 24 },
  { id: 3, include: true, status: 'Sold', address: '215 Wyngate Pkwy, Woodstock', price: 569000, beds: 4, baths: 3.5, sqft: 2940, year: 2008, dist: 0.8, dom: 14 },
  { id: 4, include: true, status: 'Active', address: '309 Parkview Ln, Woodstock', price: 559000, beds: 4, baths: 3, sqft: 2810, year: 2005, dist: 0.5, dom: 28 },
]

function money(n) {
  return '$' + Math.round(Number(n) || 0).toLocaleString()
}

function parseZillowBoundsUrl(u) {
  const m = String(u || '').match(/[?&]searchQueryState=([^&#]+)/)
  if (!m) return null
  try {
    const q = JSON.parse(decodeURIComponent(m[1].replace(/\+/g, ' ')))
    if (!q?.mapBounds) return null
    const sold = {
      mapBounds: q.mapBounds,
      isMapVisible: true,
      isListVisible: true,
      mapZoom: q.mapZoom || 14,
      filterState: { rs: { value: true }, fsba: { value: false }, doz: { value: '6m' } },
    }
    return `https://www.zillow.com/homes/recently_sold/?searchQueryState=${encodeURIComponent(JSON.stringify(sold))}`
  } catch {
    return null
  }
}

function parsePastedComps(raw) {
  const text = String(raw || '').trim()
  if (!text) return []
  const lines = text.split(/\r?\n/).map((l) => l.trim()).filter(Boolean)
  // CSV/TSV with header detection
  const delim = lines[0].includes('\t') ? '\t' : ','
  if (lines.length >= 2 && /address|street|price/i.test(lines[0])) {
    const headers = lines[0].split(delim).map((h) => h.replace(/^"|"$/g, '').trim().toLowerCase())
    const idx = (re) => headers.findIndex((h) => re.test(h))
    const iAddr = idx(/address|street/)
    const iPrice = idx(/sold.*price|close.*price|price/)
    const iBeds = idx(/bed/)
    const iBaths = idx(/bath/)
    const iSqft = idx(/sq|area|living/)
    const iYear = idx(/year/)
    const iStatus = idx(/status/)
    const iDom = idx(/dom|days/)
    if (iAddr >= 0 && iPrice >= 0) {
      return lines.slice(1).map((ln, i) => {
        const cols = ln.split(delim).map((c) => c.replace(/^"|"$/g, '').trim())
        const num = (v) => Number(String(v || '').replace(/[^0-9.]/g, '')) || 0
        return {
          id: Date.now() + i,
          include: true,
          status: iStatus >= 0 && cols[iStatus] ? cols[iStatus] : 'Sold',
          address: cols[iAddr] || `Comp ${i + 1}`,
          price: num(cols[iPrice]),
          beds: iBeds >= 0 ? num(cols[iBeds]) : 3,
          baths: iBaths >= 0 ? num(cols[iBaths]) : 2,
          sqft: iSqft >= 0 ? num(cols[iSqft]) : 2200,
          year: iYear >= 0 ? num(cols[iYear]) : 2005,
          dist: 0.5,
          dom: iDom >= 0 ? num(cols[iDom]) : 25,
        }
      }).filter((c) => c.price > 20000)
    }
  }

  // Fallback portal copy-paste parser (Zillow / Redfin / Realtor text)
  const found = []
  const priceRe = /\$([0-9]{2,3},[0-9]{3}(?:,[0-9]{3})?)/g
  let match
  while ((match = priceRe.exec(text)) !== null && found.length < 15) {
    const price = Number(match[1].replace(/,/g, ''))
    if (price < 50000 || price > 25000000) continue
    const slice = text.slice(match.index, match.index + 240)
    const beds = Number((slice.match(/(\d+)\s*(?:bd|bds|bed|br)/i) || [])[1]) || 3
    const baths = Number((slice.match(/(\d+(?:\.\d+)?)\s*(?:ba|bath)/i) || [])[1]) || 2
    const sqft = Number(((slice.match(/([0-9,]+)\s*(?:sq\s*ft|sqft)/i) || [])[1] || '').replace(/,/g, '')) || 2200
    const addrMatch = slice.match(/\d{1,6}\s+[A-Za-z0-9 .#-]+(?:St|Rd|Dr|Ln|Ave|Ct|Way|Blvd|Pkwy|Trl|Pl|Cir)[^,\n]*/i)
    found.push({
      id: Date.now() + found.length,
      include: true,
      status: /sold/i.test(slice) ? 'Sold' : 'Active',
      address: addrMatch ? addrMatch[0].trim() : `Imported Comp #${found.length + 1}`,
      price,
      beds,
      baths,
      sqft,
      year: 2005,
      dist: 0.5,
      dom: 25,
    })
  }
  return found
}

export default function CmaGenerator() {
  const [tab, setTab] = useState('build')
  const [cmaType, setCmaType] = useState('seller')
  const [subject, setSubject] = useState({
    address: '142 Towne Lake Pkwy, Woodstock, GA 30189',
    owner: 'The Johnson Family',
    beds: 4,
    baths: 3,
    sqft: 2750,
    year: 2005,
    photo: '',
  })
  const [comps, setComps] = useState(SAMPLE_COMPS)
  const [pasteBox, setPasteBox] = useState('')
  const [zillowUrl, setZillowUrl] = useState('')
  const [rates, setRates] = useState({ sqftRate: 65, bedRate: 8000, bathRate: 6000 })
  const [net, setNet] = useState({ payoff: 240000, comm: 6.0, closing: 1.5, repairs: 2500 })
  const [agent, setAgent] = useState({
    name: 'Jane Smith',
    brokerage: 'Keller Williams Realty Partners',
    phone: '678-555-0192',
    email: 'janesmith@kw.com',
    brandColor: '#b40101',
  })
  const [toast, setToast] = useState('')

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('kwrp_cma_v1') || 'null')
      if (saved?.subject) setSubject(saved.subject)
      if (saved?.comps?.length) setComps(saved.comps)
      if (saved?.agent) setAgent(saved.agent)
    } catch {}
  }, [])

  useEffect(() => {
    try {
      localStorage.setItem('kwrp_cma_v1', JSON.stringify({ subject, comps, agent }))
    } catch {}
  }, [subject, comps, agent])

  function flash(msg) {
    setToast(msg)
    setTimeout(() => setToast(''), 2400)
  }

  const analysis = useMemo(() => {
    const active = comps.filter((c) => c.include && c.price > 0)
    const rows = active.map((c) => {
      const sqftAdj = (subject.sqft - c.sqft) * rates.sqftRate
      const bedAdj = (subject.beds - c.beds) * rates.bedRate
      const bathAdj = (subject.baths - c.baths) * rates.bathRate
      const totalAdj = sqftAdj + bedAdj + bathAdj
      const adjusted = c.price + totalAdj
      const ppsf = c.sqft > 0 ? c.price / c.sqft : 0
      return { ...c, sqftAdj, bedAdj, bathAdj, totalAdj, adjusted, ppsf }
    })
    const soldRows = rows.filter((r) => r.status.toLowerCase() === 'sold')
    const base = soldRows.length ? soldRows : rows
    const avgAdj = base.length ? base.reduce((s, r) => s + r.adjusted, 0) / base.length : 0
    const avgPpsf = base.length ? base.reduce((s, r) => s + r.ppsf, 0) / base.length : 0
    const avgDom = base.length ? base.reduce((s, r) => s + (r.dom || 0), 0) / base.length : 0
    const low = avgAdj * 0.97
    const high = avgAdj * 1.03
    const calcNet = (price) => {
      const commAmt = price * (net.comm / 100)
      const closeAmt = price * (net.closing / 100)
      return price - net.payoff - commAmt - closeAmt - net.repairs
    }
    return { rows, avgAdj, avgPpsf, avgDom, low, high, netLow: calcNet(low), netRec: calcNet(avgAdj), netHigh: calcNet(high) }
  }, [comps, subject, rates, net])

  const soldZillowLink = useMemo(() => parseZillowBoundsUrl(zillowUrl), [zillowUrl])

  function handleImport() {
    const parsed = parsePastedComps(pasteBox)
    if (!parsed.length) {
      flash('Could not find comps in pasted text—try an MLS CSV export or Zillow list copy.')
      return
    }
    setComps((prev) => [...prev, ...parsed])
    setPasteBox('')
    flash(`Imported ${parsed.length} comparable home${parsed.length > 1 ? 's' : ''}!`)
  }

  function addBlankComp() {
    setComps((prev) => [
      ...prev,
      { id: Date.now(), include: true, status: 'Sold', address: 'New Comparable Home', price: 500000, beds: subject.beds, baths: subject.baths, sqft: subject.sqft, year: subject.year, dist: 0.5, dom: 21 },
    ])
  }

  function updateComp(id, key, val) {
    setComps((prev) => prev.map((c) => (c.id === id ? { ...c, [key]: val } : c)))
  }

  function onPhoto(e) {
    const f = e.target.files?.[0]
    if (!f) return
    const r = new FileReader()
    r.onload = (ev) => setSubject((p) => ({ ...p, photo: String(ev.target?.result || '') }))
    r.readAsDataURL(f)
  }

  function downloadHtmlReport() {
    const html = `<!doctype html><html><head><meta charset="utf-8"><title>CMA Report - ${subject.address}</title>
<style>body{font-family:Arial,sans-serif;color:#1f1f1f;margin:0;padding:36px;max-width:920px;margin:0 auto}
.top{border-bottom:4px solid ${agent.brandColor};padding-bottom:16px;margin-bottom:24px;display:flex;justify-content:space-between;align-items:flex-end}
h1{margin:0 0 6px;font-size:28px}h2{margin:28px 0 12px;color:${agent.brandColor};font-size:18px;border-bottom:1px solid #ddd;padding-bottom:6px}
.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}.box{background:#f6f6f6;padding:16px;border-radius:6px;text-align:center}
.box strong{display:block;font-size:22px;margin-top:6px}table{width:100%;border-collapse:collapse;font-size:13px}
th,td{padding:10px;border-bottom:1px solid #e5e5e5;text-align:left}th{background:#f4f4f4}
.foot{margin-top:36px;padding-top:14px;border-top:1px solid #ddd;font-size:12px;color:#666}</style></head><body>
<div class="top"><div><div style="font-size:12px;letter-spacing:.12em;text-transform:uppercase;color:${agent.brandColor};font-weight:700">${cmaType === 'seller' ? 'Seller Comparative Market Analysis' : 'Buyer Pricing Analysis'}</div>
<h1>${subject.address}</h1><div>Prepared for ${subject.owner} · ${subject.beds} Bed / ${subject.baths} Bath · ${subject.sqft.toLocaleString()} Sq Ft · Built ${subject.year}</div></div>
<div style="text-align:right;font-size:13px"><strong>${agent.name}</strong><br>${agent.brokerage}<br>${agent.phone} · ${agent.email}</div></div>
${subject.photo ? `<img src="${subject.photo}" style="width:100%;max-height:300px;object-fit:cover;border-radius:6px;margin-bottom:20px" />` : ''}
<h2>Recommended Pricing Range</h2>
<div class="grid"><div class="box">Conservative<strong>${money(analysis.low)}</strong></div><div class="box" style="border:2px solid ${agent.brandColor}">Recommended Value<strong>${money(analysis.avgAdj)}</strong></div><div class="box">Upper Range<strong>${money(analysis.high)}</strong></div></div>
<h2>Comparable Properties (${analysis.rows.length})</h2>
<table><thead><tr><th>Address</th><th>Status</th><th>Beds/Baths</th><th>Sq Ft</th><th>Price</th><th>Adj.</th><th>Adjusted Value</th></tr></thead><tbody>
${analysis.rows.map((r) => `<tr><td>${r.address}</td><td>${r.status}</td><td>${r.beds}/${r.baths}</td><td>${r.sqft.toLocaleString()}</td><td>${money(r.price)}</td><td>${r.totalAdj >= 0 ? '+' : ''}${money(r.totalAdj)}</td><td><strong>${money(r.adjusted)}</strong></td></tr>`).join('')}
</tbody></table>
${cmaType === 'seller' ? `<h2>Estimated Seller Net Sheet</h2><div class="grid"><div class="box">At ${money(analysis.low)}<strong>${money(analysis.netLow)}</strong></div><div class="box">At ${money(analysis.avgAdj)}<strong>${money(analysis.netRec)}</strong></div><div class="box">At ${money(analysis.high)}<strong>${money(analysis.netHigh)}</strong></div></div><p style="font-size:12px;color:#666">Assumes ${money(net.payoff)} mortgage payoff, ${net.comm}% brokerage fee, ${net.closing}% closing costs, and ${money(net.repairs)} repairs/credits.</p>` : ''}
<div class="foot">This Comparative Market Analysis is an estimate prepared by ${agent.name} (${agent.brokerage}) and is not an appraisal. Each Keller Williams office is independently owned and operated.</div></body></html>`
    const blob = new Blob([html], { type: 'text/html;charset=utf-8' })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = `CMA-${subject.address.replace(/[^a-z0-9]+/gi, '-').slice(0, 32)}.html`
    a.click()
    flash('Downloaded standalone CMA report!')
  }

  return (
    <div>
      <div className="tools-filter-bar">
        <div className="tools-tabs">
          <button type="button" className={`tools-tab${tab === 'build' ? ' tools-tab-active' : ''}`} onClick={() => setTab('build')}>
            1. Build CMA
          </button>
          <button type="button" className={`tools-tab${tab === 'report' ? ' tools-tab-active' : ''}`} onClick={() => setTab('report')}>
            2. Client Report Preview
          </button>
        </div>
        <div className="tool-btn-row">
          <button type="button" className={`tool-chip${cmaType === 'seller' ? ' tool-chip-active' : ''}`} onClick={() => setCmaType('seller')}>
            Seller CMA
          </button>
          <button type="button" className={`tool-chip${cmaType === 'buyer' ? ' tool-chip-active' : ''}`} onClick={() => setCmaType('buyer')}>
            Buyer CMA
          </button>
          <button type="button" className="btn btn-red btn-sm" onClick={downloadHtmlReport}>
            ⬇ Download Report (HTML / Print PDF)
          </button>
        </div>
      </div>

      {tab === 'build' ? (
        <div className="tool-card-stack">
          <div className="tool-panel">
            <h2>1. Subject Property</h2>
            <div className="form-row">
              <div className="form-field">
                <label className="form-label">Property Address</label>
                <input className="form-input" value={subject.address} onChange={(e) => setSubject((p) => ({ ...p, address: e.target.value }))} />
              </div>
              <div className="form-field">
                <label className="form-label">Client / Homeowner Name</label>
                <input className="form-input" value={subject.owner} onChange={(e) => setSubject((p) => ({ ...p, owner: e.target.value }))} />
              </div>
            </div>
            <div className="form-row" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
              <div className="form-field">
                <label className="form-label">Beds</label>
                <input className="form-input" type="number" value={subject.beds} onChange={(e) => setSubject((p) => ({ ...p, beds: Number(e.target.value) }))} />
              </div>
              <div className="form-field">
                <label className="form-label">Baths</label>
                <input className="form-input" type="number" step="0.5" value={subject.baths} onChange={(e) => setSubject((p) => ({ ...p, baths: Number(e.target.value) }))} />
              </div>
              <div className="form-field">
                <label className="form-label">Sq Ft</label>
                <input className="form-input" type="number" value={subject.sqft} onChange={(e) => setSubject((p) => ({ ...p, sqft: Number(e.target.value) }))} />
              </div>
              <div className="form-field">
                <label className="form-label">Year Built</label>
                <input className="form-input" type="number" value={subject.year} onChange={(e) => setSubject((p) => ({ ...p, year: Number(e.target.value) }))} />
              </div>
            </div>
            <div className="form-field">
              <label className="form-label">Cover Photo (optional)</label>
              <input type="file" accept="image/*" onChange={onPhoto} style={{ fontSize: '12px', color: 'var(--text-muted)' }} />
            </div>
          </div>

          <div className="tool-panel">
            <div className="tool-item-head">
              <h2 style={{ margin: 0, border: 'none', padding: 0 }}>2. Comparable Homes ({comps.length})</h2>
              <div className="tool-btn-row">
                <button type="button" className="btn btn-subtle btn-sm" onClick={addBlankComp}>+ Add Comp</button>
                <button type="button" className="btn btn-subtle btn-sm" onClick={() => setComps([])}>Clear All</button>
              </div>
            </div>

            <div style={{ background: '#141414', border: '1px solid var(--border)', borderRadius: '6px', padding: '16px', marginBottom: '18px' }}>
              <div className="form-field">
                <label className="form-label">Zillow Recently-Sold Helper (optional)</label>
                <input
                  className="form-input"
                  value={zillowUrl}
                  onChange={(e) => setZillowUrl(e.target.value)}
                  placeholder="Paste any Zillow map search URL to open Recently Sold (6 mo) for the same area…"
                />
                {soldZillowLink && (
                  <a href={soldZillowLink} target="_blank" rel="noopener noreferrer" className="btn btn-outline-red btn-sm" style={{ marginTop: '8px', alignSelf: 'flex-start' }}>
                    Open Matching Recently Sold Homes on Zillow ↗
                  </a>
                )}
              </div>
              <div className="form-field" style={{ marginBottom: '10px' }}>
                <label className="form-label">Import MLS CSV or Paste Portal Comps</label>
                <textarea
                  className="form-textarea"
                  style={{ minHeight: '78px' }}
                  value={pasteBox}
                  onChange={(e) => setPasteBox(e.target.value)}
                  placeholder="Paste FMLS/GAMLS CSV rows (Address, Price, Beds, Baths, SqFt) OR Ctrl+A / Ctrl+C text from Zillow/Redfin…"
                />
              </div>
              <button type="button" className="btn btn-red btn-sm" onClick={handleImport}>Import Comps</button>
            </div>

            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--border)', color: 'var(--text-muted)', textAlign: 'left' }}>
                    <th style={{ padding: '8px' }}>Use</th>
                    <th style={{ padding: '8px' }}>Address</th>
                    <th style={{ padding: '8px' }}>Status</th>
                    <th style={{ padding: '8px' }}>Price ($)</th>
                    <th style={{ padding: '8px' }}>Beds</th>
                    <th style={{ padding: '8px' }}>Baths</th>
                    <th style={{ padding: '8px' }}>Sq Ft</th>
                    <th style={{ padding: '8px' }}>DOM</th>
                    <th />
                  </tr>
                </thead>
                <tbody>
                  {comps.map((c) => (
                    <tr key={c.id} style={{ borderBottom: '1px solid var(--border)' }}>
                      <td style={{ padding: '6px' }}>
                        <input type="checkbox" checked={c.include} onChange={(e) => updateComp(c.id, 'include', e.target.checked)} />
                      </td>
                      <td style={{ padding: '6px' }}>
                        <input className="form-input" style={{ padding: '6px 8px', minWidth: '180px' }} value={c.address} onChange={(e) => updateComp(c.id, 'address', e.target.value)} />
                      </td>
                      <td style={{ padding: '6px' }}>
                        <select className="form-select" style={{ padding: '6px' }} value={c.status} onChange={(e) => updateComp(c.id, 'status', e.target.value)}>
                          <option>Sold</option>
                          <option>Pending</option>
                          <option>Active</option>
                        </select>
                      </td>
                      <td style={{ padding: '6px' }}>
                        <input className="form-input" type="number" style={{ padding: '6px 8px', width: '110px' }} value={c.price} onChange={(e) => updateComp(c.id, 'price', Number(e.target.value))} />
                      </td>
                      <td style={{ padding: '6px' }}>
                        <input className="form-input" type="number" style={{ padding: '6px 8px', width: '62px' }} value={c.beds} onChange={(e) => updateComp(c.id, 'beds', Number(e.target.value))} />
                      </td>
                      <td style={{ padding: '6px' }}>
                        <input className="form-input" type="number" step="0.5" style={{ padding: '6px 8px', width: '66px' }} value={c.baths} onChange={(e) => updateComp(c.id, 'baths', Number(e.target.value))} />
                      </td>
                      <td style={{ padding: '6px' }}>
                        <input className="form-input" type="number" style={{ padding: '6px 8px', width: '86px' }} value={c.sqft} onChange={(e) => updateComp(c.id, 'sqft', Number(e.target.value))} />
                      </td>
                      <td style={{ padding: '6px' }}>
                        <input className="form-input" type="number" style={{ padding: '6px 8px', width: '64px' }} value={c.dom} onChange={(e) => updateComp(c.id, 'dom', Number(e.target.value))} />
                      </td>
                      <td style={{ padding: '6px' }}>
                        <button type="button" className="btn btn-subtle btn-sm" onClick={() => setComps((p) => p.filter((x) => x.id !== c.id))}>✕</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="cta-strip-grid">
            <div className="tool-panel">
              <h2>3. Adjustment Math &amp; Net Sheet</h2>
              <div className="form-row" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
                <div className="form-field">
                  <label className="form-label">$/Sq Ft Adj.</label>
                  <input className="form-input" type="number" value={rates.sqftRate} onChange={(e) => setRates((p) => ({ ...p, sqftRate: Number(e.target.value) }))} />
                </div>
                <div className="form-field">
                  <label className="form-label">$/Bed Adj.</label>
                  <input className="form-input" type="number" value={rates.bedRate} onChange={(e) => setRates((p) => ({ ...p, bedRate: Number(e.target.value) }))} />
                </div>
                <div className="form-field">
                  <label className="form-label">$/Bath Adj.</label>
                  <input className="form-input" type="number" value={rates.bathRate} onChange={(e) => setRates((p) => ({ ...p, bathRate: Number(e.target.value) }))} />
                </div>
              </div>
              {cmaType === 'seller' && (
                <div className="form-row">
                  <div className="form-field">
                    <label className="form-label">Mortgage Payoff ($)</label>
                    <input className="form-input" type="number" value={net.payoff} onChange={(e) => setNet((p) => ({ ...p, payoff: Number(e.target.value) }))} />
                  </div>
                  <div className="form-field">
                    <label className="form-label">Commission (%)</label>
                    <input className="form-input" type="number" step="0.25" value={net.comm} onChange={(e) => setNet((p) => ({ ...p, comm: Number(e.target.value) }))} />
                  </div>
                  <div className="form-field">
                    <label className="form-label">Closing Costs (%)</label>
                    <input className="form-input" type="number" step="0.25" value={net.closing} onChange={(e) => setNet((p) => ({ ...p, closing: Number(e.target.value) }))} />
                  </div>
                  <div className="form-field">
                    <label className="form-label">Repairs / Credits ($)</label>
                    <input className="form-input" type="number" value={net.repairs} onChange={(e) => setNet((p) => ({ ...p, repairs: Number(e.target.value) }))} />
                  </div>
                </div>
              )}
            </div>

            <div className="tool-panel">
              <h2>4. Agent Branding</h2>
              <div className="form-row">
                <div className="form-field">
                  <label className="form-label">Your Name</label>
                  <input className="form-input" value={agent.name} onChange={(e) => setAgent((p) => ({ ...p, name: e.target.value }))} />
                </div>
                <div className="form-field">
                  <label className="form-label">Phone</label>
                  <input className="form-input" value={agent.phone} onChange={(e) => setAgent((p) => ({ ...p, phone: e.target.value }))} />
                </div>
              </div>
              <div className="form-row">
                <div className="form-field">
                  <label className="form-label">Email</label>
                  <input className="form-input" value={agent.email} onChange={(e) => setAgent((p) => ({ ...p, email: e.target.value }))} />
                </div>
                <div className="form-field">
                  <label className="form-label">Report Accent Color</label>
                  <input className="form-input" type="color" style={{ height: '42px', padding: '4px' }} value={agent.brandColor} onChange={(e) => setAgent((p) => ({ ...p, brandColor: e.target.value }))} />
                </div>
              </div>
              <button type="button" className="btn btn-red" style={{ width: '100%' }} onClick={() => setTab('report')}>
                Preview Client Report →
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="tool-panel">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px', marginBottom: '24px' }}>
            <div>
              <span className="section-label">{cmaType === 'seller' ? 'Seller CMA' : 'Buyer CMA'}</span>
              <h2 style={{ margin: 0, border: 'none', padding: 0, fontSize: '26px' }}>{subject.address}</h2>
              <p style={{ color: 'var(--text-muted)', fontSize: '14px' }}>
                Prepared for {subject.owner} · {subject.beds} Bed / {subject.baths} Bath · {subject.sqft.toLocaleString()} Sq Ft · Avg DOM: {Math.round(analysis.avgDom)} days · Avg $/Sq Ft: {money(analysis.avgPpsf)}
              </p>
            </div>
            <div className="tool-btn-row">
              <button type="button" className="btn btn-subtle btn-sm" onClick={() => window.print()}>Print / Save PDF</button>
              <button type="button" className="btn btn-red btn-sm" onClick={downloadHtmlReport}>⬇ Download HTML</button>
            </div>
          </div>

          <div className="faq-stat-row">
            <div className="faq-stat-box">
              <span>Conservative Range</span>
              <strong>{money(analysis.low)}</strong>
            </div>
            <div className="faq-stat-box" style={{ borderTopColor: agent.brandColor }}>
              <span>Recommended Value</span>
              <strong style={{ color: '#86efac' }}>{money(analysis.avgAdj)}</strong>
            </div>
            <div className="faq-stat-box">
              <span>Upper Range</span>
              <strong>{money(analysis.high)}</strong>
            </div>
          </div>

          {cmaType === 'seller' && (
            <>
              <h3 style={{ marginBottom: '12px' }}>Estimated Seller Net Proceeds</h3>
              <div className="faq-stat-row">
                <div className="faq-stat-box">
                  <span>Net at {money(analysis.low)}</span>
                  <strong>{money(analysis.netLow)}</strong>
                </div>
                <div className="faq-stat-box">
                  <span>Net at {money(analysis.avgAdj)}</span>
                  <strong>{money(analysis.netRec)}</strong>
                </div>
                <div className="faq-stat-box">
                  <span>Net at {money(analysis.high)}</span>
                  <strong>{money(analysis.netHigh)}</strong>
                </div>
              </div>
            </>
          )}

          <h3 style={{ marginBottom: '12px' }}>Adjusted Comparables Breakdown</h3>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13.5px' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--border)', color: 'var(--text-muted)', textAlign: 'left' }}>
                  <th style={{ padding: '10px' }}>Address</th>
                  <th style={{ padding: '10px' }}>Status</th>
                  <th style={{ padding: '10px' }}>Specs</th>
                  <th style={{ padding: '10px' }}>Sale / List</th>
                  <th style={{ padding: '10px' }}>Total Adj.</th>
                  <th style={{ padding: '10px' }}>Adjusted Value</th>
                </tr>
              </thead>
              <tbody>
                {analysis.rows.map((r) => (
                  <tr key={r.id} style={{ borderBottom: '1px solid var(--border)' }}>
                    <td style={{ padding: '10px', fontWeight: 600 }}>{r.address}</td>
                    <td style={{ padding: '10px' }}>{r.status}</td>
                    <td style={{ padding: '10px' }}>{r.beds}bd / {r.baths}ba · {r.sqft.toLocaleString()} sf</td>
                    <td style={{ padding: '10px' }}>{money(r.price)}</td>
                    <td style={{ padding: '10px', color: r.totalAdj >= 0 ? '#86efac' : '#fca5a5' }}>
                      {r.totalAdj >= 0 ? '+' : ''}{money(r.totalAdj)}
                    </td>
                    <td style={{ padding: '10px', fontWeight: 700 }}>{money(r.adjusted)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {toast && <div className="tool-toast">{toast}</div>}
    </div>
  )
}
