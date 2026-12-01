'use client'

import { useState } from 'react'

export default function ContactPage() {
  // State: keeps track of whether the form has been submitted
  const [sent, setSent] = useState(false)

  // Form submit function
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <div className="page-shell contact-page">

      {/* =========================
          CONTACT INTRODUCTION
      ========================== */}
      <div className="contact-intro">

        <p className="eyebrow">
          Start a conversation
        </p>

        <h1>
          We&apos;d like
          <br />
          <em>to hear from you.</em>
        </h1>

        <p>
          Questions about a piece, an order, or simply want to say hello?
          Our team is here.
        </p>

        <p className="contact-detail">
          hello@menofvalue.com
          <br />
          Mon–Fri, 9am–5pm EST
        </p>

      </div>


      {/* =========================
          CONTACT FORM
      ========================== */}
      <form
        className="contact-form"
        onSubmit={handleSubmit}
      >

        {/* Show success message after submitting */}
        {sent ? (

          <div className="sent">

            <h2>
              Thank you.
            </h2>

            <p>
              Your note is on its way. We&apos;ll be in touch soon.
            </p>

          </div>

        ) : (

          <>
            {/* NAME */}
            <label>
              Name

              <input
                required
                placeholder="Your name"
              />
            </label>


            {/* EMAIL */}
            <label>
              Email

              <input
                required
                type="email"
                placeholder="you@example.com"
              />
            </label>


            {/* MESSAGE */}
            <label>
              Message

              <textarea
                required
                rows={5}
                placeholder="How can we help?"
              />
            </label>


            {/* SUBMIT BUTTON */}
            <button
              className="button button-dark"
              type="submit"
            >
              Send message
            </button>

          </>

        )}

      </form>

    </div>
  )
}