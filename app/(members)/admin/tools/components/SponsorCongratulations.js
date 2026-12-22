'use client'
import { useState, useEffect, useRef, useMemo } from 'react'

const FORMATS = {
  square: { label: 'Square (1080×1080)', w: 1080, h: 1080 },
  story: { label: 'Story (1080×1920)', w: 1080, h: 1920 },
  wide: { label: 'Wide (1200×630)', w: 1200, h: 630 },
}

export default function SponsorCongratulations() {
  const [sponsor, setSponsor] = useState('Jane Smith')
  const [sponsorEmail, setSponsorEmail] = useState('janesmith@kw.com')
  const [sponsoredAgent, setSponsoredAgent] = useState('Tom Rivera')
  const [office, setOffice] = useState('Keller Williams Realty Partners')
  const [sender, setSender] = useState('Misty Monroe')
  const [senderTitle, setSenderTitle] = useState('Team Leader')
  const [cc, setCc] = useState('getsteph@kw.com, klrw406@kw.com')
  const [formatId, setFormatId] = useState('square')
  const [headSrc, setHeadSrc] = useState('')
  const [toast, setToast] = useState('')
  const canvasRef = useRef(null)

  useEffect(() => {
    let cancelled = false
    async function render() {
      const canvas = canvasRef.current
      if (!canvas) return
      const f = FORMATS[formatId]
      canvas.width = f.w
      canvas.height = f.h
      const ctx = canvas.getContext('2d')
      const isWide = f.w > f.h

      const loadImg = (src) =>
        new Promise((res) => {
          if (!src) return res(null)
          const im = new Image()
          im.crossOrigin = 'anonymous'
          im.onload = () => res(im)
          im.onerror = () => res(null)
          im.src = src
        })

      const [logoImg, headImg] = await Promise.all([
        loadImg('/downloads/logos/kwrp/KWRP406/RGB/KellerWilliams_Realty_Partners_RGB-rev.png'),
        loadImg(headSrc),
      ])
      if (cancelled) return

      ctx.fillStyle = '#191919'
      ctx.fillRect(0, 0, f.w, f.h)
      ctx.fillStyle = '#b40101'
      ctx.fillRect(0, 0, f.w, 16)
      ctx.fillRect(0, f.h - 16, f.w, 16)

      const cx = f.w / 2
      ctx.textAlign = 'center'

      ctx.fillStyle = '#cc0000'
      ctx.font = `700 ${isWide ? 20 : 28}px Inter, Arial, sans-serif`
      ctx.fillText('PROFIT SHARE & GROWTH CELEBRATION', cx, isWide ? 82 : 130)

      ctx.fillStyle = '#ffffff'
      ctx.font = `800 ${isWide ? 44 : 62}px Raleway, Arial, sans-serif`
      ctx.fillText('THANK YOU FOR SPONSORING!', cx, isWide ? 142 : 210)

      if (headImg) {
        const r = isWide ? 80 : 145
        const cy = isWide ? 255 : f.h > 1400 ? 520 : 420
        ctx.save()
        ctx.beginPath()
        ctx.arc(cx, cy, r, 0, Math.PI * 2)
        ctx.clip()
        const side = Math.min(headImg.naturalWidth, headImg.naturalHeight)
        ctx.drawImage(headImg, (headImg.naturalWidth - side) / 2, (headImg.naturalHeight - side) / 2, side, side, cx - r, cy - r, r * 2, r * 2)
        ctx.restore()
        ctx.strokeStyle = '#b40101'
        ctx.lineWidth = 6
        ctx.beginPath()
        ctx.arc(cx, cy, r, 0, Math.PI * 2)
        ctx.stroke()
      }

      const nameY = headImg ? (isWide ? 385 : f.h > 1400 ? 760 : 635) : isWide ? 255 : f.h > 1400 ? 640 : 480
      ctx.fillStyle = '#ffffff'
      ctx.font = `800 ${isWide ? 42 : 58}px Raleway, Arial, sans-serif`
      ctx.fillText(sponsor, cx, nameY)

      ctx.fillStyle = '#cccccc'
      ctx.font = `500 ${isWide ? 24 : 32}px Inter, Arial, sans-serif`
      ctx.fillText(`Thank you for introducing ${sponsoredAgent} to ${office}!`, cx, nameY + (isWide ? 46 : 64))

      ctx.fillStyle = '#b40101'
      ctx.font = `700 ${isWide ? 20 : 26}px Inter, Arial, sans-serif`
      ctx.fillText('Growing our Market Center together — one great partner at a time.', cx, nameY + (isWide ? 86 : 122))

      if (logoImg) {
        const lh = isWide ? 56 : 74
        const lw = lh * (logoImg.naturalWidth / logoImg.naturalHeight)
        ctx.drawImage(logoImg, cx - lw / 2, f.h - (isWide ? 114 : 170), lw, lh)
      }

      ctx.fillStyle = '#999999'
      ctx.font = `500 ${isWide ? 14 : 18}px Inter, Arial, sans-serif`
      ctx.fillText(`${office} · Each Office Independently Owned & Operated · Equal Housing Opportunity`, cx, f.h - 36)
    }
    render()
    return () => {
      cancelled = true
    }
  }, [sponsor, sponsoredAgent, office, formatId, headSrc])

  const emailSubject = `Thank You For Sponsoring ${sponsoredAgent}!`
  const emailBody = useMemo(
    () =>
      `Hi ${sponsor},\n\nCongratulations and THANK YOU for sponsoring ${sponsoredAgent} into ${office}!\n\nYou've just helped another great agent join our culture—and expanded your Keller Williams Profit Share tree at the same time. We are so grateful for the way you represent our Market Center.\n\nWarmly,\n${sender}\n${senderTitle} · ${office}`,
    [sponsor, sponsoredAgent, office, sender, senderTitle]
  )
  const socialCaption = `🎉 HUGE shoutout to ${sponsor} for sponsoring ${sponsoredAgent} into ${office}! Building a stronger Market Center and passive Profit Share wealth together. Welcome to the KWRP family, ${sponsoredAgent}! ❤️🏡 #KWPartners #ProfitShare #WhereEntrepreneursThrive`

  const gmailHref = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(sponsorEmail)}&cc=${encodeURIComponent(cc)}&su=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`
  const outlookHref = `https://outlook.office.com/mail/deeplink/compose?to=${encodeURIComponent(sponsorEmail)}&cc=${encodeURIComponent(cc)}&subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`

  async function copy(text, label) {
    await navigator.clipboard.writeText(text)
    setToast(`Copied ${label}!`)
    setTimeout(() => setToast(''), 2200)
  }

  return (
    <div className="tool-workspace tool-workspace-wide">
      <div className="tool-panel">
        <h2>Sponsor Celebration Details</h2>
        <div className="form-row">
          <div className="form-field">
            <label className="form-label">Sponsor Name *</label>
            <input className="form-input" value={sponsor} onChange={(e) => setSponsor(e.target.value)} />
          </div>
          <div className="form-field">
            <label className="form-label">Sponsor Email</label>
            <input className="form-input" value={sponsorEmail} onChange={(e) => setSponsorEmail(e.target.value)} />
          </div>
        </div>
        <div className="form-row">
          <div className="form-field">
            <label className="form-label">Sponsored Agent *</label>
            <input className="form-input" value={sponsoredAgent} onChange={(e) => setSponsoredAgent(e.target.value)} />
          </div>
          <div className="form-field">
            <label className="form-label">Graphic Size</label>
            <select className="form-select" value={formatId} onChange={(e) => setFormatId(e.target.value)}>
              {Object.entries(FORMATS).map(([id, f]) => <option key={id} value={id}>{f.label}</option>)}
            </select>
          </div>
        </div>
        <div className="form-row">
          <div className="form-field">
            <label className="form-label">Sender Name</label>
            <input className="form-input" value={sender} onChange={(e) => setSender(e.target.value)} />
          </div>
          <div className="form-field">
            <label className="form-label">Sender Title</label>
            <input className="form-input" value={senderTitle} onChange={(e) => setSenderTitle(e.target.value)} />
          </div>
        </div>
        <div className="form-field">
          <label className="form-label">CC Office Leadership</label>
          <input className="form-input" value={cc} onChange={(e) => setCc(e.target.value)} />
        </div>
        <div className="form-field">
          <label className="form-label">Sponsor Headshot (optional)</label>
          <input
            type="file"
            accept="image/*"
            style={{ fontSize: '12px', color: 'var(--text-muted)' }}
            onChange={(e) => {
              const f = e.target.files?.[0]
              if (!f) return
              const r = new FileReader()
              r.onload = (ev) => setHeadSrc(String(ev.target?.result || ''))
              r.readAsDataURL(f)
            }}
          />
        </div>

        <div className="tool-btn-row">
          <button
            type="button"
            className="btn btn-red"
            onClick={() => {
              if (!canvasRef.current) return
              const a = document.createElement('a')
              a.download = `sponsor-thanks-${sponsor.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.png`
              a.href = canvasRef.current.toDataURL('image/png')
              a.click()
            }}
          >
            ⬇ Save Graphic (PNG)
          </button>
          <a href={gmailHref} target="_blank" rel="noopener noreferrer" className="btn btn-subtle btn-sm">Open in Gmail ↗</a>
          <a href={outlookHref} target="_blank" rel="noopener noreferrer" className="btn btn-subtle btn-sm">Open in Outlook ↗</a>
        </div>
      </div>

      <div className="tool-card-stack">
        <div className="tool-panel">
          <h2>Graphic Preview</h2>
          <div className="tool-canvas-stage">
            <canvas ref={canvasRef} />
          </div>
        </div>
        <div className="tool-panel">
          <div className="tool-item-head">
            <h3>Thank-You Email</h3>
            <button type="button" className="btn btn-subtle btn-sm" onClick={() => copy(`Subject: ${emailSubject}\n\n${emailBody}`, 'email')}>Copy Email</button>
          </div>
          <div className="tool-output-box" style={{ fontFamily: 'inherit', marginBottom: '16px' }}>{emailBody}</div>
          <div className="tool-item-head">
            <h3>Social Media Shoutout Caption</h3>
            <button type="button" className="btn btn-subtle btn-sm" onClick={() => copy(socialCaption, 'caption')}>Copy Caption</button>
          </div>
          <div className="tool-output-box" style={{ fontFamily: 'inherit' }}>{socialCaption}</div>
        </div>
      </div>

      {toast && <div className="tool-toast">{toast}</div>}
    </div>
  )
}
