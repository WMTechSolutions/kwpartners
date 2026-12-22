'use client'
import { useState, useMemo } from 'react'

const AD_TEMPLATES = [
  {
    id: 'just-listed',
    platform: 'Meta / Facebook & IG',
    category: 'Listings',
    title: 'Just Listed Showcase',
    build: (v) => ({
      headline: `Just Listed in ${v.neighborhood}! ${v.beds} Bed / ${v.baths} Bath`,
      primary: `NEW TO THE MARKET in ${v.neighborhood} (${v.city})!\n\nOffered at ${v.price}, this ${v.beds}-bedroom, ${v.baths}-bathroom home features ${v.feature}.\n\nWant the full photo gallery, floor plan, and private tour availability? Tap "Learn More" below and we'll send it straight to you.`,
      cta: 'Learn More',
    }),
  },
  {
    id: 'open-house',
    platform: 'Meta / Facebook & IG',
    category: 'Open House',
    title: 'Weekend Open House Invite',
    build: (v) => ({
      headline: `Open House ${v.day}, ${v.date} · ${v.time}`,
      primary: `Stop by our Open House in ${v.neighborhood} (${v.city})!\n\n📅 ${v.day}, ${v.date} from ${v.time}\n🏡 ${v.beds} Beds | ${v.baths} Baths | ${v.price}\n✨ Highlights: ${v.feature}\n\nTap "Learn More" to get the exact address, directions, and full listing sheet before you go.`,
      cta: 'Learn More',
    }),
  },
  {
    id: 'price-improvement',
    platform: 'Meta / Facebook & IG',
    category: 'Listings',
    title: 'New Price Alert',
    build: (v) => ({
      headline: `New Price in ${v.neighborhood}: Now ${v.price}`,
      primary: `PRICE IMPROVEMENT in ${v.city}!\n\nThis ${v.beds} bed, ${v.baths} bath home in ${v.neighborhood} is now offered at ${v.price} and includes ${v.feature}.\n\nHomes with this kind of value in ${v.city} move quickly—tap below to see inside and schedule a private showing.`,
      cta: 'See Inside',
    }),
  },
  {
    id: 'seller-valuation',
    platform: 'Meta / Facebook & IG',
    category: 'Sellers',
    title: 'Local Home Value / Equity Check',
    build: (v) => ({
      headline: `What Are ${v.neighborhood} Homes Selling For Right Now?`,
      primary: `Thinking about selling in ${v.city} this year—or just curious what your equity looks like?\n\nAutomated online estimates miss upgrades like ${v.feature}. Get a real local Comparative Market Analysis for ${v.neighborhood} prepared by a Cherokee County specialist—no obligation.`,
      cta: 'Get Value Report',
    }),
  },
  {
    id: 'homes-list',
    platform: 'Meta / Facebook & IG',
    category: 'Buyers',
    title: 'Curated List of Homes Under Price',
    build: (v) => ({
      headline: `${v.city} Homes Under ${v.price} (Updated Daily)`,
      primary: `Searching for a ${v.beds}+ bedroom home in ${v.city} with features like ${v.feature}?\n\nSkip outdated portals—grab our live, MLS-backed list of active ${v.city} homes under ${v.price}, including new listings in ${v.neighborhood}.`,
      cta: 'Get the List',
    }),
  },
  {
    id: 'first-time-buyer',
    platform: 'Meta / Facebook & IG',
    category: 'Buyers',
    title: 'Homebuyer Guide & Workshop',
    build: (v) => ({
      headline: `Buying in ${v.city}? Free Local Homebuyer Guide`,
      primary: `Wondering how much you actually need to buy a home in ${v.city}?\n\nOur free local guide covers down payment options, closing costs, and what to look for in neighborhoods like ${v.neighborhood}—plus ${v.eventDetails}.`,
      cta: 'Download Guide',
    }),
  },
  {
    id: 'coming-soon',
    platform: 'Meta / Facebook & IG',
    category: 'Listings',
    title: 'Sneak Peek / Coming Soon',
    build: (v) => ({
      headline: `Coming Soon to ${v.neighborhood} · ${v.beds} Bed / ${v.baths} Bath`,
      primary: `Get early details before it hits the market! Coming soon in ${v.neighborhood} (${v.city}): ${v.beds} beds, ${v.baths} baths around ${v.price} featuring ${v.feature}.\n\nTap below to be first in line for photos and showing times once active.`,
      cta: 'Get Early Info',
    }),
  },
  {
    id: 'neighborhood-spotlight',
    platform: 'Meta / Facebook & IG',
    category: 'Local Brand',
    title: 'Neighborhood Spotlight',
    build: (v) => ({
      headline: `Inside ${v.neighborhood}: Why ${v.city} Buyers Watch This Area`,
      primary: `Exploring neighborhoods in ${v.city}? ${v.neighborhood} continues to stand out for its amenities, location, and homes featuring ${v.feature}.\n\nTap below to browse every active listing and recent sale in ${v.neighborhood}.`,
      cta: 'Explore Homes',
    }),
  },
  {
    id: 'relocation',
    platform: 'Meta / Facebook & IG',
    category: 'Buyers',
    title: 'Relocating to Area Guide',
    build: (v) => ({
      headline: `Moving to ${v.city}? Start With This Local Guide`,
      primary: `Relocating to ${v.city}? Choosing the right area matters as much as choosing the right house.\n\nGet our free ${v.city} Relocation Guide comparing communities like ${v.neighborhood}, commute notes, and current listings around ${v.price}.`,
      cta: 'Get Free Guide',
    }),
  },
  {
    id: 'google-seller',
    platform: 'Google Search Ad',
    category: 'Sellers',
    title: 'Google Search — Sell Your Home',
    build: (v) => ({
      headline: `Sell Your ${v.city} Home | Free Local Market Analysis | KW Partners`,
      primary: `Description 1: Thinking of selling in ${v.neighborhood} or ${v.city}? Get an accurate local CMA & pricing strategy.\nDescription 2: Proven local marketing, professional photography & transparent net sheet. Request yours today.\nKeywords: sell my house ${v.city.toLowerCase()}, ${v.neighborhood.toLowerCase()} home value, listing agent ${v.city.toLowerCase()}`,
      cta: 'Request CMA',
    }),
  },
  {
    id: 'google-buyer',
    platform: 'Google Search Ad',
    category: 'Buyers',
    title: 'Google Search — Homes For Sale',
    build: (v) => ({
      headline: `${v.neighborhood} Homes For Sale | Live ${v.city} MLS Search`,
      primary: `Description 1: Browse up-to-the-minute ${v.city} listings including ${v.beds} bed homes around ${v.price}.\nDescription 2: Save favorites, get instant price-drop alerts & tour with a local Keller Williams Partners agent.\nKeywords: homes for sale ${v.city.toLowerCase()}, ${v.neighborhood.toLowerCase()} real estate, ${v.beds} bedroom homes ${v.city.toLowerCase()}`,
      cta: 'Browse Homes',
    }),
  },
  {
    id: 'local-event',
    platform: 'Meta / Facebook & IG',
    category: 'Local Brand',
    title: 'Workshop / Seminar Invite',
    build: (v) => ({
      headline: `Free ${v.city} Real Estate Workshop · ${v.day}, ${v.date}`,
      primary: `Join us ${v.day}, ${v.date} at ${v.time} in ${v.city}!\n\nWe're covering: ${v.eventDetails}.\n\nNo sales pitch—just straight answers and local market numbers you can actually use. Reserve your free seat below.`,
      cta: 'Sign Up',
    }),
  },
]

