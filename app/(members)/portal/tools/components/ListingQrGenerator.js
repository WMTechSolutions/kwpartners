'use client'
import { useState, useEffect, useRef } from 'react'
import QRCode from 'qrcode'

const CARD_THEMES = {
  dark: { label: 'KW Dark', bg: '#1a1a1a', panel: '#262626', accent: '#b40101', text: '#ffffff', muted: '#bdbdbd', logo: '/downloads/logos/kwrp/KWRP406/RGB/KellerWilliams_Realty_Partners_RGB-rev.png' },
  light: { label: 'KW Clean White', bg: '#ffffff', panel: '#f5f4f2', accent: '#b40101', text: '#181818', muted: '#555555', logo: '/downloads/logos/kwrp/KWRP406/RGB/KellerWilliams_Realty_Partners_RGB.png' },
  red: { label: 'KW Crimson', bg: '#8c0000', panel: '#6c0000', accent: '#ffffff', text: '#ffffff', muted: '#f2d4d4', logo: '/downloads/logos/kwrp/KWRP406/Black_White/KellerWilliams_Realty_Partners_rev-W.png' },
}

export default function ListingQrGenerator() {
  const [url, setUrl] = useState('https://kwcherokee.kw.com/search')
  const [badge, setBadge] = useState('SCAN FOR PHOTOS & TOUR')
  const [address, setAddress] = useState('124 Towne Lake Pkwy, Woodstock, GA')
  const [price, setPrice] = useState('$549,900')
  const [beds, setBeds] = useState('4')
  const [baths, setBaths] = useState('3')
  const [sqft, setSqft] = useState('2,840')
  const [agent, setAgent] = useState('Jane Smith · 678-555-0192')
  const [themeId, setThemeId] = useState('dark')
  const [rawQrUrl, setRawQrUrl] = useState('')
  const canvasRef = useRef(null)

  useEffect(() => {
    let cancelled = false
    async function render() {
      const target = url.trim() || 'https://kwcherokee.kw.com/search'
      const qrData = await QRCode.toDataURL(target, {
        width: 560,
        margin: 2,
        errorCorrectionLevel: 'H',
        color: { dark: '#111111', light: '#ffffff' },
      })
      if (cancelled) return
      setRawQrUrl(qrData)

      const canvas = canvasRef.current
      if (!canvas) return
      canvas.width = 1000
      canvas.height = 1280
      const ctx = canvas.getContext('2d')
      const t = CARD_THEMES[themeId]

      const loadImg = (src) =>
        new Promise((res) => {
          const im = new Image()
          im.crossOrigin = 'anonymous'
          im.onload = () => res(im)
          im.onerror = () => res(null)
          im.src = src
        })

      const [qrImg, logoImg] = await Promise.all([loadImg(qrData), loadImg(t.logo)])
      if (cancelled) return

      ctx.fillStyle = t.bg
      ctx.fillRect(0, 0, 1000, 1280)

      // Top red header bar
      ctx.fillStyle = themeId === 'red' ? '#181818' : t.accent
      ctx.fillRect(0, 0, 1000, 124)

      ctx.textAlign = 'center'
      ctx.fillStyle = '#ffffff'
      ctx.font = '800 34px Raleway, Arial, sans-serif'
      ctx.fillText(badge.toUpperCase(), 500, 76)

      // QR White Container
      const qrSize = 540
      const qrX = (1000 - qrSize) / 2
      const qrY = 176
      ctx.fillStyle = '#ffffff'
      ctx.fillRect(qrX - 24, qrY - 24, qrSize + 48, qrSize + 48)
      if (qrImg) ctx.drawImage(qrImg, qrX, qrY, qrSize, qrSize)

      // Property Info
      ctx.fillStyle = t.text
      ctx.font = '800 42px Raleway, Arial, sans-serif'
      ctx.fillText(address.slice(0, 44), 500, 816)

      ctx.fillStyle = themeId === 'red' ? '#ffd166' : t.accent
      ctx.font = '800 48px Raleway, Arial, sans-serif'
      ctx.fillText(price, 500, 882)

      const specs = [
        beds ? `${beds} Beds` : '',
        baths ? `${baths} Baths` : '',
        sqft ? `${sqft} Sq Ft` : '',
      ].filter(Boolean).join('   |   ')
      ctx.fillStyle = t.muted
      ctx.font = '600 28px Inter, Arial, sans-serif'
      ctx.fillText(specs, 500, 938)

      // Footer panel
      ctx.fillStyle = t.panel
      ctx.fillRect(60, 988, 880, 210)

      ctx.fillStyle = t.text
      ctx.font = '700 28px Inter, Arial, sans-serif'
      ctx.fillText(agent, 500, 1046)

      if (logoImg) {
        const lh = 64
        const lw = lh * (logoImg.naturalWidth / logoImg.naturalHeight)
        ctx.drawImage(logoImg, 500 - lw / 2, 1074, lw, lh)
      }

      ctx.fillStyle = t.muted
      ctx.font = '500 18px Inter, Arial, sans-serif'
      ctx.fillText('Keller Williams Realty Partners · 678-494-0644 · Each Office Independently Owned & Operated', 500, 1244)
    }
    render()
    return () => {
      cancelled = true
    }
  }, [url, badge, address, price, beds, baths, sqft, agent, themeId])

  function downloadCard() {
    const canvas = canvasRef.current
    if (!canvas) return
    const a = document.createElement('a')
    a.download = `listing-qr-card-${address.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 28) || 'property'}.png`
    a.href = canvas.toDataURL('image/png')
    a.click()
  }

  return (
    <div className="tool-workspace tool-workspace-wide">
      <div className="tool-panel">
        <h2>Property &amp; QR Details</h2>

        <div className="form-field">
          <label className="form-label">Card Theme</label>
          <div className="tool-chip-grid">
            {Object.entries(CARD_THEMES).map(([id, t]) => (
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

        <div className="form-field">
          <label className="form-label">Listing / Landing Page URL *</label>
          <input className="form-input" type="url" value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://..." />
        </div>
        <div className="form-field">
          <label className="form-label">Top Banner Callout</label>
          <input className="form-input" value={badge} onChange={(e) => setBadge(e.target.value)} />
        </div>
        <div className="form-field">
          <label className="form-label">Property Address</label>
          <input className="form-input" value={address} onChange={(e) => setAddress(e.target.value)} />
        </div>
        <div className="form-row">
          <div className="form-field">
            <label className="form-label">Price</label>
            <input className="form-input" value={price} onChange={(e) => setPrice(e.target.value)} />
          </div>
          <div className="form-field">
            <label className="form-label">Sq Ft</label>
            <input className="form-input" value={sqft} onChange={(e) => setSqft(e.target.value)} />
          </div>
        </div>
        <div className="form-row">
          <div className="form-field">
            <label className="form-label">Bedrooms</label>
            <input className="form-input" value={beds} onChange={(e) => setBeds(e.target.value)} />
          </div>
          <div className="form-field">
            <label className="form-label">Bathrooms</label>
            <input className="form-input" value={baths} onChange={(e) => setBaths(e.target.value)} />
          </div>
        </div>
        <div className="form-field">
          <label className="form-label">Agent Name &amp; Phone</label>
          <input className="form-input" value={agent} onChange={(e) => setAgent(e.target.value)} />
        </div>

        <div className="tool-btn-row">
          <button type="button" className="btn btn-red" onClick={downloadCard}>
            ⬇ Download Branded QR Card (PNG)
          </button>
          {rawQrUrl && (
            <a href={rawQrUrl} download="listing-qr-code.png" className="btn btn-subtle btn-sm">
              ⬇ Download Raw QR Only
            </a>
          )}
        </div>
      </div>

      <div className="tool-panel tool-panel-sticky">
        <h2>Live Print-Ready QR Sign Card</h2>
        <div className="tool-canvas-stage">
          <canvas ref={canvasRef} />
        </div>
        <p style={{ fontSize: '12.5px', color: 'var(--text-muted)', marginTop: '12px', textAlign: 'center' }}>
          Use the branded card on yard sign riders, open house tables, or flyers—or grab the raw QR PNG for Canva designs.
        </p>
      </div>
    </div>
  )
}
