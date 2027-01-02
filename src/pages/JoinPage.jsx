import React, { useState } from 'react';
import Breadcrumbs from '../components/Breadcrumbs';
import SectionLabel from '../components/SectionLabel';
import Stamp from '../textures/Stamp';
import PrintRegistrationMarks from '../textures/PrintRegistrationMarks';
import HalftonePattern from '../textures/HalftonePattern';

const OFFICIAL_EMAIL = 'fcit@hbtu.ac.in';
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function JoinPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    rollNo: '',
    branchYear: '1st-cse',
    domain: 'software-web',
    github: '',
    statement: '',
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
      nextErrors.email = 'Please enter a valid HBTU or personal email address.';
    }
    if (formData.rollNo.trim().length < 3) {
      nextErrors.rollNo = 'Please enter your HBTU roll number.';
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
    if (formData.statement.trim().length < 15) {
      nextErrors.statement = 'Please write a short statement of intent (at least 15 characters).';
    }
    return nextErrors;
  };

  const buildMailtoHref = () => {
    const domainLabel = formData.domain.replace(/-/g, ' ').toUpperCase();
    const subject = `[FCIT Membership Petition] ${formData.name.trim()} (${formData.rollNo.trim()})`;
    const body = [
      `Applicant Name: ${formData.name.trim()}`,
      `Email: ${formData.email.trim()}`,
      `Roll Number: ${formData.rollNo.trim()}`,
      `Academic Cohort & Branch: ${formData.branchYear.toUpperCase()}`,
      `Primary Domain Circle: ${domainLabel}`,
      `GitHub / Portfolio: ${formData.github.trim() || 'Not provided'}`,
      '',
      'Statement of Intent:',
      formData.statement.trim(),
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
    try {
      await navigator.clipboard.writeText(`To: ${OFFICIAL_EMAIL}\nSubject: ${subject}\n\n${body}`);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const mailtoPayload = draftReady ? buildMailtoHref() : null;

  return (
    <div className="join-page paper-grain" style={{ backgroundColor: 'var(--color-antique-parchment)', minHeight: '100vh' }}>
      <div className="section-shell" style={{ paddingTop: '32px', paddingBottom: 'clamp(56px, 8vw, 96px)' }}>
        <Breadcrumbs items={[{ label: 'APPLY FOR MEMBERSHIP' }]} />

        {/* Masthead Header */}
        <div style={{ marginBottom: 'clamp(40px, 6vw, 64px)' }}>
          <PrintRegistrationMarks folio="ENROLLMENT-COHORT / HBTU-KANPUR" />
          <SectionLabel number="11">MEMBERSHIP PETITION</SectionLabel>

          <h1
            className="section-title-editorial"
            style={{ fontSize: 'clamp(2.6rem, 5.5vw, 5rem)', lineHeight: 1.05, maxWidth: '1000px', marginBottom: '20px' }}
          >
            Become a part of the <em>fraternity.</em>
          </h1>

          <p className="section-lead-editorial" style={{ maxWidth: '820px' }}>
            We look for students driven by relentless curiosity, intellectual honesty, and the hunger to turn ideas into functional, deployed software. Membership is open to all students enrolled at Harcourt Butler Technical University.
          </p>
        </div>

        {/* Admission Values / What We Expect */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '24px',
            marginBottom: '48px',
          }}
        >
          <div style={{ backgroundColor: 'var(--color-warm-ivory)', border: '1px solid var(--border-medium)', padding: '24px' }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6875rem', color: 'var(--color-crimson-red)', fontWeight: 600 }}>01. CURIOSITY</span>
            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.3rem', margin: '8px 0', color: 'var(--color-carbon-black)' }}>Ask the hard questions.</h3>
            <p style={{ fontSize: '0.875rem', lineHeight: 1.6, color: 'var(--color-charcoal)' }}>We value candidates who strive to understand how systems operate under the hood, rather than just copying boilerplates.</p>
          </div>

          <div style={{ backgroundColor: 'var(--color-warm-ivory)', border: '1px solid var(--border-medium)', padding: '24px' }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6875rem', color: 'var(--color-crimson-red)', fontWeight: 600 }}>02. COMMITMENT</span>
            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.3rem', margin: '8px 0', color: 'var(--color-carbon-black)' }}>Consistent lab presence.</h3>
            <p style={{ fontSize: '0.875rem', lineHeight: 1.6, color: 'var(--color-charcoal)' }}>Members attend weekly working group circles, contribute to sprint codebases, and participate in peer reviews.</p>
          </div>

          <div style={{ backgroundColor: 'var(--color-warm-ivory)', border: '1px solid var(--border-medium)', padding: '24px' }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6875rem', color: 'var(--color-crimson-red)', fontWeight: 600 }}>03. COMMUNITY</span>
            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.3rem', margin: '8px 0', color: 'var(--color-carbon-black)' }}>Teach what you learn.</h3>
            <p style={{ fontSize: '0.875rem', lineHeight: 1.6, color: 'var(--color-charcoal)' }}>No elitism or hoarding of knowledge. Every senior is expected to guide incoming juniors through their first roadblocks.</p>
          </div>
        </div>

        {/* Application Form or Draft Summary */}
        <div
          className="editorial-card paper-grain"
          style={{
            backgroundColor: 'var(--color-warm-ivory)',
            border: '2px solid var(--border-medium)',
            padding: 'clamp(28px, 5vw, 64px)',
            maxWidth: '880px',
            margin: '0 auto',
            position: 'relative',
          }}
        >
          <HalftonePattern type="corner" position="br" color="crimson" />

          {!draftReady ? (
            <>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px', borderBottom: '1px solid var(--border-medium)', paddingBottom: '16px', marginBottom: '20px' }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--color-crimson-red)', letterSpacing: '0.14em', fontWeight: 600 }}>
                  OFFICIAL PETITION FOR ADMISSION · EMAIL DISPATCH
                </span>
                <Stamp text="FCIT ENROLLMENT" subtext="HBTU KANPUR" variant="crimson" rotate="-2deg" />
              </div>

              <p style={{ fontSize: '0.875rem', color: 'var(--color-ink-charcoal)', marginBottom: '28px', lineHeight: 1.6 }}>
                This static site does not store applications on a server. Submitting validates your petition and prepares an email addressed to{' '}
                <a href={`mailto:${OFFICIAL_EMAIL}`} style={{ color: 'var(--color-primary-crimson)', fontWeight: 600 }}>{OFFICIAL_EMAIL}</a>{' '}
                for review by the FCIT Council.
              </p>

              <form onSubmit={handleSubmit} noValidate style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                {/* Personal Information */}
                <div>
                  <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.4rem', fontWeight: 500, color: 'var(--color-carbon-black)', marginBottom: '14px' }}>
                    1. Applicant Identification
                  </h3>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '22px' }}>
                    <div className="editorial-form-group">
                      <input
                        required
                        type="text"
                        name="name"
                        id="join-name"
                        className="editorial-input"
                        value={formData.name}
                        onChange={handleChange}
                        aria-invalid={Boolean(errors.name)}
                        placeholder=" "
                      />
                      <label htmlFor="join-name" className="editorial-floating-label">FULL NAME *</label>
                      <span className="editorial-input-underline" aria-hidden="true" />
                      {errors.name && <p role="alert" style={{ color: 'var(--color-primary-crimson)', fontSize: '0.8125rem', marginTop: '6px' }}>{errors.name}</p>}
                    </div>

                    <div className="editorial-form-group">
                      <input
                        required
                        type="email"
                        name="email"
                        id="join-email"
                        className="editorial-input"
                        value={formData.email}
                        onChange={handleChange}
                        aria-invalid={Boolean(errors.email)}
                        placeholder=" "
                      />
                      <label htmlFor="join-email" className="editorial-floating-label">HBTU EMAIL *</label>
                      <span className="editorial-input-underline" aria-hidden="true" />
                      {errors.email && <p role="alert" style={{ color: 'var(--color-primary-crimson)', fontSize: '0.8125rem', marginTop: '6px' }}>{errors.email}</p>}
                    </div>

                    <div className="editorial-form-group">
                      <input
                        required
                        type="text"
                        name="rollNo"
                        id="join-roll"
                        className="editorial-input"
                        value={formData.rollNo}
                        onChange={handleChange}
                        aria-invalid={Boolean(errors.rollNo)}
                        placeholder=" "
                      />
                      <label htmlFor="join-roll" className="editorial-floating-label">ROLL NUMBER *</label>
                      <span className="editorial-input-underline" aria-hidden="true" />
                      {errors.rollNo && <p role="alert" style={{ color: 'var(--color-primary-crimson)', fontSize: '0.8125rem', marginTop: '6px' }}>{errors.rollNo}</p>}
                    </div>

                    <div className="editorial-form-group">
                      <label htmlFor="join-branch" style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--color-navy-muted)', marginBottom: '8px' }}>
                        ACADEMIC COHORT &amp; BRANCH *
                      </label>
                      <select
                        id="join-branch"
                        name="branchYear"
                        value={formData.branchYear}
                        onChange={handleChange}
                        style={{ width: '100%', padding: '10px 0', border: 'none', borderBottom: '1px solid var(--border-medium)', backgroundColor: 'transparent', color: 'var(--color-dark-navy)' }}
                      >
                        <option value="1st-cse">1st Year · B.Tech CSE</option>
                        <option value="1st-it">1st Year · B.Tech IT</option>
                        <option value="2nd-cse">2nd Year · B.Tech CSE</option>
                        <option value="2nd-it">2nd Year · B.Tech IT</option>
                        <option value="3rd-cse">3rd Year · B.Tech CSE</option>
                        <option value="3rd-it">3rd Year · B.Tech IT</option>
                        <option value="4th-cse">4th Year · B.Tech CSE</option>
                        <option value="4th-it">4th Year · B.Tech IT</option>
                        <option value="mca">MCA · Computer Applications</option>
                        <option value="other">Other Engineering Department</option>
                      </select>
                      <span className="editorial-input-underline" aria-hidden="true" />
                    </div>
                  </div>
                </div>

                {/* Technical Interest & Domain */}
                <div style={{ borderTop: '1px solid var(--border-light)', paddingTop: '20px' }}>
                  <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.4rem', fontWeight: 500, color: 'var(--color-carbon-black)', marginBottom: '14px' }}>
                    2. Primary Technical Focus
                  </h3>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '22px' }}>
                    <div className="editorial-form-group">
                      <label htmlFor="join-domain" style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--color-navy-muted)', marginBottom: '8px' }}>
                        PRIMARY DOMAIN CIRCLE *
                      </label>
                      <select
                        id="join-domain"
                        name="domain"
                        value={formData.domain}
                        onChange={handleChange}
                        style={{ width: '100%', padding: '10px 0', border: 'none', borderBottom: '1px solid var(--border-medium)', backgroundColor: 'transparent', color: 'var(--color-dark-navy)' }}
                      >
                        <option value="software-web">Software &amp; Web Systems</option>
                        <option value="ai-ml">Artificial Intelligence &amp; ML</option>
                        <option value="open-source">Open Source &amp; Tooling</option>
                        <option value="algorithms-cp">Competitive Programming &amp; Algorithms</option>
                        <option value="research-papers">Computing Research &amp; Scholarly Papers</option>
                        <option value="hackathons">Hackathons &amp; Rapid Prototyping</option>
                        <option value="workshops">Technical Workshops &amp; Linux Labs</option>
                        <option value="design-editorial">Creative Tech &amp; Editorial Design</option>
                      </select>
                      <span className="editorial-input-underline" aria-hidden="true" />
                    </div>

                    <div className="editorial-form-group">
                      <input
                        type="url"
                        name="github"
                        id="join-github"
                        className="editorial-input"
                        value={formData.github}
                        onChange={handleChange}
                        aria-invalid={Boolean(errors.github)}
                        placeholder=" "
                      />
                      <label htmlFor="join-github" className="editorial-floating-label">GITHUB / PORTFOLIO URL</label>
                      <span className="editorial-input-underline" aria-hidden="true" />
                      {errors.github && <p role="alert" style={{ color: 'var(--color-primary-crimson)', fontSize: '0.8125rem', marginTop: '6px' }}>{errors.github}</p>}
                    </div>
                  </div>
                </div>

                {/* Statement of Intent */}
                <div style={{ borderTop: '1px solid var(--border-light)', paddingTop: '20px' }}>
                  <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.4rem', fontWeight: 500, color: 'var(--color-carbon-black)', marginBottom: '14px' }}>
                    3. Statement of Intent
                  </h3>
                  <div className="editorial-form-group">
                    <textarea
                      required
                      name="statement"
                      id="join-statement"
                      className="editorial-textarea"
                      value={formData.statement}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.statement)}
                      rows="4"
                      placeholder=" "
                      style={{ resize: 'vertical' }}
                    />
                    <label htmlFor="join-statement" className="editorial-floating-label">
                      WHY DO YOU WISH TO JOIN FCIT, AND WHAT PROJECT DO YOU HOPE TO BUILD? *
                    </label>
                    <span className="editorial-input-underline" aria-hidden="true" />
                    {errors.statement && <p role="alert" style={{ color: 'var(--color-primary-crimson)', fontSize: '0.8125rem', marginTop: '6px' }}>{errors.statement}</p>}
                  </div>
                </div>

                <button
                  type="submit"
                  className="btn-editorial btn-editorial-crimson magnetic"
                  style={{ padding: '16px', width: '100%', fontSize: '0.875rem', marginTop: '10px' }}
                >
                  <span>Prepare Membership Email</span>
                  <span>↗</span>
                </button>
              </form>
            </>
          ) : (
            /* Honest Petition Draft View (No Fake Receipt) */
            <div style={{ textAlign: 'center', padding: '20px 0' }} role="status">
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8125rem', color: 'var(--color-crimson-red)', letterSpacing: '0.14em', fontWeight: 600 }}>
                PETITION DRAFT PREPARED · NOT YET SUBMITTED
              </div>

              <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '2.3rem', fontWeight: 500, color: 'var(--color-carbon-black)', margin: '10px 0 16px' }}>
                Send Petition for {formData.name}
              </h2>

              <p style={{ fontSize: '1rem', lineHeight: 1.7, color: 'var(--color-charcoal)', maxWidth: '640px', margin: '0 auto 28px' }}>
                This website has no backend database, so your application has <strong>not</strong> been stored or submitted automatically. Send the prepared email to{' '}
                <a href={`mailto:${OFFICIAL_EMAIL}`} style={{ color: 'var(--color-primary-crimson)', fontWeight: 600 }}>{OFFICIAL_EMAIL}</a>{' '}
                to submit your petition for the <strong>{formData.domain.replace(/-/g, ' ').toUpperCase()}</strong> circle.
              </p>

              {/* Printable Summary Card */}
              <div
                style={{
                  border: '2px solid var(--color-heritage-gold)',
                  backgroundColor: 'var(--color-antique-parchment)',
                  padding: '24px',
                  maxWidth: '560px',
                  margin: '0 auto 28px',
                  textAlign: 'left',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-light)', paddingBottom: '10px', marginBottom: '14px' }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6875rem', color: 'var(--color-graphite)' }}>
                    FCIT PETITION SUMMARY
                  </span>
                  <Stamp text="DRAFT · EMAIL TO SUBMIT" subtext="LAB 204" variant="gold" rotate="0deg" />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '12px', fontFamily: 'var(--font-mono)', fontSize: '0.75rem' }}>
                  <div>
                    <span style={{ color: 'var(--color-graphite)' }}>CANDIDATE:</span><br />
                    <strong style={{ color: 'var(--color-carbon-black)' }}>{formData.name}</strong>
                  </div>
                  <div>
                    <span style={{ color: 'var(--color-graphite)' }}>ROLL NO:</span><br />
                    <strong style={{ color: 'var(--color-carbon-black)' }}>{formData.rollNo}</strong>
                  </div>
                  <div>
                    <span style={{ color: 'var(--color-graphite)' }}>COHORT:</span><br />
                    <strong style={{ color: 'var(--color-carbon-black)' }}>{formData.branchYear.toUpperCase()}</strong>
                  </div>
                  <div>
                    <span style={{ color: 'var(--color-graphite)' }}>EMAIL:</span><br />
                    <strong style={{ color: 'var(--color-crimson-red)' }}>{formData.email}</strong>
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', flexWrap: 'wrap' }}>
                <a href={mailtoPayload.href} className="btn-editorial btn-editorial-crimson">
                  <span>Open Email Client</span>
                  <span>↗</span>
                </a>
                <button type="button" onClick={handleCopy} className="btn-editorial btn-editorial-outline">
                  {copied ? 'Copied Petition Text ✓' : 'Copy Petition Text'}
                </button>
                <button type="button" onClick={() => setDraftReady(false)} className="btn-editorial btn-editorial-outline">
                  Edit Application
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="btn-editorial btn-editorial-dark"
                >
                  Print Summary ⎙
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default JoinPage;
