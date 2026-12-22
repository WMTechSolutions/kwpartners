'use client'
import { useState, useEffect, useRef } from 'react'
import QRCode from 'qrcode'

const THEMES = {
  classic: { label: 'KW Classic', bg: '#1c1c1c', card: '#262626', accent: '#b40101', text: '#ffffff', muted: '#c8c8c8', star: '#f5b942', logo: '/downloads/logos/kwrp/KWRP406/RGB/KellerWilliams_Realty_Partners_RGB-rev.png' },
  luxury: { label: 'KW Luxury', bg: '#0e0e10', card: '#18181b', accent: '#c9a45c', text: '#ffffff', muted: '#d4cfc4', star: '#d4af37', logo: '/downloads/logos/kwrp/KWRP406/Black_White/KellerWilliams_Realty_Partners_rev-W.png' },
  modern: { label: 'KW Modern Light', bg: '#f5f4f2', card: '#ffffff', accent: '#b40101', text: '#181818', muted: '#555555', star: '#d99b1e', logo: '/downloads/logos/kwrp/KWRP406/RGB/KellerWilliams_Realty_Partners_RGB.png' },
  bold: { label: 'KW Crimson', bg: '#8c0000', card: '#6e0000', accent: '#ffffff', text: '#ffffff', muted: '#f1d4d4', star: '#ffd166', logo: '/downloads/logos/kwrp/KWRP406/Black_White/KellerWilliams_Realty_Partners_rev-W.png' },
}

const SIZES = {
  'ig-post': { label: 'Instagram Post (1080 × 1350)', w: 1080, h: 1350 },
  'ig-sq': { label: 'Instagram Square (1080 × 1080)', w: 1080, h: 1080 },
  'ig-story': { label: 'Instagram Story (1080 × 1920)', w: 1080, h: 1920 },
  'fb-post': { label: 'Facebook Post (1200 × 630)', w: 1200, h: 630 },
}

const FONTS = {
  modern: { label: 'Modern Sans', head: 'Raleway, Arial, sans-serif', body: 'Inter, Arial, sans-serif' },
  serif: { label: 'Luxury Serif', head: 'Georgia, serif', body: 'Georgia, serif' },
  bold: { label: 'Bold Authority', head: 'Arial Black, Arial, sans-serif', body: 'Inter, Arial, sans-serif' },
}

function wrapText(ctx, text, maxWidth) {
  const words = text.split(/\s+/).filter(Boolean)
  const lines = []
  let line = ''
  for (const word of words) {
    const test = line ? `${line} ${word}` : word
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line)
      line = word
    } else {
      line = test
    }
  }
  if (line) lines.push(line)
  return lines
}

