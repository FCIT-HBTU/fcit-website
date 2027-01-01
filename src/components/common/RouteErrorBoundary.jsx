import React from 'react';
import { Link } from 'react-router-dom';

/**
 * RouteErrorBoundary
 *
 * Catches unexpected rendering errors inside active/lazy route views while keeping
 * RootLayout (Navbar, Footer, single-mount QuillCursor) alive and functional.
 * Does not expose internal stack traces to end users.
 */
export default class RouteErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
    this.handleRetry = this.handleRetry.bind(this);
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    if (import.meta.env.DEV) {
      // Log diagnostic details only in local development
      console.error('RouteErrorBoundary caught error:', error, info);
    }
  }

  componentDidUpdate(prevProps) {
    if (this.state.hasError && prevProps.resetKey !== this.props.resetKey) {
      this.setState({ hasError: false });
    }
  }

  handleRetry() {
    this.setState({ hasError: false });
  }

  render() {
    if (this.state.hasError) {
      return (
        <section
          role="alert"
          style={{
            minHeight: '60vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '4rem 1.5rem',
            backgroundColor: 'var(--bg-primary, #FFF8E8)',
            color: 'var(--color-ink-dark, #1A1A1A)',
            textAlign: 'center',
          }}
        >
          <div style={{ maxWidth: '520px' }}>
            <p
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.75rem',
                letterSpacing: '0.16em',
                color: 'var(--color-primary-crimson, #A31621)',
                marginBottom: '0.75rem',
              }}
            >
              DISPLAY INTERRUPTION
            </p>
            <h1
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 'clamp(1.75rem, 3vw, 2.25rem)',
                fontWeight: 500,
                marginBottom: '1rem',
              }}
            >
              This section could not be displayed.
            </h1>
            <p
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '0.95rem',
                lineHeight: 1.65,
                marginBottom: '2rem',
                opacity: 0.85,
              }}
            >
              Something unexpected interrupted this view. You can try loading it
              again or return to the homepage.
            </p>
            <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <button
                type="button"
                onClick={this.handleRetry}
                style={{
                  padding: '0.75rem 1.5rem',
                  backgroundColor: 'var(--color-primary-crimson, #A31621)',
                  color: '#FFF8E8',
                  border: '1px solid var(--color-primary-crimson, #A31621)',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.75rem',
                  letterSpacing: '0.12em',
                  cursor: 'var(--cursor-pointer, pointer)',
                }}
              >
                TRY AGAIN
              </button>
              <Link
                to="/"
                onClick={this.handleRetry}
                style={{
                  padding: '0.75rem 1.5rem',
                  backgroundColor: 'transparent',
                  color: 'inherit',
                  border: '1px solid currentColor',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.75rem',
                  letterSpacing: '0.12em',
                  textDecoration: 'none',
                }}
              >
                RETURN HOME
              </Link>
            </div>
          </div>
        </section>
      );
    }

    return this.props.children;
  }
}
