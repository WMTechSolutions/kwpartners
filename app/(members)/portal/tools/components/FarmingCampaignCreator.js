'use client'
import { useState, useEffect, useMemo } from 'react'
import QRCode from 'qrcode'

const CAMPAIGNS = [
  { id: 'just-listed', label: 'Just Listed', angle: 'a brand-new listing just hit the market right here in' },
  { id: 'just-sold', label: 'Just Sold', angle: 'another neighbor just closed—and strong buyer demand remains in' },
  { id: 'price-reduction', label: 'Price Improvement', angle: 'a timely price adjustment created fresh buyer activity in' },
  { id: 'expired', label: 'Expired / Fresh Start', angle: 'homes that sit often just need a sharper pricing and marketing launch in' },
  { id: 'market-update', label: 'Market Update', angle: 'here is your latest snapshot of prices, days on market, and inventory in' },
  { id: 'spring', label: 'Spring Market', angle: 'spring buyer traffic is ramping up across' },
  { id: 'summer', label: 'Summer Market', angle: 'summer relocation and move-up buyers are actively touring' },
  { id: 'fall', label: 'Fall Market', angle: 'serious fall buyers are looking to settle before the holidays in' },
  { id: 'holiday', label: 'Holiday Appreciation', angle: 'thank you for making this such a wonderful community in' },
  { id: 'intro', label: 'Farm Introduction', angle: 'I wanted to introduce myself as your local neighborhood real estate resource for' },
  { id: 'drip-12', label: '12-Month Drip Calendar', angle: 'a year-round consistency plan to stay top-of-mind in' },
]

const DRIP_MONTHS = [
  'Jan: Annual Year-in-Review Market Snapshot Postcard + Equity Check Offer',
  'Feb: Local Love — Favorite Coffee Shops & Small Businesses Email + Social',
  'Mar: Spring Prep Checklist (Top 5 High-ROI Updates Before Listing) Door Hanger',
  'Apr: Spring Market Update Postcard + Recent Sales Table',
  'May: Community Yard Sale / School-Year Wrap-Up Neighbor Letter',
  'Jun: Mid-Year Equity & Value Review Email + QR Card',
  'Jul: Summer Events & Local Parks Guide Social + Postcard',
  'Aug: Back-to-School Market Shift Update & Buyer Demand Letter',
  'Sep: Fall Curb Appeal & Maintenance Checklist Postcard',
  'Oct: Autumn Local Market Stats & Year-End Selling Timeline Email',
  'Nov: Gratitude / Pie Giveaway or Nonprofit Drive Invitation',
  'Dec: Holiday Greetings + Next-Year Market Outlook Postcard',
]

