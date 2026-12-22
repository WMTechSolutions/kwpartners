import { requireApproved } from '../../../../lib/auth'
import Navbar from '../../../components/Navbar'
import Footer from '../../../components/Footer'

export const metadata = { title: 'BULK Mail | Agent Portal | KW Partners' }

export default async function BulkMailPage() {
  await requireApproved()

  return (
    <>
      <Navbar />
      <main>
        <div className="page-hero">
          <div className="container">
            <a href="/portal/resources" className="section-label">← Back to Resource Links</a>
            <h1>KWRP BULK Mail Program</h1>
            <p className="section-subtitle">
              Save on geographic farming postcards and newsletters using the Market Center&apos;s
              USPS Bulk Mail permit and Postal Wizard.
            </p>
          </div>
        </div>

        <section className="section">
          <div className="container" style={{ maxWidth: '820px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <div className="contact-form-card">
              <h3>How to Participate in Bulk Mail</h3>
              <p style={{ color: 'var(--text-muted)', marginBottom: '16px', lineHeight: '1.75' }}>
                There is a <strong style={{ color: 'var(--white)' }}>$20 annual fee</strong> for
                access to our Bulk Mail Service (billed directly to your agent invoice). Email{' '}
                <a href="mailto:frontdesk406@kw.com" style={{ color: 'var(--white)', textDecoration: 'underline' }}>
                  frontdesk406@kw.com
                </a>{' '}
                to request signup instructions. Once your registration is reviewed and confirmed by
                our Director of First Impressions, you will have access to the online Bulk Mail
                System and Postal Wizard.
              </p>
              <a href="mailto:frontdesk406@kw.com?subject=KWRP%20Bulk%20Mail%20Enrollment" className="btn btn-red">
                Email Front Desk to Enroll
              </a>
            </div>

            <div className="info-callout">
              <h3>USPS Marketing Mail Requirements</h3>
              <p>
                • Minimum quantity of <strong>200 pieces</strong> or <strong>50 pounds</strong> of mail per mailing.
                <br />
                • Maximum weight per USPS Marketing Mail mailpiece is <strong>16 ounces</strong>.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
