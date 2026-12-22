import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import ContactForm from './ContactForm'

export const metadata = { title: 'Contact | Keller Williams Realty Partners' }

export default function Contact() {
  return (
    <>
      <Navbar />
      <main>
        <div className="page-hero">
          <div className="container">
            <span className="section-label">Reach Out</span>
            <h1>Contact Us</h1>
            <p className="section-subtitle">
              Have a question about joining our Market Center, a listing, or our services? We&apos;d
              love to hear from you.
            </p>
          </div>
        </div>

        <section className="section">
          <div className="container">
            <div className="contact-grid">
              <div>
                <h2 style={{ fontSize: '24px', marginBottom: '24px' }}>Get In Touch</h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  {[
                    { label: 'Woodstock Office', val: '722 Stonecroft Lane, Woodstock, GA 30188' },
                    { label: 'Woodstock Phone', val: '678-494-0644', href: 'tel:6784940644' },
                    { label: 'Woodstock Email', val: 'Frontdesk406@kw.com', href: 'mailto:Frontdesk406@kw.com' },
                    { label: 'Canton Office', val: '149 Reinhardt College Pkwy Ste 3, Canton, GA 30114' },
                    { label: 'Canton Phone', val: '678-493-2100', href: 'tel:6784932100' },
                    { label: 'Canton Email', val: 'frontdesk@kwcanton.com', href: 'mailto:frontdesk@kwcanton.com' },
                    { label: 'Office Hours', val: 'Monday – Friday · 9:00 AM – 5:00 PM' },
                  ].map((item, i) => (
                    <div key={i} className="location-detail">
                      <h4>{item.label}</h4>
                      {item.href ? <a href={item.href}>{item.val}</a> : <p>{item.val}</p>}
                    </div>
                  ))}
                </div>
              </div>

              <div className="contact-form-card">
                <h3>Send Us a Message</h3>
                <ContactForm />
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
