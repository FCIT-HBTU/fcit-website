import React, { useState } from 'react';
import Breadcrumbs from '../components/Breadcrumbs';
import SectionLabel from '../components/SectionLabel';
import Stamp from '../textures/Stamp';
import PrintRegistrationMarks from '../textures/PrintRegistrationMarks';
import HalftonePattern from '../textures/HalftonePattern';
import { assetUrl } from '../utils/assetUrl';

const OFFICIAL_EMAIL = 'fcit@hbtu.ac.in';
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const CLASSIFICATION_LABELS = {
  'student-inquiry': 'HBTU Student Inquiry / Questions',
  'hackathon-partner': 'Hackathon Partnership or Mentorship',
  'alumni-advisory': 'Alumni Collaboration & Talks',
  'academic-research': 'Academic Research & Paper Collaboration',
  other: 'General Department Inquiry',
};

export function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    classification: 'student-inquiry',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [draftReady, setDraftReady] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const nextErrors = {};
    if (formData.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name (at least 2 characters).';
    }
    if (!EMAIL_REGEX.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (formData.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message of at least 10 characters.';
    }
    return nextErrors;
  };

  const buildMailtoHref = () => {
    const label = CLASSIFICATION_LABELS[formData.classification] || 'General Inquiry';
    const subject = `[FCIT Inquiry] ${label} — ${formData.name.trim()}`;
    const body = [
      `Name: ${formData.name.trim()}`,
      `Reply-To Email: ${formData.email.trim()}`,
      `Classification: ${label}`,
      '',
      'Message:',
      formData.message.trim(),
    ].join('\n');

    return {
      subject,
      body,
      href: `mailto:${OFFICIAL_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,
    };
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setCopied(false);
    setDraftReady(true);
    const { href } = buildMailtoHref();
    window.location.href = href;
  };

  const handleCopy = async () => {
    const { subject, body } = buildMailtoHref();
    const fullText = `To: ${OFFICIAL_EMAIL}\nSubject: ${subject}\n\n${body}`;
    try {
      await navigator.clipboard.writeText(fullText);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const faqs = [
    {
      q: 'Where do FCIT build sessions and workshops take place?',
      a: 'Physical sessions are hosted in the Department of Computer Science & Engineering, primarily in Lab 204 (Systems & Software Lab) and the Radhakrishnan Seminar Hall on HBTU East Campus, Nawabganj, Kanpur.',
    },
    {
      q: 'Who is eligible to participate in FCIT hackathons and salons?',
      a: 'All enrolled undergraduate and postgraduate students of Harcourt Butler Technical University across any engineering discipline are welcome. Certain specialized advanced research tracks may require basic prerequisites in C++ or Python.',
    },
    {
      q: 'How can external organizations or alumni propose collaborations?',
      a: 'Alumni and industry partners can write directly to our official communication channels at fcit@hbtu.ac.in or compose an email inquiry using the form below.',
    },
  ];

  const mailtoPayload = draftReady ? buildMailtoHref() : null;

  return (
    <div
      className="contact-page paper-grain"
      style={{
        backgroundColor: 'var(--color-antique-parchment)',
        color: 'var(--color-ink-dark)',
        minHeight: '100vh',
      }}
    >
      <div className="section-shell" style={{ paddingTop: '32px', paddingBottom: 'clamp(56px, 8vw, 96px)' }}>
        <Breadcrumbs items={[{ label: 'CAMPUS INQUIRIES & CONTACT' }]} />

        {/* Masthead Header */}
        <div style={{ marginBottom: 'clamp(40px, 6vw, 64px)' }}>
          <PrintRegistrationMarks folio="DISPATCH-CHANNEL / HBTU-CSE-2025" />
          <SectionLabel number="10">OFFICIAL COMMUNICATION</SectionLabel>

          <h1
            className="section-title-editorial"
            style={{ fontSize: 'clamp(2.6rem, 5.5vw, 5rem)', lineHeight: 1.05, maxWidth: '1000px', marginBottom: '20px' }}
          >
            Start a conversation with the <em>fraternity.</em>
          </h1>

          <p className="section-lead-editorial" style={{ maxWidth: '820px' }}>
            Whether you are an HBTU student seeking guidance, an alumnus wishing to mentor, or an engineering team proposing a joint research sprint, our communications desk is open.
          </p>
        </div>

        {/* Two-Column Grid: Left Dispatch Metadata, Right Inquiry Form */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '48px', alignItems: 'start', marginBottom: '64px' }}>
          {/* Left Column: Campus Dispatch Details */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
            <div className="editorial-card paper-grain" style={{ border: '2px solid var(--border-medium)', padding: '32px', backgroundColor: 'var(--color-warm-ivory)', position: 'relative' }}>
              <HalftonePattern type="corner" position="br" color="crimson" />
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--color-primary-crimson)', letterSpacing: '0.14em', marginBottom: '14px', fontWeight: 600 }}>
                PHYSICAL CAMPUS DESK
              </div>
              <div style={{ marginBottom: '18px', border: '1px solid var(--border-medium)', overflow: 'hidden' }}>
                <img
                  src={assetUrl('/images/cse-department-building.jpg')}
                  alt="Department of Computer Science & Engineering Building Facade, HBTU East Campus"
                  style={{ width: '100%', height: '190px', objectFit: 'cover', display: 'block' }}
                  loading="lazy"
                />
              </div>
              <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.6rem', fontWeight: 400, color: 'var(--color-ink-dark)', marginBottom: '14px' }}>
                Department of Computer Science &amp; Engineering
              </h2>
              <address style={{ fontStyle: 'normal', fontSize: '0.95rem', lineHeight: 1.7, color: 'var(--color-ink-charcoal)' }}>
                Harcourt Butler Technical University<br />
                East Campus, Nawabganj<br />
                Kanpur, Uttar Pradesh 208002, India
              </address>

              <div style={{ marginTop: '20px', borderTop: '1px solid var(--border-light)', paddingTop: '16px', display: 'flex', flexDirection: 'column', gap: '8px', fontFamily: 'var(--font-mono)', fontSize: '0.8125rem' }}>
                <div>
                  OFFICIAL EMAIL:{' '}
                  <a href={`mailto:${OFFICIAL_EMAIL}`} style={{ color: 'var(--color-primary-crimson)', fontWeight: 600 }}>
                    {OFFICIAL_EMAIL}
                  </a>
                </div>
                <div>OFFICE HOURS: <span style={{ color: 'var(--color-ink-graphite)' }}>Mon–Fri, 16:30 – 19:00 IST</span></div>
              </div>
            </div>

            <div className="editorial-card" style={{ border: '1px solid var(--border-medium)', padding: '24px', backgroundColor: 'var(--color-soft-cream)' }}>
              <div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--color-aged-gold)', fontWeight: 600 }}>
                  STUDENT WORKING SPACE
                </div>
                <div style={{ fontFamily: 'var(--font-serif)', fontSize: '1.2rem', color: 'var(--color-ink-dark)', marginTop: '4px' }}>
                  Computing Centre &amp; Lab 204
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Inquiry Composer in Warm Ivory */}
          <div
            className="editorial-card paper-grain"
            style={{
              backgroundColor: 'var(--color-warm-ivory)',
              border: '2px solid var(--border-medium)',
              padding: 'clamp(28px, 5vw, 44px)',
            }}
          >
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--color-primary-crimson)', letterSpacing: '0.14em', marginBottom: '8px', fontWeight: 600 }}>
              EMAIL DISPATCH COMPOSER
            </div>
            <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '2rem', fontWeight: 400, color: 'var(--color-ink-dark)', marginBottom: '8px' }}>
              Send an inquiry to the council.
            </h2>
            <p style={{ fontSize: '0.875rem', color: 'var(--color-ink-charcoal)', marginBottom: '24px' }}>
              This static site does not store form data on a server. Submitting prepares an email addressed to{' '}
              <a href={`mailto:${OFFICIAL_EMAIL}`} style={{ color: 'var(--color-primary-crimson)', fontWeight: 600 }}>{OFFICIAL_EMAIL}</a>{' '}
              in your default mail client.
            </p>

            {!draftReady ? (
              <form onSubmit={handleSubmit} noValidate style={{ display: 'flex', flexDirection: 'column', gap: '22px' }}>
                <div className="editorial-form-group">
                  <input
                    required
                    type="text"
                    id="contact-name"
                    name="name"
                    className="editorial-input"
                    value={formData.name}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    placeholder=" "
                  />
                  <label htmlFor="contact-name" className="editorial-floating-label">YOUR FULL NAME *</label>
                  <span className="editorial-input-underline" aria-hidden="true" />
                  {errors.name && (
                    <p id="contact-name-error" role="alert" style={{ color: 'var(--color-primary-crimson)', fontSize: '0.8125rem', marginTop: '6px' }}>
                      {errors.name}
                    </p>
                  )}
                </div>

                <div className="editorial-form-group">
                  <input
                    required
                    type="email"
                    id="contact-email"
                    name="email"
                    className="editorial-input"
                    value={formData.email}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    placeholder=" "
                  />
                  <label htmlFor="contact-email" className="editorial-floating-label">EMAIL ADDRESS *</label>
                  <span className="editorial-input-underline" aria-hidden="true" />
                  {errors.email && (
                    <p id="contact-email-error" role="alert" style={{ color: 'var(--color-primary-crimson)', fontSize: '0.8125rem', marginTop: '6px' }}>
                      {errors.email}
                    </p>
                  )}
                </div>

                <div className="editorial-form-group" style={{ marginBottom: '18px' }}>
                  <label htmlFor="contact-class" style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--color-navy-muted)', marginBottom: '8px' }}>
                    INQUIRY CLASSIFICATION *
                  </label>
                  <select
                    id="contact-class"
                    name="classification"
                    required
                    value={formData.classification}
                    onChange={handleChange}
                    style={{
                      width: '100%',
                      padding: '10px 0',
                      backgroundColor: 'transparent',
                      border: 'none',
                      borderBottom: '1px solid var(--border-medium)',
                      color: 'var(--color-dark-navy)',
                      fontFamily: 'var(--font-sans)',
                      fontSize: '0.95rem',
                    }}
                  >
                    <option value="student-inquiry">HBTU Student Inquiry / Questions</option>
                    <option value="hackathon-partner">Hackathon Partnership or Mentorship</option>
                    <option value="alumni-advisory">Alumni Collaboration &amp; Talks</option>
                    <option value="academic-research">Academic Research &amp; Paper Collaboration</option>
                    <option value="other">General Department Inquiry</option>
                  </select>
                  <span className="editorial-input-underline" aria-hidden="true" />
                </div>

                <div className="editorial-form-group">
                  <textarea
                    required
                    rows="4"
                    id="contact-msg"
                    name="message"
                    className="editorial-textarea"
                    value={formData.message}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'contact-msg-error' : undefined}
                    placeholder=" "
                    style={{ resize: 'vertical' }}
                  />
                  <label htmlFor="contact-msg" className="editorial-floating-label">YOUR MESSAGE *</label>
                  <span className="editorial-input-underline" aria-hidden="true" />
                  {errors.message && (
                    <p id="contact-msg-error" role="alert" style={{ color: 'var(--color-primary-crimson)', fontSize: '0.8125rem', marginTop: '6px' }}>
                      {errors.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="btn-editorial btn-editorial-crimson magnetic"
                  style={{ padding: '14px', width: '100%', marginTop: '8px' }}
                >
                  <span>Compose Email to Council</span>
                  <span>↗</span>
                </button>
              </form>
            ) : (
              <div style={{ textAlign: 'center', padding: '32px 20px', backgroundColor: 'var(--color-soft-cream)', border: '1px solid var(--color-heritage-gold)' }} role="status">
                <div style={{ marginBottom: '12px' }}>
                  <Stamp text="EMAIL DRAFT READY" subtext="CLIENT DISPATCH" variant="gold" rotate="0deg" />
                </div>
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.6rem', marginTop: '10px', color: 'var(--color-ink-dark)' }}>
                  Send via Your Email Client
                </h3>
                <p style={{ fontSize: '0.9375rem', color: 'var(--color-ink-charcoal)', marginTop: '8px', lineHeight: 1.6 }}>
                  Your inquiry has been formatted for{' '}
                  <a href={`mailto:${OFFICIAL_EMAIL}`} style={{ color: 'var(--color-primary-crimson)', fontWeight: 600 }}>{OFFICIAL_EMAIL}</a>.
                  No data was transmitted or stored by this website; please send the email from your mail client to complete delivery.
                </p>

                <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', flexWrap: 'wrap', marginTop: '20px' }}>
                  <a href={mailtoPayload.href} className="btn-editorial btn-editorial-crimson">
                    <span>Open Email Client</span>
                    <span>↗</span>
                  </a>
                  <button type="button" onClick={handleCopy} className="btn-editorial btn-editorial-outline">
                    {copied ? 'Copied to Clipboard ✓' : 'Copy Message Text'}
                  </button>
                  <button type="button" onClick={() => setDraftReady(false)} className="btn-editorial btn-editorial-dark">
                    Edit Inquiry
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Frequently Asked Questions */}
        <div style={{ borderTop: '2px solid var(--border-medium)', paddingTop: '48px' }}>
          <SectionLabel number="FAQ">FREQUENTLY ASKED QUESTIONS</SectionLabel>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '28px', marginTop: '24px' }}>
            {faqs.map((faq, i) => (
              <div key={i} className="editorial-card" style={{ borderLeft: '3px solid var(--color-primary-crimson)', padding: '24px', backgroundColor: 'var(--color-warm-ivory)' }}>
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', color: 'var(--color-ink-dark)', marginBottom: '8px' }}>
                  {faq.q}
                </h3>
                <p style={{ fontSize: '0.925rem', lineHeight: 1.6, color: 'var(--color-ink-charcoal)' }}>
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ContactPage;
