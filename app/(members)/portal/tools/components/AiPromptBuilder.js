'use client'
import { useState, useEffect, useMemo } from 'react'

const CATEGORIES = [
  {
    id: 'buyers',
    label: 'Buyers',
    role: "an experienced buyer's agent",
    tasks: [
      { id: 'buyer-guide', label: 'First-Time Buyer Step-by-Step Guide', fields: ['market', 'audience', 'tone'] },
      { id: 'buyer-consult', label: 'Buyer Consultation Agenda & Questions', fields: ['market', 'audience', 'niche'] },
      { id: 'offer-email', label: 'Strong Offer Explanation Email to Buyer', fields: ['market', 'propType', 'price'] },
    ],
  },
  {
    id: 'sellers',
    label: 'Sellers',
    role: 'an experienced listing agent',
    tasks: [
      { id: 'pre-list', label: 'Pre-Listing Prep Checklist & Email', fields: ['market', 'neighborhood', 'propType'] },
      { id: 'price-reduction', label: 'Compassionate Price Adjustment Script', fields: ['market', 'price', 'newPrice', 'dom', 'showings'] },
      { id: 'seller-update', label: 'Weekly Seller Feedback & Showing Update', fields: ['neighborhood', 'dom', 'showings'] },
    ],
  },
  {
    id: 'pricing',
    label: 'Pricing & Market Updates',
    role: 'a real estate market analyst and listing agent',
    tasks: [
      { id: 'monthly-update', label: 'Monthly Local Market Update Script', fields: ['market', 'stats', 'audience'] },
      { id: 'rate-explainer', label: 'Interest Rate & Buying Power Explainer', fields: ['market', 'audience', 'tone'] },
    ],
  },
  {
    id: 'listings',
    label: 'Listing Descriptions',
    role: 'a real estate copywriter',
    tasks: [
      { id: 'mls-remarks', label: 'Fair-Housing-Safe MLS Public Remarks (3 Lengths)', fields: ['neighborhood', 'propType', 'price', 'features'] },
      { id: 'luxury-story', label: 'Story-Driven Property Brochure Copy', fields: ['neighborhood', 'propType', 'price', 'features', 'tone'] },
    ],
  },
  {
    id: 'social',
    label: 'Social & Content',
    role: 'a social media manager for a real estate agent',
    tasks: [
      { id: 'social-post', label: 'High-Engagement Social Caption + Hooks', fields: ['market', 'platform', 'audience', 'hook', 'tone'] },
      { id: 'reel-script', label: '45-Second Short-Form Video / Reel Script', fields: ['market', 'neighborhood', 'hook', 'tone'] },
      { id: 'content-cal', label: '2-Week Local Real Estate Content Calendar', fields: ['market', 'platform', 'niche'] },
    ],
  },
  {
    id: 'open',
    label: 'Open Houses',
    role: 'an experienced listing agent who runs successful open houses',
    tasks: [
      { id: 'oh-promo', label: 'Open House Invite Pack (Social + Neighbor Door Note)', fields: ['neighborhood', 'propType', 'price', 'when', 'features'] },
      { id: 'oh-followup', label: '3-Step Open House Visitor Follow-Up Sequence', fields: ['neighborhood', 'market', 'tone'] },
    ],
  },
  {
    id: 'leads',
    label: 'Lead Generation',
    role: 'a real estate lead-generation coach',
    tasks: [
      { id: 'lead-magnet', label: 'Lead Magnet Outline & Landing Page Copy', fields: ['market', 'audience', 'hook'] },
      { id: 'sphere-touch', label: 'Warm Sphere of Influence Check-In Messages', fields: ['market', 'tone'] },
    ],
  },
  {
    id: 'doors',
    label: 'Door Knocking',
    role: 'a real estate prospecting coach',
    tasks: [
      { id: 'circle-script', label: 'Just Listed / Just Sold Door-Knocking Script', fields: ['neighborhood', 'propType', 'hook'] },
      { id: 'door-hanger', label: 'Neighborhood Door Hanger Copy', fields: ['neighborhood', 'market', 'hook'] },
    ],
  },
  {
    id: 'fsbo',
    label: 'FSBO & Expireds',
    role: 'a real estate prospecting coach',
    tasks: [
      { id: 'fsbo-value', label: 'Value-First FSBO Outreach Letter & Call Opener', fields: ['market', 'neighborhood', 'tone'] },
      { id: 'expired-plan', label: 'Expired Listing Fresh-Start Pitch', fields: ['market', 'neighborhood', 'dom'] },
    ],
  },
  {
    id: 'nego',
    label: 'Negotiation & Closing',
    role: 'an experienced negotiator and real estate agent',
    tasks: [
      { id: 'inspection-nego', label: 'Inspection Repair Request Summary Email', fields: ['propType', 'tone'] },
      { id: 'multiple-offers', label: 'Multiple-Offer Strategy Breakdown for Clients', fields: ['market', 'audience'] },
    ],
  },
  {
    id: 'obj',
    label: 'Handling Objections',
    role: 'a real estate sales trainer',
    tasks: [
      { id: 'commission-obj', label: 'Buyer Agency & Commission Value Conversation', fields: ['market', 'experience', 'tone'] },
      { id: 'wait-rates', label: 'Handling "We Are Waiting for Rates to Drop"', fields: ['market', 'audience', 'stats'] },
    ],
  },
  {
    id: 'past',
    label: 'Past Clients & Referrals',
    role: 'a client-retention and referral coach for real estate agents',
    tasks: [
      { id: 'home-anniv', label: 'Home Anniversary Check-In + Equity Offer', fields: ['market', 'tone'] },
      { id: 'referral-ask', label: 'Natural, Non-Pushy Referral Request Message', fields: ['market', 'niche', 'tone'] },
    ],
  },
  {
    id: 'new',
    label: 'Planning & First 90 Days',
    role: 'a real estate business coach',
    tasks: [
      { id: 'plan-90', label: '30-60-90 Day Production Ramp Plan', fields: ['market', 'experience', 'niche'] },
      { id: 'weekly-block', label: 'Ideal Weekly Time-Block Schedule', fields: ['experience', 'niche'] },
    ],
  },
  {
    id: 'tech',
    label: 'Tools & Tech',
    role: 'a real estate technology consultant',
    tasks: [
      { id: 'crm-tags', label: 'KW Command Database Tagging & SmartPlan Map', fields: ['experience', 'niche'] },
      { id: 'idx-bio', label: 'Agent Website Bio & SEO Intro Paragraph', fields: ['market', 'experience', 'niche', 'tone'] },
    ],
  },
]

