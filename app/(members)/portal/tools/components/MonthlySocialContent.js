'use client'
import { useState, useMemo } from 'react'

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']

const SEASONAL_HOOKS = {
  January: ['New Year Home Goals', 'Winter Home Maintenance Check', 'Homestead Exemption Filing Reminder'],
  February: ['Love Where You Live Spotlight', 'Pre-Spring Seller Prep Checklist', 'Support Local Small Businesses'],
  March: ['Spring Market Kickoff Update', 'Curb Appeal Weekend Wins', 'First-Time Buyer Myth Bust'],
  April: ['Spring Inventory & Buyer Demand', 'Tax Refund to Down Payment Ideas', 'Outdoor Living Trends'],
  May: ['Summer Move Timeline Planning', 'School-Year Wrap-Up Community Post', 'Open House Weekend Tips'],
  June: ['Mid-Year Home Equity Checkup', 'Summer Energy-Saving Tips', 'Favorite Local Parks & Trails'],
  July: ['Mid-Summer Market Snapshot', 'Staycation & Local Events Guide', 'Backyard Features Buyers Love'],
  August: ['Back-to-School Routine & Home Organization', 'Late-Summer Buyer Opportunities', 'Neighborhood Coffee Run'],
  September: ['Fall Market Shift Explained', 'Autumn Home Maintenance Checklist', 'Cozy Interior Staging Ideas'],
  October: ['Fall Curb Appeal & Local Festivals', 'Selling Before the Holidays', 'Homeowners Insurance Annual Review'],
  November: ['Gratitude & Giving Back Locally', 'Hosting Guests Home Prep Tips', 'Year-End Real Estate Tax Prep'],
  December: ['Holiday Safety & Home Cheer', 'Year-in-Review Local Market Recap', 'Planning Your Next-Year Move'],
}

