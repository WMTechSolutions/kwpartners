'use client'
import { useState, useEffect, useRef } from 'react'

const LOOKS = {
  natural: { label: 'Natural', brightness: 105, contrast: 106, saturate: 106, warmth: 4 },
  bright: { label: 'Bright & Airy', brightness: 114, contrast: 108, saturate: 110, warmth: 8 },
  soft: { label: 'Soft Retouch', brightness: 108, contrast: 98, saturate: 102, warmth: 10 },
  pop: { label: 'Sharp Pop', brightness: 106, contrast: 118, saturate: 118, warmth: 2 },
}

const EXPORT_PRESETS = [
  { id: 'original', label: 'Original Dimensions', w: 0, h: 0 },
  { id: 'mls', label: 'MLS Ready (1920 × 1280)', w: 1920, h: 1280 },
  { id: 'fb', label: 'Facebook Post (1200 × 630)', w: 1200, h: 630 },
  { id: 'ig-post', label: 'Instagram Post (1080 × 1350)', w: 1080, h: 1350 },
  { id: 'ig-sq', label: 'Instagram Square (1080 × 1080)', w: 1080, h: 1080 },
  { id: 'ig-story', label: 'Instagram Story (1080 × 1920)', w: 1080, h: 1920 },
  { id: 'linkedin', label: 'LinkedIn (1200 × 627)', w: 1200, h: 627 },
  { id: 'print', label: 'Flyer / Print (1800 × 2400)', w: 1800, h: 2400 },
]

function renderEnhancedToCanvas(img, opts, targetW, targetH) {
  const w = targetW || img.naturalWidth
  const h = targetH || img.naturalHeight
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  const ctx = canvas.getContext('2d')

  const zoom = (opts.zoom || 100) / 100
  const srcRatio = img.naturalWidth / img.naturalHeight
  const dstRatio = w / h
  let sw = img.naturalWidth
  let sh = img.naturalHeight
  if (srcRatio > dstRatio) {
    sw = img.naturalHeight * dstRatio
  } else {
    sh = img.naturalWidth / dstRatio
  }
  sw /= zoom
  sh /= zoom
  const sx = (img.naturalWidth - sw) / 2
  const sy = (img.naturalHeight - sh) / 2

  const sepia = opts.warmth > 0 ? Math.min(28, opts.warmth * 0.9) : 0
  const hue = opts.warmth < 0 ? opts.warmth * 0.6 : 0
  ctx.filter = `brightness(${opts.brightness}%) contrast(${opts.contrast}%) saturate(${opts.saturate}%) sepia(${sepia}%) hue-rotate(${hue}deg)`
  ctx.drawImage(img, sx, sy, sw, sh, 0, 0, w, h)
  ctx.filter = 'none'

  if (opts.vignette) {
    const g = ctx.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.35, w / 2, h / 2, Math.max(w, h) * 0.72)
    g.addColorStop(0, 'rgba(0,0,0,0)')
    g.addColorStop(1, 'rgba(0,0,0,0.22)')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)
  }

  return canvas
}