const FIELD_META = {
  market: { label: 'Your Market', placeholder: 'Woodstock & Cherokee County, GA' },
  neighborhood: { label: 'Neighborhood / Area', placeholder: 'Towne Lake, Downtown Woodstock' },
  audience: {
    label: 'Target Audience',
    options: [
      'first-time buyers',
      'move-up buyers',
      'downsizers',
      'relocating families',
      'investors',
      'home sellers',
      'past clients & sphere',
      'FSBO homeowners',
      'expired listing owners',
    ],
  },
  platform: { label: 'Platform', options: ['Instagram', 'Facebook', 'LinkedIn', 'TikTok', 'Email / Newsletter', 'Nextdoor'] },
  tone: { label: 'Tone', options: ['Warm & conversational', 'Professional & authoritative', 'Educational & helpful', 'Concise & direct', 'Luxury & refined'] },
  experience: { label: 'Experience Level', options: ['new agent', 'experienced agent', 'top-producing team'] },
  propType: { label: 'Property Details', placeholder: '4 bed, 3 bath single-family home (2,650 sq ft)' },
  features: { label: 'Key Features', placeholder: 'Screened porch, renovated kitchen, fenced backyard, golf community' },
  price: { label: 'Price', placeholder: '$525,000' },
  newPrice: { label: 'Proposed New Price', placeholder: '$499,000' },
  dom: { label: 'Days on Market', placeholder: '38' },
  showings: { label: 'Showings So Far', placeholder: '11' },
  when: { label: 'Date & Time', placeholder: 'Saturday, 1:00 PM – 4:00 PM' },
  hook: { label: 'Offer / Call to Action', placeholder: 'Free local equity report & seller net sheet' },
  niche: { label: 'Your Specialty', placeholder: 'Cherokee County families & relocations' },
  stats: { label: 'Local Numbers to Include', placeholder: 'Median price $465K, 29 avg DOM, 98.1% list-to-sale' },
}