export default function MonthlySocialContent() {
  const [month, setMonth] = useState(MONTHS[new Date().getMonth()])
  const [view, setView] = useState('cards')
  const [info, setInfo] = useState({
    city: 'Woodstock',
    st: 'GA',
    phone: '678-555-0192',
    email: 'janesmith@kw.com',
    brk: 'Keller Williams Realty Partners',
    hood: 'Towne Lake',
    coffee: 'Copper Coin Coffee',
    org: 'Must Ministries',
  })
  const [toast, setToast] = useState('')

  function setF(k, v) {
    setInfo((p) => ({ ...p, [k]: v }))
  }

  const posts = useMemo(() => {
    const loc = info.city ? `${info.city}${info.st ? ', ' + info.st : ''}` : 'our community'
    const tag = `#${(info.city || 'Local').replace(/\s+/g, '')}RealEstate #CherokeeCountyGA #KWPartners`
    const hooks = SEASONAL_HOOKS[month] || SEASONAL_HOOKS.January

    return [
      {
        day: `${month} · Week 1 (Market)`,
        title: hooks[0],
        caption: `🏡 ${hooks[0]} in ${loc}!\n\nEvery month brings new opportunities for buyers and sellers around ${info.hood || loc}. Curious what homes in your neighborhood are selling for right now? Drop a 🏠 below or text me at ${info.phone} for a custom update.\n\n${info.brk}\n${tag}`,
      },
      {
        day: `${month} · Week 1 (Local Love)`,
        title: `Morning Coffee Run: ${info.coffee || 'Local Coffee'}`,
        caption: `Fueling up for a full day of showings around ${loc} at ${info.coffee || 'my favorite local coffee shop'}! ☕\n\nSupporting independent local spots is one of the best parts of living in ${info.city || 'our area'}. What's your go-to coffee order?\n\n${tag}`,
      },
      {
        day: `${month} · Week 2 (Tip)`,
        title: hooks[1],
        caption: `✅ ${hooks[1]}\n\nSmall, consistent upkeep protects your home's value long before you ever think about listing. Save this post as a quick reminder—and message me anytime if you need a vetted local contractor from our KWRP Preferred Vendor list!\n\n${info.phone} · ${info.email}\n${tag}`,
      },
      {
        day: `${month} · Week 2 (Neighborhood)`,
        title: `Spotlight on ${info.hood || loc}`,
        caption: `Why do so many buyers keep asking about ${info.hood || loc}? Great amenities, convenient access across ${loc}, and strong long-term value.\n\nWant a live list of active listings and recent closings in ${info.hood || loc}? Send me a DM and I'll send it right over!\n\n${tag}`,
      },
      {
        day: `${month} · Week 3 (Give Back)`,
        title: `Community Shoutout: ${info.org || 'Local Nonprofit'}`,
        caption: `❤️ Shoutout to ${info.org || 'our local community partners'} for everything they do right here in ${loc}!\n\nReal estate is about more than houses—it's about the neighbors who make ${info.city || 'our town'} feel like home. Drop another great local organization in the comments so we can highlight them too!\n\n${tag}`,
      },
      {
        day: `${month} · Week 3 (Education)`,
        title: hooks[2],
        caption: `💡 ${hooks[2]}\n\nHave you checked this off your homeowner list yet? Whether you bought last month or ten years ago, staying ahead on smart homeownership moves saves real money. Reach out at ${info.email} if you'd like my checklist!\n\n${info.brk}\n${tag}`,
      },
      {
        day: `${month} · Week 4 (Buyer Q&A)`,
        title: `Thinking of Buying in ${info.city || 'Our Area'}?`,
        caption: `You don't need everything figured out before having a first conversation. Let's grab coffee at ${info.coffee || 'a local spot'} and map out your timeline, budget, and neighborhoods around ${loc}—zero pressure.\n\nCall or text ${info.phone} anytime!\n\n${tag}`,
      },
      {
        day: `${month} · Week 4 (Seller Equity)`,
        title: `${month} Home Equity Check-In`,
        caption: `Online estimates don't know about your renovated kitchen, new roof, or private backyard in ${info.hood || loc}.\n\nWant a real, local Comparative Market Analysis prepared by a ${info.brk} specialist? Comment "VALUE" or message me directly.\n\n${info.phone} · ${info.email}\n${tag}`,
      },
    ]
  }, [month, info])

  const allText = posts.map((p) => `${p.day} — ${p.title}\n${p.caption}`).join('\n\n====================================\n\n')

  async function copy(text, label) {
    await navigator.clipboard.writeText(text)
    setToast(`Copied ${label}!`)
    setTimeout(() => setToast(''), 2200)
  }

  return (
    <div className="tool-workspace">
      <div className="tool-panel tool-panel-sticky">
        <h2>Personalize Your {month} Posts</h2>
        <div className="form-field">
          <label className="form-label">Month</label>
          <select className="form-select" value={month} onChange={(e) => setMonth(e.target.value)}>
            {MONTHS.map((m) => (
              <option key={m} value={m}>{m}</option>
            ))}
          </select>
        </div>
        <div className="form-row">
          <div className="form-field">
            <label className="form-label">City</label>
            <input className="form-input" value={info.city} onChange={(e) => setF('city', e.target.value)} />
          </div>
          <div className="form-field">
            <label className="form-label">State</label>
            <input className="form-input" value={info.st} onChange={(e) => setF('st', e.target.value)} />
          </div>
        </div>
        <div className="form-row">
          <div className="form-field">
            <label className="form-label">Phone</label>
            <input className="form-input" value={info.phone} onChange={(e) => setF('phone', e.target.value)} />
          </div>
          <div className="form-field">
            <label className="form-label">Email</label>
            <input className="form-input" value={info.email} onChange={(e) => setF('email', e.target.value)} />
          </div>
        </div>
        <div className="form-field">
          <label className="form-label">Featured Neighborhood</label>
          <input className="form-input" value={info.hood} onChange={(e) => setF('hood', e.target.value)} />
        </div>
        <div className="form-field">
          <label className="form-label">Favorite Local Coffee Shop</label>
          <input className="form-input" value={info.coffee} onChange={(e) => setF('coffee', e.target.value)} />
        </div>
        <div className="form-field">
          <label className="form-label">Local Nonprofit</label>
          <input className="form-input" value={info.org} onChange={(e) => setF('org', e.target.value)} />
        </div>

        <div className="tool-btn-row">
          <button type="button" className="btn btn-red" onClick={() => copy(allText, `all ${month} posts`)}>
            Copy All {posts.length} Posts
          </button>
          <a
            href="https://agent.kw.com/command/marketing/schedule-post"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-subtle btn-sm"
          >
            Schedule in KW Command ↗
          </a>
        </div>
      </div>

      <div>
        <div className="tools-filter-bar">
          <div className="tools-tabs">
            <button type="button" className={`tools-tab${view === 'cards' ? ' tools-tab-active' : ''}`} onClick={() => setView('cards')}>
              Post Cards
            </button>
            <button type="button" className={`tools-tab${view === 'text' ? ' tools-tab-active' : ''}`} onClick={() => setView('text')}>
              All Text View
            </button>
          </div>
        </div>

        {view === 'text' ? (
          <div className="tool-panel">
            <div className="tool-output-box" style={{ fontFamily: 'inherit' }}>{allText}</div>
          </div>
        ) : (
          <div className="tool-card-stack">
            {posts.map((p) => (
              <div key={p.title} className="tool-item-card">
                <div className="tool-item-head">
                  <div>
                    <span className="tool-cat-tag">{p.day}</span>
                    <h3 style={{ marginTop: '3px' }}>{p.title}</h3>
                  </div>
                  <button type="button" className="btn btn-subtle btn-sm" onClick={() => copy(p.caption, p.title)}>
                    Copy
                  </button>
                </div>
                <div className="tool-output-box" style={{ fontFamily: 'inherit' }}>{p.caption}</div>
              </div>
            ))}
          </div>
        )}
      </div>

      {toast && <div className="tool-toast">{toast}</div>}
    </div>
  )
}
