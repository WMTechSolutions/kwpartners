import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const alliance = [
  {
    type: 'Legal Services',
    name: 'Thomas and Brown',
    website: 'https://thomasandbrownlaw.com/',
    reps: [{ name: 'Kari Green', phone: '770-591-5200', email: 'karigreen@proclosers.com' }],
  },
  {
    type: 'Insurance',
    name: 'Georgia Insurance Advisors',
    website: 'https://www.gainsadvisors.com/',
    reps: [{ name: 'Amy Worley', phone: '678-207-7768', email: 'aworley@gainsadvisors.com' }],
  },
  {
    type: 'Mortgage / Lending',
    name: 'Supreme Lending',
    website: 'https://www.supremelending.com/',
    reps: [
      { name: 'David Fox', phone: '770-597-2705', email: 'David.Fox@supremelending.com' },
      { name: 'Garrett Mobley', phone: '404-844-6372', email: 'Garrett.Mobley@supremelending.com' },
      { name: 'Claire Stanjevich', phone: '770-313-6639', email: 'claire.stanjevich@supremelending.com' },
    ],
  },
  {
    type: 'Home Warranty',
    name: 'First American Home Warranty',
    website: 'https://homewarranty.firstam.com/',
    reps: [{ name: 'Robert Murray', phone: '770-595-1173', email: 'romurray@fahw.com' }],
  },
]

const categories = [
  { name: 'Construction / Renovation / Restoration', desc: 'Contractors, builders, and restoration specialists' },
  { name: 'Transaction Management', desc: 'TC services and transaction coordinators' },
  { name: 'Estate Sales / Moving / Storage', desc: 'Moving companies, storage, and estate services' },
  { name: 'Home Maintenance', desc: 'Plumbers, electricians, HVAC, and handyman pros' },
  { name: 'Marketing / Photography', desc: 'Real estate photographers, videographers, and signage' },
  { name: 'Cleaning / Junk Removal', desc: 'Make-ready cleaning services and junk hauling' },
  { name: 'Education', desc: 'CE courses, coaching, and real estate training' },
  { name: 'Financial / Legal', desc: 'CPAs, closing attorneys, and financial advisors' },
  { name: 'Health Insurance / Inspection', desc: 'Licensed home inspectors and health coverage' },
  { name: 'Property Management', desc: 'Residential and commercial property managers' },
]

export const metadata = { title: 'Our Vendors | Keller Williams Realty Partners' }

export default function Vendors() {
  return (
    <>
      <Navbar />
      <main>
        <div className="page-hero">
          <div className="container">
            <span className="section-label">Preferred Partners</span>
            <h1>Alliance Partners &amp; Preferred Vendors</h1>
            <p className="section-subtitle">
              Trusted partners hand-selected to support our agents and their clients through every
              step of the transaction.
            </p>
          </div>
        </div>

        <section className="section">
          <div className="container">
            <span className="section-label">Strategic Partners</span>
            <h2 className="section-title">Alliance Partners</h2>
            <div className="alliance-grid">
              {alliance.map((a, i) => (
                <div key={i} className="alliance-card">
                  <div className="alliance-head">
                    <div>
                      <div className="alliance-type">{a.type}</div>
                      <div className="alliance-name">{a.name}</div>
                    </div>
                    <a
                      href={a.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-outline-red btn-sm"
                    >
                      Visit Site
                    </a>
                  </div>
                  <div className="alliance-reps">
                    {a.reps.map((r, idx) => (
                      <div key={idx} className="alliance-rep">
                        <strong>{r.name}</strong>
                        <div>
                          <a href={`tel:${r.phone.replace(/\D/g, '')}`}>{r.phone}</a>
                          {' · '}
                          <a href={`mailto:${r.email}`}>{r.email}</a>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section section-deep section-border">
          <div className="container">
            <span className="section-label">Browse By Category</span>
            <h2 className="section-title">Preferred Vendors</h2>
            <p className="section-subtitle">
              Explore vetted local vendors across Cherokee County and North Metro Atlanta.
            </p>
            <div className="categories-grid">
              {categories.map((c, i) => (
                <div key={i} className="category-card">
                  <div>
                    <h3>{c.name}</h3>
                    <p>{c.desc}</p>
                  </div>
                  <span style={{ color: 'var(--red-bright)', fontWeight: 700 }}>→</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="career-banner">
          <div className="container career-banner-inner">
            <div>
              <h2>Want to Become a Preferred Vendor?</h2>
              <p>Connect with our Market Center to learn about partnering with KW Partners.</p>
            </div>
            <a href="/contact" className="btn btn-outline btn-lg">
              Contact Us
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
