import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const leadership = [
  { role: 'Operating Principal', name: 'Stephanie Nielsen', phone: '404-840-5077', email: 'getsteph@kw.com' },
  { role: 'Team Leader', name: 'Misty Monroe', phone: '770-597-4055', email: 'teamleader@kwcherokee.com' },
  { role: 'Market Center Administrator', name: 'Susan Mortimer', phone: '678-569-4006', email: 'klrw406@kw.com' },
  { role: 'Compliance Manager', name: 'Anthony Matarazzo', phone: '678-569-4011', email: 'getapproved@kwcherokee.com' },
  { role: 'Director of First Impressions', name: 'Rachel Witzigreuter', phone: '678-494-0644', email: 'frontdesk406@kw.com' },
  { role: 'Assistant Market Center Administrator', name: 'Brandy Conner', phone: '678-569-1390', email: 'amca@kwcherokee.com' },
  { role: 'Market Center Tech Trainer', name: 'Wesley Manning', phone: '678-304-9906', email: 'wesley@kwcherokee.com' },
  { role: 'Agent Concierge', name: 'Daphne Tatum', phone: '678-569-1250', email: 'asc@kwcherokee.com' },
  { role: 'Director of Development', name: 'Johnny Camp', phone: '404-626-5747', email: 'johnnycamp77@gmail.com' },
]

const alc = [
  { committee: 'Finance', name: 'Tom Townsend', email: 'tom@townrg.com' },
  { committee: 'Culture', name: 'Angel Kennedy', email: 'angelkennedy@kw.com' },
  { committee: 'Growth', name: 'Bob Wolf', email: 'bob@wolfsells.com' },
  { committee: 'Education', name: 'Kathy DeOliveira', email: 'kathy@dialkathy.com' },
  { committee: 'AI & Tech', name: 'Tina Ritch', email: 'tinaritch@kw.com' },
  { committee: 'Social / Vendor', name: 'Maria Sims', email: 'maria@mariasimsgroup.com' },
  { committee: 'Health & Wellness', name: 'Lisa Schudel', email: 'lisa.schudel@kw.com' },
]

export const metadata = { title: 'About Us | Keller Williams Realty Partners' }

export default function About() {
  return (
    <>
      <Navbar />
      <main>
        <div className="page-hero">
          <div className="container">
            <span className="section-label">Who We Are</span>
            <h1>About Keller Williams Realty Partners</h1>
            <div className="quote-banner">
              Keller Williams is home to the dreamers, the doers, and the entrepreneurs. To those
              who know that real estate is a calling and that if you can dream it, you can build it.
            </div>
          </div>
        </div>

        <section className="section">
          <div className="container">
            <span className="section-label">Our People</span>
            <h2 className="section-title">Leadership Team</h2>
            <p className="section-subtitle">
              Dedicated Market Center leaders serving our Woodstock and Canton associates every day.
            </p>
            <div className="team-grid">
              {leadership.map((m, i) => (
                <div key={i} className="team-card">
                  <div className="team-role">{m.role}</div>
                  <div className="team-name">{m.name}</div>
                  <div className="team-links">
                    <a href={`tel:${m.phone.replace(/-/g, '')}`} className="team-phone">
                      {m.phone}
                    </a>
                    <a href={`mailto:${m.email}`} className="team-phone">
                      {m.email}
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section section-deep section-border">
          <div className="container">
            <span className="section-label">Agent Leadership</span>
            <h2 className="section-title">Agent Leadership Council (ALC)</h2>
            <p className="section-subtitle">
              Top-producing associates serving on committees that guide our culture, education,
              technology, and growth.
            </p>
            <div className="alc-grid">
              {alc.map((a, i) => (
                <div key={i} className="alc-card">
                  <div className="alc-committee">{a.committee}</div>
                  <div className="alc-name">{a.name}</div>
                  <a href={`mailto:${a.email}`} className="alc-email">
                    {a.email}
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="career-banner">
          <div className="container career-banner-inner">
            <div>
              <h2>Ready to Build Your Real Estate Business?</h2>
              <p>Connect with our leadership team to learn how KWRP supports your next chapter.</p>
            </div>
            <a href="/contact" className="btn btn-outline btn-lg">
              Join Our Team
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
