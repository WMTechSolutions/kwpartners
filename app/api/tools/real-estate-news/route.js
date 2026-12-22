import { NextResponse } from 'next/server'
import { getViewer } from '../../../../lib/auth'

const FEEDS = {
  recent: ['https://www.realestatenews.com/feed/', 'https://www.housingwire.com/feed/'],
  residential: ['https://www.realestatenews.com/category/residential/feed/', 'https://www.housingwire.com/feed/'],
  luxury: ['https://www.realestatenews.com/category/luxury/feed/', 'https://therealdeal.com/national/feed/'],
  commercial: ['https://www.globest.com/feed/', 'https://therealdeal.com/national/feed/'],
}

function decodeXml(str) {
  return String(str || '')
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&#8217;/g, '’')
    .replace(/&#8220;|&#8221;/g, '"')
    .replace(/\s+/g, ' ')
    .trim()
}

function parseRss(xml, sourceFallback) {
  const items = []
  const matches = xml.matchAll(/<item\b[^>]*>([\s\S]*?)<\/item>/gi)
  for (const m of matches) {
    const block = m[1]
    const pick = (tag) => {
      const r = block.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)<\\/${tag}>`, 'i'))
      return r ? decodeXml(r[1]) : ''
    }
    const title = pick('title')
    const link = pick('link')
    if (!title || !link) continue
    items.push({
      title,
      link,
      date: pick('pubDate').slice(0, 16),
      summary: pick('description').slice(0, 260),
      source: pick('source') || sourceFallback,
    })
    if (items.length >= 10) break
  }
  return items
}

async function fetchFredRate() {
  try {
    const r = await fetch('https://fred.stlouisfed.org/graph/fredgraph.csv?id=MORTGAGE30US', {
      next: { revalidate: 21600 },
    })
    if (!r.ok) return null
    const lines = (await r.text()).trim().split('\n')
    for (let i = lines.length - 1; i >= 0; i--) {
      const [date, val] = lines[i].split(',')
      if (val && !isNaN(Number(val))) return { rate: `${Number(val).toFixed(2)}%`, date }
    }
  } catch {}
  return null
}

export async function GET(request) {
  const viewer = await getViewer()
  if (!viewer || !viewer.approved) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { searchParams } = new URL(request.url)
  const category = searchParams.get('category') || 'recent'
  const city = (searchParams.get('city') || '').trim()

  const feedUrls =
    category === 'local' && city
      ? [`https://news.google.com/rss/search?q=real+estate+${encodeURIComponent(city)}&hl=en-US&gl=US&ceid=US:en`]
      : FEEDS[category] || FEEDS.recent

  const [rateInfo, ...feedResults] = await Promise.all([
    fetchFredRate(),
    ...feedUrls.map(async (u) => {
      try {
        const res = await fetch(u, {
          headers: { 'User-Agent': 'KWPartnersPortal/1.0' },
          next: { revalidate: 3600 },
        })
        if (!res.ok) return []
        const xml = await res.text()
        const host = new URL(u).hostname.replace(/^www\./, '')
        return parseRss(xml, host)
      } catch {
        return []
      }
    }),
  ])

  const articles = []
  const seen = new Set()
  for (const list of feedResults) {
    for (const a of list) {
      if (seen.has(a.title)) continue
      seen.add(a.title)
      articles.push(a)
      if (articles.length >= 14) break
    }
  }

  return NextResponse.json({ articles, rateInfo })
}