const CATS = ['All', 'Listings', 'Open House', 'Buyers', 'Sellers', 'Local Brand']

export default function PaidAdGenerator() {
  const [fields, setFields] = useState({
    city: 'Woodstock, GA',
    neighborhood: 'Towne Lake',
    price: '$545,000',
    day: 'Saturday',
    date: 'May 18',
    time: '1:00 PM – 4:00 PM',
    beds: '4',
    baths: '3',
    feature: 'renovated chef kitchen, screened porch, and private fenced yard',
    eventDetails: 'local market trends, financing strategies, and buyer/seller Q&A',
  })
  const [cat, setCat] = useState('All')
  const [toast, setToast] = useState('')

  function setField(k, v) {
    setFields((p) => ({ ...p, [k]: v }))
  }

  const ads = useMemo(() => {
    const list = cat === 'All' ? AD_TEMPLATES : AD_TEMPLATES.filter((a) => a.category === cat)
    return list.map((tpl) => ({ ...tpl, rendered: tpl.build(fields) }))
  }, [cat, fields])

  async function copyText(text, label) {
    await navigator.clipboard.writeText(text)
    setToast(`Copied ${label}!`)
    setTimeout(() => setToast(''), 2200)
  }

  return (
    <div>
      <div className="info-callout" style={{ marginBottom: '24px' }}>
        <p>
          <strong>Meta Special Ad Category Reminder:</strong> For all housing ads on Facebook/Instagram, select the <strong>Housing</strong> Special Ad Category (minimum 15-mile radius, no age/gender/ZIP targeting) and include your brokerage name (Keller Williams Realty Partners) &amp; office phone per GREC rules.
        </p>
      </div>

      <div className="tool-workspace">
        <div className="tool-panel tool-panel-sticky">
          <h2>Populate All 12 Ads</h2>
          <div className="form-field">
            <label className="form-label">City / Area</label>
            <input className="form-input" value={fields.city} onChange={(e) => setField('city', e.target.value)} />
          </div>
          <div className="form-field">
            <label className="form-label">Neighborhood</label>
            <input className="form-input" value={fields.neighborhood} onChange={(e) => setField('neighborhood', e.target.value)} />
          </div>
          <div className="form-row">
            <div className="form-field">
              <label className="form-label">Price</label>
              <input className="form-input" value={fields.price} onChange={(e) => setField('price', e.target.value)} />
            </div>
            <div className="form-field">
              <label className="form-label">Beds / Baths</label>
              <div style={{ display: 'flex', gap: '8px' }}>
                <input className="form-input" value={fields.beds} onChange={(e) => setField('beds', e.target.value)} aria-label="Bedrooms" />
                <input className="form-input" value={fields.baths} onChange={(e) => setField('baths', e.target.value)} aria-label="Bathrooms" />
              </div>
            </div>
          </div>
          <div className="form-row">
            <div className="form-field">
              <label className="form-label">Day</label>
              <input className="form-input" value={fields.day} onChange={(e) => setField('day', e.target.value)} />
            </div>
            <div className="form-field">
              <label className="form-label">Date</label>
              <input className="form-input" value={fields.date} onChange={(e) => setField('date', e.target.value)} />
            </div>
          </div>
          <div className="form-field">
            <label className="form-label">Time</label>
            <input className="form-input" value={fields.time} onChange={(e) => setField('time', e.target.value)} />
          </div>
          <div className="form-field">
            <label className="form-label">Key Property Features</label>
            <input className="form-input" value={fields.feature} onChange={(e) => setField('feature', e.target.value)} />
          </div>
          <div className="form-field">
            <label className="form-label">Workshop / Event Details</label>
            <input className="form-input" value={fields.eventDetails} onChange={(e) => setField('eventDetails', e.target.value)} />
          </div>
          <div className="tool-btn-row">
            <button
              type="button"
              className="btn btn-subtle btn-sm"
              onClick={() =>
                setFields({ city: '', neighborhood: '', price: '', day: '', date: '', time: '', beds: '', baths: '', feature: '', eventDetails: '' })
              }
            >
              Clear Fields
            </button>
          </div>
        </div>

        <div>
          <div className="tools-filter-bar">
            <div className="tools-tabs">
              {CATS.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCat(c)}
                  className={`tools-tab${cat === c ? ' tools-tab-active' : ''}`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          <div className="tool-card-stack">
            {ads.map((ad) => {
              const full = `HEADLINE:\n${ad.rendered.headline}\n\nPRIMARY TEXT:\n${ad.rendered.primary}\n\nCTA BUTTON: ${ad.rendered.cta}`
              return (
                <div key={ad.id} className="tool-item-card">
                  <div className="tool-item-head">
                    <div>
                      <span className="tool-cat-tag">{ad.platform} · {ad.category}</span>
                      <h3 style={{ marginTop: '4px' }}>{ad.title}</h3>
                    </div>
                    <div className="tool-btn-row">
                      <button
                        type="button"
                        className="btn btn-subtle btn-sm"
                        onClick={() => copyText(ad.rendered.headline, 'headline')}
                      >
                        Copy Headline
                      </button>
                      <button
                        type="button"
                        className="btn btn-red btn-sm"
                        onClick={() => copyText(full, ad.title)}
                      >
                        Copy Full Ad
                      </button>
                    </div>
                  </div>
                  <div style={{ fontSize: '14px', fontWeight: 700, color: '#fff', marginBottom: '8px' }}>
                    {ad.rendered.headline}
                  </div>
                  <div className="tool-output-box" style={{ fontSize: '13px', fontFamily: 'inherit' }}>
                    {ad.rendered.primary}
                  </div>
                  <div style={{ marginTop: '8px', fontSize: '12px', color: 'var(--text-muted)' }}>
                    Suggested CTA Button: <strong style={{ color: '#fff' }}>{ad.rendered.cta}</strong>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {toast && <div className="tool-toast">{toast}</div>}
    </div>
  )
}
