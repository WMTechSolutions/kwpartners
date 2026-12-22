'use client'
import { useState, useMemo } from 'react'

const TOPICS = {
  maint: {
    label: 'Home Maintenance & Value Tips',
    heading: 'Smart Seasonal Home Maintenance That Protects Equity',
    body: 'A quick 30-minute seasonal checkup—HVAC filter swap, gutter clearing, caulk inspection around windows and baths, and testing smoke/CO detectors—prevents expensive surprises and keeps your home inspection-ready year-round.',
  },
  goals: {
    label: 'Setting Your 2027 Real Estate Goals',
    heading: 'Mapping Out Your Next Real Estate Move',
    body: 'Whether you are considering upsizing, downsizing, buying an investment property, or simply refinancing when rates cooperate, starting with a clear 12-month equity and budget snapshot gives you options before you feel rushed.',
  },
  finance: {
    label: 'Getting Finances Ready to Move',
    heading: '3 Financial Moves Before Buying or Selling',
    body: '1) Pull a fresh credit check and avoid opening new credit lines before pre-approval. 2) Request a realistic Seller Net Sheet so you know your true walk-away equity. 3) Connect with a trusted local lender early to compare loan scenarios.',
  },
  value: {
    label: "Understanding Home Value & Equity",
    heading: "What Actually Drives Your Home's Value Today",
    body: 'Automated websites look at broad zip-code averages—they miss floor-plan flow, lot privacy, natural light, and recent renovations. A local Comparative Market Analysis shows how active buyers are actually pricing homes on your street.',
  },
  energy: {
    label: 'Energy Savings & Home Comfort',
    heading: 'Easy Ways to Cut Monthly Utility Bills',
    body: 'Smart thermostats, attic insulation checks, LED bulbs, and weather-stripping exterior doors deliver fast monthly savings—and energy-efficient homes consistently stand out during buyer showings.',
  },
  declutter: {
    label: 'Declutter & Reset Your Space',
    heading: 'Simple Room-by-Room Home Reset',
    body: 'Tackling one closet or cabinet per weekend builds momentum without overwhelm. Bonus: donating gently used items locally supports neighbors in Cherokee County while making every room feel brighter and larger.',
  },
}

const LOCAL_CATS = ['Community Events', 'Parks & Outdoors', 'Dining & Shopping', 'Family & Schools', 'Arts & Culture']