export default function FarmingCampaignCreator() {
  const [form, setForm] = useState({
    agentName: 'Jane Smith',
    brokerage: 'Keller Williams Realty Partners',
    phone: '678-555-0192',
    email: 'janesmith@kw.com',
    website: 'https://janesmith.kw.com',
    farmName: 'Towne Lake',
    city: 'Woodstock',
    state: 'GA',
    homesCount: '650',
    avgSold: '$535,000',
    dom: '26',
    lts: '98.4%',
    moi: '2.4',
    sold90: '18',
    active: '11',
  })
  const [campId, setCampId] = useState('market-update')
  const [profiles, setProfiles] = useState({})
  const [profileName, setProfileName] = useState('')
  const [qrUrl, setQrUrl] = useState('')
  const [toast, setToast] = useState('')

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('kwrp_farm_profiles_v1') || '{}')
      if (saved && typeof saved === 'object') setProfiles(saved)
    } catch {}
  }, [])

  useEffect(() => {
    const u = form.website.trim() || 'https://kwcherokee.kw.com/search'
    QRCode.toDataURL(u.startsWith('http') ? u : `https://${u}`, { width: 220, margin: 1 })
      .then(setQrUrl)
      .catch(() => setQrUrl(''))
  }, [form.website])

  function setF(k, v) {
    setForm((p) => ({ ...p, [k]: v }))
  }

  function flash(m) {
    setToast(m)
    setTimeout(() => setToast(''), 2200)
  }

  function saveProfile() {
    const name = profileName.trim() || form.farmName || 'My Farm'
    const next = { ...profiles, [name]: form }
    setProfiles(next)
    setProfileName('')
    try {
      localStorage.setItem('kwrp_farm_profiles_v1', JSON.stringify(next))
    } catch {}
    flash(`Saved farm profile "${name}"!`)
  }

  const camp = CAMPAIGNS.find((c) => c.id === campId) || CAMPAIGNS[0]

  const assets = useMemo(() => {
    const loc = `${form.farmName} (${form.city}, ${form.state})`
    const statsLine = `Avg Sold: ${form.avgSold} · Avg DOM: ${form.dom} days · List-to-Sale: ${form.lts} · Active: ${form.active} · Sold (90d): ${form.sold90}`

    if (camp.id === 'drip-12') {
      return [
        {
          format: '12-Month Geographic Farming Calendar',
          body: `12-Month Farming Plan for ${loc} (${form.homesCount} homes)\nPrepared by ${form.agentName} · ${form.brokerage}\n\n${DRIP_MONTHS.map((m, i) => `${i + 1}. ${m}`).join('\n')}\n\nPro Tip: Use KWRP's BULK Mail program ($20/yr, 200-piece minimum) under Resource Links -> BULK Mail to cut postage costs on every monthly mailer.`,
        },
      ]
    }

    return [
      {
        format: 'Postcard Copy (Front & Back)',
        body: `FRONT HEADLINE:\n${camp.label.toUpperCase()} IN ${form.farmName.toUpperCase()}!\n\nFRONT SUBHEAD:\n${statsLine}\n\nBACK COPY:\nHi ${form.farmName} Neighbor,\n\nI'm reaching out because ${camp.angle} ${loc}. With ${form.sold90} homes sold over the past 90 days at an average price of ${form.avgSold} (${form.dom} average days on market), homeowners here have strong equity.\n\nScan the QR code or visit ${form.website} for a no-obligation breakdown of what recent ${form.farmName} sales mean for your home.\n\n${form.agentName} | ${form.brokerage}\n${form.phone} | ${form.email}`,
      },
      {
        format: 'Neighbor Letter',
        body: `Dear ${form.farmName} Homeowner,\n\nAs a local specialist serving ${form.city}, I track every sale and listing in ${form.farmName} closely. Right now, ${camp.angle} ${loc}.\n\nLatest ${form.farmName} Snapshot:\n• Average Sale Price: ${form.avgSold}\n• Average Days on Market: ${form.dom}\n• List-to-Sale Ratio: ${form.lts}\n• Active Listings: ${form.active} | Months of Inventory: ${form.moi}\n\nEven if you aren't planning to sell soon, knowing your real market equity helps with refinancing, renovations, and long-term planning. Call or text me anytime at ${form.phone} for a complimentary neighborhood report.\n\nWarmly,\n${form.agentName}\n${form.brokerage} · 678-494-0644`,
      },
      {
        format: 'Email Broadcast (KW Command)',
        body: `Subject: ${form.farmName} ${camp.label} + Latest ${form.city} Numbers\n\nHi [First Name],\n\nQuick neighborhood update for ${form.farmName}—${camp.angle} ${loc}.\n\nHere are the current numbers:\n- Avg Sold Price: ${form.avgSold}\n- Avg Days on Market: ${form.dom}\n- Sold Last 90 Days: ${form.sold90}\n- Currently Active: ${form.active}\n\nReply "REPORT" and I'll send over the exact street-by-street comps near your address.\n\nBest,\n${form.agentName}\n${form.phone} | ${form.website}`,
      },
      {
        format: 'Social Media Caption (IG / FB)',
        body: `🏡 ${form.farmName} (${form.city}) ${camp.label}!\n\nDid you know ${form.sold90} homes sold in ${form.farmName} over the last 90 days at an average of ${form.avgSold} and ${form.dom} days on market?\n\nWith only ${form.active} homes currently active (${form.moi} months of inventory), well-prepared homes are still drawing serious attention.\n\nCurious what your ${form.farmName} home could command in today's market? Comment "${form.farmName.toUpperCase()}" or DM me for a free local equity breakdown.\n\n#${form.city.replace(/\s+/g, '')}RealEstate #${form.farmName.replace(/\s+/g, '')} #CherokeeCountyGA #KWPartners`,
      },
      {
        format: 'Door Hanger Copy',
        body: `TOP: ${camp.label.toUpperCase()} IN ${form.farmName.toUpperCase()}\n\nMIDDLE:\n${form.avgSold} Avg Sold | ${form.dom} Days on Market | ${form.lts} List-to-Sale\n\nHi Neighbor! I was in ${form.farmName} today and wanted to drop off our latest neighborhood snapshot. Scan the QR code for recent sales on your street.\n\nBOTTOM:\n${form.agentName} · ${form.phone}\n${form.brokerage}`,
      },
      {
        format: '45-Second Video / Reel Script',
        body: `[HOOK - 0:00] "Live in ${form.farmName}? Here's what just happened with home prices over the last 90 days."\n[DATA - 0:08] "${form.sold90} homes closed at an average of ${form.avgSold}, averaging ${form.dom} days on market and ${form.lts} of asking price."\n[INSIGHT - 0:22] "With just ${form.active} homes active right now, ${camp.angle} ${form.farmName}."\n[CTA - 0:35] "Want the exact numbers for your street? Click the link in my bio or text me at ${form.phone} and I'll send it right over."`,
      },
    ]
  }, [form, camp])

  function exportCsv() {
    const rows = [['Campaign', 'Format', 'Copy']]
    assets.forEach((a) => rows.push([camp.label, a.format, a.body]))
    const csv = rows.map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(',')).join('\n')
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = `farming-${form.farmName.toLowerCase().replace(/\s+/g, '-')}-${camp.id}.csv`
    a.click()
    flash('Exported CSV!')
  }

  async function copy(text, label) {
    await navigator.clipboard.writeText(text)
    flash(`Copied ${label}!`)
  }

  return (
    <div className="tool-workspace tool-workspace-wide">
      <div className="tool-panel">
        <h2>Farm Area &amp; Market Stats</h2>

        <div className="form-row">
          <div className="form-field">
            <label className="form-label">Save Profile As</label>
            <input className="form-input" value={profileName} onChange={(e) => setProfileName(e.target.value)} placeholder="e.g. Towne Lake" />
          </div>
          <div className="form-field" style={{ justifyContent: 'flex-end' }}>
            <button type="button" className="btn btn-subtle" onClick={saveProfile}>Save Farm</button>
          </div>
        </div>

        {Object.keys(profiles).length > 0 && (
          <div className="form-field">
            <label className="form-label">Load Saved Farm</label>
            <select
              className="form-select"
              defaultValue=""
              onChange={(e) => {
                if (profiles[e.target.value]) {
                  setForm(profiles[e.target.value])
                  flash(`Loaded "${e.target.value}"`)
                }
              }}
            >
              <option value="" disabled>Select saved farm…</option>
              {Object.keys(profiles).map((k) => (
                <option key={k} value={k}>{k}</option>
              ))}
            </select>
          </div>
        )}

        <div className="tool-divider" />

        <div className="form-row">
          <div className="form-field">
            <label className="form-label">Farm Neighborhood</label>
            <input className="form-input" value={form.farmName} onChange={(e) => setF('farmName', e.target.value)} />
          </div>
          <div className="form-field">
            <label className="form-label">City</label>
            <input className="form-input" value={form.city} onChange={(e) => setF('city', e.target.value)} />
          </div>
        </div>

        <div className="form-row">
          <div className="form-field">
            <label className="form-label">Avg Sold Price</label>
            <input className="form-input" value={form.avgSold} onChange={(e) => setF('avgSold', e.target.value)} />
          </div>
          <div className="form-field">
            <label className="form-label">Avg Days on Market</label>
            <input className="form-input" value={form.dom} onChange={(e) => setF('dom', e.target.value)} />
          </div>
        </div>

        <div className="form-row">
          <div className="form-field">
            <label className="form-label">List-to-Sale %</label>
            <input className="form-input" value={form.lts} onChange={(e) => setF('lts', e.target.value)} />
          </div>
          <div className="form-field">
            <label className="form-label">Months Inventory</label>
            <input className="form-input" value={form.moi} onChange={(e) => setF('moi', e.target.value)} />
          </div>
        </div>

        <div className="form-row">
          <div className="form-field">
            <label className="form-label">Active Listings</label>
            <input className="form-input" value={form.active} onChange={(e) => setF('active', e.target.value)} />
          </div>
          <div className="form-field">
            <label className="form-label">Sold (Last 90d)</label>
            <input className="form-input" value={form.sold90} onChange={(e) => setF('sold90', e.target.value)} />
          </div>
        </div>

        <div className="tool-divider" />
        <div className="form-row">
          <div className="form-field">
            <label className="form-label">Agent Name</label>
            <input className="form-input" value={form.agentName} onChange={(e) => setF('agentName', e.target.value)} />
          </div>
          <div className="form-field">
            <label className="form-label">Phone</label>
            <input className="form-input" value={form.phone} onChange={(e) => setF('phone', e.target.value)} />
          </div>
        </div>
        <div className="form-field">
          <label className="form-label">QR / Landing Page URL</label>
          <input className="form-input" value={form.website} onChange={(e) => setF('website', e.target.value)} />
        </div>

        {qrUrl && (
          <div style={{ textAlign: 'center', padding: '14px', background: '#141414', borderRadius: '6px', border: '1px solid var(--border)', marginBottom: '14px' }}>
            <img src={qrUrl} alt="Farm QR" style={{ width: '120px', height: '120px', margin: '0 auto 8px' }} />
            <a href={qrUrl} download={`farm-qr-${form.farmName.toLowerCase().replace(/\s+/g, '-')}.png`} className="btn btn-subtle btn-sm">
              ⬇ Download Postcard QR
            </a>
          </div>
        )}

        <button type="button" className="btn btn-red" style={{ width: '100%' }} onClick={exportCsv}>
          ⬇ Export Campaign to CSV
        </button>
      </div>

      <div>
        <div className="form-label" style={{ marginBottom: '8px' }}>Choose Campaign (11)</div>
        <div className="tool-chip-grid" style={{ marginBottom: '20px' }}>
          {CAMPAIGNS.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setCampId(c.id)}
              className={`tool-chip${campId === c.id ? ' tool-chip-active' : ''}`}
            >
              {c.label}
            </button>
          ))}
        </div>

        <div className="tool-card-stack">
          {assets.map((a) => (
            <div key={a.format} className="tool-item-card">
              <div className="tool-item-head">
                <h3>{a.format}</h3>
                <button type="button" className="btn btn-subtle btn-sm" onClick={() => copy(a.body, a.format)}>
                  Copy
                </button>
              </div>
              <div className="tool-output-box" style={{ fontFamily: 'inherit' }}>{a.body}</div>
            </div>
          ))}
        </div>
      </div>

      {toast && <div className="tool-toast">{toast}</div>}
    </div>
  )
}
