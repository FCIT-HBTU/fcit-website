import React from 'react';
import { Link } from 'react-router-dom';

/**
 * Application-wide React Error Boundary.
 * Catches rendering and lazy-chunk load errors and presents a recoverable
 * editorial fallback instead of an empty screen.
 */
export class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error) {
    return {
      hasError: true,
      errorMessage: error?.message || 'An unexpected rendering error occurred.',
    };
  }

  componentDidCatch(error, info) {
    if (import.meta.env.DEV) {
      console.error('[ErrorBoundary]', error, info);
    }
  }

  handleReset = () => {
    this.setState({ hasError: false, errorMessage: '' });
  };

  render() {
    if (this.state.hasError) {
      return (
        <div
          role="alert"
          style={{
            minHeight: '70vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '48px 24px',
            backgroundColor: 'var(--color-antique-parchment, #EBE7DC)',
            color: 'var(--color-ink-dark, #161514)',
          }}
        >
          <div
            style={{
              maxWidth: '640px',
              width: '100%',
              backgroundColor: 'var(--color-warm-ivory, #FFF8E8)',
              border: '2px solid var(--color-primary-crimson, #B31419)',
              padding: 'clamp(28px, 5vw, 48px)',
              textAlign: 'center',
            }}
          >
            <div
              style={{
                fontFamily: 'var(--font-mono, monospace)',
                fontSize: '0.75rem',
                letterSpacing: '0.14em',
                color: 'var(--color-primary-crimson, #B31419)',
                fontWeight: 600,
                marginBottom: '12px',
              }}
            >
              SYSTEM RECOVERY
            </div>
            <h1
              style={{
                fontFamily: 'var(--font-serif, serif)',
                fontSize: 'clamp(1.8rem, 4vw, 2.6rem)',
                fontWeight: 400,
                marginBottom: '14px',
              }}
            >
              This page encountered an unexpected issue.
            </h1>
            <p
              style={{
                fontSize: '0.95rem',
                lineHeight: 1.6,
                color: 'var(--color-ink-charcoal, #3A3835)',
                marginBottom: '24px',
              }}
            >
              {this.state.errorMessage}
            </p>
            <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="btn-editorial btn-editorial-crimson"
              >
                Reload Page
              </button>
              <Link
                to="/"
                onClick={this.handleReset}
                className="btn-editorial btn-editorial-outline"
              >
                Return Home
              </Link>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
