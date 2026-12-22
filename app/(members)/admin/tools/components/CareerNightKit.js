'use client'
import { useState, useMemo } from 'react'
import JSZip from 'jszip'
import { jsPDF } from 'jspdf'
import PptxGenJS from 'pptxgenjs'
import QRCode from 'qrcode'

export default function CareerNightKit() {
  const [ev, setEv] = useState({
    office: 'Keller Williams Realty Partners',
    market: 'Woodstock & Canton, GA',
    host: 'Misty Monroe',
    hostTitle: 'Team Leader',
    email: 'teamleader@kwcherokee.com',
    phone: '770-597-4055',
    title: 'Real Estate Career Night at KWRP',
    format: 'In Person',
    date: '2027-01-21',
    startTime: '5:30 PM',
    endTime: '7:00 PM',
    venue: 'KW Partners Woodstock Training Room',
    address: '722 Stonecroft Lane, Woodstock, GA 30188',
    rsvpUrl: 'https://kwcherokee.com/contact',
    food: 'Light appetizers and refreshments provided',
    highlights: 'How Georgia real estate licensing works\nKW cap, Profit Share & wealth building\nLive tour of KW Command & our 14 in-house tools\nQ&A with KWRP leadership and top producers',
  })
  const [building, setBuilding] = useState(false)
  const [toast, setToast] = useState('')

  function setF(k, v) {
    setEv((p) => ({ ...p, [k]: v }))
  }

  function flash(m) {
    setToast(m)
    setTimeout(() => setToast(''), 2600)
  }

  const timeline = useMemo(() => {
    const bullets = ev.highlights.split('\n').filter(Boolean)
    return {
      bullets,
      steps: [
        '14 Days Out: Publish RSVP landing page, post social graphics, email sphere & pre-licensed prospects.',
        '10 Days Out: Share event flyer with KWRP agents to invite friends considering real estate.',
        '7 Days Out: Send reminder email + confirm catering/room setup (' + ev.venue + ').',
        '3 Days Out: Text RSVP list with parking details & agenda highlights.',
        'Day Of: Print Attendee Packet PDFs + QR sign-in flyer; load 16:9 PowerPoint deck.',
        'Day After: Send thank-you recap + 1-on-1 career consultation booking link to every attendee.',
      ],
    }
  }, [ev])

  function buildLandingHtml() {
    return `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${ev.title}</title>
<style>body{margin:0;font-family:Arial,sans-serif;background:#1a1a1a;color:#fff;line-height:1.6}
.hero{background:#b40101;padding:64px 24px;text-align:center}.hero h1{margin:0 0 10px;font-size:38px}
.wrap{max-width:780px;margin:0 auto;padding:40px 24px}.card{background:#262626;border:1px solid #383838;border-radius:8px;padding:28px;margin-bottom:24px}
.btn{display:inline-block;background:#b40101;color:#fff;padding:14px 28px;border-radius:4px;text-decoration:none;font-weight:700}</style></head><body>
<div class="hero"><div style="letter-spacing:2px;text-transform:uppercase;font-size:12px">${ev.office} · ${ev.market}</div><h1>${ev.title}</h1>
<p>${ev.date} · ${ev.startTime} – ${ev.endTime} · ${ev.format}</p></div>
<div class="wrap"><div class="card"><h2>Event Details</h2><p><strong>Location:</strong> ${ev.venue}<br>${ev.address}</p>
<p><strong>Hosted By:</strong> ${ev.host}, ${ev.hostTitle}</p><p>${ev.food}</p></div>
<div class="card"><h2>What You Will Learn</h2><ul>${timeline.bullets.map((b) => `<li>${b}</li>`).join('')}</ul></div>
<div class="card" style="text-align:center"><h2>Reserve Your Seat</h2><p>Questions? Call ${ev.phone} or email ${ev.email}</p>
<a class="btn" href="mailto:${ev.email}?subject=${encodeURIComponent('RSVP: ' + ev.title)}">RSVP by Email</a></div></div></body></html>`
  }

  async function buildAttendeePdf() {
    const doc = new jsPDF({ unit: 'pt', format: 'letter' })
    const qr = await QRCode.toDataURL(ev.rsvpUrl || 'https://kwcherokee.com', { width: 220, margin: 1 })
    // Page 1: Cover & Agenda
    doc.setFillColor(180, 1, 1)
    doc.rect(0, 0, 612, 130, 'F')
    doc.setTextColor(255, 255, 255)
    doc.setFontSize(12)
    doc.text(ev.office.toUpperCase(), 48, 48)
    doc.setFontSize(26)
    doc.text(ev.title, 48, 86)
    doc.setFontSize(12)
    doc.text(`${ev.date}  ·  ${ev.startTime} – ${ev.endTime}  ·  ${ev.format}`, 48, 112)

    doc.setTextColor(30, 30, 30)
    doc.setFontSize(16)
    doc.text('Welcome & Agenda', 48, 180)
    doc.setFontSize(11)
    doc.text(`Location: ${ev.venue} — ${ev.address}`, 48, 206)
    doc.text(`Host: ${ev.host}, ${ev.hostTitle} (${ev.phone} · ${ev.email})`, 48, 226)
    doc.text('What We Will Cover Tonight:', 48, 266)
    timeline.bullets.forEach((b, i) => doc.text(`• ${b}`, 60, 290 + i * 22))
    doc.addImage(qr, 'PNG', 430, 560, 120, 120)
    doc.setFontSize(10)
    doc.text('Scan for Next Steps & Consultation', 415, 696)

    // Page 2: Why Keller Williams Realty Partners
    doc.addPage()
    doc.setFillColor(30, 30, 30)
    doc.rect(0, 0, 612, 74, 'F')
    doc.setTextColor(255, 255, 255)
    doc.setFontSize(20)
    doc.text('Why Build Your Career at KW Partners?', 48, 46)
    doc.setTextColor(30, 30, 30)
    doc.setFontSize(12)
    const pillars = [
      '1. Training & Productivity Coaching — Weekly live classes, Ignite, and 1-on-1 Development Coaching.',
      '2. Technology Included — KW Command CRM, IDX Website, KW Canva Pro, and 14 In-House KWRP Tools.',
      '3. Transparent Economics — Capped commission model + 100% after cap.',
      '4. Passive Wealth — Lifetime, willable Keller Williams Profit Share.',
      '5. Local Support — Full-time Compliance, MCA, Tech Trainer, and Agent Concierge in Woodstock & Canton.',
    ]
    pillars.forEach((p, i) => doc.text(p, 48, 120 + i * 44, { maxWidth: 516 }))

    // Page 3: Next Steps & Licensing Notes
    doc.addPage()
    doc.setTextColor(180, 1, 1)
    doc.setFontSize(20)
    doc.text('Your Next Steps Checklist', 48, 70)
    doc.setTextColor(30, 30, 30)
    doc.setFontSize(12)
    const nextSteps = [
      '[ ] Schedule a confidential 1-on-1 career conversation with ' + ev.host,
      '[ ] Review Georgia pre-licensing school options & scholarship discounts',
      '[ ] Sit in on a live KWRP training class or team meeting',
      '[ ] Run your personalized Take-Home Pay & 90-Day Launch Plan',
    ]
    nextSteps.forEach((s, i) => doc.text(s, 48, 120 + i * 36))
    return doc
  }

  async function buildPptxBlob() {
    const pptx = new PptxGenJS()
    pptx.layout = 'LAYOUT_16x9'
    const slides = [
      { title: ev.title, body: `${ev.office} · ${ev.market}\n${ev.date} · ${ev.startTime} – ${ev.endTime}\nHosted by ${ev.host}, ${ev.hostTitle}` },
      { title: 'Why Real Estate — And Why Now?', body: 'Flexible schedule, uncapped income potential, and local entrepreneurship backed by proven systems.' },
      { title: 'What You Will Learn Tonight', body: timeline.bullets.map((b) => `• ${b}`).join('\n') },
      { title: 'The Keller Williams Model', body: '• Training & Coaching First (Ignite, BOLD, Development Coaching)\n• KW Command Technology & In-House KWRP Marketing Suite\n• Local Woodstock & Canton Leadership Support' },
      { title: 'Commission Cap & Profit Share', body: 'Keep 100% of your commissions after capping—and build passive, willable wealth through KW Profit Share.' },
      { title: 'Your First 90 Days at KWRP', body: '1. Complete Onboarding & Command Setup\n2. Plug into Weekly Tech & Contract Classes\n3. Launch Your Database & Open House Plan' },
      { title: 'Next Steps & Q&A', body: `Ready to talk through your goals?\nContact ${ev.host} (${ev.hostTitle})\n${ev.phone} · ${ev.email}` },
    ]
    slides.forEach((s, idx) => {
      const slide = pptx.addSlide()
      slide.background = { color: idx === 0 ? 'B40101' : '1F1F1F' }
      slide.addText(s.title, { x: 0.7, y: 0.8, w: 8.6, h: 1.0, fontSize: 32, bold: true, color: 'FFFFFF' })
      slide.addText(s.body, { x: 0.7, y: 2.1, w: 8.6, h: 3.0, fontSize: 18, color: 'EEEEEE', valign: 'top' })
      slide.addText(ev.office, { x: 0.7, y: 5.1, w: 8.6, h: 0.4, fontSize: 11, color: 'CCCCCC' })
    })
    return pptx.write({ outputType: 'blob' })
  }

  async function downloadFullKit() {
    setBuilding(true)
    try {
      const zip = new JSZip()
      const pdf = await buildAttendeePdf()
      zip.file('KWRP-Attendee-Packet.pdf', pdf.output('blob'))
      const pptxBlob = await buildPptxBlob()
      zip.file('KWRP-Career-Night-Deck.pptx', pptxBlob)
      zip.file('career-night-landing-page.html', buildLandingHtml())
      zip.file('promotion-timeline.txt', `${ev.title} — PROMOTION TIMELINE\n\n${timeline.steps.join('\n')}`)
      const bundle = await zip.generateAsync({ type: 'blob' })
      const a = document.createElement('a')
      a.href = URL.createObjectURL(bundle)
      a.download = `KWRP-Career-Night-Kit-${ev.date}.zip`
      a.click()
      flash('Downloaded full Career Night Kit (.ZIP with PDF, PPTX, HTML & Timeline)!')
    } finally {
      setBuilding(false)
    }
  }

  return (
    <div className="tool-workspace tool-workspace-wide">
      <div className="tool-panel">
        <h2>Career Night Event Details</h2>
        <div className="form-field">
          <label className="form-label">Event Title</label>
          <input className="form-input" value={ev.title} onChange={(e) => setF('title', e.target.value)} />
        </div>
        <div className="form-row">
          <div className="form-field">
            <label className="form-label">Date</label>
            <input className="form-input" type="date" value={ev.date} onChange={(e) => setF('date', e.target.value)} />
          </div>
          <div className="form-field">
            <label className="form-label">Format</label>
            <select className="form-select" value={ev.format} onChange={(e) => setF('format', e.target.value)}>
              <option>In Person</option>
              <option>Virtual</option>
              <option>Hybrid</option>
            </select>
          </div>
        </div>
        <div className="form-row">
          <div className="form-field">
            <label className="form-label">Start Time</label>
            <input className="form-input" value={ev.startTime} onChange={(e) => setF('startTime', e.target.value)} />
          </div>
          <div className="form-field">
            <label className="form-label">End Time</label>
            <input className="form-input" value={ev.endTime} onChange={(e) => setF('endTime', e.target.value)} />
          </div>
        </div>
        <div className="form-field">
          <label className="form-label">Venue Name</label>
          <input className="form-input" value={ev.venue} onChange={(e) => setF('venue', e.target.value)} />
        </div>
        <div className="form-field">
          <label className="form-label">Venue Address</label>
          <input className="form-input" value={ev.address} onChange={(e) => setF('address', e.target.value)} />
        </div>
        <div className="form-row">
          <div className="form-field">
            <label className="form-label">Host Name</label>
            <input className="form-input" value={ev.host} onChange={(e) => setF('host', e.target.value)} />
          </div>
          <div className="form-field">
            <label className="form-label">RSVP Email</label>
            <input className="form-input" value={ev.email} onChange={(e) => setF('email', e.target.value)} />
          </div>
        </div>
        <div className="form-field">
          <label className="form-label">What Attendees Will Learn (1 per line)</label>
          <textarea className="form-textarea" value={ev.highlights} onChange={(e) => setF('highlights', e.target.value)} />
        </div>
        <button type="button" className="btn btn-red" style={{ width: '100%' }} onClick={downloadFullKit} disabled={building}>
          {building ? 'Generating PDF + PPTX + ZIP…' : '⬇ Download Complete Career Night Kit (.ZIP)'}
        </button>
      </div>

      <div className="tool-card-stack">
        <div className="tool-panel">
          <h2>Included in Your Downloadable Kit</h2>
          <div className="tool-card-stack">
            <div className="tool-item-card">
              <div className="tool-item-head">
                <h3>1. Attendee Packet (3-Page PDF)</h3>
                <button
                  type="button"
                  className="btn btn-subtle btn-sm"
                  onClick={async () => {
                    const pdf = await buildAttendeePdf()
                    pdf.save(`KWRP-Attendee-Packet-${ev.date}.pdf`)
                  }}
                >
                  ⬇ PDF Only
                </button>
              </div>
              <p style={{ fontSize: '13.5px', color: 'var(--text-muted)' }}>
                Branded KWRP cover, agenda, QR code, Why KW Partners overview, and Next Steps checklist.
              </p>
            </div>

            <div className="tool-item-card">
              <div className="tool-item-head">
                <h3>2. Career Night Slide Deck (16:9 .PPTX)</h3>
                <button
                  type="button"
                  className="btn btn-subtle btn-sm"
                  onClick={async () => {
                    const blob = await buildPptxBlob()
                    const a = document.createElement('a')
                    a.href = URL.createObjectURL(blob)
                    a.download = `KWRP-Career-Night-Deck-${ev.date}.pptx`
                    a.click()
                  }}
                >
                  ⬇ PPTX Only
                </button>
              </div>
              <p style={{ fontSize: '13.5px', color: 'var(--text-muted)' }}>
                7 editable PowerPoint slides customized with your event date, host, highlights, and KWRP branding.
              </p>
            </div>

            <div className="tool-item-card">
              <div className="tool-item-head">
                <h3>3. Standalone RSVP Landing Page (.HTML)</h3>
                <button
                  type="button"
                  className="btn btn-subtle btn-sm"
                  onClick={() => {
                    const blob = new Blob([buildLandingHtml()], { type: 'text/html' })
                    const a = document.createElement('a')
                    a.href = URL.createObjectURL(blob)
                    a.download = `career-night-${ev.date}.html`
                    a.click()
                  }}
                >
                  ⬇ HTML Only
                </button>
              </div>
              <p style={{ fontSize: '13.5px', color: 'var(--text-muted)' }}>
                Self-contained event landing page ready to host or embed.
              </p>
            </div>
          </div>
        </div>

        <div className="tool-panel">
          <h3>Countdown Promotion Timeline</h3>
          <ul className="check-list" style={{ gridTemplateColumns: '1fr' }}>
            {timeline.steps.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
      </div>

      {toast && <div className="tool-toast">{toast}</div>}
    </div>
  )
}
