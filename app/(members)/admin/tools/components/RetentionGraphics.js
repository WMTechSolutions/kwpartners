'use client'
import { useState, useEffect, useRef } from 'react'
import JSZip from 'jszip'

const STYLES = {
  dark: { label: 'KW Classic Dark', bg: '#1a1a1a', frame: '#262626', accent: '#b40101', text: '#ffffff', muted: '#cfcfcf', logo: '/downloads/logos/kwrp/KWRP406/RGB/KellerWilliams_Realty_Partners_RGB-rev.png' },
  crimson: { label: 'KW Crimson', bg: '#8c0000', frame: '#6e0000', accent: '#ffffff', text: '#ffffff', muted: '#f5d5d5', logo: '/downloads/logos/kwrp/KWRP406/Black_White/KellerWilliams_Realty_Partners_rev-W.png' },
  light: { label: 'KW Clean White', bg: '#f6f5f3', frame: '#ffffff', accent: '#b40101', text: '#1a1a1a', muted: '#555555', logo: '/downloads/logos/kwrp/KWRP406/RGB/KellerWilliams_Realty_Partners_RGB.png' },
}

async function drawRetentionCard({ person, mode, styleId, headline, subline, company, showDisclaimer, size, photoSrc }) {
  const s = STYLES[styleId] || STYLES.dark
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')
  const k = size / 1080

  const loadImg = (src) =>
    new Promise((res) => {
      if (!src) return res(null)
      const im = new Image()
      im.crossOrigin = 'anonymous'
      im.onload = () => res(im)
      im.onerror = () => res(null)
      im.src = src
    })

  const [logoImg, photoImg] = await Promise.all([loadImg(s.logo), loadImg(photoSrc)])

  // Background
  ctx.fillStyle = s.bg
  ctx.fillRect(0, 0, size, size)

  // Accent borders
  ctx.fillStyle = s.accent
  ctx.fillRect(0, 0, size, 18 * k)
  ctx.fillRect(0, size - 18 * k, size, 18 * k)

  // Inner card
  ctx.fillStyle = s.frame
  ctx.fillRect(58 * k, 58 * k, size - 116 * k, size - 116 * k)
  ctx.strokeStyle = styleId === 'light' ? 'rgba(0,0,0,0.08)' : 'rgba(255,255,255,0.12)'
  ctx.lineWidth = 2 * k
  ctx.strokeRect(58 * k, 58 * k, size - 116 * k, size - 116 * k)

  const cx = size / 2
  ctx.textAlign = 'center'

  // Top label / headline
  ctx.fillStyle = s.accent
  ctx.font = `800 ${54 * k}px Raleway, Arial, sans-serif`
  ctx.fillText(headline.toUpperCase(), cx, 168 * k)

  ctx.fillStyle = s.muted
  ctx.font = `600 ${24 * k}px Inter, Arial, sans-serif`
  const sub = mode === 'anniversary' && person.detail ? `${person.detail} WITH ${company.toUpperCase()}` : subline.toUpperCase()
  ctx.fillText(sub, cx, 214 * k)

  // Headshot circle or monogram
  const r = 185 * k
  const cy = 460 * k
  ctx.save()
  ctx.beginPath()
  ctx.arc(cx, cy, r, 0, Math.PI * 2)
  ctx.clip()
  if (photoImg) {
    const side = Math.min(photoImg.naturalWidth, photoImg.naturalHeight)
    ctx.drawImage(photoImg, (photoImg.naturalWidth - side) / 2, (photoImg.naturalHeight - side) / 2, side, side, cx - r, cy - r, r * 2, r * 2)
  } else {
    ctx.fillStyle = styleId === 'light' ? '#e5e5e5' : '#333333'
    ctx.fillRect(cx - r, cy - r, r * 2, r * 2)
    const initials = person.name.split(/\s+/).map((w) => w[0]).join('').slice(0, 2).toUpperCase()
    ctx.fillStyle = s.text
    ctx.font = `800 ${110 * k}px Raleway, Arial, sans-serif`
    ctx.fillText(initials || 'KW', cx, cy + 38 * k)
  }
  ctx.restore()
  ctx.strokeStyle = s.accent
  ctx.lineWidth = 8 * k
  ctx.beginPath()
  ctx.arc(cx, cy, r, 0, Math.PI * 2)
  ctx.stroke()

  // Agent Name
  ctx.fillStyle = s.text
  ctx.font = `800 ${56 * k}px Raleway, Arial, sans-serif`
  ctx.fillText(person.name, cx, 738 * k)

  if (person.detail) {
    ctx.fillStyle = s.accent
    ctx.font = `700 ${28 * k}px Inter, Arial, sans-serif`
    ctx.fillText(mode === 'birthday' ? person.detail : subline, cx, 792 * k)
  }

  // Logo
  if (logoImg) {
    const lh = 76 * k
    const lw = lh * (logoImg.naturalWidth / logoImg.naturalHeight)
    ctx.drawImage(logoImg, cx - lw / 2, 848 * k, lw, lh)
  }

  if (showDisclaimer) {
    ctx.fillStyle = s.muted
    ctx.font = `500 ${17 * k}px Inter, Arial, sans-serif`
    ctx.fillText('Each Office Is Independently Owned And Operated.', cx, 982 * k)
  }

  return canvas
}

