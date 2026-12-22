'use client'
import { useState, useEffect, useMemo } from 'react'

const GCI_PRESETS = [75000, 100000, 150000, 300000, 500000, 1000000]
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const SEASONAL = [0.06, 0.065, 0.085, 0.095, 0.105, 0.11, 0.10, 0.095, 0.085, 0.075, 0.065, 0.06]

function money(n) {
  return '$' + Math.round(Number(n) || 0).toLocaleString()
}

export default function BusinessPlanBuilder() {
  const [step, setStep] = useState(1)
  const [plan, setPlan] = useState({
    mode: 'solo',
    netGoal: 150000,
    avgPrice: 465000,
    commPct: 2.75,
    cap: 18000,
    royalty: 3000,
    expensePct: 22,
    workingWeeks: 48,
    contactsPerAppt: 25,
    apptToClient: 65,
    clientToClose: 75,
    ytdClosings: 0,
    ytdGci: 0,
    weekContacts: 0,
    weekAppts: 0,
    weekDbAdds: 0,
    checks: { focus: false, acct: false, env: false, energy: false },
    nextWeekGoal: 'Set 3 appointments and add 10 people to KW Command',
  })
  const [toast, setToast] = useState('')

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('kwrp_bizplan_2027_v1') || 'null')
      if (saved && typeof saved === 'object') setPlan((p) => ({ ...p, ...saved }))
    } catch {}
  }, [])

  useEffect(() => {
    try {
      localStorage.setItem('kwrp_bizplan_2027_v1', JSON.stringify(plan))
    } catch {}
  }, [plan])

  function setP(k, v) {
    setPlan((p) => ({ ...p, [k]: v }))
  }

  const m = useMemo(() => {
    const avgComm = plan.avgPrice * (plan.commPct / 100)
    const expFactor = 1 - plan.expensePct / 100
    const gciNeeded = (plan.netGoal + plan.cap + plan.royalty) / Math.max(0.2, expFactor)
    const closings = Math.max(1, Math.ceil(gciNeeded / Math.max(1000, avgComm)))
    const clients = Math.ceil(closings / Math.max(0.1, plan.clientToClose / 100))
    const appts = Math.ceil(clients / Math.max(0.1, plan.apptToClient / 100))
    const contactsYr = appts * plan.contactsPerAppt
    const contactsWk = Math.ceil(contactsYr / Math.max(1, plan.workingWeeks))
    const contactsDay = Math.ceil(contactsWk / 5)
    const apptsWk = (appts / Math.max(1, plan.workingWeeks)).toFixed(1)
    const dbNeeded = Math.ceil(closings * 12)
    const totalBudget = gciNeeded * (plan.expensePct / 100)
    const monthlyClosings = SEASONAL.map((s) => Math.max(1, Math.round(closings * s)))
    const hireMilestone = gciNeeded < 250000
      ? 'Stay lean solo + use KWRP TC/marketing tools until ~24 closings/yr.'
      : gciNeeded < 500000
      ? 'Hire #1: Transaction Coordinator / Part-Time Admin at 24–30 closings.'
      : 'Hire #1 Admin/Director of Ops -> Hire #2 Buyer Specialist -> Hire #3 Listing Specialist.'
    return { avgComm, gciNeeded, closings, clients, appts, contactsYr, contactsWk, contactsDay, apptsWk, dbNeeded, totalBudget, monthlyClosings, hireMilestone }
  }, [plan])

  async function copySummary() {
    const summary = [
      `2027 KWRP BUSINESS PLAN (${plan.mode === 'solo' ? 'Solo Agent' : 'Team'})`,
      `Net Income Goal: ${money(plan.netGoal)}`,
      `GCI Needed: ${money(m.gciNeeded)} (${m.closings} closings @ ${money(m.avgComm)} avg GCI)`,
      `Weekly Targets: ${m.contactsWk} contacts/wk (${m.contactsDay}/day) · ${m.apptsWk} appts/wk`,
      `Target Database Size: ${m.dbNeeded} contacts in KW Command`,
      `Annual Operating Budget: ${money(m.totalBudget)} (${plan.expensePct}% of GCI)`,
      `Next Week #1 Goal: ${plan.nextWeekGoal}`,
    ].join('\n')
    await navigator.clipboard.writeText(summary)
    setToast('Copied 2027 plan summary!')
    setTimeout(() => setToast(''), 2200)
  }

  return (
    <div>
      <div className="tools-filter-bar">
        <div className="tools-tabs">
          {[
            [1, '1. Goal'],
            [2, '2. Activity'],
            [3, '3. Budget'],
            [4, '4. Team'],
            [5, '5. My Plan'],
            [6, '6. Weekly Track'],
          ].map(([id, lbl]) => (
            <button
              key={id}
              type="button"
              onClick={() => setStep(id)}
              className={`tools-tab${step === id ? ' tools-tab-active' : ''}`}
            >
              {lbl}
            </button>
          ))}
        </div>
        <div className="tool-btn-row">
          <button type="button" className="btn btn-subtle btn-sm" onClick={copySummary}>Copy Summary</button>
          <button type="button" className="btn btn-red btn-sm" onClick={() => window.print()}>Print Plan</button>
        </div>
      </div>

      <div className="faq-stat-row">
        <div className="faq-stat-box">
          <span>Target Net Income</span>
          <strong>{money(plan.netGoal)}</strong>
        </div>
        <div className="faq-stat-box">
          <span>GCI &amp; Closings Needed</span>
          <strong>{money(m.gciNeeded)} · {m.closings}</strong>
        </div>
        <div className="faq-stat-box">
          <span>Daily Lead-Gen Target</span>
          <strong>{m.contactsDay} contacts / day</strong>
        </div>
      </div>

      {step === 1 && (
        <div className="tool-panel">
          <h2>Step 1 — Set Your 2027 Income Goal</h2>
          <div className="form-field">
            <label className="form-label">Business Model</label>
            <div className="tool-chip-grid">
              <button type="button" className={`tool-chip${plan.mode === 'solo' ? ' tool-chip-active' : ''}`} onClick={() => setP('mode', 'solo')}>Just Me (Solo)</button>
              <button type="button" className={`tool-chip${plan.mode === 'team' ? ' tool-chip-active' : ''}`} onClick={() => setP('mode', 'team')}>My Team</button>
            </div>
          </div>
          <div className="form-field">
            <label className="form-label">Quick Net Income Presets</label>
            <div className="tool-chip-grid">
              {GCI_PRESETS.map((amt) => (
                <button key={amt} type="button" className={`tool-chip${plan.netGoal === amt ? ' tool-chip-active' : ''}`} onClick={() => setP('netGoal', amt)}>
                  {amt >= 1000000 ? '$1M' : `$${amt / 1000}K`}
                </button>
              ))}
            </div>
          </div>
          <div className="form-row">
            <div className="form-field">
              <label className="form-label">Custom Net Income Goal ($)</label>
              <input className="form-input" type="number" value={plan.netGoal} onChange={(e) => setP('netGoal', Number(e.target.value))} />
            </div>
            <div className="form-field">
              <label className="form-label">Average Home Sale Price ($)</label>
              <input className="form-input" type="number" value={plan.avgPrice} onChange={(e) => setP('avgPrice', Number(e.target.value))} />
            </div>
            <div className="form-field">
              <label className="form-label">Average Commission Side (%)</label>
              <input className="form-input" type="number" step="0.1" value={plan.commPct} onChange={(e) => setP('commPct', Number(e.target.value))} />
            </div>
            <div className="form-field">
              <label className="form-label">Market Center Cap ($)</label>
              <input className="form-input" type="number" value={plan.cap} onChange={(e) => setP('cap', Number(e.target.value))} />
            </div>
          </div>
          <button type="button" className="btn btn-red" onClick={() => setStep(2)}>Next: Activity →</button>
        </div>
      )}

      {step === 2 && (
        <div className="tool-panel">
          <h2>Step 2 — Weekly Activity &amp; Database Math</h2>
          <div className="form-row">
            <div className="form-field">
              <label className="form-label">Working Weeks Per Year</label>
              <input className="form-input" type="number" value={plan.workingWeeks} onChange={(e) => setP('workingWeeks', Number(e.target.value))} />
            </div>
            <div className="form-field">
              <label className="form-label">Contacts Per Appointment</label>
              <input className="form-input" type="number" value={plan.contactsPerAppt} onChange={(e) => setP('contactsPerAppt', Number(e.target.value))} />
            </div>
            <div className="form-field">
              <label className="form-label">Appointment → Signed Client (%)</label>
              <input className="form-input" type="number" value={plan.apptToClient} onChange={(e) => setP('apptToClient', Number(e.target.value))} />
            </div>
            <div className="form-field">
              <label className="form-label">Signed Client → Closing (%)</label>
              <input className="form-input" type="number" value={plan.clientToClose} onChange={(e) => setP('clientToClose', Number(e.target.value))} />
            </div>
          </div>
          <div className="info-callout" style={{ marginBottom: '18px' }}>
            <p>
              To close <strong>{m.closings} homes</strong>, you need <strong>{m.clients} signed agreements</strong>,{' '}
              <strong>{m.appts} appointments/year</strong> ({m.apptsWk}/week), <strong>{m.contactsWk} conversations/week</strong> ({m.contactsDay}/workday), and a nourished KW Command database of{' '}
              <strong>{m.dbNeeded} contacts</strong>.
            </p>
          </div>
          <div className="tool-btn-row">
            <button type="button" className="btn btn-subtle" onClick={() => setStep(1)}>← Back</button>
            <button type="button" className="btn btn-red" onClick={() => setStep(3)}>Next: Budget →</button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="tool-panel">
          <h2>Step 3 — MREA Budget &amp; Red Light / Green Light Gates</h2>
          <div className="form-field" style={{ maxWidth: '320px' }}>
            <label className="form-label">Target Operating Expense Ratio (% of GCI)</label>
            <input className="form-input" type="number" value={plan.expensePct} onChange={(e) => setP('expensePct', Number(e.target.value))} />
          </div>
          <div className="team-grid" style={{ marginTop: '16px', marginBottom: '20px' }}>
            {[
              ['Lead Gen & Marketing (35%)', m.totalBudget * 0.35],
              ['Tech, CRM & Signage (20%)', m.totalBudget * 0.2],
              ['Education, Coaching & Events (15%)', m.totalBudget * 0.15],
              ['Operations, Insurance & MLS (30%)', m.totalBudget * 0.3],
              ['Quarterly Spending Gate', m.totalBudget / 4],
              ['Monthly Expense Ceiling', m.totalBudget / 12],
            ].map(([lbl, val]) => (
              <div key={lbl} className="team-card">
                <div className="team-role">{lbl}</div>
                <div className="team-name">{money(val)}</div>
              </div>
            ))}
          </div>
          <div className="tool-btn-row">
            <button type="button" className="btn btn-subtle" onClick={() => setStep(2)}>← Back</button>
            <button type="button" className="btn btn-red" onClick={() => setStep(4)}>Next: Team →</button>
          </div>
        </div>
      )}

      {step === 4 && (
        <div className="tool-panel">
          <h2>Step 4 — Leverage &amp; Hiring Timeline</h2>
          <div className="info-callout" style={{ marginBottom: '18px' }}>
            <h3>Recommended Leverage Path</h3>
            <p>{m.hireMilestone}</p>
          </div>
          <ul className="check-list" style={{ marginBottom: '20px' }}>
            <li>Protect a 2–3 hour daily lead-generation block before checking email</li>
            <li>Automate 36-touch database follow-up inside KW Command SmartPlans</li>
            <li>Hold new expenses at Red Light until GCI hits your quarterly gate</li>
            <li>Track lead source ROI before scaling any paid ad spend</li>
          </ul>
          <div className="tool-btn-row">
            <button type="button" className="btn btn-subtle" onClick={() => setStep(3)}>← Back</button>
            <button type="button" className="btn btn-red" onClick={() => setStep(5)}>Next: My Plan →</button>
          </div>
        </div>
      )}

      {step === 5 && (
        <div className="tool-panel">
          <h2>Step 5 — Your 2027 Month-by-Month Closing Roadmap</h2>
          <div className="alc-grid" style={{ marginTop: '14px', marginBottom: '22px' }}>
            {MONTHS.map((mo, i) => (
              <div key={mo} className="alc-card">
                <div className="alc-committee">{mo} 2027</div>
                <div className="alc-name">{m.monthlyClosings[i]} closing{m.monthlyClosings[i] > 1 ? 's' : ''}</div>
                <div className="alc-email">{money(m.monthlyClosings[i] * m.avgComm)} GCI</div>
              </div>
            ))}
          </div>
          <div className="tool-btn-row">
            <button type="button" className="btn btn-subtle" onClick={() => setStep(4)}>← Back</button>
            <button type="button" className="btn btn-red" onClick={() => setStep(6)}>Next: Weekly Track →</button>
          </div>
        </div>
      )}

      {step === 6 && (
        <div className="tool-panel">
          <h2>Step 6 — YTD Pace &amp; Weekly Accountability Scorecard</h2>
          <div className="form-row" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
            <div className="form-field">
              <label className="form-label">YTD Closings</label>
              <input className="form-input" type="number" value={plan.ytdClosings} onChange={(e) => setP('ytdClosings', Number(e.target.value))} />
            </div>
            <div className="form-field">
              <label className="form-label">This Week Contacts (Goal: {m.contactsWk})</label>
              <input className="form-input" type="number" value={plan.weekContacts} onChange={(e) => setP('weekContacts', Number(e.target.value))} />
            </div>
            <div className="form-field">
              <label className="form-label">This Week Appts (Goal: {m.apptsWk})</label>
              <input className="form-input" type="number" value={plan.weekAppts} onChange={(e) => setP('weekAppts', Number(e.target.value))} />
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '18px', fontSize: '14px' }}>
            {[
              ['focus', 'Focus — I protected my daily lead-generation block every working day.'],
              ['acct', 'Accountability — I reviewed my numbers with my coach, partner, or Team Leader.'],
              ['env', 'Environment — My workspace, phone, and KW Command were ready before my block started.'],
              ['energy', 'Energy — I protected sleep, movement, and recharge time to sustain my pace.'],
            ].map(([k, text]) => (
              <label key={k} style={{ display: 'flex', gap: '8px', alignItems: 'center', cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  checked={!!plan.checks[k]}
                  onChange={(e) => setP('checks', { ...plan.checks, [k]: e.target.checked })}
                />
                {text}
              </label>
            ))}
          </div>
          <div className="form-field">
            <label className="form-label">One Goal for Next Week</label>
            <input className="form-input" value={plan.nextWeekGoal} onChange={(e) => setP('nextWeekGoal', e.target.value)} />
          </div>
        </div>
      )}

      {toast && <div className="tool-toast">{toast}</div>}
    </div>
  )
}
