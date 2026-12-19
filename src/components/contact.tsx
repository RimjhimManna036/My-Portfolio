import { FormEvent, useState } from 'react'

export default function Contact() {
  const [sent, setSent] = useState(false)

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (!event.currentTarget.reportValidity()) return

    setSent(true)
  }

  return (
    <section id="contact" className="contact-section section">
      <div className="section-heading">
        <span>LET'S CONNECT</span>
        <h2>Contact Me</h2>
      </div>

      <div className="contact-container">
        <div className="contact-info">
          <h3>Have a question or an idea?</h3>

          <p>
            Feel free to reach out. I would be happy to connect and
            hear from you.
          </p>

          <span className="contact-caption">MY EMAIL</span>

          <a href="mailto:rimjhimmannna6@gmail.com">
            rimjhimmannna6@gmail.com
          </a>
        </div>

        <div className="contact-form">
          <h3>Send Me a Message</h3>

          <form onSubmit={submit}>
            <input
              type="text"
              placeholder="Your Name"
              required
            />

            <input
              type="email"
              placeholder="Your Email"
              required
            />

            <textarea
              placeholder="Your Message"
              rows={6}
              required
            />

            <button type="submit">
              Send Message →
            </button>

            {sent && (
              <p className="form-note">
                Your form is valid, but it has not been sent.
                Connect an email service to enable delivery.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  )
}