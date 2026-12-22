'use client'
import { useState, useMemo } from 'react'

const TIER_PCT = [0.5, 0.1, 0.05, 0.05, 0.075, 0.1, 0.125]

const COPY = {
  en: {
    title: 'KW Profit Share & Wealth Building',
    sub: 'Compare Keller Williams lifetime, willable Profit Share against brokerage Revenue Share models.',
    est: 'Estimated Annual Profit Share',
    tenYr: '10-Year Cumulative Potential',
  },
  es: {
    title: 'Reparto de Utilidades (Profit Share) de KW',
    sub: 'Compara el Profit Share heredable de por vida de Keller Williams con modelos de Revenue Share.',
    est: 'Profit Share Anual Estimado',
    tenYr: 'Potencial Acumulado a 10 Años',
  },
  fr: {
    title: 'Partage des Profits KW (Profit Share)',
    sub: 'Comparez le partage des profits à vie de Keller Williams aux modèles Revenue Share.',
    est: 'Profit Share Annuel Estimé',
    tenYr: 'Potentiel Cumulé sur 10 Ans',
  },
  pt: {
    title: 'Participação nos Lucros KW (Profit Share)',
    sub: 'Compare o Profit Share vitalício da Keller Williams com modelos de Revenue Share.',
    est: 'Profit Share Anual Estimado',
    tenYr: 'Potencial Acumulado em 10 Anos',
  },
  zh: {
    title: 'KW 利润分享与财富增长',
    sub: '比较 Keller Williams 可继承的终身利润分享机制与传统营收分成模式。',
    est: '预计年度利润分享',
    tenYr: '10年累计潜力',
  },
}

function money(n) {
  return '$' + Math.round(Number(n) || 0).toLocaleString()
}

export default function ProfitShareBuilder() {
  const [lang, setLang] = useState('en')
  const [companyDollar, setCompanyDollar] = useState(18000)
  const [margin, setMargin] = useState(15)
  const [poolPct, setPoolPct] = useState(50)
  const [levels, setLevels] = useState([6, 12, 18, 12, 8, 4, 2])
  const [officePaid12m, setOfficePaid12m] = useState(250000)

  const t = COPY[lang] || COPY.en

  const calc = useMemo(() => {
    const perAgentPool = companyDollar * (margin / 100) * (poolPct / 100)
    const rows = levels.map((count, i) => {
      const share = count * perAgentPool * TIER_PCT[i]
      return { level: i + 1, count, pct: TIER_PCT[i] * 100, annual: share }
    })
    const totalAnnual = rows.reduce((s, r) => s + r.annual, 0)
    return { perAgentPool, rows, totalAnnual }
  }, [companyDollar, margin, poolPct, levels])

  return (
    <div className="tool-workspace tool-workspace-wide">
      <div className="tool-panel">
        <h2>Calculator Assumptions</h2>

        <div className="form-field">
          <label className="form-label">Presentation Language (5)</label>
          <select className="form-select" value={lang} onChange={(e) => setLang(e.target.value)}>
            <option value="en">English</option>
            <option value="es">Español</option>
            <option value="fr">Français</option>
            <option value="pt">Português</option>
            <option value="zh">中文 (Simplified)</option>
          </select>
        </div>

        <div className="form-row">
          <div className="form-field">
            <label className="form-label">Company Dollar / Agent ($)</label>
            <input className="form-input" type="number" value={companyDollar} onChange={(e) => setCompanyDollar(Number(e.target.value))} />
          </div>
          <div className="form-field">
            <label className="form-label">Office Profit Margin (%)</label>
            <input className="form-input" type="number" value={margin} onChange={(e) => setMargin(Number(e.target.value))} />
          </div>
        </div>
        <div className="form-row">
          <div className="form-field">
            <label className="form-label">Profit Share Pool (%)</label>
            <input className="form-input" type="number" value={poolPct} onChange={(e) => setPoolPct(Number(e.target.value))} />
          </div>
          <div className="form-field">
            <label className="form-label">KWRP Paid Last 12 Mo ($)</label>
            <input className="form-input" type="number" value={officePaid12m} onChange={(e) => setOfficePaid12m(Number(e.target.value))} />
          </div>
        </div>

        <div className="tool-divider" />
        <h3>Agents in Your 7-Level Tree</h3>
        <div className="form-row" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
          {levels.map((cnt, idx) => (
            <div key={idx} className="form-field">
              <label className="form-label">L{idx + 1} ({TIER_PCT[idx] * 100}%)</label>
              <input
                className="form-input"
                type="number"
                min={0}
                value={cnt}
                onChange={(e) =>
                  setLevels((prev) => prev.map((v, i) => (i === idx ? Number(e.target.value) : v)))
                }
              />
            </div>
          ))}
        </div>
      </div>

      <div className="tool-panel tool-panel-sticky">
        <div className="tool-item-head">
          <div>
            <h2 style={{ margin: 0, border: 'none', padding: 0 }}>{t.title}</h2>
            <p style={{ fontSize: '13.5px', color: 'var(--text-muted)', marginTop: '4px' }}>{t.sub}</p>
          </div>
          <button type="button" className="btn btn-red btn-sm" onClick={() => window.print()}>Print</button>
        </div>

        <div className="faq-stat-row">
          <div className="faq-stat-box" style={{ borderTopColor: '#22c55e' }}>
            <span>{t.est}</span>
            <strong>{money(calc.totalAnnual)} / yr</strong>
          </div>
          <div className="faq-stat-box">
            <span>{t.tenYr}</span>
            <strong>{money(calc.totalAnnual * 10)}</strong>
          </div>
          <div className="faq-stat-box">
            <span>KWRP 12-Mo Track Record</span>
            <strong>{money(officePaid12m)}</strong>
          </div>
        </div>

        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13.5px', marginBottom: '20px' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid var(--border)', color: 'var(--text-muted)', textAlign: 'left' }}>
              <th style={{ padding: '8px' }}>Level</th>
              <th style={{ padding: '8px' }}>Associates</th>
              <th style={{ padding: '8px' }}>Tier %</th>
              <th style={{ padding: '8px' }}>Annual Estimate</th>
            </tr>
          </thead>
          <tbody>
            {calc.rows.map((r) => (
              <tr key={r.level} style={{ borderBottom: '1px solid var(--border)' }}>
                <td style={{ padding: '8px', fontWeight: 700 }}>Level {r.level}</td>
                <td style={{ padding: '8px' }}>{r.count}</td>
                <td style={{ padding: '8px' }}>{r.pct}%</td>
                <td style={{ padding: '8px', fontWeight: 700, color: '#86efac' }}>{money(r.annual)}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="info-callout">
          <h3>KW Profit Share vs. Rev Share Brokerages</h3>
          <p>
            • <strong>Profit-Based Sustainability:</strong> Paid from actual Market Center profit (never threatens brokerage solvency).<br />
            • <strong>Lifetime &amp; Willable:</strong> Vested associates keep earning after retirement and can will their Profit Share tree to heirs.<br />
            • <strong>Zero Extra Agent Fee:</strong> Agents never pay extra out of pocket to participate.
          </p>
        </div>
      </div>
    </div>
  )
}