export default function ImageEnhancer() {
  const [mode, setMode] = useState('headshot')
  const [items, setItems] = useState([])
  const [activeIdx, setActiveIdx] = useState(-1)
  const [look, setLook] = useState('natural')
  const [opts, setOpts] = useState({ brightness: 105, contrast: 106, saturate: 106, warmth: 4, zoom: 100, vignette: false })
  const [presetId, setPresetId] = useState('original')
  const [compare, setCompare] = useState(55)
  const [enhancedUrl, setEnhancedUrl] = useState('')
  const [toast, setToast] = useState('')
  const imgCache = useRef({})

  const active = activeIdx >= 0 ? items[activeIdx] : null

  function flash(msg) {
    setToast(msg)
    setTimeout(() => setToast(''), 2200)
  }

  function onFiles(e) {
    const files = Array.from(e.target.files || []).filter((f) => f.type.startsWith('image/'))
    if (!files.length) return
    const loaded = files.map((file) => ({
      id: `${file.name}-${Date.now()}-${Math.random()}`,
      name: file.name,
      url: URL.createObjectURL(file),
      opts: { ...opts },
    }))
    setItems((prev) => {
      const next = [...prev, ...loaded]
      if (activeIdx === -1) setActiveIdx(0)
      return next
    })
    flash(`Added ${files.length} photo${files.length > 1 ? 's' : ''}`)
  }

  function applyLook(id) {
    setLook(id)
    const p = LOOKS[id]
    setOpts((prev) => ({ ...prev, brightness: p.brightness, contrast: p.contrast, saturate: p.saturate, warmth: p.warmth }))
  }

  function fixLighting() {
    setOpts((prev) => ({
      ...prev,
      brightness: mode === 'listing' ? 115 : 110,
      contrast: mode === 'listing' ? 114 : 106,
      saturate: mode === 'listing' ? 114 : 104,
      warmth: mode === 'listing' ? 3 : 6,
    }))
    flash('Applied lighting boost!')
  }

  function switchMode(nextMode) {
    setMode(nextMode)
    if (nextMode === 'listing') {
      setLook('pop')
      setOpts({ brightness: 108, contrast: 115, saturate: 116, warmth: 2, zoom: 100, vignette: false })
      setPresetId('mls')
    } else {
      setLook('natural')
      setOpts({ brightness: 106, contrast: 104, saturate: 104, warmth: 6, zoom: 100, vignette: true })
      setPresetId('ig-sq')
    }
  }

  useEffect(() => {
    if (!active) {
      setEnhancedUrl('')
      return
    }
    let cancelled = false
    const render = (img) => {
      if (cancelled) return
      const preset = EXPORT_PRESETS.find((p) => p.id === presetId) || EXPORT_PRESETS[0]
      const maxPrev = 1100
      let pw = preset.w || img.naturalWidth
      let ph = preset.h || img.naturalHeight
      if (pw > maxPrev) {
        ph = Math.round((ph * maxPrev) / pw)
        pw = maxPrev
      }
      const c = renderEnhancedToCanvas(img, opts, pw, ph)
      setEnhancedUrl(c.toDataURL('image/jpeg', 0.92))
    }

    if (imgCache.current[active.id]) {
      render(imgCache.current[active.id])
    } else {
      const img = new Image()
      img.onload = () => {
        imgCache.current[active.id] = img
        render(img)
      }
      img.src = active.url
    }
    return () => {
      cancelled = true
    }
  }, [active, opts, presetId])

  function downloadItem(item, itemOpts) {
    const run = (img) => {
      const preset = EXPORT_PRESETS.find((p) => p.id === presetId) || EXPORT_PRESETS[0]
      const c = renderEnhancedToCanvas(img, itemOpts, preset.w, preset.h)
      const a = document.createElement('a')
      const base = item.name.replace(/\.[^.]+$/, '')
      a.download = `${base}-enhanced-${preset.id}.jpg`
      a.href = c.toDataURL('image/jpeg', 0.94)
      a.click()
    }
    if (imgCache.current[item.id]) run(imgCache.current[item.id])
    else {
      const img = new Image()
      img.onload = () => {
        imgCache.current[item.id] = img
        run(img)
      }
      img.src = item.url
    }
  }

  function applyToAll() {
    setItems((prev) => prev.map((it) => ({ ...it, opts: { ...opts } })))
    flash(`Applied settings to all ${items.length} photos!`)
  }

  function downloadAll() {
    items.forEach((it, idx) => {
      setTimeout(() => downloadItem(it, opts), idx * 250)
    })
    flash(`Downloading ${items.length} enhanced photo${items.length > 1 ? 's' : ''}…`)
  }

  function removeCurrent() {
    if (activeIdx < 0) return
    setItems((prev) => {
      const next = prev.filter((_, i) => i !== activeIdx)
      setActiveIdx(next.length ? Math.min(activeIdx, next.length - 1) : -1)
      return next
    })
  }

  return (
    <div>
      <div className="tools-filter-bar">
        <div className="tools-tabs">
          <button
            type="button"
            className={`tools-tab${mode === 'headshot' ? ' tools-tab-active' : ''}`}
            onClick={() => switchMode('headshot')}
          >
            Headshot Enhancer
          </button>
          <button
            type="button"
            className={`tools-tab${mode === 'listing' ? ' tools-tab-active' : ''}`}
            onClick={() => switchMode('listing')}
          >
            Listing Photo Enhancer
          </button>
        </div>
        <span style={{ fontSize: '12.5px', color: 'var(--text-muted)' }}>
          100% browser-based · Photos never leave your device
        </span>
      </div>

      <div className="tool-workspace">
        <div className="tool-panel">
          <h2>1. Upload &amp; Enhance</h2>

          <label className="tool-upload-zone" style={{ marginBottom: '16px' }}>
            <input type="file" accept="image/*" multiple onChange={onFiles} style={{ display: 'none' }} />
            <div style={{ fontSize: '14px', fontWeight: 700, color: '#fff', marginBottom: '4px' }}>
              Click to Upload Photo(s)
            </div>
            <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
              JPG, PNG, or WebP · Upload one or batch multiple listing shots
            </div>
          </label>

          <div className="form-field">
            <label className="form-label">Quick Style Presets</label>
            <div className="tool-chip-grid">
              {Object.entries(LOOKS).map(([id, cfg]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => applyLook(id)}
                  className={`tool-chip${look === id ? ' tool-chip-active' : ''}`}
                >
                  {cfg.label}
                </button>
              ))}
            </div>
          </div>

          <div className="tool-btn-row" style={{ marginBottom: '16px' }}>
            <button type="button" className="btn btn-subtle btn-sm" onClick={fixLighting}>
              Auto Fix Lighting
            </button>
            <button
              type="button"
              className="btn btn-subtle btn-sm"
              onClick={() => setOpts({ brightness: 100, contrast: 100, saturate: 100, warmth: 0, zoom: 100, vignette: false })}
            >
              Reset
            </button>
          </div>

          {[
            ['brightness', 'Brightness', 70, 140, '%'],
            ['contrast', 'Contrast', 75, 145, '%'],
            ['saturate', 'Color / Saturation', 60, 150, '%'],
            ['warmth', 'Warmth (Cool ↔ Warm)', -20, 25, ''],
            ['zoom', 'Crop Zoom', 100, 160, '%'],
          ].map(([key, label, min, max, unit]) => (
            <div key={key} className="tool-range-row">
              <div className="tool-range-top">
                <span>{label}</span>
                <strong>{opts[key]}{unit}</strong>
              </div>
              <input
                type="range"
                min={min}
                max={max}
                value={opts[key]}
                onChange={(e) => setOpts((p) => ({ ...p, [key]: Number(e.target.value) }))}
              />
            </div>
          ))}

          <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', marginBottom: '16px', cursor: 'pointer' }}>
            <input
              type="checkbox"
              checked={opts.vignette}
              onChange={(e) => setOpts((p) => ({ ...p, vignette: e.target.checked }))}
            />
            Subtle studio vignette
          </label>

          <div className="form-field">
            <label className="form-label">Export Size Preset</label>
            <select className="form-select" value={presetId} onChange={(e) => setPresetId(e.target.value)}>
              {EXPORT_PRESETS.map((p) => (
                <option key={p.id} value={p.id}>{p.label}</option>
              ))}
            </select>
          </div>

          <div className="tool-btn-row">
            <button
              type="button"
              className="btn btn-red"
              disabled={!active}
              onClick={() => active && downloadItem(active, opts)}
            >
              ⬇ Download Current
            </button>
            {items.length > 1 && (
              <>
                <button type="button" className="btn btn-subtle btn-sm" onClick={applyToAll}>
                  Apply to All
                </button>
                <button type="button" className="btn btn-subtle btn-sm" onClick={downloadAll}>
                  Download All ({items.length})
                </button>
              </>
            )}
          </div>
        </div>

        <div className="tool-panel">
          <div className="tool-item-head">
            <h2 style={{ margin: 0, border: 'none', padding: 0 }}>2. Live Before / After Preview</h2>
            {active && (
              <button type="button" className="btn btn-subtle btn-sm" onClick={removeCurrent}>
                Remove Photo
              </button>
            )}
          </div>

          <div className="tool-canvas-stage">
            {active && enhancedUrl ? (
              <>
                <div className="tool-compare-wrap">
                  <img src={enhancedUrl} alt="Enhanced preview" />
                  <div className="tool-compare-before" style={{ clipPath: `inset(0 ${100 - compare}% 0 0)` }}>
                    <img src={active.url} alt="Original preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </div>
                  <div className="tool-compare-divider" style={{ left: `${compare}%` }} />
                  <span className="tool-compare-badge" style={{ left: '12px' }}>Before</span>
                  <span className="tool-compare-badge" style={{ right: '12px', background: 'rgba(180,1,1,0.85)' }}>After</span>
                </div>
                <div style={{ width: '100%', maxWidth: '520px' }}>
                  <div className="tool-range-top">
                    <span>Drag to compare Original vs. Enhanced</span>
                    <strong>{compare}%</strong>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={compare}
                    onChange={(e) => setCompare(Number(e.target.value))}
                    style={{ width: '100%', accentColor: 'var(--red-bright)' }}
                  />
                </div>
              </>
            ) : (
              <p style={{ color: 'var(--text-muted)', textAlign: 'center', maxWidth: '380px' }}>
                Upload a headshot or listing photo on the left to preview live before/after enhancements and export MLS or social-ready sizes.
              </p>
            )}
          </div>

          {items.length > 0 && (
            <div style={{ marginTop: '18px' }}>
              <div className="form-label" style={{ marginBottom: '8px' }}>Uploaded Photos ({items.length})</div>
              <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                {items.map((it, idx) => (
                  <button
                    key={it.id}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    style={{
                      padding: 0,
                      border: idx === activeIdx ? '2px solid var(--red-bright)' : '1px solid var(--border)',
                      borderRadius: '4px',
                      overflow: 'hidden',
                      width: '72px',
                      height: '72px',
                      cursor: 'pointer',
                      background: '#111',
                    }}
                  >
                    <img src={it.url} alt={it.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {toast && <div className="tool-toast">{toast}</div>}
    </div>
  )
}
