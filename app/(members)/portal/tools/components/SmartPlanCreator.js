'use client'
import { useState, useMemo } from 'react'

const LEAD_TYPES = [
  { id: 'buyer', label: 'New Buyer Lead', hook: 'updated MLS listings matching your criteria' },
  { id: 'luxury_buyer', label: 'Luxury Buyer', hook: 'private and off-market luxury opportunities' },
  { id: 'new_construction', label: 'New Construction Buyer', hook: 'builder incentives and new-home communities' },
  { id: 'relocation', label: 'Relocation Lead', hook: 'our Cherokee County & North Metro Relocation Guide' },
  { id: 'investor', label: 'Real Estate Investor', hook: 'cash-flow and value-add opportunities' },
  { id: 'seller', label: 'New Seller Lead', hook: 'a custom neighborhood equity & pricing report' },
  { id: 'luxury_seller', label: 'Luxury Seller', hook: 'our bespoke KW Luxury marketing plan' },
  { id: 'fsbo', label: 'FSBO Homeowner', hook: 'a complimentary net-sheet & buyer-reach comparison' },
  { id: 'expired', label: 'Expired Listing', hook: 'a fresh-eyes relaunch audit for your property' },
  { id: 'open_house', label: 'Open House Visitor', hook: 'similar homes nearby and upcoming listings' },
]

const CADENCES = {
  fast: { label: '14-Day Speed-to-Lead', days: [1, 2, 4, 6, 9, 12, 14] },
  balanced: { label: '30-Day Conversion Plan', days: [1, 3, 7, 12, 18, 24, 30] },
  nurture: { label: '90-Day Long-Term Nurture', days: [1, 7, 18, 30, 48, 68, 90] },
}

