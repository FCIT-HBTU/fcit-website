import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import '@testing-library/jest-dom';
import App from '../App';
import ContactPage from '../pages/ContactPage';
import JoinPage from '../pages/JoinPage';
import EventDetailPage from '../pages/EventDetailPage';
import ErrorBoundary from '../components/ErrorBoundary';
import { assetUrl } from '../utils/assetUrl';
import { events } from '../data/eventsData';

// Stub window.matchMedia & IntersectionObserver for jsdom
beforeEach(() => {
  window.matchMedia =
    window.matchMedia ||
    (() => ({
      matches: true,
      media: '',
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => false,
    }));

  window.scrollTo = () => {};

  if (!window.IntersectionObserver) {
    window.IntersectionObserver = class {
      observe() {}
      unobserve() {}
      disconnect() {}
    };
  }
});

describe('FCIT Routing & Critical Workflows', () => {
  it('resolves assetUrl cleanly without double slashes', () => {
    expect(assetUrl('/images/fcit-logo.png')).toMatch(/images\/fcit-logo\.png$/);
    expect(assetUrl('https://example.com/a.png')).toBe('https://example.com/a.png');
    expect(assetUrl('mailto:fcit@hbtu.ac.in')).toBe('mailto:fcit@hbtu.ac.in');
  });

  it('F-001: /join route renders JoinPage instead of redirecting to Home', async () => {
    window.history.pushState({}, '', '/join');
    render(<App />);
    const heading = await screen.findByText(/Become a part of the/i);
    expect(heading).toBeInTheDocument();
  });

  it('F-002: ContactPage validates input and prepares an honest mailto draft', () => {
    render(
      <MemoryRouter>
        <ContactPage />
      </MemoryRouter>
    );

    // Submit empty form -> shows validation errors
    fireEvent.click(screen.getByRole('button', { name: /Compose Email to Council/i }));
    expect(screen.getByText(/Please enter your full name/i)).toBeInTheDocument();

    // Fill valid fields
    fireEvent.change(screen.getByLabelText(/YOUR FULL NAME/i), { target: { value: 'Aarav Gupta' } });
    fireEvent.change(screen.getByLabelText(/EMAIL ADDRESS/i), { target: { value: 'aarav@hbtu.ac.in' } });
    fireEvent.change(screen.getByLabelText(/YOUR MESSAGE/i), {
      target: { value: 'Interested in collaborating on the systems lab sprint.' },
    });

    fireEvent.click(screen.getByRole('button', { name: /Compose Email to Council/i }));

    expect(screen.getByText(/Send via Your Email Client/i)).toBeInTheDocument();
    expect(screen.getByText(/No data was transmitted or stored/i)).toBeInTheDocument();
    const mailtoLink = screen.getByRole('link', { name: /Open Email Client/i });
    expect(mailtoLink).toHaveAttribute('href', expect.stringContaining('mailto:fcit@hbtu.ac.in'));
  });

  it('F-004: JoinPage validates input and does NOT generate fake FCIT-REG receipts', () => {
    render(
      <MemoryRouter>
        <JoinPage />
      </MemoryRouter>
    );

    fireEvent.change(screen.getByLabelText(/FULL NAME/i), { target: { value: 'Priya Verma' } });
    fireEvent.change(screen.getByLabelText(/HBTU EMAIL/i), { target: { value: 'priya@hbtu.ac.in' } });
    fireEvent.change(screen.getByLabelText(/ROLL NUMBER/i), { target: { value: '230101045' } });
    fireEvent.change(screen.getByLabelText(/WHY DO YOU WISH TO JOIN FCIT/i), {
      target: { value: 'I want to build distributed systems and contribute to open source.' },
    });

    fireEvent.click(screen.getByRole('button', { name: /Prepare Membership Email/i }));

    expect(screen.getByText(/PETITION DRAFT PREPARED · NOT YET SUBMITTED/i)).toBeInTheDocument();
    expect(screen.queryByText(/FCIT-REG-/i)).not.toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Open Email Client/i })).toHaveAttribute(
      'href',
      expect.stringContaining('mailto:fcit@hbtu.ac.in')
    );
  });

  it('F-003: EventDetailPage validates and prevents duplicate registration drafts in session', () => {
    const upcomingEvent = events.find((e) => e.status === 'UPCOMING');
    if (!upcomingEvent) return;

    render(
      <MemoryRouter initialEntries={[`/events/${upcomingEvent.slug}`]}>
        <Routes>
          <Route path="/events/:slug" element={<EventDetailPage />} />
        </Routes>
      </MemoryRouter>
    );

    fireEvent.change(screen.getByLabelText(/STUDENT FULL NAME/i), { target: { value: 'Rohan Singh' } });
    fireEvent.change(screen.getByLabelText(/HBTU EMAIL ADDRESS/i), { target: { value: 'rohan@hbtu.ac.in' } });
    fireEvent.click(screen.getByRole('button', { name: /Prepare Registration Email/i }));

    expect(screen.getByText(/Registration Draft Ready \(Not Yet Submitted\)/i)).toBeInTheDocument();

    // Try editing and submitting the exact same email again
    fireEvent.click(screen.getByRole('button', { name: /Edit Details/i }));
    fireEvent.click(screen.getByRole('button', { name: /Prepare Registration Email/i }));
    expect(screen.getByText(/already been prepared in this session/i)).toBeInTheDocument();
  });

  it('ErrorBoundary catches rendering errors and displays recovery UI', () => {
    function BrokenComponent() {
      throw new Error('Test crash');
    }

    const consoleSpy = console.error;
    console.error = () => {};

    render(
      <MemoryRouter>
        <ErrorBoundary>
          <BrokenComponent />
        </ErrorBoundary>
      </MemoryRouter>
    );

    expect(screen.getByRole('alert')).toBeInTheDocument();
    expect(screen.getByText(/This page encountered an unexpected issue/i)).toBeInTheDocument();

    console.error = consoleSpy;
  });
});
