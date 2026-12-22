import { requireApproved } from '../../../../../lib/auth'
import Navbar from '../../../../components/Navbar'

export const metadata = { title: 'KW Buyer Presentation Editor | Agent Portal | KW Partners' }

export default async function BuyerPresentationPage() {
  await requireApproved()

  return (
    <>
      <Navbar />
      <div className="embed-subbar">
        <div className="container embed-subbar-inner">
          <a href="/portal/marketing" className="section-label" style={{ marginBottom: 0 }}>
            ← Back to Marketing &amp; Advertising
          </a>
          <span style={{ fontSize: '13px', color: 'var(--text-muted)' }}>
            Hosted natively on KW Partners · Fill in your details and download your custom PDF
          </span>
        </div>
      </div>
      <div className="embed-frame-wrap">
        <iframe
          src="/tools/buyer-presentation.html"
          title="KW Buyer Presentation Editor"
          className="embed-frame"
        />
      </div>
    </>
  )
}
