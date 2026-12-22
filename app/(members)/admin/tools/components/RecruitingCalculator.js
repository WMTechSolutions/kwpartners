'use client'
import { useState, useMemo } from 'react'

const COMPETITORS = {
  compass: { name: 'Compass', split: 80, cap: 0, royalty: 0, monthly: 150, perTx: 0, annual: 0 },
  real: { name: 'REAL Brokerage', split: 85, cap: 12000, royalty: 0, monthly: 0, perTx: 285, annual: 750 },
  exp: { name: 'eXp Realty', split: 80, cap: 16000, royalty: 0, monthly: 85, perTx: 250, annual: 0 },
  remax: { name: 'RE/MAX', split: 95, cap: 0, royalty: 0, monthly: 1250, perTx: 150, annual: 500 },
  c21: { name: 'Century 21', split: 70, cap: 0, royalty: 6, monthly: 100, perTx: 100, annual: 0 },
  cb: { name: 'Coldwell Banker', split: 70, cap: 0, royalty: 6, monthly: 100, perTx: 125, annual: 0 },
}

function money(n) {
  return '$' + Math.round(Number(n) || 0).toLocaleString()
}

function calcTakeHome(gci, txns, cfg) {
  const brokShareRaw = gci * ((100 - cfg.split) / 100)
  const brokShare = cfg.cap > 0 ? Math.min(brokShareRaw, cfg.cap) : brokShareRaw
  const royaltyRaw = gci * ((cfg.royalty || 0) / 100)
  const royalty = cfg.royaltyCap > 0 ? Math.min(royaltyRaw, cfg.royaltyCap) : royaltyRaw
  const fees = (cfg.monthly || 0) * 12 + (cfg.perTx || 0) * txns + (cfg.annual || 0)
  const totalPaid = brokShare + royalty + fees
  return { totalPaid, takeHome: gci - totalPaid, effSplit: gci > 0 ? ((gci - totalPaid) / gci) * 100 : 0 }
}

