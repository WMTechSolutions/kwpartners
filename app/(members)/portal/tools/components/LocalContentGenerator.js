'use client'
import { useState, useMemo } from 'react'

const POST_TYPES = [
  { id: 'top5', label: 'Top 5 Spots' },
  { id: 'neighborhood', label: 'Neighborhood Spotlight' },
  { id: 'events', label: 'Weekend Plans' },
  { id: 'move', label: 'Why Move Here' },
  { id: 'market', label: 'Local Market Snapshot' },
  { id: 'seasonal', label: 'Seasonal Favorite' },
  { id: 'hidden', label: 'Hidden Gem' },
  { id: 'myth', label: 'Local Myth Bust' },
]

const CATEGORIES = [
  ['coffee', 'Coffee Shops'],
  ['restaurants', 'Restaurants'],
  ['parks', 'Parks & Outdoors'],
  ['shopping', 'Shopping'],
  ['family', 'Family-Friendly'],
  ['weekend', 'Weekend Activities'],
  ['mixed', 'Local Favorites'],
]

export default function LocalContentGenerator() {
  const [postType, setPostType] = useState('top5')
  const [city, setCity] = useState('Woodstock')
  const [region, setRegion] = useState('GA')
  const [neighborhood, setNeighborhood] = useState('Downtown Woodstock')
  const [category, setCategory] = useState('coffee')
  const [tone, setTone] = useState('Friendly')
  const [platform, setPlatform] = useState('Instagram')
  const [agent, setAgent] = useState('Jane Smith')
  const [personalNote, setPersonalNote] = useState('I stop by here every Tuesday morning before showings!')
  const [marketStat, setMarketStat] = useState('Median price $465K · 28 average days on market')
  const [placesText, setPlacesText] = useState('Copper Coin Coffee, Alma Coffee, Rootstock, Reformation Brewery, Elm Street Green')
  const [loadingPlaces, setLoadingPlaces] = useState(false)
  const [lookupNote, setLookupNote] = useState('')
  const [toast, setToast] = useState('')

  async function findLocalPlaces() {
    setLoadingPlaces(true)
    setLookupNote('')
    try {
      const res = await fetch('/api/tools/local-places', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ city, region, neighborhood, category }),
      })
      const data = await res.json()
      if (data.places?.length) {
        setPlacesText(data.places.slice(0, 6).join(', '))
        setLookupNote(data.note ? `${data.note} · Review and remove any closed spots.` : `Found ${data.places.length} real local spots via OpenStreetMap—edit freely!`)
      } else {
        setLookupNote(data.note || 'No spots returned—type your favorite local places below.')
      }
    } catch {
      setLookupNote('Lookup temporarily unavailable—type your own local spots below.')
    } finally {
      setLoadingPlaces(false)
    }
  }

  const output = useMemo(() => {
    const loc = neighborhood ? `${neighborhood} (${city}, ${region})` : `${city}, ${region}`
    const places = placesText.split(',').map((s) => s.trim()).filter(Boolean)
    const catLabel = CATEGORIES.find(([id]) => id === category)?.[1] || 'Local Favorites'
    const tagCity = city.replace(/\s+/g, '')
    const hashtags = `#${tagCity}GA #${tagCity}Living #CherokeeCountyGA #${catLabel.replace(/[^A-Za-z]/g, '')} #KWPartners`

    let headline = ''
    let body = ''
    if (postType === 'top5') {
      headline = `My Favorite ${catLabel} Around ${loc}`
      body = `Looking for great ${catLabel.toLowerCase()} around ${loc}? Here are a few local favorites worth checking out:\n\n${places.slice(0, 5).map((p, i) => `${i + 1}. ${p}`).join('\n')}\n\n${personalNote ? `${personalNote}\n\n` : ''}Which local spot did I miss? Drop your favorite in the comments!`
    } else if (postType === 'neighborhood') {
      headline = `Neighborhood Spotlight: ${loc}`
      body = `If you've been curious what day-to-day life feels like in ${loc}, here's why locals love it:\n\n• Easy access to local spots like ${places.slice(0, 3).join(', ') || 'great local dining and parks'}\n• Strong community energy and walkable weekend options\n${marketStat ? `• Current Snapshot: ${marketStat}\n` : ''}\n${personalNote ? `${personalNote}\n\n` : ''}Thinking about buying or selling in ${neighborhood || city}? Send me a message for a street-by-street breakdown.`
    } else if (postType === 'move') {
      headline = `Why So Many People Are Moving to ${city}, ${region}`
      body = `From ${places.slice(0, 3).join(' and ') || 'local coffee shops and greenway trails'} to welcoming neighborhoods like ${neighborhood || city}, it's easy to see why ${city} stays at the top of North Metro homebuyers' lists.\n\n${marketStat ? `Quick market note: ${marketStat}.\n\n` : ''}Planning a move to Cherokee County this year? Comment "GUIDE" and I'll send you my free ${city} Relocation Guide.`
    } else if (postType === 'market') {
      headline = `${loc} Real Estate Snapshot`
      body = `Real estate is always hyper-local. While national headlines make noise, here's what's actually happening right here in ${loc}:\n\n📊 ${marketStat || 'Ask me for the latest MLS numbers for your subdivision.'}\n\n${personalNote ? `${personalNote}\n\n` : ''}Want to know what recent sales near ${neighborhood || city} mean for your home's equity? Reach out anytime—happy to run the numbers.`
    } else if (postType === 'hidden') {
      headline = `Local Hidden Gem in ${city}: ${places[0] || neighborhood}`
      body = `One of the best perks of working in ${city} every day is discovering local favorites like ${places[0] || 'our independent local shops'}.\n\n${personalNote || `Next time you're near ${neighborhood || city}, stop in and support local!`}\n\nHave another hidden gem around ${city}, ${region}? Share it below!`
    } else if (postType === 'myth') {
      headline = `Real Estate Myth vs. Reality in ${city}, ${region}`
      body = `Myth: "You have to wait for the perfect national headline to make a move."\n\nReality in ${loc}: Pricing, inventory, and negotiating leverage change neighborhood by neighborhood. ${marketStat ? `Right now we're seeing: ${marketStat}.` : ''}\n\nHave a question about buying or selling in ${city}? Drop it below or DM me for straight local answers.`
    } else {
      headline = `Weekend & Seasonal Ideas Around ${loc}`
      body = `Looking for something fun around ${loc} this week? Pair a morning stop at ${places[0] || 'a local cafe'} with a visit to ${places[1] || 'a nearby park'} or ${places[2] || 'downtown shops'}.\n\n${personalNote ? `${personalNote}\n\n` : ''}Save this post for your weekend plans—and let me know your favorite spot in ${city}!`
    }

    const footer =
      platform === 'Blog'
        ? `\n\n— Written by ${agent}, Keller Williams Realty Partners (${city}, ${region})`
        : `\n\n— ${agent} | Keller Williams Realty Partners\n${hashtags}`

    return { headline, full: `${headline}\n\n${body}${footer}` }
  }, [postType, city, region, neighborhood, category, platform, agent, personalNote, marketStat, placesText])

  async function copy(text) {
    await navigator.clipboard.writeText(text)
    setToast('Copied local post to clipboard!')
    setTimeout(() => setToast(''), 2200)
  }

  return (
    <div className="tool-workspace tool-workspace-wide">
      <div className="tool-panel">
        <h2>1. Local Market &amp; Spots</h2>

        <div className="form-field">
          <label className="form-label">Post Type</label>
          <div className="tool-chip-grid">
            {POST_TYPES.map((p) => (
              <button key={p.id} type="button" onClick={() => setPostType(p.id)} className={`tool-chip${postType === p.id ? ' tool-chip-active' : ''}`}>
                {p.label}
              </button>
            ))}
          </div>
        </div>

        <div className="form-row">
          <div className="form-field">
            <label className="form-label">City</label>
            <input className="form-input" value={city} onChange={(e) => setCity(e.target.value)} />
          </div>
          <div className="form-field">
            <label className="form-label">State</label>
            <input className="form-input" value={region} onChange={(e) => setRegion(e.target.value)} />
          </div>
        </div>

        <div className="form-row">
          <div className="form-field">
            <label className="form-label">Neighborhood / Area</label>
            <input className="form-input" value={neighborhood} onChange={(e) => setNeighborhood(e.target.value)} />
          </div>
          <div className="form-field">
            <label className="form-label">Spot Category</label>
            <select className="form-select" value={category} onChange={(e) => setCategory(e.target.value)}>
              {CATEGORIES.map(([id, lbl]) => (
                <option key={id} value={id}>{lbl}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="form-field">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
            <label className="form-label" style={{ margin: 0 }}>Local Places (comma separated)</label>
            <button type="button" className="btn btn-red btn-sm" style={{ padding: '4px 10px', fontSize: '11px' }} onClick={findLocalPlaces} disabled={loadingPlaces}>
              {loadingPlaces ? 'Searching OSM…' : 'Find Local Places'}
            </button>
          </div>
          <textarea className="form-textarea" style={{ minHeight: '72px' }} value={placesText} onChange={(e) => setPlacesText(e.target.value)} />
          {lookupNote && <span style={{ fontSize: '11.5px', color: '#86efac' }}>{lookupNote}</span>}
        </div>

        <div className="form-row">
          <div className="form-field">
            <label className="form-label">Platform</label>
            <select className="form-select" value={platform} onChange={(e) => setPlatform(e.target.value)}>
              <option>Instagram</option>
              <option>Facebook</option>
              <option>LinkedIn</option>
              <option>Blog</option>
            </select>
          </div>
          <div className="form-field">
            <label className="form-label">Tone</label>
            <select className="form-select" value={tone} onChange={(e) => setTone(e.target.value)}>
              <option>Friendly</option>
              <option>Professional</option>
              <option>Luxury</option>
              <option>Modern</option>
            </select>
          </div>
        </div>

        <div className="form-field">
          <label className="form-label">Personal Note (optional)</label>
          <input className="form-input" value={personalNote} onChange={(e) => setPersonalNote(e.target.value)} />
        </div>
        <div className="form-field">
          <label className="form-label">Local Market Stat (optional)</label>
          <input className="form-input" value={marketStat} onChange={(e) => setMarketStat(e.target.value)} />
        </div>
        <div className="form-field">
          <label className="form-label">Agent Name</label>
          <input className="form-input" value={agent} onChange={(e) => setAgent(e.target.value)} />
        </div>
      </div>

      <div className="tool-panel tool-panel-sticky">
        <div className="tool-item-head">
          <h2 style={{ margin: 0, border: 'none', padding: 0 }}>2. Generated {platform} Post</h2>
          <button type="button" className="btn btn-red btn-sm" onClick={() => copy(output.full)}>
            Copy Post
          </button>
        </div>
        <div className="tool-output-box" style={{ fontFamily: 'inherit', minHeight: '280px' }}>{output.full}</div>
      </div>

      {toast && <div className="tool-toast">{toast}</div>}
    </div>
  )
}