export default function SmartPlanCreator() {
  const [leadId, setLeadId] = useState('buyer')
  const [cadenceId, setCadenceId] = useState('balanced')
  const [tone, setTone] = useState('warm')
  const [agentName, setAgentName] = useState('Jane Smith')
  const [market, setMarket] = useState('Woodstock & Canton, GA')
  const [phone, setPhone] = useState('678-555-0192')
  const [website, setWebsite] = useState('janesmith.kw.com')
  const [toast, setToast] = useState('')

  const lead = LEAD_TYPES.find((l) => l.id === leadId) || LEAD_TYPES[0]
  const cadence = CADENCES[cadenceId]

  const steps = useMemo(() => {
    const d = cadence.days
    const hi = tone === 'direct' ? 'Hi [First Name],' : tone === 'professional' ? 'Hello [First Name],' : 'Hey [First Name]!'
    const sig = `${agentName} · Keller Williams Realty Partners · ${phone}`

    return [
      {
        day: d[0],
        type: 'SMS',
        title: 'Instant First Touch',
        body: `${hi} It's ${agentName} with Keller Williams Realty Partners in ${market}. Thanks for connecting! I'd love to send over ${lead.hook}. What's the best email for you, or do you prefer texting?`,
      },
      {
        day: d[1],
        type: 'Call Task',
        title: 'Quick Intro Call + Voicemail',
        body: `Call Script: "${hi} This is ${agentName} with KW Partners in ${market}. I wanted to put a voice to the name and ask one quick question about your timeline so I only send you what's actually helpful. Call or text me back at ${phone} whenever it's convenient."`,
      },
      {
        day: d[2],
        type: 'Email',
        title: `Value Delivery: ${lead.label}`,
        subject: `Quick resource for your ${market} plans`,
        body: `${hi}\n\nI put together ${lead.hook} specifically for ${market}.\n\nWhether your timeline is 30 days or 12 months, having accurate local data upfront saves time and stress. You can also browse live listings anytime at ${website}.\n\nReply with your #1 question right now and I'll send a straight answer—no pressure.\n\nBest,\n${sig}`,
      },
      {
        day: d[3],
        type: 'SMS',
        title: 'Low-Friction Question Text',
        body: `${hi} Quick question as you look at ${market}—are you thinking about making a move in the next 3 months, or just exploring options for later this year? Either way is totally fine! — ${agentName}`,
      },
      {
        day: d[4],
        type: 'Email',
        title: 'Local Market Insight & Proof',
        subject: `What's actually happening in ${market} right now`,
        body: `${hi}\n\nHeadlines talk about national real estate, but neighborhoods in ${market} behave very differently street by street.\n\nRight now, the biggest advantage for a ${lead.label.toLowerCase()} is knowing which listings are sitting vs. moving fast—and structuring terms that protect your bottom line.\n\nWant me to run a 5-minute custom breakdown for your target area?\n\n${sig}`,
      },
      {
        day: d[5],
        type: 'Call Task',
        title: 'Value Check-In Call',
        body: `Check-In Script: "Hey [First Name], ${agentName} at KW Partners checking in—I saw a couple of noteworthy updates in ${market} that reminded me of our last note. Give me a ring or shoot a quick text if you'd like me to send them over!"`,
      },
      {
        day: d[6],
        type: 'SMS',
        title: 'Polite Re-Engagement / Loop Trigger',
        body: `${hi} Just checking in—should I keep sending ${market} updates your way, or pause until you're closer to making a move? Just reply KEEP or PAUSE and I'll set it up for you. — ${agentName}`,
      },
    ]
  }, [lead, cadence, tone, agentName, market, phone, website])

  const exportAll = useMemo(() => {
    const header = `KW COMMAND SMARTPLAN: ${lead.label} (${cadence.label})\nMarket: ${market} | Agent: ${agentName}\n==============================================================\n\n`
    return (
      header +
      steps
        .map((s, idx) => {
          const delay = idx === 0 ? '' : `-> Set Delay: ${s.day - steps[idx - 1].day} day(s)\n\n`
          return `${delay}STEP ${idx + 1} (Day ${s.day}) — [${s.type}] ${s.title}\n${s.subject ? `Subject: ${s.subject}\n` : ''}${s.body}`
        })
        .join('\n\n--------------------------------------------------------------\n\n')
    )
  }, [lead, cadence, market, agentName, steps])

  async function copy(text, label) {
    await navigator.clipboard.writeText(text)
    setToast(`Copied ${label}!`)
    setTimeout(() => setToast(''), 2200)
  }

  return (
    <div className="tool-workspace">
      <div className="tool-panel tool-panel-sticky">
        <h2>SmartPlan Setup</h2>

        <div className="form-field">
          <label className="form-label">Lead Type (10)</label>
          <select className="form-select" value={leadId} onChange={(e) => setLeadId(e.target.value)}>
            {LEAD_TYPES.map((l) => (
              <option key={l.id} value={l.id}>{l.label}</option>
            ))}
          </select>
        </div>

        <div className="form-field">
          <label className="form-label">Cadence</label>
          <div className="tool-chip-grid">
            {Object.entries(CADENCES).map(([id, c]) => (
              <button
                key={id}
                type="button"
                onClick={() => setCadenceId(id)}
                className={`tool-chip${cadenceId === id ? ' tool-chip-active' : ''}`}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>

        <div className="form-field">
          <label className="form-label">Voice / Tone</label>
          <div className="tool-chip-grid">
            {[
              ['warm', 'Warm'],
              ['professional', 'Professional'],
              ['direct', 'Concise & Direct'],
            ].map(([id, lbl]) => (
              <button
                key={id}
                type="button"
                onClick={() => setTone(id)}
                className={`tool-chip${tone === id ? ' tool-chip-active' : ''}`}
              >
                {lbl}
              </button>
            ))}
          </div>
        </div>

        <div className="form-field">
          <label className="form-label">Agent Name</label>
          <input className="form-input" value={agentName} onChange={(e) => setAgentName(e.target.value)} />
        </div>
        <div className="form-field">
          <label className="form-label">Market Area</label>
          <input className="form-input" value={market} onChange={(e) => setMarket(e.target.value)} />
        </div>
        <div className="form-row">
          <div className="form-field">
            <label className="form-label">Phone</label>
            <input className="form-input" value={phone} onChange={(e) => setPhone(e.target.value)} />
          </div>
          <div className="form-field">
            <label className="form-label">Website</label>
            <input className="form-input" value={website} onChange={(e) => setWebsite(e.target.value)} />
          </div>
        </div>

        <button type="button" className="btn btn-red" style={{ width: '100%' }} onClick={() => copy(exportAll, 'full SmartPlan')}>
          Copy Full SmartPlan for KW Command
        </button>
      </div>

      <div className="tool-card-stack">
        {steps.map((s, idx) => (
          <div key={idx} className="tool-item-card">
            <div className="tool-item-head">
              <div>
                <span className="tool-cat-tag">Day {s.day} · {s.type}</span>
                <h3 style={{ marginTop: '3px' }}>{s.title}</h3>
              </div>
              <button
                type="button"
                className="btn btn-subtle btn-sm"
                onClick={() => copy((s.subject ? `Subject: ${s.subject}\n\n` : '') + s.body, `Day ${s.day}`)}
              >
                Copy Step
              </button>
            </div>
            {s.subject && (
              <div style={{ fontSize: '13.5px', fontWeight: 700, color: '#fff', marginBottom: '8px' }}>
                Subject: {s.subject}
              </div>
            )}
            <div className="tool-output-box" style={{ fontFamily: 'inherit' }}>{s.body}</div>
          </div>
        ))}
      </div>

      {toast && <div className="tool-toast">{toast}</div>}
    </div>
  )
}
