import { useState } from 'react'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  if (submitted) {
    return (
      <section className="section">
        <div className="container">
          <div className="empty-state">
            <h2>Thank You!</h2>
            <p>Your message has been sent. We'll get back to you soon.</p>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="section">
      <div className="container">
        <div className="section-title scroll-reveal">
          <h2>Contact Us</h2>
          <p>We'd love to hear from you. Get in touch with any questions.</p>
        </div>

        <div className="contact-grid scroll-reveal">
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="subject">Subject</label>
              <input
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
              />
            </div>
            
            <button type="submit" className="btn" style={{ alignSelf: 'flex-start' }}>
              Send Message
            </button>
          </form>

          <div className="contact-info">
            <h3>Get in Touch</h3>
            <p>Have questions about our fragrances? Need help finding your perfect scent? We're here to help.</p>
            <p>
              <strong>Email:</strong><br />
              <a href="mailto:info@aimanperfume.com">info@aimanperfume.com</a>
            </p>
            <p>
              <strong>Phone:</strong><br />
              <a href="tel:+923001234567">+92 300 1234567</a>
            </p>
            <p>
              <strong>Address:</strong><br />
              Lahore, Pakistan
            </p>
            <p>
              <strong>Hours:</strong><br />
              Mon - Sat: 9:00 AM - 8:00 PM<br />
              Sunday: 11:00 AM - 6:00 PM
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}