export default function TestimonialGenerator() {
  const [themeId, setThemeId] = useState('classic')
  const [sizeId, setSizeId] = useState('ig-sq')
  const [fontId, setFontId] = useState('modern')
  const [source, setSource] = useState('Google Review')
  const [headline, setHeadline] = useState('CLIENT LOVE')
  const [quote, setQuote] = useState(
    'Working with Jane made buying our home in Woodstock effortless. She knew every neighborhood inside out, negotiated fiercely, and kept us calm from contract to closing!'
  )
  const [clientName, setClientName] = useState('— Michael & Rachel T.')
  const [stars, setStars] = useState(5)
  const [agentName, setAgentName] = useState('Jane Smith, REALTOR®')
  const [phone, setPhone] = useState('678-555-0192')
  const [website, setWebsite] = useState('janesmith.kw.com')
  const [ctaText, setCtaText] = useState('Thinking of Buying or Selling? Let’s Talk!')
  const [showQr, setShowQr] = useState(false)
  const [showLogo, setShowLogo] = useState(true)
  const [showCompliance, setShowCompliance] = useState(true)
  const [headshotSrc, setHeadshotSrc] = useState('')
  const [toast, setToast] = useState('')
  const canvasRef = useRef(null)

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('kwrp_testi_brand_v1') || 'null')
      if (saved) {
        if (saved.agentName) setAgentName(saved.agentName)
        if (saved.phone) setPhone(saved.phone)
        if (saved.website) setWebsite(saved.website)
        if (saved.themeId && THEMES[saved.themeId]) setThemeId(saved.themeId)
      }
    } catch {}
  }, [])

  function saveBranding() {
    try {
      localStorage.setItem('kwrp_testi_brand_v1', JSON.stringify({ agentName, phone, website, themeId }))
      setToast('Branding saved in this browser!')
      setTimeout(() => setToast(''), 2200)
    } catch {}
  }

  function polishCopy() {
    const clean = quote
      .replace(/\b(very|really|just|actually|basically|literally)\s+/gi, '')
      .replace(/\s+/g, ' ')
      .trim()
    setQuote(clean)
    setToast('Tightened quote copy!')
    setTimeout(() => setToast(''), 2000)
  }

  function onHeadshot(e) {
    const f = e.target.files?.[0]
    if (!f) return
    const r = new FileReader()
    r.onload = (ev) => setHeadshotSrc(String(ev.target?.result || ''))
    r.readAsDataURL(f)
  }

  useEffect(() => {
    let cancelled = false
    async function draw() {
      const canvas = canvasRef.current
      if (!canvas) return
      const theme = THEMES[themeId]
      const sz = SIZES[sizeId]
      const font = FONTS[fontId]
      canvas.width = sz.w
      canvas.height = sz.h
      const ctx = canvas.getContext('2d')

      const loadImg = (src) =>
        new Promise((res) => {
          if (!src) return res(null)
          const im = new Image()
          im.crossOrigin = 'anonymous'
          im.onload = () => res(im)
          im.onerror = () => res(null)
          im.src = src
        })

      const [logoImg, headImg, qrUrl] = await Promise.all([
        showLogo ? loadImg(theme.logo) : Promise.resolve(null),
        headshotSrc ? loadImg(headshotSrc) : Promise.resolve(null),
        showQr && website
          ? QRCode.toDataURL(website.startsWith('http') ? website : `https://${website}`, { width: 180, margin: 1 }).catch(() => '')
          : Promise.resolve(''),
      ])
      const qrImg = qrUrl ? await loadImg(qrUrl) : null
      if (cancelled) return

      const isWide = sz.w > sz.h
      const pad = isWide ? 56 : 76

      // Background
      ctx.fillStyle = theme.bg
      ctx.fillRect(0, 0, sz.w, sz.h)

      // Top accent bar
      ctx.fillStyle = theme.accent
      ctx.fillRect(0, 0, sz.w, 12)

      // Inner card
      const cardX = pad
      const cardY = isWide ? 44 : 84
      const cardW = sz.w - pad * 2
      const cardH = sz.h - cardY - (showCompliance ? 100 : 64)
      ctx.fillStyle = theme.card
      ctx.fillRect(cardX, cardY, cardW, cardH)
      ctx.strokeStyle = themeId === 'modern' ? 'rgba(0,0,0,0.08)' : 'rgba(255,255,255,0.12)'
      ctx.lineWidth = 2
      ctx.strokeRect(cardX, cardY, cardW, cardH)

      const cx = sz.w / 2
      let y = cardY + (isWide ? 48 : 74)

      // Source pill
      ctx.textAlign = 'center'
      ctx.fillStyle = theme.accent
      ctx.font = `700 ${isWide ? 18 : 22}px ${font.body}`
      ctx.fillText(source.toUpperCase(), cx, y)
      y += isWide ? 40 : 54

      // Headline
      ctx.fillStyle = theme.text
      ctx.font = `800 ${isWide ? 36 : 52}px ${font.head}`
      ctx.fillText(headline, cx, y)
      y += isWide ? 38 : 54

      // Stars
      ctx.fillStyle = theme.star
      ctx.font = `${isWide ? 30 : 42}px Arial`
      ctx.fillText('★'.repeat(stars) + '☆'.repeat(5 - stars), cx, y)
      y += isWide ? 44 : 68

      // Quote
      const qSize = isWide ? 24 : sz.h > 1500 ? 40 : 32
      ctx.fillStyle = theme.text
      ctx.font = `500 ${qSize}px ${font.body}`
      const maxW = cardW - (isWide ? 120 : 110)
      const lines = wrapText(ctx, `“${quote}”`, maxW).slice(0, isWide ? 5 : 9)
      const lh = qSize * 1.45
      lines.forEach((ln) => {
        ctx.fillText(ln, cx, y)
        y += lh
      })

      y += isWide ? 14 : 26
      ctx.fillStyle = theme.accent
      ctx.font = `700 ${isWide ? 22 : 28}px ${font.head}`
      ctx.fillText(clientName, cx, y)

      // CTA Pill (non-wide or room available)
      if (ctaText && !isWide) {
        y += 52
        ctx.font = `700 22px ${font.body}`
        const tw = Math.min(cardW - 80, ctx.measureText(ctaText).width + 64)
        ctx.fillStyle = theme.accent
        ctx.fillRect(cx - tw / 2, y - 32, tw, 50)
        ctx.fillStyle = themeId === 'bold' ? '#6e0000' : '#ffffff'
        ctx.fillText(ctaText, cx, y)
      }

      // Agent Footer Band inside Card
      const footY = cardY + cardH - (isWide ? 82 : 118)
      ctx.strokeStyle = themeId === 'modern' ? 'rgba(0,0,0,0.1)' : 'rgba(255,255,255,0.12)'
      ctx.beginPath()
      ctx.moveTo(cardX + 40, footY - 20)
      ctx.lineTo(cardX + cardW - 40, footY - 20)
      ctx.stroke()

      let leftX = cardX + 44
      if (headImg) {
        const r = isWide ? 34 : 46
        const hcx = leftX + r
        const hcy = footY + (isWide ? 24 : 38)
        ctx.save()
        ctx.beginPath()
        ctx.arc(hcx, hcy, r, 0, Math.PI * 2)
        ctx.clip()
        const side = Math.min(headImg.naturalWidth, headImg.naturalHeight)
        ctx.drawImage(headImg, (headImg.naturalWidth - side) / 2, (headImg.naturalHeight - side) / 2, side, side, hcx - r, hcy - r, r * 2, r * 2)
        ctx.restore()
        ctx.strokeStyle = theme.accent
        ctx.lineWidth = 3
        ctx.beginPath()
        ctx.arc(hcx, hcy, r, 0, Math.PI * 2)
        ctx.stroke()
        leftX += r * 2 + 22
      }

      ctx.textAlign = 'left'
      ctx.fillStyle = theme.text
      ctx.font = `700 ${isWide ? 22 : 28}px ${font.head}`
      ctx.fillText(agentName, leftX, footY + (isWide ? 22 : 34))
      ctx.fillStyle = theme.muted
      ctx.font = `500 ${isWide ? 17 : 21}px ${font.body}`
      ctx.fillText([phone, website].filter(Boolean).join('  ·  '), leftX, footY + (isWide ? 48 : 68))

      if (qrImg) {
        const qs = isWide ? 66 : 92
        ctx.drawImage(qrImg, cardX + cardW - 44 - qs, footY - 6, qs, qs)
      } else if (logoImg) {
        const lhMax = isWide ? 46 : 58
        const ratio = logoImg.naturalWidth / logoImg.naturalHeight
        const lw = lhMax * ratio
        ctx.drawImage(logoImg, cardX + cardW - 44 - lw, footY + (isWide ? 6 : 12), lw, lhMax)
      }

      // Compliance bar at very bottom
      if (showCompliance) {
        ctx.textAlign = 'center'
        ctx.fillStyle = theme.muted
        ctx.font = `500 ${isWide ? 14 : 18}px ${font.body}`
        ctx.fillText(
          'Keller Williams Realty Partners · 678-494-0644 · Each Office Independently Owned & Operated · Equal Housing Opportunity',
          cx,
          sz.h - 32
        )
      }
    }
    draw()
    return () => {
      cancelled = true
    }
  }, [themeId, sizeId, fontId, source, headline, quote, clientName, stars, agentName, phone, website, ctaText, showQr, showLogo, showCompliance, headshotSrc])

  function downloadPng() {
    const canvas = canvasRef.current
    if (!canvas) return
    const a = document.createElement('a')
    a.download = `kwrp-testimonial-${sizeId}.png`
    a.href = canvas.toDataURL('image/png')
    a.click()
  }

  return (
    <div>
      <div className="tool-workspace tool-workspace-wide">
        <div className="tool-panel">
          <h2>Customize Graphic</h2>

          <div className="form-field">
            <label className="form-label">Brand Preset</label>
            <div className="tool-chip-grid">
              {Object.entries(THEMES).map(([id, t]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setThemeId(id)}
                  className={`tool-chip${themeId === id ? ' tool-chip-active' : ''}`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          <div className="form-row">
            <div className="form-field">
              <label className="form-label">Export Size</label>
              <select className="form-select" value={sizeId} onChange={(e) => setSizeId(e.target.value)}>
                {Object.entries(SIZES).map(([id, s]) => (
                  <option key={id} value={id}>{s.label}</option>
                ))}
              </select>
            </div>
            <div className="form-field">
              <label className="form-label">Typography</label>
              <select className="form-select" value={fontId} onChange={(e) => setFontId(e.target.value)}>
                {Object.entries(FONTS).map(([id, f]) => (
                  <option key={id} value={id}>{f.label}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-field">
              <label className="form-label">Source Label</label>
              <select className="form-select" value={source} onChange={(e) => setSource(e.target.value)}>
                <option>Google Review</option>
                <option>Zillow Review</option>
                <option>Client Feedback</option>
                <option>Buyer Testimonial</option>
                <option>Seller Testimonial</option>
              </select>
            </div>
            <div className="form-field">
              <label className="form-label">Stars</label>
              <select className="form-select" value={stars} onChange={(e) => setStars(Number(e.target.value))}>
                <option value={5}>5 Stars (★★★★★)</option>
                <option value={4}>4 Stars (★★★★☆)</option>
              </select>
            </div>
          </div>

          <div className="form-field">
            <label className="form-label">Main Header</label>
            <input className="form-input" value={headline} onChange={(e) => setHeadline(e.target.value)} />
          </div>

          <div className="form-field">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <label className="form-label">Testimonial Copy</label>
              <button type="button" className="btn btn-subtle btn-sm" style={{ padding: '3px 10px', fontSize: '11px' }} onClick={polishCopy}>
                Tighten Copy
              </button>
            </div>
            <textarea className="form-textarea" value={quote} onChange={(e) => setQuote(e.target.value)} />
          </div>

          <div className="form-row">
            <div className="form-field">
              <label className="form-label">Client Name</label>
              <input className="form-input" value={clientName} onChange={(e) => setClientName(e.target.value)} />
            </div>
            <div className="form-field">
              <label className="form-label">CTA Banner Text</label>
              <input className="form-input" value={ctaText} onChange={(e) => setCtaText(e.target.value)} />
            </div>
          </div>

          <div className="tool-divider" />
          <h3>Agent Branding</h3>

          <div className="form-field">
            <label className="form-label">Agent Name &amp; Designation</label>
            <input className="form-input" value={agentName} onChange={(e) => setAgentName(e.target.value)} />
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

          <div className="form-field">
            <label className="form-label">Agent Headshot (optional)</label>
            <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
              <input type="file" accept="image/*" onChange={onHeadshot} style={{ fontSize: '12px', color: 'var(--text-muted)' }} />
              {headshotSrc && (
                <button type="button" className="btn btn-subtle btn-sm" onClick={() => setHeadshotSrc('')}>
                  Remove
                </button>
              )}
            </div>
          </div>

          <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', marginBottom: '16px', fontSize: '13px' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer' }}>
              <input type="checkbox" checked={showLogo} onChange={(e) => setShowLogo(e.target.checked)} />
              KWRP Logo
            </label>
            <label style={{ display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer' }}>
              <input type="checkbox" checked={showQr} onChange={(e) => setShowQr(e.target.checked)} />
              Website QR
            </label>
            <label style={{ display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer' }}>
              <input type="checkbox" checked={showCompliance} onChange={(e) => setShowCompliance(e.target.checked)} />
              GREC / EHO Footer
            </label>
          </div>

          <div className="tool-btn-row">
            <button type="button" className="btn btn-red" onClick={downloadPng}>
              ⬇ Download PNG
            </button>
            <button type="button" className="btn btn-subtle btn-sm" onClick={saveBranding}>
              Save My Branding
            </button>
          </div>
        </div>

        <div className="tool-panel tool-panel-sticky">
          <h2>Live Graphic Preview</h2>
          <div className="tool-canvas-stage">
            <canvas ref={canvasRef} />
          </div>
        </div>
      </div>

      {toast && <div className="tool-toast">{toast}</div>}
    </div>
  )
}
