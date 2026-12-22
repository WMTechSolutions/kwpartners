import { requireApproved } from '../../../../lib/auth'
import Navbar from '../../../components/Navbar'
import Footer from '../../../components/Footer'

export const metadata = { title: 'Marketing & Advertising | Agent Portal | KW Partners' }

const logoCards = [
  {
    name: 'KWRP Full Color (Light Backgrounds)',
    desc: 'Official RGB & CMYK color DBA logo for white/light flyers, websites, and email signatures.',
    preview: '/downloads/logos/kwrp/KWRP406/RGB/KellerWilliams_Realty_Partners_RGB.png',
    bg: 'light',
    files: [
      { label: 'PNG (Web)', href: '/downloads/logos/kwrp/KWRP406/RGB/KellerWilliams_Realty_Partners_RGB.png' },
      { label: 'JPG', href: '/downloads/logos/kwrp/KWRP406/RGB/KellerWilliams_Realty_Partners_RGB.jpg' },
      { label: 'EPS (Vector)', href: '/downloads/logos/kwrp/KWRP406/RGB/KellerWilliams_Realty_Partners_RGB.eps' },
    ],
  },
  {
    name: 'KWRP Color Reversed (Dark Backgrounds)',
    desc: 'Red KW mark with white lettering—ideal for dark social graphics, slides, and headers.',
    preview: '/downloads/logos/kwrp/KWRP406/RGB/KellerWilliams_Realty_Partners_RGB-rev.png',
    bg: 'dark',
    files: [
      { label: 'PNG (Web)', href: '/downloads/logos/kwrp/KWRP406/RGB/KellerWilliams_Realty_Partners_RGB-rev.png' },
      { label: 'CMYK PNG', href: '/downloads/logos/kwrp/KWRP406/CMYK/KellerWilliams_Realty_Partners_CMYK-rev.png' },
      { label: 'EPS (Vector)', href: '/downloads/logos/kwrp/KWRP406/RGB/KellerWilliams_Realty_Partners_RGB-rev.eps' },
    ],
  },
  {
    name: 'KWRP All-White (Photo Overlays)',
    desc: 'Pure white knockout DBA logo for listing photos, dark banners, and video watermarks.',
    preview: '/downloads/logos/kwrp/KWRP406/Black_White/KellerWilliams_Realty_Partners_rev-W.png',
    bg: 'dark',
    files: [
      { label: 'PNG', href: '/downloads/logos/kwrp/KWRP406/Black_White/KellerWilliams_Realty_Partners_rev-W.png' },
      { label: 'EPS (Vector)', href: '/downloads/logos/kwrp/KWRP406/Black_White/KellerWilliams_Realty_Partners_rev-W.eps' },
    ],
  },
  {
    name: 'KWRP Black / Grayscale',
    desc: 'Monochrome gray/black logo variants for black-and-white print, forms, and stamps.',
    preview: '/downloads/logos/kwrp/KWRP406/Black_White/KellerWilliams_Realty_Partners_GRY.png',
    bg: 'light',
    files: [
      { label: 'PNG', href: '/downloads/logos/kwrp/KWRP406/Black_White/KellerWilliams_Realty_Partners_GRY.png' },
      { label: 'Reversed PNG', href: '/downloads/logos/kwrp/KWRP406/Black_White/KellerWilliams_Realty_Partners_GRY-rev.png' },
      { label: 'EPS (Vector)', href: '/downloads/logos/kwrp/KWRP406/Black_White/KellerWilliams_Realty_Partners_GRY.eps' },
    ],
  },
  {
    name: 'KW Luxury (Black)',
    desc: 'Official KW Luxury logo for light print and digital collateral (requires Luxury eligibility).',
    preview: '/downloads/logos/luxury/KWLuxury/KWLuxury_BaseLogo_Black (2).png',
    bg: 'light',
    files: [
      { label: 'PNG', href: '/downloads/logos/luxury/KWLuxury/KWLuxury_BaseLogo_Black (2).png' },
      { label: 'Luxury Style Guide PDF', href: '/downloads/logos/luxury/KWLuxury/KW_Luxury_210204_StyleGuide_SHORT.pdf' },
    ],
  },
  {
    name: 'KW Luxury (White)',
    desc: 'Official KW Luxury white knockout logo for dark luxury listing presentations and photos.',
    preview: '/downloads/logos/luxury/KWLuxury/KWLuxury_BaseLogo_White (2).png',
    bg: 'dark',
    files: [
      { label: 'PNG', href: '/downloads/logos/luxury/KWLuxury/KWLuxury_BaseLogo_White (2).png' },
      { label: 'Full Luxury ZIP', href: '/downloads/KWLuxury-Logos.zip' },
    ],
  },
]

