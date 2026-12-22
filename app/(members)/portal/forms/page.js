import { requireApproved } from '../../../../lib/auth'
import Navbar from '../../../components/Navbar'
import Footer from '../../../components/Footer'

export const metadata = { title: 'KWRP Forms | Agent Portal | KW Partners' }

const forms = [
  { label: 'KWRP Policies & Guidelines (P&G)', file: 'KWRP-Policies-and-Guidelines.pdf', type: 'PDF' },
  { label: '2026 W9', file: '2026-W9.pdf', type: 'PDF' },
  { label: 'Personal Property Sales Policy & Form', file: 'Personal-Property-Sales-Policy-Form.pdf', type: 'PDF' },
  { label: 'Earnest Money Return / Transfer Form', file: 'Earnest-Money-Return-Transfer-Form.pdf', type: 'PDF' },
  { label: 'Marketing Service Agreement (MSA)', file: 'Marketing-Service-Agreement-MSA.pdf', type: 'PDF' },
  { label: 'Lease Cover Sheet', file: 'Lease-Cover-Sheet.pdf', type: 'PDF' },
  { label: 'Referral Cover Sheet', file: 'Referral-Cover-Sheet.pdf', type: 'PDF' },
  { label: 'Team Change Form', file: 'Team-Change-Form.pdf', type: 'PDF' },
  { label: 'Multiple Offers Disclosure', file: 'Multiple-Offers-Disclosure.pdf', type: 'PDF' },
  { label: 'Pay At Close Request', file: 'Pay-At-Close-Request.pdf', type: 'PDF' },
  { label: 'KW Outgoing Referral Form (Editable)', file: 'KW-Outgoing-Referral-Form.doc', type: 'DOC' },
  { label: 'One Page Business Plan', file: 'One-Page-Business-Plan.xlsx', type: 'XLSX' },
  { label: 'E&O Declaration', file: 'EO-Declaration.pdf', type: 'PDF' },
  { label: 'E&O Certificate', file: 'EO-Certificate.pdf', type: 'PDF' },
  { label: 'ABA Disclosure', file: 'ABA-Disclosure.pdf', type: 'PDF' },
  { label: 'Agent Acknowledgement Form', file: 'Agent-Acknowledgement-Form.pdf', type: 'PDF' },
  { label: "Approximate Seller's Net Sheet", file: 'Approximate-Sellers-Net-Sheet.xls', type: 'XLS' },
  { label: 'MREA Chart of Accounts Template', file: 'MREA-Chart-of-Accounts.xls', type: 'XLS' },
]

export default async function KwrpFormsPage() {
  await requireApproved()

  return (
    <>
      <Navbar />
      <main>
        <div className="page-hero">
          <div className="container">
            <a href="/portal/resources" className="section-label">← Back to Resource Links</a>
            <h1>KWRP Forms Library</h1>
            <p className="section-subtitle">
              All 18 Keller Williams Realty Partners office forms, disclosures, and templates hosted
              directly on KW Partners for instant download.
            </p>
          </div>
        </div>

        <section className="section">
          <div className="container">
            <div className="resource-grid">
              {forms.map((f) => (
                <a
                  key={f.file}
                  href={`/downloads/forms/${f.file}`}
                  download
                  className="resource-btn"
                >
                  <span>
                    {f.label}{' '}
                    <small style={{ color: 'var(--text-dim)', fontWeight: 600 }}>({f.type})</small>
                  </span>
                  <span style={{ color: 'var(--red-bright)' }}>⬇</span>
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