export default function RecruitingCalculator() {
  const [gci, setGci] = useState(200000)
  const [txns, setTxns] = useState(18)
  const [compKey, setCompKey] = useState('compass')
  const [kw, setKw] = useState({ split: 70, cap: 18000, royalty: 6, royaltyCap: 3000, monthly: 95, perTx: 50, annual: 0 })
  const [comp, setComp] = useState(COMPETITORS.compass)

  function pickComp(key) {
    setCompKey(key)
    setComp({ ...COMPETITORS[key] })
  }

  const res = useMemo(() => {
    const kwRes = calcTakeHome(gci, txns, kw)
    const cpRes = calcTakeHome(gci, txns, comp)
    const diff = kwRes.takeHome - cpRes.takeHome
    return { kwRes, cpRes, diff, fiveYr: diff * 5 }
  }, [gci, txns, kw, comp])

  return (
    <div className="tool-workspace tool-workspace-wide">
      <div className="tool-panel">
        <h2>1. Agent Production &amp; Brokerage Terms</h2>
        <div className="form-row">
          <div className="form-field">
            <label className="form-label">Agent Annual GCI ($)</label>
            <input className="form-input" type="number" step="5000" value={gci} onChange={(e) => setGci(Number(e.target.value))} />
          </div>
          <div className="form-field">
            <label className="form-label">Annual Transactions</label>
            <input className="form-input" type="number" value={txns} onChange={(e) => setTxns(Number(e.target.value))} />
          </div>
        </div>

        <div className="form-field">
          <label className="form-label">Compare Against Brokerage</label>
          <div className="tool-chip-grid">
            {Object.entries(COMPETITORS).map(([k, v]) => (
              <button key={k} type="button" onClick={() => pickComp(k)} className={`tool-chip${compKey === k ? ' tool-chip-active' : ''}`}>
                {v.name}
              </button>
            ))}
          </div>
        </div>

        <div className="tool-divider" />
        <h3>KWRP Settings</h3>
        <div className="form-row">
          <div className="form-field">
            <label className="form-label">KWRP Cap ($)</label>
            <input className="form-input" type="number" value={kw.cap} onChange={(e) => setKw((p) => ({ ...p, cap: Number(e.target.value) }))} />
          </div>
          <div className="form-field">
            <label className="form-label">Royalty Cap ($)</label>
            <input className="form-input" type="number" value={kw.royaltyCap} onChange={(e) => setKw((p) => ({ ...p, royaltyCap: Number(e.target.value) }))} />
          </div>
          <div className="form-field">
            <label className="form-label">Monthly Fee ($)</label>
            <input className="form-input" type="number" value={kw.monthly} onChange={(e) => setKw((p) => ({ ...p, monthly: Number(e.target.value) }))} />
          </div>
          <div className="form-field">
            <label className="form-label">Per-Txn Fee ($)</label>
            <input className="form-input" type="number" value={kw.perTx} onChange={(e) => setKw((p) => ({ ...p, perTx: Number(e.target.value) }))} />
          </div>
        </div>

        <div className="tool-divider" />
        <h3>{comp.name} Settings (Editable)</h3>
        <div className="form-row">
          <div className="form-field">
            <label className="form-label">Agent Split (%)</label>
            <input className="form-input" type="number" value={comp.split} onChange={(e) => setComp((p) => ({ ...p, split: Number(e.target.value) }))} />
          </div>
          <div className="form-field">
            <label className="form-label">Cap ($ · 0 = no cap)</label>
            <input className="form-input" type="number" value={comp.cap} onChange={(e) => setComp((p) => ({ ...p, cap: Number(e.target.value) }))} />
          </div>
          <div className="form-field">
            <label className="form-label">Monthly Fee ($)</label>
            <input className="form-input" type="number" value={comp.monthly} onChange={(e) => setComp((p) => ({ ...p, monthly: Number(e.target.value) }))} />
          </div>
          <div className="form-field">
            <label className="form-label">Per-Txn Fee ($)</label>
            <input className="form-input" type="number" value={comp.perTx} onChange={(e) => setComp((p) => ({ ...p, perTx: Number(e.target.value) }))} />
          </div>
        </div>
      </div>

      <div className="tool-panel tool-panel-sticky">
        <div className="tool-item-head">
          <h2 style={{ margin: 0, border: 'none', padding: 0 }}>2. Take-Home Pay Comparison</h2>
          <button type="button" className="btn btn-red btn-sm" onClick={() => window.print()}>Print / Save PDF</button>
        </div>

        <div className="faq-stat-row" style={{ gridTemplateColumns: 'repeat(2, 1fr)' }}>
          <div className="faq-stat-box" style={{ borderTopColor: '#22c55e' }}>
            <span>Keller Williams Realty Partners</span>
            <strong>{money(res.kwRes.takeHome)}</strong>
            <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '4px' }}>
              Effective Split: {res.kwRes.effSplit.toFixed(1)}% · Paid: {money(res.kwRes.totalPaid)}
            </div>
          </div>
          <div className="faq-stat-box">
            <span>{comp.name}</span>
            <strong>{money(res.cpRes.takeHome)}</strong>
            <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '4px' }}>
              Effective Split: {res.cpRes.effSplit.toFixed(1)}% · Paid: {money(res.cpRes.totalPaid)}
            </div>
          </div>
        </div>

        <div className="info-callout" style={{ marginBottom: '20px' }}>
          <h3>
            {res.diff >= 0
              ? `Keep ${money(res.diff)} More Per Year at KW Partners`
              : `Difference: ${money(Math.abs(res.diff))} / year (before KW Profit Share & Training ROI)`}
          </h3>
          <p>
            Over 5 years at {money(gci)} GCI, that equals{' '}
            <strong>{res.fiveYr >= 0 ? `+${money(res.fiveYr)}` : money(res.fiveYr)}</strong> in net
            take-home pay—plus 100% commission after cap, KW Command CRM, KW Canva Pro, and passive
            Profit Share wealth building.
          </p>
        </div>

        <p style={{ fontSize: '12px', color: 'var(--text-dim)' }}>
          Estimates are for recruiting conversation illustrations only. Verify competitor caps, franchise fees, and E&amp;O charges directly with the candidate.
        </p>
      </div>
    </div>
  )
}
