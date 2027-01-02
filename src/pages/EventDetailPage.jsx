import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import Breadcrumbs from '../components/Breadcrumbs';
import SectionLabel from '../components/SectionLabel';
import HalftonePattern from '../textures/HalftonePattern';
import { events } from '../data/eventsData';

const OFFICIAL_EMAIL = 'fcit@hbtu.ac.in';
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function EventDetailPage() {
  const { slug } = useParams();
  const event = events.find((e) => e.slug === slug);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    branchYear: '1st-cse',
    github: '',
  });
  const [errors, setErrors] = useState({});
  const [preparedEmails, setPreparedEmails] = useState([]);
  const [draftReady, setDraftReady] = useState(false);
  const [copied, setCopied] = useState(false);

  if (!event) {
    return (
      <div className="section-shell" style={{ paddingTop: '80px', paddingBottom: '80px', textAlign: 'center' }}>
        <h1 className="section-title-editorial">Event Not Found</h1>
        <p>The requested event could not be found.</p>
        <Link to="/events" className="btn-editorial btn-editorial-crimson" style={{ marginTop: '20px' }}>
          Return to Events
        </Link>
      </div>
    );
  }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const nextErrors = {};
    const trimmedEmail = formData.email.trim().toLowerCase();
    if (formData.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name (at least 2 characters).';
    }
    if (!EMAIL_REGEX.test(trimmedEmail)) {
      nextErrors.email = 'Please enter a valid email address.';
    } else if (preparedEmails.includes(trimmedEmail)) {
      nextErrors.email = 'A registration draft for this email has already been prepared in this session.';
    }
    if (formData.github.trim()) {
      try {
        const parsed = new URL(formData.github.trim());
        if (!['http:', 'https:'].includes(parsed.protocol)) {
          nextErrors.github = 'URL must start with https:// or http://.';
        }
      } catch {
        nextErrors.github = 'Please enter a valid URL (e.g. https://github.com/username).';
      }
    }
    return nextErrors;
  };

  const buildMailtoHref = () => {
    const subject = `[FCIT Event Registration] ${event.title} — ${formData.name.trim()}`;
    const body = [
      `Event: ${event.title} (${event.date})`,
      `Venue: ${event.venue}`,
      '',
      `Student Name: ${formData.name.trim()}`,
      `HBTU Email: ${formData.email.trim()}`,
      `Academic Year & Branch: ${formData.branchYear.toUpperCase()}`,
      `GitHub / Portfolio: ${formData.github.trim() || 'Not provided'}`,
    ].join('\n');

    return {
      subject,
      body,
      href: `mailto:${OFFICIAL_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,
    };
  };

  const handleRegister = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setCopied(false);
    setPreparedEmails((prev) => [...prev, formData.email.trim().toLowerCase()]);
    setDraftReady(true);
    const { href } = buildMailtoHref();
    window.location.href = href;
  };

  const handleCopy = async () => {
    const { subject, body } = buildMailtoHref();
    try {
      await navigator.clipboard.writeText(`To: ${OFFICIAL_EMAIL}\nSubject: ${subject}\n\n${body}`);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const mailtoPayload = draftReady ? buildMailtoHref() : null;

  return (
    <div className="event-detail-page paper-grain" style={{ backgroundColor: 'var(--color-antique-parchment)', minHeight: '100vh' }}>
      <div className="section-shell" style={{ paddingTop: '32px', paddingBottom: 'clamp(56px, 8vw, 96px)' }}>
        <Breadcrumbs items={[{ label: 'EVENTS', to: '/events' }, { label: event.title.toUpperCase() }]} />

        {/* Poster Canvas Header */}
        <div
          className="editorial-card paper-grain"
          style={{
            backgroundColor: event.bgColor || 'var(--color-warm-ivory)',
            border: '2px solid var(--border-medium)',
            padding: 'clamp(28px, 5vw, 64px)',
            position: 'relative',
            marginBottom: '48px',
          }}
        >
          <HalftonePattern type="corner" position="br" color={event.accentColor === '#B31419' ? 'crimson' : 'black'} />

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px', margin: '16px 0 24px' }}>
            <span style={{ fontFamily: 'var(--font-sans)', fontSize: '0.8125rem', color: event.accentColor || 'var(--color-primary-crimson)', letterSpacing: '0.08em', fontWeight: 600, textTransform: 'uppercase' }}>
              {event.type}
            </span>
            <span
              style={{
                padding: '4px 12px',
                backgroundColor: 'var(--color-soft-cream)',
                border: '1px solid var(--border-medium)',
                fontFamily: 'var(--font-sans)',
                fontSize: '0.75rem',
                fontWeight: 600,
                color: 'var(--color-ink-dark)',
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
              }}
            >
              {event.status === 'UPCOMING' ? '● Registration via Email' : 'Past Event'}
            </span>
          </div>

          {/* Poster Giant Typography */}
          <h1
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(2.8rem, 6vw, 5.5rem)',
              lineHeight: 1.05,
              fontWeight: 400,
              color: 'var(--color-ink-dark)',
              marginBottom: '16px',
            }}
          >
            {(() => {
              const words = event.title.split(' ');
              if (words.length <= 1) return event.title;
              const last = words.pop();
              return (
                <>
                  {words.join(' ')} <em style={{ fontStyle: 'italic', color: 'var(--color-primary-crimson)' }}>{last}</em>
                </>
              );
            })()}
          </h1>

          <div style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontSize: 'clamp(1.2rem, 2vw, 1.6rem)', color: 'var(--color-ink-charcoal)', marginBottom: '28px', maxWidth: '850px' }}>
            {event.subtitle}
          </div>

          {/* Quick Meta Grid */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: '20px',
              padding: '20px',
              backgroundColor: 'var(--color-antique-parchment)',
              border: '1px solid var(--border-medium)',
              marginBottom: '36px',
            }}
          >
            <div>
              <div style={{ fontFamily: 'var(--font-sans)', fontSize: '0.6875rem', color: 'var(--color-ink-charcoal)', textTransform: 'uppercase', fontWeight: 600 }}>Date</div>
              <div style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', fontWeight: 600, color: 'var(--color-ink-dark)' }}>{event.date}</div>
            </div>
            <div>
              <div style={{ fontFamily: 'var(--font-sans)', fontSize: '0.6875rem', color: 'var(--color-ink-charcoal)', textTransform: 'uppercase', fontWeight: 600 }}>Time</div>
              <div style={{ fontFamily: 'var(--font-sans)', fontSize: '0.9375rem', color: 'var(--color-ink-dark)', fontWeight: 500 }}>{event.time}</div>
            </div>
            <div>
              <div style={{ fontFamily: 'var(--font-sans)', fontSize: '0.6875rem', color: 'var(--color-ink-charcoal)', textTransform: 'uppercase', fontWeight: 600 }}>Venue</div>
              <div style={{ fontSize: '0.9375rem', color: 'var(--color-ink-dark)' }}>{event.venue}</div>
            </div>
            <div>
              <div style={{ fontFamily: 'var(--font-sans)', fontSize: '0.6875rem', color: 'var(--color-ink-charcoal)', textTransform: 'uppercase', fontWeight: 600 }}>Capacity</div>
              <div style={{ fontFamily: 'var(--font-sans)', fontSize: '0.9375rem', color: 'var(--color-primary-crimson)', fontWeight: 600 }}>{event.capacity}</div>
            </div>
          </div>

          {/* Poster Artwork Embed */}
          <div style={{ maxHeight: '420px', overflow: 'hidden', border: '1px solid var(--border-medium)', backgroundColor: 'var(--color-soft-cream)', marginBottom: '36px' }}>
            <img
              src={event.image}
              alt={event.alt || event.title}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>

          <p style={{ fontSize: '1.15rem', lineHeight: 1.75, color: 'var(--color-ink-charcoal)', maxWidth: '900px', marginBottom: '32px' }}>
            {event.fullDesc}
          </p>
        </div>

        {/* Schedule & Mentors Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '40px', marginBottom: '48px' }}>
          {/* Detailed Schedule Timeline */}
          <div className="editorial-card" style={{ backgroundColor: 'var(--color-warm-ivory)', border: '1px solid var(--border-medium)', padding: '32px' }}>
            <SectionLabel>ITINERARY &amp; PHASES</SectionLabel>
            <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.8rem', fontWeight: 400, color: 'var(--color-ink-dark)', marginBottom: '24px' }}>
              The Session Progression
            </h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {event.schedule.map((item, idx) => (
                <div key={idx} style={{ borderLeft: '2px solid var(--color-primary-crimson)', paddingLeft: '16px' }}>
                  <div style={{ fontFamily: 'var(--font-sans)', fontSize: '0.75rem', color: 'var(--color-primary-crimson)', fontWeight: 600 }}>
                    {item.time}
                  </div>
                  <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.2rem', fontWeight: 500, color: 'var(--color-ink-dark)', margin: '4px 0' }}>
                    {item.title}
                  </h3>
                  <p style={{ fontSize: '0.875rem', lineHeight: 1.55, color: 'var(--color-ink-charcoal)' }}>
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Prerequisites & Mentors */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
            <div className="editorial-card" style={{ backgroundColor: 'var(--color-warm-ivory)', border: '1px solid var(--border-medium)', padding: '28px' }}>
              <SectionLabel>TECHNICAL PREREQUISITES</SectionLabel>
              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.4rem', fontWeight: 400, color: 'var(--color-ink-dark)', marginBottom: '16px' }}>
                What you need before attending:
              </h3>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {event.prerequisites.map((req, idx) => (
                  <li key={idx} style={{ display: 'flex', gap: '10px', fontSize: '0.9375rem', color: 'var(--color-ink-charcoal)' }}>
                    <span style={{ color: 'var(--color-primary-crimson)' }}>✦</span>
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="editorial-card" style={{ backgroundColor: 'var(--color-warm-ivory)', border: '1px solid var(--border-medium)', padding: '28px' }}>
              <SectionLabel>MENTORS &amp; SPEAKERS</SectionLabel>
              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.4rem', fontWeight: 400, color: 'var(--color-ink-dark)', marginBottom: '16px' }}>
                Guiding this gathering:
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                {event.mentors.map((m, idx) => (
                  <div key={idx} style={{ borderBottom: '1px solid var(--border-light)', paddingBottom: '10px' }}>
                    <div style={{ fontFamily: 'var(--font-serif)', fontSize: '1.1rem', fontWeight: 600, color: 'var(--color-ink-dark)' }}>
                      {m.name}
                    </div>
                    <div style={{ fontFamily: 'var(--font-sans)', fontSize: '0.8125rem', color: 'var(--color-ink-charcoal)' }}>
                      {m.affiliation}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Registration Box */}
        {event.status === 'UPCOMING' ? (
          <div
            className="editorial-card paper-grain"
            style={{
              backgroundColor: 'var(--color-warm-ivory)',
              border: '2px solid var(--color-primary-crimson)',
              padding: 'clamp(28px, 5vw, 48px)',
              maxWidth: '780px',
              margin: '0 auto',
            }}
          >
            <div style={{ textAlign: 'center', marginBottom: '28px' }}>
              <SectionLabel>RESERVE YOUR POSITION</SectionLabel>
              <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '2.4rem', fontWeight: 400, color: 'var(--color-ink-dark)', marginBottom: '10px' }}>
                Register for {event.title}
              </h2>
              <p style={{ fontSize: '0.95rem', color: 'var(--color-ink-charcoal)' }}>
                Admission is open for all current HBTU students. Submitting prepares an email registration draft to{' '}
                <a href={`mailto:${OFFICIAL_EMAIL}`} style={{ color: 'var(--color-primary-crimson)', fontWeight: 600 }}>{OFFICIAL_EMAIL}</a>{' '}
                (no server-side storage is used).
              </p>
            </div>

            {!draftReady ? (
              <form onSubmit={handleRegister} noValidate style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '16px' }}>
                  <label style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontFamily: 'var(--font-sans)', fontSize: '0.8125rem', color: 'var(--color-ink-dark)', fontWeight: 600 }}>
                    <span>STUDENT FULL NAME *</span>
                    <input
                      required
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.name)}
                      placeholder="e.g. Aditi Sharma"
                      style={{ padding: '12px', border: '1px solid var(--border-medium)', backgroundColor: 'var(--color-antique-parchment)' }}
                    />
                    {errors.name && <span role="alert" style={{ color: 'var(--color-primary-crimson)', fontWeight: 400 }}>{errors.name}</span>}
                  </label>
                  <label style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontFamily: 'var(--font-sans)', fontSize: '0.8125rem', color: 'var(--color-ink-dark)', fontWeight: 600 }}>
                    <span>HBTU EMAIL ADDRESS *</span>
                    <input
                      required
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.email)}
                      placeholder="rollno@hbtu.ac.in"
                      style={{ padding: '12px', border: '1px solid var(--border-medium)', backgroundColor: 'var(--color-antique-parchment)' }}
                    />
                    {errors.email && <span role="alert" style={{ color: 'var(--color-primary-crimson)', fontWeight: 400 }}>{errors.email}</span>}
                  </label>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '16px' }}>
                  <label style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontFamily: 'var(--font-sans)', fontSize: '0.8125rem', color: 'var(--color-ink-dark)', fontWeight: 600 }}>
                    <span>ACADEMIC YEAR &amp; BRANCH *</span>
                    <select
                      required
                      name="branchYear"
                      value={formData.branchYear}
                      onChange={handleChange}
                      style={{ padding: '12px', border: '1px solid var(--border-medium)', backgroundColor: 'var(--color-antique-parchment)' }}
                    >
                      <option value="1st-cse">1st Year · CSE</option>
                      <option value="1st-it">1st Year · IT</option>
                      <option value="2nd-cse">2nd Year · CSE</option>
                      <option value="2nd-it">2nd Year · IT</option>
                      <option value="3rd-cse">3rd Year · CSE</option>
                      <option value="3rd-it">3rd Year · IT</option>
                      <option value="4th-cse">4th Year · CSE</option>
                      <option value="4th-it">4th Year · IT</option>
                      <option value="other">Other HBTU Department</option>
                    </select>
                  </label>
                  <label style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontFamily: 'var(--font-sans)', fontSize: '0.8125rem', color: 'var(--color-ink-dark)', fontWeight: 600 }}>
                    <span>GITHUB / PORTFOLIO URL</span>
                    <input
                      type="url"
                      name="github"
                      value={formData.github}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.github)}
                      placeholder="https://github.com/username"
                      style={{ padding: '12px', border: '1px solid var(--border-medium)', backgroundColor: 'var(--color-antique-parchment)' }}
                    />
                    {errors.github && <span role="alert" style={{ color: 'var(--color-primary-crimson)', fontWeight: 400 }}>{errors.github}</span>}
                  </label>
                </div>

                <button type="submit" className="btn-editorial btn-editorial-crimson magnetic" style={{ padding: '14px', width: '100%', marginTop: '10px' }}>
                  <span>Prepare Registration Email</span>
                  <span>↗</span>
                </button>
              </form>
            ) : (
              <div style={{ textAlign: 'center', padding: '30px', backgroundColor: 'var(--color-antique-parchment)', border: '1px solid var(--border-medium)' }} role="status">
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.6rem', color: 'var(--color-ink-dark)' }}>
                  Registration Draft Ready (Not Yet Submitted)
                </h3>
                <p style={{ fontSize: '0.9375rem', color: 'var(--color-ink-charcoal)', marginTop: '8px', lineHeight: 1.6 }}>
                  Online registration is not connected to a live server, so your details were <strong>not</strong> saved by this website. Send the prepared email to{' '}
                  <a href={`mailto:${OFFICIAL_EMAIL}`} style={{ color: 'var(--color-primary-crimson)', fontWeight: 600 }}>{OFFICIAL_EMAIL}</a>{' '}
                  to request your seat for {event.title}.
                </p>
                <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', flexWrap: 'wrap', marginTop: '20px' }}>
                  <a href={mailtoPayload.href} className="btn-editorial btn-editorial-crimson">
                    <span>Open Email Client</span>
                    <span>↗</span>
                  </a>
                  <button type="button" onClick={handleCopy} className="btn-editorial btn-editorial-outline">
                    {copied ? 'Copied Details ✓' : 'Copy Registration Details'}
                  </button>
                  <button type="button" onClick={() => setDraftReady(false)} className="btn-editorial btn-editorial-dark">
                    Edit Details
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: '36px', borderTop: '1px solid var(--border-medium)' }}>
            <div style={{ fontFamily: 'var(--font-sans)', fontSize: '0.875rem', color: 'var(--color-ink-charcoal)' }}>
              This event took place on {event.date}.
            </div>
            <Link to="/events" className="btn-editorial btn-editorial-outline" style={{ marginTop: '16px' }}>
              <span>View All Events</span>
              <span>↗</span>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

export default EventDetailPage;