export default function MonthlyNewsletterEditor() {
  const [agent, setAgent] = useState({
    name: 'Jane Smith',
    brokerage: 'Keller Williams Realty Partners',
    phone: '678-555-0192',
    email: 'janesmith@kw.com',
    area: 'Woodstock & Canton, GA',
  })
  const [topicId, setTopicId] = useState('maint')
  const [localCat, setLocalCat] = useState('Community Events')
  const [buyerNote, setBuyerNote] = useState(
    'Buyers in Cherokee County have more choices and negotiating room than in past peak-frenzy years—preparation and strong local pre-approval remain the keys to winning the right home without overpaying.'
  )
  const [sellerNote, setSellerNote] = useState(
    'Move-in-ready homes that are priced accurately from Day 1 continue to attract strong offers. Presentation, photography, and hyper-local pricing strategy matter more than ever.'
  )
  const [localText, setLocalText] = useState(
    'Around Woodstock & Canton this month: check out Downtown Woodstock concerts, local farmers markets, and walking trails at Olde Rope Mill Park. [Swap in 1–2 specific dates happening this month!]'
  )
  const [toast, setToast] = useState('')

  const topic = TOPICS[topicId] || TOPICS.maint

  function fillLocal() {
    const map = {
      'Community Events': `Around ${agent.area} this month: keep an eye out for downtown concerts, seasonal markets, and charity fundraisers. [Add 1–2 specific local event dates here.]`,
      'Parks & Outdoors': `Outdoor picks around ${agent.area}: enjoy walking trails, greenways, and local parks this month. [Add your favorite trail or park event here.]`,
      'Dining & Shopping': `Local favorites around ${agent.area}: support independent coffee shops, restaurants, and boutiques downtown. [Mention a favorite new restaurant or shop.]`,
      'Family & Schools': `Community & school calendar highlights for ${agent.area}: sports registrations, library workshops, and weekend family outings. [Add local dates.]`,
      'Arts & Culture': `Arts & entertainment around ${agent.area}: local theater, live music nights, and gallery showcases worth adding to your calendar.`,
    }
    setLocalText(map[localCat] || map['Community Events'])
  }

  const plainText = useMemo(() => {
    return [
      `MONTHLY REAL ESTATE NEWSLETTER — ${agent.area.toUpperCase()}`,
      `From ${agent.name} · ${agent.brokerage}`,
      '',
      'FOR BUYERS',
      buyerNote,
      '',
      'FOR SELLERS',
      sellerNote,
      '',
      topic.heading.toUpperCase(),
      topic.body,
      '',
      `${localCat.toUpperCase()} IN ${agent.area.toUpperCase()}`,
      localText,
      '',
      `Questions about buying, selling, or your home's current value? Reply to this email or call/text ${agent.phone}.`,
      '',
      `${agent.name} | ${agent.brokerage}`,
      `${agent.phone} · ${agent.email}`,
    ].join('\n')
  }, [agent, buyerNote, sellerNote, topic, localCat, localText])

  const richHtml = useMemo(() => {
    return `<div style="font-family:Arial,sans-serif;max-width:620px;margin:0 auto;color:#222;line-height:1.6;">
  <div style="background:#b40101;color:#fff;padding:22px 24px;">
    <div style="font-size:11px;letter-spacing:2px;text-transform:uppercase;">Monthly Local Newsletter</div>
    <h1 style="margin:6px 0 0;font-size:24px;">${agent.area} Real Estate Update</h1>
  </div>
  <div style="padding:24px;border:1px solid #e5e5e5;">
    <h2 style="color:#b40101;font-size:17px;margin-top:0;">For Buyers</h2>
    <p>${buyerNote}</p>
    <h2 style="color:#b40101;font-size:17px;">For Sellers</h2>
    <p>${sellerNote}</p>
    <h2 style="color:#b40101;font-size:17px;">${topic.heading}</h2>
    <p>${topic.body}</p>
    <h2 style="color:#b40101;font-size:17px;">${localCat} in ${agent.area}</h2>
    <p>${localText}</p>
    <hr style="border:none;border-top:1px solid #e5e5e5;margin:22px 0;" />
    <p style="font-size:13px;color:#555;"><strong>${agent.name}</strong> · ${agent.brokerage}<br/>${agent.phone} · ${agent.email}</p>
  </div>
</div>`
  }, [agent, buyerNote, sellerNote, topic, localCat, localText])

  async function copy(text, label) {
    await navigator.clipboard.writeText(text)
    setToast(`Copied ${label}!`)
    setTimeout(() => setToast(''), 2200)
  }

  return (
    <div className="tool-workspace tool-workspace-wide">
      <div className="tool-panel">
        <h2>1. Customize Newsletter</h2>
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
            <label className="form-label">Local Area</label>
            <input className="form-input" value={agent.area} onChange={(e) => setAgent((p) => ({ ...p, area: e.target.value }))} />
          </div>
        </div>

        <div className="form-field">
          <label className="form-label">Feature ("Toss-Up") Topic</label>
          <select className="form-select" value={topicId} onChange={(e) => setTopicId(e.target.value)}>
            {Object.entries(TOPICS).map(([id, t]) => (
              <option key={id} value={id}>{t.label}</option>
            ))}
          </select>
        </div>

        <div className="form-field">
          <label className="form-label">Buyer Section</label>
          <textarea className="form-textarea" style={{ minHeight: '72px' }} value={buyerNote} onChange={(e) => setBuyerNote(e.target.value)} />
        </div>
        <div className="form-field">
          <label className="form-label">Seller Section</label>
          <textarea className="form-textarea" style={{ minHeight: '72px' }} value={sellerNote} onChange={(e) => setSellerNote(e.target.value)} />
        </div>

        <div className="form-row">
          <div className="form-field">
            <label className="form-label">Local Section Theme</label>
            <select className="form-select" value={localCat} onChange={(e) => setLocalCat(e.target.value)}>
              {LOCAL_CATS.map((c) => <option key={c}>{c}</option>)}
            </select>
          </div>
          <div className="form-field" style={{ justifyContent: 'flex-end' }}>
            <button type="button" className="btn btn-subtle" onClick={fillLocal}>Fill Local Section</button>
          </div>
        </div>

        <div className="form-field">
          <label className="form-label">Local Highlights Copy</label>
          <textarea className="form-textarea" style={{ minHeight: '72px' }} value={localText} onChange={(e) => setLocalText(e.target.value)} />
        </div>

        <div className="tool-btn-row">
          <button type="button" className="btn btn-red" onClick={() => copy(richHtml, 'HTML newsletter (for Command/Mailchimp)')}>
            Copy HTML Newsletter
          </button>
          <button type="button" className="btn btn-subtle btn-sm" onClick={() => copy(plainText, 'plain text newsletter')}>
            Copy Plain Text
          </button>
        </div>
      </div>

      <div className="tool-panel tool-panel-sticky">
        <h2>2. Live Newsletter Preview</h2>
        <div style={{ background: '#ffffff', borderRadius: '6px', overflow: 'hidden', color: '#222' }}>
          <div style={{ background: '#b40101', color: '#fff', padding: '20px 24px' }}>
            <div style={{ fontSize: '11px', letterSpacing: '0.14em', textTransform: 'uppercase', opacity: 0.9 }}>Monthly Local Newsletter</div>
            <div style={{ fontSize: '22px', fontWeight: 700, marginTop: '4px' }}>{agent.area} Real Estate Update</div>
          </div>
          <div style={{ padding: '22px 24px', fontSize: '14px', lineHeight: 1.65 }}>
            <h3 style={{ color: '#b40101', fontSize: '16px', marginBottom: '6px' }}>For Buyers</h3>
            <p style={{ marginBottom: '16px', color: '#333' }}>{buyerNote}</p>
            <h3 style={{ color: '#b40101', fontSize: '16px', marginBottom: '6px' }}>For Sellers</h3>
            <p style={{ marginBottom: '16px', color: '#333' }}>{sellerNote}</p>
            <h3 style={{ color: '#b40101', fontSize: '16px', marginBottom: '6px' }}>{topic.heading}</h3>
            <p style={{ marginBottom: '16px', color: '#333' }}>{topic.body}</p>
            <h3 style={{ color: '#b40101', fontSize: '16px', marginBottom: '6px' }}>{localCat} in {agent.area}</h3>
            <p style={{ marginBottom: '18px', color: '#333' }}>{localText}</p>
            <div style={{ borderTop: '1px solid #e5e5e5', paddingTop: '14px', fontSize: '13px', color: '#555' }}>
              <strong>{agent.name}</strong> · {agent.brokerage}<br />
              {agent.phone} · {agent.email}
            </div>
          </div>
        </div>
      </div>

      {toast && <div className="tool-toast">{toast}</div>}
    </div>
  )
}
