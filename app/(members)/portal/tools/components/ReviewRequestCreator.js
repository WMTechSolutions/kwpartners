'use client'
import { useState, useEffect, useMemo } from 'react'
import QRCode from 'qrcode'

export default function ReviewRequestCreator() {
  const [side, setSide] = useState('buyer')
  const [firstTime, setFirstTime] = useState(false)
  const [tone, setTone] = useState('warm')
  const [clientName, setClientName] = useState('Sarah & David')
  const [agentName, setAgentName] = useState('Jane Smith')
  const [neighborhood, setNeighborhood] = useState('Woodstock')
  const [platform, setPlatform] = useState('Google')
  const [reviewUrl, setReviewUrl] = useState('https://g.page/r/your-google-review-link/review')
  const [qrDataUrl, setQrDataUrl] = useState('')
  const [showSmartPlan, setShowSmartPlan] = useState(false)
  const [toast, setToast] = useState('')

  useEffect(() => {
    const url = reviewUrl.trim() || 'https://kwcherokee.com'
    QRCode.toDataURL(url, { width: 320, margin: 2, color: { dark: '#111111', light: '#ffffff' } })
      .then(setQrDataUrl)
      .catch(() => setQrDataUrl(''))
  }, [reviewUrl])

  const sequence = useMemo(() => {
    const action = side === 'buyer'
      ? (firstTime ? 'buying your very first home' : 'finding your new home')
      : (firstTime ? 'selling your first home' : 'selling your home')
    const greeting = tone === 'casual' ? `Hey ${clientName}!` : tone === 'professional' ? `Dear ${clientName},` : `Hi ${clientName},`
    const signOff = tone === 'casual' ? `Talk soon,\n${agentName}` : tone === 'professional' ? `Best regards,\n${agentName}\nKeller Williams Realty Partners` : `Warmly,\n${agentName}\nKeller Williams Realty Partners`

    return [
      {
        day: 'Day 1 · Text Message',
        channel: 'SMS',
        subject: '',
        body: `${greeting} Huge congratulations again on ${action} in ${neighborhood}! 🎉 It was truly a joy working together. If you have 60 seconds, a quick ${platform} review helps other local families find an agent they can trust: ${reviewUrl}\n\nThank you so much! — ${agentName}`,
      },
      {
        day: 'Day 3 · Personal Email',
        channel: 'Email',
        subject: `So happy for you, ${clientName}! Quick favor?`,
        body: `${greeting}\n\nI hope you're settling in smoothly after ${action} in ${neighborhood}! Helping clients through a big move like this is honestly my favorite part of real estate.\n\nBecause most of my business comes from referrals and online reviews, would you be willing to share a quick note about your experience on ${platform}? Even two or three sentences makes a huge difference:\n\n${reviewUrl}\n\nIf you ever need a contractor, painter, or local recommendation around ${neighborhood}, I'm always a text away.\n\n${signOff}`,
      },
      {
        day: 'Day 7 · Gentle Check-In Text',
        channel: 'SMS',
        subject: '',
        body: `${greeting} Checking in a week after closing—hope everything is going great! If you didn't get a chance yet, here's that quick ${platform} review link whenever you have a spare minute (no rush at all!): ${reviewUrl}`,
      },
      {
        day: 'Day 14 · Closing Thought Email',
        channel: 'Email',
        subject: `Checking in + your ${neighborhood} home resource`,
        body: `${greeting}\n\nJust wanted to check in two weeks post-closing and make sure you have everything you need (homestead exemption reminder, utility contacts, or trusted vendor referrals—just reply and I'll send them over).\n\nIf you haven't had a moment to leave a quick ${platform} review and feel comfortable sharing how our work together went, here's the direct link one last time:\n\n${reviewUrl}\n\nWishing you all the best in this next chapter!\n\n${signOff}`,
      },
    ]
  }, [side, firstTime, tone, clientName, agentName, neighborhood, platform, reviewUrl])

  const smartPlanText = useMemo(() => {
    const lines = [
      `KW COMMAND SMARTPLAN: Post-Closing 5-Star Review (${side.toUpperCase()} · ${tone.toUpperCase()})`,
      `================================================================`,
      '',
      'Step 1 (Day 1) — Send SMS/MMS:',
      sequence[0].body,
      '',
      'Step 2 — Set Delay: 2 Days',
      '',
      'Step 3 (Day 3) — Send Email:',
      `Subject: ${sequence[1].subject}`,
      sequence[1].body,
      '',
      'Step 4 — Set Delay: 4 Days',
      '',
      'Step 5 (Day 7) — Send SMS/MMS (Skip if review already received):',
      sequence[2].body,
      '',
      'Step 6 — Set Delay: 7 Days',
      '',
      'Step 7 (Day 14) — Send Email (Final check-in):',
      `Subject: ${sequence[3].subject}`,
      sequence[3].body,
    ]
    return lines.join('\n')
  }, [sequence, side, tone])

  async function copy(text, label) {
    await navigator.clipboard.writeText(text)
    setToast(`Copied ${label}!`)
    setTimeout(() => setToast(''), 2200)
  }

  return (
    <div>
      <div className="tool-workspace">
        <div className="tool-panel tool-panel-sticky">
          <h2>Closing &amp; Review Details</h2>

          <div className="form-field">
            <label className="form-label">Client Side</label>
            <div className="tool-chip-grid">
              {['buyer', 'seller'].map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSide(s)}
                  className={`tool-chip${side === s ? ' tool-chip-active' : ''}`}
                >
                  {s === 'buyer' ? 'Buyer' : 'Seller'}
                </button>
              ))}
            </div>
          </div>

          <div className="form-field">
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13.5px', cursor: 'pointer' }}>
              <input type="checkbox" checked={firstTime} onChange={(e) => setFirstTime(e.target.checked)} />
              First-time {side}
            </label>
          </div>

          <div className="form-field">
            <label className="form-label">Tone</label>
            <div className="tool-chip-grid">
              {[
                ['warm', 'Warm'],
                ['professional', 'Professional'],
                ['casual', 'Casual'],
              ].map(([id, lbl]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setTone(id)}
                  className={`tool-chip${tone === id ? ' tool-chip-active' : ''}`}
                >
                  {lbl}
                </button>
              ))}
            </div>
          </div>

          <div className="form-field">
            <label className="form-label">Client First Name(s)</label>
            <input className="form-input" value={clientName} onChange={(e) => setClientName(e.target.value)} />
          </div>
          <div className="form-field">
            <label className="form-label">Your Name</label>
            <input className="form-input" value={agentName} onChange={(e) => setAgentName(e.target.value)} />
          </div>
          <div className="form-row">
            <div className="form-field">
              <label className="form-label">Area / City</label>
              <input className="form-input" value={neighborhood} onChange={(e) => setNeighborhood(e.target.value)} />
            </div>
            <div className="form-field">
              <label className="form-label">Review Platform</label>
              <select className="form-select" value={platform} onChange={(e) => setPlatform(e.target.value)}>
                <option>Google</option>
                <option>Zillow</option>
                <option>Realtor.com</option>
                <option>Facebook</option>
              </select>
            </div>
          </div>
          <div className="form-field">
            <label className="form-label">Direct Review Link</label>
            <input className="form-input" type="url" value={reviewUrl} onChange={(e) => setReviewUrl(e.target.value)} />
          </div>

          {qrDataUrl && (
            <div style={{ marginTop: '14px', textAlign: 'center', padding: '16px', background: '#141414', borderRadius: '6px', border: '1px solid var(--border)' }}>
              <img src={qrDataUrl} alt="Review QR Code" style={{ width: '150px', height: '150px', margin: '0 auto 10px', borderRadius: '4px' }} />
              <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '10px' }}>
                Print on closing thank-you cards
              </div>
              <a href={qrDataUrl} download={`review-qr-${platform.toLowerCase()}.png`} className="btn btn-subtle btn-sm">
                ⬇ Download Review QR (PNG)
              </a>
            </div>
          )}
        </div>

        <div>
          <div className="tools-filter-bar">
            <div className="tool-btn-row">
              <button
                type="button"
                className="btn btn-red btn-sm"
                onClick={() => copy(sequence.map((s) => `${s.day}\n${s.subject ? 'Subject: ' + s.subject + '\n' : ''}${s.body}`).join('\n\n---\n\n'), 'entire sequence')}
              >
                Copy All 4 Touches
              </button>
              <button
                type="button"
                className="btn btn-subtle btn-sm"
                onClick={() => setShowSmartPlan((v) => !v)}
              >
                {showSmartPlan ? 'View Individual Cards' : 'KW Command SmartPlan Export'}
              </button>
            </div>
          </div>

          {showSmartPlan ? (
            <div className="tool-panel">
              <div className="tool-item-head">
                <h3>KW Command SmartPlan Format</h3>
                <button type="button" className="btn btn-red btn-sm" onClick={() => copy(smartPlanText, 'SmartPlan export')}>
                  Copy SmartPlan
                </button>
              </div>
              <div className="tool-output-box">{smartPlanText}</div>
            </div>
          ) : (
            <div className="tool-card-stack">
              {sequence.map((step) => (
                <div key={step.day} className="tool-item-card">
                  <div className="tool-item-head">
                    <div>
                      <span className="tool-cat-tag">{step.channel}</span>
                      <h3 style={{ marginTop: '3px' }}>{step.day}</h3>
                    </div>
                    <button
                      type="button"
                      className="btn btn-subtle btn-sm"
                      onClick={() => copy((step.subject ? `Subject: ${step.subject}\n\n` : '') + step.body, step.day)}
                    >
                      Copy
                    </button>
                  </div>
                  {step.subject && (
                    <div style={{ fontSize: '13.5px', fontWeight: 700, color: '#fff', marginBottom: '8px' }}>
                      Subject: {step.subject}
                    </div>
                  )}
                  <div className="tool-output-box" style={{ fontFamily: 'inherit' }}>{step.body}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {toast && <div className="tool-toast">{toast}</div>}
    </div>
  )
}