export default function RetentionGraphics() {
  const [mode, setMode] = useState('birthday')
  const [styleId, setStyleId] = useState('dark')
  const [size, setSize] = useState(1080)
  const [company, setCompany] = useState('Keller Williams Realty Partners')
  const [bHead, setBHead] = useState('Happy Birthday')
  const [bSub, setBSub] = useState('From All of Us at KW Partners')
  const [aHead, setAHead] = useState('Happy Anniversary')
  const [aSub, setASub] = useState('We Are Proud To Be In Business With You')
  const [showDisclaimer, setShowDisclaimer] = useState(true)
  const [people, setPeople] = useState([
    { id: 1, name: 'Stephanie Nielsen', detail: 'May 14', photo: '' },
    { id: 2, name: 'Misty Monroe', detail: '5 Years', photo: '' },
  ])
  const [activeIdx, setActiveIdx] = useState(0)
  const [csvText, setCsvText] = useState('')
  const [zipping, setZipping] = useState(false)
  const [toast, setToast] = useState('')
  const canvasRef = useRef(null)

  const headline = mode === 'birthday' ? bHead : aHead
  const subline = mode === 'birthday' ? bSub : aSub
  const current = people[activeIdx] || people[0]

  function flash(m) {
    setToast(m)
    setTimeout(() => setToast(''), 2400)
  }

  useEffect(() => {
    if (!current || !canvasRef.current) return
    let cancelled = false
    drawRetentionCard({
      person: current,
      mode,
      styleId,
      headline,
      subline,
      company,
      showDisclaimer,
      size: 1080,
      photoSrc: current.photo,
    }).then((c) => {
      if (cancelled || !canvasRef.current) return
      canvasRef.current.width = c.width
      canvasRef.current.height = c.height
      canvasRef.current.getContext('2d').drawImage(c, 0, 0)
    })
    return () => {
      cancelled = true
    }
  }, [current, mode, styleId, headline, subline, company, showDisclaimer])

  function addPerson() {
    setPeople((p) => {
      const next = [...p, { id: Date.now(), name: 'New Agent', detail: mode === 'birthday' ? 'June 1' : '3 Years', photo: '' }]
      setActiveIdx(next.length - 1)
      return next
    })
  }

  function importCsv() {
    const lines = csvText.split(/\r?\n/).map((l) => l.trim()).filter(Boolean)
    if (!lines.length) return
    const parsed = lines.map((ln, idx) => {
      const [name, detail] = ln.split(/[,\t]/).map((s) => s.trim())
      return { id: Date.now() + idx, name: name || `Agent ${idx + 1}`, detail: detail || '', photo: '' }
    })
    setPeople(parsed)
    setActiveIdx(0)
    setCsvText('')
    flash(`Imported ${parsed.length} agents!`)
  }

  function onBulkPhotos(e) {
    const files = Array.from(e.target.files || []).filter((f) => f.type.startsWith('image/'))
    if (!files.length) return
    let matched = 0
    const next = [...people]
    files.forEach((f) => {
      const base = f.name.replace(/\.[^.]+$/, '').toLowerCase().replace(/[^a-z0-9]/g, '')
      const url = URL.createObjectURL(f)
      const hit = next.find((p) => {
        const clean = p.name.toLowerCase().replace(/[^a-z0-9]/g, '')
        return clean && (base.includes(clean) || clean.includes(base))
      })
      if (hit) {
        hit.photo = url
        matched++
      }
    })
    setPeople(next)
    flash(`Matched ${matched} of ${files.length} headshot${files.length > 1 ? 's' : ''} by filename!`)
  }

  async function downloadZip() {
    if (!people.length) return
    setZipping(true)
    try {
      const zip = new JSZip()
      for (const person of people) {
        const c = await drawRetentionCard({
          person,
          mode,
          styleId,
          headline,
          subline,
          company,
          showDisclaimer,
          size,
          photoSrc: person.photo,
        })
        const dataUrl = c.toDataURL('image/png')
        const base64 = dataUrl.split(',')[1]
        const slug = person.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')
        zip.file(`${mode}-${slug}.png`, base64, { base64: true })
      }
      const blob = await zip.generateAsync({ type: 'blob' })
      const a = document.createElement('a')
      a.href = URL.createObjectURL(blob)
      a.download = `kwrp-${mode}-graphics-${people.length}.zip`
      a.click()
      flash(`Downloaded ZIP with ${people.length} PNG graphics!`)
    } finally {
      setZipping(false)
    }
  }

  return (
    <div className="tool-workspace tool-workspace-wide">
      <div className="tool-panel">
        <h2>1. Batch Graphics Setup</h2>

        <div className="form-field">
          <label className="form-label">Graphic Type</label>
          <div className="tool-chip-grid">
            <button type="button" className={`tool-chip${mode === 'birthday' ? ' tool-chip-active' : ''}`} onClick={() => setMode('birthday')}>Birthday Graphics</button>
            <button type="button" className={`tool-chip${mode === 'anniversary' ? ' tool-chip-active' : ''}`} onClick={() => setMode('anniversary')}>Anniversary Graphics</button>
          </div>
        </div>

        <div className="form-field">
          <label className="form-label">Template Design</label>
          <div className="tool-chip-grid">
            {Object.entries(STYLES).map(([id, s]) => (
              <button key={id} type="button" className={`tool-chip${styleId === id ? ' tool-chip-active' : ''}`} onClick={() => setStyleId(id)}>
                {s.label}
              </button>
            ))}
          </div>
        </div>

        <div className="form-row">
          <div className="form-field">
            <label className="form-label">Headline</label>
            <input className="form-input" value={headline} onChange={(e) => (mode === 'birthday' ? setBHead(e.target.value) : setAHead(e.target.value))} />
          </div>
          <div className="form-field">
            <label className="form-label">Export Resolution</label>
            <select className="form-select" value={size} onChange={(e) => setSize(Number(e.target.value))}>
              <option value={1080}>1080 × 1080 (Social)</option>
              <option value={2160}>2160 × 2160 (HD Print)</option>
            </select>
          </div>
        </div>

        <div className="form-field">
          <label className="form-label">Subtitle / Message</label>
          <input className="form-input" value={subline} onChange={(e) => (mode === 'birthday' ? setBSub(e.target.value) : setASub(e.target.value))} />
        </div>

        <div className="tool-divider" />
        <div className="tool-item-head">
          <h3>Agents ({people.length})</h3>
          <button type="button" className="btn btn-subtle btn-sm" onClick={addPerson}>+ Add Agent</button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxHeight: '220px', overflowY: 'auto', marginBottom: '12px' }}>
          {people.map((p, idx) => (
            <div key={p.id} style={{ display: 'grid', gridTemplateColumns: '1fr 90px auto auto', gap: '6px', alignItems: 'center', padding: '6px', background: idx === activeIdx ? 'rgba(180,1,1,0.16)' : '#141414', borderRadius: '4px', border: '1px solid var(--border)' }}>
              <input
                className="form-input"
                style={{ padding: '6px 8px', fontSize: '13px' }}
                value={p.name}
                onFocus={() => setActiveIdx(idx)}
                onChange={(e) => setPeople((arr) => arr.map((x, i) => (i === idx ? { ...x, name: e.target.value } : x)))}
              />
              <input
                className="form-input"
                style={{ padding: '6px 8px', fontSize: '12px' }}
                value={p.detail}
                placeholder={mode === 'birthday' ? 'May 14' : '5 Years'}
                onFocus={() => setActiveIdx(idx)}
                onChange={(e) => setPeople((arr) => arr.map((x, i) => (i === idx ? { ...x, detail: e.target.value } : x)))}
              />
              <label className="btn btn-subtle btn-sm" style={{ padding: '6px 8px', cursor: 'pointer' }} title="Upload headshot">
                📷
                <input
                  type="file"
                  accept="image/*"
                  style={{ display: 'none' }}
                  onChange={(e) => {
                    const f = e.target.files?.[0]
                    if (!f) return
                    const url = URL.createObjectURL(f)
                    setPeople((arr) => arr.map((x, i) => (i === idx ? { ...x, photo: url } : x)))
                    setActiveIdx(idx)
                  }}
                />
              </label>
              <button type="button" className="btn btn-subtle btn-sm" style={{ padding: '6px 8px' }} onClick={() => setPeople((arr) => arr.filter((_, i) => i !== idx))}>✕</button>
            </div>
          ))}
        </div>

        <div className="form-field">
          <label className="form-label">Paste Roster CSV (Name, Date or Years)</label>
          <textarea className="form-textarea" style={{ minHeight: '64px' }} value={csvText} onChange={(e) => setCsvText(e.target.value)} placeholder={'Jane Smith, May 12\nJohn Doe, May 19'} />
          <div className="tool-btn-row" style={{ marginTop: '6px' }}>
            <button type="button" className="btn btn-subtle btn-sm" onClick={importCsv}>Import Roster</button>
            <label className="btn btn-subtle btn-sm" style={{ cursor: 'pointer' }}>
              Bulk Match Headshots
              <input type="file" accept="image/*" multiple style={{ display: 'none' }} onChange={onBulkPhotos} />
            </label>
          </div>
        </div>

        <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12.5px', marginBottom: '14px', cursor: 'pointer' }}>
          <input type="checkbox" checked={showDisclaimer} onChange={(e) => setShowDisclaimer(e.target.checked)} />
          Include “Each Office Is Independently Owned And Operated.”
        </label>

        <button type="button" className="btn btn-red" style={{ width: '100%' }} onClick={downloadZip} disabled={zipping || !people.length}>
          {zipping ? 'Building ZIP…' : `⬇ Create & Download All ${people.length} Graphics (.ZIP)`}
        </button>
      </div>

      <div className="tool-panel tool-panel-sticky">
        <div className="tool-item-head">
          <h2 style={{ margin: 0, border: 'none', padding: 0 }}>2. Live Preview {current ? `— ${current.name}` : ''}</h2>
          {current && (
            <button
              type="button"
              className="btn btn-subtle btn-sm"
              onClick={() => {
                if (!canvasRef.current) return
                const a = document.createElement('a')
                a.download = `${mode}-${current.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.png`
                a.href = canvasRef.current.toDataURL('image/png')
                a.click()
              }}
            >
              ⬇ Download This PNG
            </button>
          )}
        </div>
        <div className="tool-canvas-stage">
          <canvas ref={canvasRef} />
        </div>
      </div>

      {toast && <div className="tool-toast">{toast}</div>}
    </div>
  )
}
