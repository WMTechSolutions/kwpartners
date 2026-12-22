import { NextResponse } from 'next/server'
import { getViewer } from '../../../../lib/auth'

const OSM_TAGS = {
  coffee: '["amenity"="cafe"]',
  restaurants: '["amenity"="restaurant"]',
  parks: '["leisure"="park"]',
  shopping: '["shop"]',
  family: '["leisure"~"playground|sports_centre|swimming_pool"]',
  weekend: '["amenity"~"restaurant|cafe|cinema|theatre|museum"]',
  mixed: '["amenity"~"restaurant|cafe|bar|pub"]',
}

const CHAINS = /\b(starbucks|dunkin|mcdonald|wendy|burger king|taco bell|subway|chick-fil-a|walmart|target|cvs|walgreens|dollar general|dollar tree|domino|pizza hut|panera|chipotle|kfc|arby|sonic|popeyes|zaxby|waffle house)\b/i

const CACHE = new Map()
const TTL_MS = 1000 * 60 * 60 * 6

export async function POST(request) {
  const viewer = await getViewer()
  if (!viewer || !viewer.approved) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  let body = {}
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 })
  }

  const city = String(body.city || '').trim()
  const region = String(body.region || '').trim()
  const neighborhood = String(body.neighborhood || '').trim()
  const category = OSM_TAGS[body.category] ? body.category : 'coffee'
  if (!city) return NextResponse.json({ error: 'City is required' }, { status: 400 })

  const cacheKey = `${city}|${region}|${neighborhood}|${category}`.toLowerCase()
  const hit = CACHE.get(cacheKey)
  if (hit && Date.now() - hit.ts < TTL_MS) {
    return NextResponse.json({ places: hit.places, note: hit.note, cached: true })
  }

  try {
    const geoQuery = async (q) => {
      const r = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${encodeURIComponent(q)}`,
        { headers: { 'User-Agent': 'KWPartnersPortal/1.0 (kwcherokee.com)', 'Accept-Language': 'en' } }
      )
      if (!r.ok) return null
      const arr = await r.json()
      return arr?.[0] || null
    }

    let geo = null
    let note = ''
    if (neighborhood) {
      geo = await geoQuery([neighborhood, city, region, 'USA'].filter(Boolean).join(', '))
      if (!geo) note = `Broadened search to ${city}`
    }
    if (!geo) geo = await geoQuery([city, region, 'USA'].filter(Boolean).join(', '))
    if (!geo) return NextResponse.json({ places: [], note: 'Location not found in OpenStreetMap' })

    const radius = neighborhood && !note ? 2800 : 6000
    const tag = OSM_TAGS[category]
    const query = `[out:json][timeout:18];nwr${tag}(around:${radius},${geo.lat},${geo.lon});out center tags 120;`

    let elements = []
    for (const mirror of [
      'https://overpass-api.de/api/interpreter',
      'https://overpass.kumi.systems/api/interpreter',
    ]) {
      try {
        const res = await fetch(mirror, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
            'User-Agent': 'KWPartnersPortal/1.0 (kwcherokee.com)',
          },
          body: `data=${encodeURIComponent(query)}`,
        })
        if (res.ok) {
          const data = await res.json()
          elements = data.elements || []
          break
        }
      } catch {}
    }

    const seen = new Set()
    const scored = []
    for (const el of elements) {
      const name = (el.tags?.name || '').trim()
      if (!name || seen.has(name.toLowerCase())) continue
      seen.add(name.toLowerCase())
      let score = 0
      if (el.tags?.website) score += 2
      if (el.tags?.opening_hours) score += 1
      if (el.tags?.phone) score += 1
      if (CHAINS.test(name)) score -= 5
      scored.push({ name, score })
    }
    scored.sort((a, b) => b.score - a.score)
    const places = scored.slice(0, 12).map((s) => s.name)

    CACHE.set(cacheKey, { ts: Date.now(), places, note })
    return NextResponse.json({ places, note })
  } catch (err) {
    return NextResponse.json({ places: [], note: 'Live lookup temporarily unavailable—type your favorite local spots manually.' })
  }
}
