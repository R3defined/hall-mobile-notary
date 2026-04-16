import { useEffect, useState } from 'react'
import './App.css'

const services = [
  'Mobile notarizations at homes, offices, hospitals, senior communities, and agreed meeting locations',
  'Acknowledgments, jurats, affidavits, power of attorney documents, and general notarizations',
  'Responsive scheduling for standard, urgent, evening, and weekend appointments',
  'Clear, professional communication with travel disclosed before the appointment begins',
]

const serviceAreas = ['Macomb County', 'Oakland County', 'Wayne County', 'Metro Detroit']

const steps = [
  {
    title: 'Request an appointment',
    body: 'Call or text with your location, document type, and preferred appointment window.',
  },
  {
    title: 'Confirm the visit',
    body: 'You receive confirmation, travel pricing, and any ID or witness requirements before arrival.',
  },
  {
    title: 'Complete the notarization',
    body: 'Your appointment is handled professionally, efficiently, and with close attention to detail.',
  },
]

const faqs = [
  {
    question: 'What do I need to bring for notarization?',
    answer:
      'Please bring a valid, government-issued photo ID and the document to be notarized. Do not sign the document in advance unless you are specifically instructed to do so.',
  },
  {
    question: 'Do you offer same-day service?',
    answer:
      'Same-day appointments may be available depending on location, document type, and scheduling availability. Calling or texting is the fastest way to check availability.',
  },
  {
    question: 'Do you notarize at hospitals or nursing homes?',
    answer:
      'Yes. Mobile appointments may be available at hospitals, nursing homes, senior communities, and other approved locations.',
  },
  {
    question: 'What types of documents can you notarize?',
    answer:
      'We handle many common documents, including acknowledgments, jurats, affidavits, power of attorney documents, and other general notarizations. If you are unsure, call before booking.',
  },
  {
    question: 'How much does it cost?',
    answer:
      'Pricing depends on travel distance, document type, and urgency. Call for a quick quote.',
  },
]

function App() {
  const [openFaq, setOpenFaq] = useState<number | null>(0)
  const [introReady, setIntroReady] = useState(false)

  useEffect(() => {
    const id = window.setTimeout(() => setIntroReady(true), 80)
    return () => window.clearTimeout(id)
  }, [])

  return (
    <div className={`site-shell ${introReady ? 'intro-ready' : ''}`}>
      <header className="site-header">
        <div className="brand-block">
          <span className="brand-mark">HMN</span>
          <div>
            <p className="eyebrow">Hall Mobile Notary</p>
            <p className="subtle">Michigan mobile notary services</p>
          </div>
        </div>

        <a className="header-cta" href="tel:+15862981223">
          Call Now
        </a>
      </header>

      <main>
        <section className="hero-section premium-hero scroll-reveal reveal-delay-1">
          <div className="hero-copy">
            <p className="eyebrow">Professional. Private. Mobile.</p>
            <h1>Professional mobile notarization, delivered where you need it.</h1>
            <p className="lead">
              Hall Mobile Notary serves clients across Metro Detroit with discreet, professional mobile notarization for everyday personal, legal, medical, and business documents.
            </p>

            <div className="hero-actions">
              <a className="primary-button" href="tel:+15862981223">
                Call 586-298-1223
              </a>
              <a className="secondary-button" href="sms:+15862981223">
                Text for availability
              </a>
            </div>

            <div className="trust-row">
              <span>Bonded</span>
              <span>E&amp;O Insured</span>
              <span>Phone Booking</span>
            </div>
          </div>

          <aside className="hero-card">
            <p className="card-label">Service area</p>
            <ul>
              {serviceAreas.map((area) => (
                <li key={area}>{area}</li>
              ))}
            </ul>
            <div className="card-divider" />
            <p className="card-note">
              Same-day and scheduled appointments may be available depending on location, document type, and calendar availability.
            </p>
            <p className="card-note">
              Core mobile notary service only, kept simple, professional, and easy to book.
            </p>
            <a className="panel-call" href="tel:+15862981223">Call 586-298-1223</a>
          </aside>
        </section>

        <section className="content-grid scroll-reveal reveal-delay-2">
          <article className="panel panel-wide">
            <p className="section-label">Services</p>
            <h2>Core mobile notary services</h2>
            <div className="service-list">
              {services.map((service) => (
                <div className="service-item" key={service}>
                  <span className="service-dot" />
                  <p>{service}</p>
                </div>
              ))}
            </div>
          </article>

          <article className="panel">
            <p className="section-label">Pricing</p>
            <h2>Simple and transparent</h2>
            <p>
              Pricing depends on travel distance, document type, and urgency. Call for a quick quote.
            </p>
            <p className="fine-print">No surprise fees. No unclear windows. Just direct scheduling and clear expectations.</p>
          </article>

          <article className="panel">
            <p className="section-label">Availability</p>
            <h2>Built for busy schedules</h2>
            <p>
              Evening and weekend appointments can often be arranged when availability allows. Calling or texting is the fastest way to confirm scheduling.
            </p>
          </article>
        </section>

        <section className="process-section scroll-reveal reveal-delay-3">
          <div className="section-heading">
            <p className="section-label">Process</p>
            <h2>A simple three-step process</h2>
          </div>

          <div className="steps-grid">
            {steps.map((step, index) => (
              <article className="step-card" key={step.title}>
                <span className="step-number">0{index + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="faq-section scroll-reveal reveal-delay-4">
          <div className="section-heading faq-heading">
            <div>
              <p className="section-label">Frequently asked questions</p>
              <h2>Answers to the questions most people ask before booking.</h2>
            </div>
            <p className="faq-intro">
              The goal is simple: clear expectations, fast scheduling, and no confusion before the appointment.
            </p>
          </div>

          <div className="faq-list">
            {faqs.map((item, index) => {
              const isOpen = openFaq === index

              return (
                <article className={`faq-item ${isOpen ? 'is-open' : ''}`} key={item.question}>
                  <button
                    type="button"
                    className="faq-toggle"
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                    aria-expanded={isOpen}
                  >
                    <span className="faq-number">0{index + 1}</span>
                    <div className="faq-copy">
                      <h3>{item.question}</h3>
                      <div className={`faq-answer ${isOpen ? 'is-open' : ''}`}>
                        <p>{item.answer}</p>
                      </div>
                    </div>
                    <span className={`faq-icon ${isOpen ? 'is-open' : ''}`} aria-hidden="true">
                      +
                    </span>
                  </button>
                </article>
              )
            })}
          </div>
        </section>

        <section className="cta-panel scroll-reveal reveal-delay-5">
          <div>
            <p className="section-label">Book an appointment</p>
            <h2>Need a mobile notary to come to you?</h2>
            <p>
              Call or text to confirm your location, timing, and document details, and we will coordinate the next available appointment.
            </p>
          </div>

          <div className="cta-actions">
            <a className="primary-button" href="tel:+15862981223">
              Call now
            </a>
          </div>
        </section>
      </main>
    </div>
  )
}

export default App