const complianceDocs = [
  { label: 'KW Identity & Style Guide (PDF)', href: '/downloads/KW-Identity-Style-Guide.pdf', download: true },
  { label: 'GREC Advertising Rules (PDF)', href: '/downloads/GREC-Advertising-Rules.pdf', download: true },
  { label: 'NAR Marks Manual (PDF)', href: '/downloads/NAR-Marks-Manual.pdf', download: true },
  { label: 'NAR Clear Cooperation Policy (PDF)', href: '/downloads/NAR-Clear-Cooperation-Policy.pdf', download: true },
  { label: 'TCPA & Do Not Call Guidelines', href: '/portal/marketing/tcpa', internal: true },
  { label: 'KW Approved Vendors', href: 'https://www.kwconnect.com/page/vendor-search' },
]

export default async function MarketingAdvertisingPage() {
  await requireApproved()

  return (
    <>
      <Navbar />
      <main>
        <div className="page-hero">
          <div className="container">
            <a href="/portal" className="section-label">← Back to Agent Portal</a>
            <h1>Marketing &amp; Advertising</h1>
            <p className="section-subtitle">
              Download official KWRP &amp; KW Luxury logos, customize Listing and Buyer
              Presentations, review GREC/NAR/TCPA rules, and launch our in-house marketing tools.
            </p>
          </div>
        </div>

        {/* KWRP & KW Luxury Logo Download Vault */}
        <section className="section">
          <div className="container">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: '16px', flexWrap: 'wrap' }}>
              <div>
                <span className="section-label">Brand Assets</span>
                <h2 className="section-title" style={{ marginBottom: '6px' }}>KWRP &amp; KW Luxury Logo Vault</h2>
                <p className="section-subtitle">
                  Preview and download individual PNG, JPG, or vector EPS files anytime—or grab a complete ZIP package.
                </p>
              </div>
              <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                <a href="/downloads/KWRP406-Logos.zip" download className="btn btn-red">
                  ⬇ Download All KWRP Logos (.ZIP)
                </a>
                <a href="/downloads/KWLuxury-Logos.zip" download className="btn btn-subtle">
                  ⬇ KW Luxury Pack (.ZIP)
                </a>
              </div>
            </div>

            <div className="logo-vault-grid">
              {logoCards.map((logo) => (
                <div key={logo.name} className="logo-card">
                  <div className={`logo-preview logo-preview-${logo.bg}`}>
                    <img src={logo.preview} alt={logo.name} />
                  </div>
                  <div className="logo-card-body">
                    <h3>{logo.name}</h3>
                    <p>{logo.desc}</p>
                    <div className="logo-dl-row">
                      {logo.files.map((f) => (
                        <a key={f.label} href={f.href} download className="btn btn-subtle btn-sm">
                          ⬇ {f.label}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Custom KWRP Presentation Editors + In-House Marketing Tools */}
        <section className="section section-deep section-border">
          <div className="container">
            <span className="section-label">Interactive Builders</span>
            <h2 className="section-title">Presentations &amp; Marketing Tools</h2>
            <div className="training-grid">
              <div className="training-card">
                <h3>KW Listing Presentation Editor</h3>
                <p>
                  Personalize our KWRP Listing Presentation with your client&apos;s name, headshot,
                  and contact details, then export a complete print-ready PDF.
                </p>
                <div>
                  <a href="/portal/marketing/listing-presentation" className="btn btn-red btn-sm">
                    Open Listing Editor →
                  </a>
                </div>
              </div>

              <div className="training-card">
                <h3>KW Buyer Presentation Editor</h3>
                <p>
                  Customize our KWRP Buyer Consultation deck with your branding and photo, then
                  download a polished client-ready PDF.
                </p>
                <div>
                  <a href="/portal/marketing/buyer-presentation" className="btn btn-red btn-sm">
                    Open Buyer Editor →
                  </a>
                </div>
              </div>

              <div className="training-card">
                <h3>14 In-House KWRP Marketing Tools</h3>
                <p>
                  CMAs, Farming Campaigns, Image Enhancer, Testimonial Graphics, Paid Ads,
                  SmartPlans, AI Prompts, Local Content, and more.
                </p>
                <div>
                  <a href="/portal#agent-tools" className="btn btn-outline-red btn-sm">
                    Launch Tool Suite →
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Advertising Rules, Style Guides & Compliance */}
        <section className="section section-border">
          <div className="container">
            <span className="section-label">Rules &amp; Compliance</span>
            <h2 className="section-title">Advertising Rules &amp; Brand Guidelines</h2>
            <p className="section-subtitle">
              Send marketing pieces for compliance approval to{' '}
              <a href="mailto:getapproved@kwcherokee.com" style={{ color: 'var(--white)', textDecoration: 'underline' }}>
                getapproved@kwcherokee.com
              </a>{' '}
              (678-569-4011).
            </p>
            <div className="resource-grid">
              {complianceDocs.map((doc) => (
                <a
                  key={doc.label}
                  href={doc.href}
                  download={doc.download || undefined}
                  target={doc.internal ? undefined : '_blank'}
                  rel={doc.internal ? undefined : 'noopener noreferrer'}
                  className="resource-btn"
                >
                  <span>{doc.label}</span>
                  <span style={{ color: 'var(--red-bright)' }}>
                    {doc.download ? '⬇' : doc.internal ? '→' : '↗'}
                  </span>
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