const DEFAULTS = {
  market: 'Woodstock & Canton, GA',
  neighborhood: 'Towne Lake',
  audience: 'home sellers',
  platform: 'Instagram',
  tone: 'Warm & conversational',
  experience: 'experienced agent',
  propType: '4 bed, 3 bath single-family home',
  features: 'Updated kitchen, fenced yard, top Cherokee County location',
  price: '$525,000',
  newPrice: '$499,000',
  dom: '35',
  showings: '9',
  when: 'Saturday, 1:00 PM – 3:00 PM',
  hook: 'Free custom home value & equity checkup',
  niche: 'Cherokee County buyers and sellers',
  stats: 'Median price $465K, 29 days on market',
  extra: '',
}

export default function AiPromptBuilder() {
  const [catId, setCatId] = useState(CATEGORIES[0].id)
  const [taskId, setTaskId] = useState(CATEGORIES[0].tasks[0].id)
  const [vals, setVals] = useState(DEFAULTS)
  const [toast, setToast] = useState('')

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('kwrp_ai_prompt_v1') || 'null')
      if (saved && typeof saved === 'object') setVals((prev) => ({ ...prev, ...saved }))
    } catch {}
  }, [])

  function updateVal(k, v) {
    setVals((prev) => {
      const next = { ...prev, [k]: v }
      try {
        localStorage.setItem('kwrp_ai_prompt_v1', JSON.stringify({ market: next.market, niche: next.niche, experience: next.experience, tone: next.tone }))
      } catch {}
      return next
    })
  }

  const cat = CATEGORIES.find((c) => c.id === catId) || CATEGORIES[0]
  const task = cat.tasks.find((t) => t.id === taskId) || cat.tasks[0]

  function selectCategory(id) {
    setCatId(id)
    const nextCat = CATEGORIES.find((c) => c.id === id)
    if (nextCat?.tasks[0]) setTaskId(nextCat.tasks[0].id)
  }

  const prompt = useMemo(() => {
    const details = task.fields
      .map((f) => `- ${FIELD_META[f].label}: ${vals[f] || FIELD_META[f].placeholder || '(not specified)'}`)
      .join('\n')

    return [
      `Act as ${cat.role} with Keller Williams Realty Partners in ${vals.market || 'my local market'}.`,
      '',
      `Task: Create a ${task.label}.`,
      '',
      'Context & Inputs:',
      details,
      vals.extra ? `- Extra notes: ${vals.extra}` : null,
      '',
      'Requirements:',
      '- Keep language natural, helpful, and specific to real homeowners (no robotic fluff or hype).',
      '- Strictly follow federal Fair Housing Act guidelines and Georgia Real Estate Commission (GREC) advertising rules—describe property/community facts, never steer or target protected classes.',
      '- Do not fabricate statistics or interest rates; use placeholders like [LOCAL STAT] where live MLS data is needed.',
      '- End with one clear, low-pressure call to action.',
    ]
      .filter((line) => line !== null)
      .join('\n')
  }, [cat, task, vals])

  function flash(msg) {
    setToast(msg)
    setTimeout(() => setToast(''), 2500)
  }

  async function copyPrompt() {
    await navigator.clipboard.writeText(prompt)
    flash('Prompt copied to clipboard!')
  }

  async function launchAI(provider) {
    await navigator.clipboard.writeText(prompt)
    const encoded = encodeURIComponent(prompt)
    if (provider === 'chatgpt') window.open(`https://chatgpt.com/?q=${encoded}`, '_blank', 'noopener')
    else if (provider === 'claude') window.open(`https://claude.ai/new?q=${encoded}`, '_blank', 'noopener')
    else {
      window.open('https://gemini.google.com/app', '_blank', 'noopener')
      flash('Prompt copied! Paste straight into Gemini (free with your @kw.com Google account).')
      return
    }
    flash(`Copied & opened in ${provider === 'chatgpt' ? 'ChatGPT' : 'Claude'}!`)
  }

  return (
    <div>
      <div className="info-callout" style={{ marginBottom: '24px' }}>
        <p>
          <strong>$0 AI Cost Tip:</strong> Every KW agent gets Google Gemini free at{' '}
          <a href="https://gemini.google.com" target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'underline', color: '#fff' }}>
            gemini.google.com
          </a>{' '}
          using your <code>@kw.com</code> Google account. Build your prompt below and launch directly into Gemini, ChatGPT, or Claude.
        </p>
      </div>

      <div style={{ marginBottom: '20px' }}>
        <div className="form-label" style={{ marginBottom: '8px' }}>1. Choose a Real Estate Category (14)</div>
        <div className="tool-chip-grid">
          {CATEGORIES.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => selectCategory(c.id)}
              className={`tool-chip${c.id === catId ? ' tool-chip-active' : ''}`}
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>

      <div className="tool-workspace tool-workspace-wide">
        <div className="tool-panel">
          <h2>2. Customize Prompt Inputs</h2>

          <div className="form-field">
            <label className="form-label" htmlFor="ai-task">Specific Task</label>
            <select
              id="ai-task"
              className="form-select"
              value={task.id}
              onChange={(e) => setTaskId(e.target.value)}
            >
              {cat.tasks.map((t) => (
                <option key={t.id} value={t.id}>{t.label}</option>
              ))}
            </select>
          </div>

          {task.fields.map((f) => {
            const meta = FIELD_META[f]
            return (
              <div key={f} className="form-field">
                <label className="form-label" htmlFor={`f-${f}`}>{meta.label}</label>
                {meta.options ? (
                  <select
                    id={`f-${f}`}
                    className="form-select"
                    value={vals[f] || meta.options[0]}
                    onChange={(e) => updateVal(f, e.target.value)}
                  >
                    {meta.options.map((opt) => (
                      <option key={opt} value={opt}>{opt}</option>
                    ))}
                  </select>
                ) : (
                  <input
                    id={`f-${f}`}
                    className="form-input"
                    value={vals[f] || ''}
                    placeholder={meta.placeholder}
                    onChange={(e) => updateVal(f, e.target.value)}
                  />
                )}
              </div>
            )
          })}

          <div className="form-field">
            <label className="form-label" htmlFor="f-extra">Extra Details (optional)</label>
            <textarea
              id="f-extra"
              className="form-textarea"
              style={{ minHeight: '76px' }}
              value={vals.extra}
              placeholder="Any specific angle, community detail, or CTA..."
              onChange={(e) => updateVal('extra', e.target.value)}
            />
          </div>
        </div>

        <div className="tool-panel tool-panel-sticky">
          <h2>3. Ready-to-Use Prompt</h2>
          <div className="tool-output-box" style={{ marginBottom: '18px' }}>{prompt}</div>
          <div className="tool-btn-row">
            <button type="button" className="btn btn-red" onClick={copyPrompt}>
              Copy Prompt
            </button>
            <button type="button" className="btn btn-subtle" onClick={() => launchAI('gemini')}>
              Copy &amp; Open Gemini ↗
            </button>
            <button type="button" className="btn btn-subtle" onClick={() => launchAI('chatgpt')}>
              Open in ChatGPT ↗
            </button>
            <button type="button" className="btn btn-subtle" onClick={() => launchAI('claude')}>
              Open in Claude ↗
            </button>
          </div>
          <p style={{ fontSize: '12px', color: 'var(--text-dim)', marginTop: '14px' }}>
            Always review AI drafts for accuracy, local MLS numbers, GREC advertising compliance, and Fair Housing guidelines before publishing.
          </p>
        </div>
      </div>

      {toast && <div className="tool-toast">{toast}</div>}
    </div>
  )
}
