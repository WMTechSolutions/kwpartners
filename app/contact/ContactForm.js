'use client'
import { useState } from 'react'
import { submitContact } from './actions'

export default function ContactForm() {
  const [status, setStatus] = useState('idle')

  async function handleSubmit(e) {
    e.preventDefault()
    setStatus('submitting')
    try {
      const res = await submitContact(new FormData(e.target))
      setStatus(res?.ok ? 'success' : 'error')
    } catch {
      setStatus('error')
    }
  }

  if (status === 'success') {
    return (
      <div className="form-success">
        <div style={{ fontSize: '34px', marginBottom: '12px' }}>✓</div>
        <p>Thanks for reaching out! We&apos;ll follow up within one business day.</p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="form-row">
        <div className="form-field">
          <label className="form-label" htmlFor="first_name">First Name *</label>
          <input id="first_name" className="form-input" name="first_name" placeholder="Jane" required />
        </div>
        <div className="form-field">
          <label className="form-label" htmlFor="last_name">Last Name *</label>
          <input id="last_name" className="form-input" name="last_name" placeholder="Smith" required />
        </div>
      </div>
      <div className="form-field">
        <label className="form-label" htmlFor="email">Email *</label>
        <input id="email" className="form-input" name="email" type="email" placeholder="jane@example.com" required />
      </div>
      <div className="form-field">
        <label className="form-label" htmlFor="phone">Phone</label>
        <input id="phone" className="form-input" name="phone" type="tel" placeholder="(678) 000-0000" />
      </div>
      <div className="form-field">
        <label className="form-label" htmlFor="interest">I&apos;m interested in...</label>
        <select id="interest" className="form-select" name="interest" defaultValue="">
          <option value="" disabled>Select one...</option>
          <option>Joining the KW Partners team</option>
          <option>Learning about real estate</option>
          <option>Vendor / Partner opportunities</option>
          <option>General question</option>
        </select>
      </div>
      <div className="form-field">
        <label className="form-label" htmlFor="message">Message *</label>
        <textarea id="message" className="form-textarea" name="message" placeholder="Tell us how we can help..." required />
      </div>
      {status === 'error' && (
        <p style={{ color: '#f87171', fontSize: '13px', marginBottom: '12px' }}>
          Something went wrong sending your message. Please try again or call our Woodstock office at 678-494-0644.
        </p>
      )}
      <button type="submit" className="form-submit" disabled={status === 'submitting'}>
        {status === 'submitting' ? 'Sending...' : 'Send Message'}
      </button>
    </form>
  )
}
