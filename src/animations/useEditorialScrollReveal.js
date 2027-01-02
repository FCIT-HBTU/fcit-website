import { useEffect } from 'react';
import { gsap, ScrollTrigger } from './motion';

/**
 * Fixed chrome, cursors, intro overlays, and 3D stages that must NEVER be
 * hijacked by generic scroll reveals.
 */
const EXCLUDED_ANCESTORS = [
  '.site-header',
  '.mobile-drawer',
  '.quill-cursor-tracker',
  '.welcome-intro',
  '.fcit-atmosphere',
  '.home-hero-curtain-pin',
  '.fcit-notices-section',
  '[data-gsap-owned]',
].join(', ');

const CARD_SELECTOR = [
  '.editorial-card',
  '.event-poster-card',
  '.project-card',
  '.dev-domain-card',
  '.dev-lead-card',
  '.team-member-card',
  '.guild-project-card',
  '.guild-card',
  '.home-guild-editorial-card',
  '.home-moment-card',
  '.achievement-card',
  '.pub-card',
  '.gallery-item',
  '.notice-card',
  '.announcement-card',
].join(', ');

function isExcluded(el) {
  if (!el || !(el instanceof HTMLElement)) return true;
  if (el.closest(EXCLUDED_ANCESTORS)) return true;
  if (el.dataset.scrollAnimated === 'true') return true;
  return false;
}

function isBelowFold(el, vh) {
  const rect = el.getBoundingClientRect();
  return rect.top > vh * 0.88;
}

/**
 * useEditorialScrollReveal
 * Site-wide GSAP + ScrollTrigger editorial reveal system.
 *
 * Root fixes over prior revision:
 * 1. Removed blanket `if (isHome && el.closest('section')) return false;` and
 *    over-broad homepage exclusions so homepage headings, paragraphs, cards,
 *    and images visibly animate when scrolling.
 * 2. Tuned editorial motion distances and durations so reveals are clearly
 *    perceptible (still refined and never bouncy or distracting).
 * 3. Adds `data-reveal-state="pending" | "revealed"` for verifiable runtime
 *    state transitions and calls `ScrollTrigger.refresh()` cleanly on mount
 *    and after a short layout settle tick.
 * 4. Continues respecting `prefers-reduced-motion: reduce`.
 */
export function useEditorialScrollReveal(pathname) {
  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      return undefined;
    }

    let ctx;
    let refreshTimer;

    const rafId = window.requestAnimationFrame(() => {
      const root = document.querySelector('main.site-main-content');
      if (!root) return;

      const vh = window.innerHeight || 800;

      ctx = gsap.context(() => {
        const mm = gsap.matchMedia();

        mm.add(
          {
            isDesktop: '(min-width: 768px)',
            isMobile: '(max-width: 767px)',
          },
          (context) => {
            const { isDesktop } = context.conditions;
            const headingY = isDesktop ? 32 : 18;
            const paraY = isDesktop ? 22 : 12;
            const cardY = isDesktop ? 28 : 16;

            // 1. Headings
            const headingCandidates = Array.from(
              root.querySelectorAll('h2, h3, .section-title-editorial')
            ).filter((el) => {
              if (isExcluded(el)) return false;
              if (el.closest(CARD_SELECTOR)) return false;
              return isBelowFold(el, vh);
            });

            headingCandidates.forEach((el) => {
              el.dataset.scrollAnimated = 'true';
              el.dataset.revealState = 'pending';
              gsap.fromTo(
                el,
                { autoAlpha: 0, y: headingY },
                {
                  autoAlpha: 1,
                  y: 0,
                  duration: isDesktop ? 0.78 : 0.56,
                  ease: 'power3.out',
                  clearProps: 'transform,opacity,visibility',
                  onComplete: () => {
                    el.dataset.revealState = 'revealed';
                  },
                  scrollTrigger: {
                    trigger: el,
                    start: 'top 90%',
                    once: true,
                    onEnter: () => {
                      el.dataset.revealState = 'revealing';
                    },
                  },
                }
              );
            });

            // 2. Paragraphs & editorial leads
            const paraCandidates = Array.from(
              root.querySelectorAll('p, .section-lead-editorial')
            ).filter((el) => {
              if (isExcluded(el)) return false;
              if (el.closest(CARD_SELECTOR)) return false;
              return isBelowFold(el, vh);
            });

            paraCandidates.forEach((el) => {
              el.dataset.scrollAnimated = 'true';
              el.dataset.revealState = 'pending';
              gsap.fromTo(
                el,
                { autoAlpha: 0, y: paraY },
                {
                  autoAlpha: 1,
                  y: 0,
                  duration: isDesktop ? 0.62 : 0.46,
                  ease: 'power2.out',
                  clearProps: 'transform,opacity,visibility',
                  onComplete: () => {
                    el.dataset.revealState = 'revealed';
                  },
                  scrollTrigger: {
                    trigger: el,
                    start: 'top 92%',
                    once: true,
                    onEnter: () => {
                      el.dataset.revealState = 'revealing';
                    },
                  },
                }
              );
            });

            // 3. Staggered card grids via ScrollTrigger.batch
            const cardCandidates = Array.from(root.querySelectorAll(CARD_SELECTOR)).filter(
              (el) => !isExcluded(el) && isBelowFold(el, vh)
            );

            if (cardCandidates.length > 0) {
              cardCandidates.forEach((el) => {
                el.dataset.scrollAnimated = 'true';
                el.dataset.revealState = 'pending';
              });
              gsap.set(cardCandidates, { autoAlpha: 0, y: cardY });

              ScrollTrigger.batch(cardCandidates, {
                start: 'top 90%',
                once: true,
                onEnter: (batch) => {
                  batch.forEach((el) => {
                    el.dataset.revealState = 'revealing';
                  });
                  gsap.to(batch, {
                    autoAlpha: 1,
                    y: 0,
                    duration: isDesktop ? 0.65 : 0.5,
                    ease: 'power3.out',
                    stagger: { each: isDesktop ? 0.09 : 0.05, from: 'start' },
                    clearProps: 'transform,opacity,visibility',
                    overwrite: 'auto',
                    onComplete: () => {
                      batch.forEach((el) => {
                        el.dataset.revealState = 'revealed';
                      });
                    },
                  });
                },
              });
            }

            // 4. Image reveals (vertical mask + subtle scale on desktop)
            const imgCandidates = Array.from(root.querySelectorAll('img')).filter((el) => {
              if (isExcluded(el)) return false;
              if (el.closest(CARD_SELECTOR)) return false;
              if (el.closest('canvas')) return false;
              if (el.width && el.width < 60) return false;
              return isBelowFold(el, vh);
            });

            imgCandidates.forEach((el) => {
              el.dataset.scrollAnimated = 'true';
              el.dataset.revealState = 'pending';
              if (isDesktop) {
                gsap.fromTo(
                  el,
                  { autoAlpha: 0.01, scale: 1.05, clipPath: 'inset(14% 0% 0% 0%)' },
                  {
                    autoAlpha: 1,
                    scale: 1,
                    clipPath: 'inset(0% 0% 0% 0%)',
                    duration: 0.9,
                    ease: 'power2.out',
                    clearProps: 'transform,opacity,visibility,clipPath',
                    onComplete: () => {
                      el.dataset.revealState = 'revealed';
                    },
                    scrollTrigger: {
                      trigger: el,
                      start: 'top 90%',
                      once: true,
                      onEnter: () => {
                        el.dataset.revealState = 'revealing';
                      },
                    },
                  }
                );
              } else {
                gsap.fromTo(
                  el,
                  { autoAlpha: 0, y: 14, scale: 1.02 },
                  {
                    autoAlpha: 1,
                    y: 0,
                    scale: 1,
                    duration: 0.55,
                    ease: 'power2.out',
                    clearProps: 'transform,opacity,visibility',
                    onComplete: () => {
                      el.dataset.revealState = 'revealed';
                    },
                    scrollTrigger: {
                      trigger: el,
                      start: 'top 92%',
                      once: true,
                      onEnter: () => {
                        el.dataset.revealState = 'revealing';
                      },
                    },
                  }
                );
              }
            });

            // 5. Editorial dividers / rules
            const dividerCandidates = Array.from(root.querySelectorAll('hr, .section-gold-rule')).filter(
              (el) => !isExcluded(el) && isBelowFold(el, vh)
            );

            dividerCandidates.forEach((el) => {
              el.dataset.scrollAnimated = 'true';
              el.dataset.revealState = 'pending';
              gsap.fromTo(
                el,
                { scaleX: 0, transformOrigin: 'left center' },
                {
                  scaleX: 1,
                  duration: 0.7,
                  ease: 'power2.inOut',
                  clearProps: 'transform',
                  onComplete: () => {
                    el.dataset.revealState = 'revealed';
                  },
                  scrollTrigger: {
                    trigger: el,
                    start: 'top 92%',
                    once: true,
                  },
                }
              );
            });

            // 6. Numeric stats / metrics reveal
            const statCandidates = Array.from(
              root.querySelectorAll('.metric-val, [data-stat]')
            ).filter((el) => !isExcluded(el) && isBelowFold(el, vh));

            statCandidates.forEach((el) => {
              el.dataset.scrollAnimated = 'true';
              el.dataset.revealState = 'pending';
              gsap.fromTo(
                el,
                { autoAlpha: 0, y: isDesktop ? 18 : 10 },
                {
                  autoAlpha: 1,
                  y: 0,
                  duration: 0.6,
                  ease: 'power2.out',
                  clearProps: 'transform,opacity,visibility',
                  onComplete: () => {
                    el.dataset.revealState = 'revealed';
                  },
                  scrollTrigger: {
                    trigger: el,
                    start: 'top 92%',
                    once: true,
                  },
                }
              );
            });

            ScrollTrigger.refresh();
          }
        );
      }, root);

      // Re-measure after late images / fonts settle
      refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 450);
    });

    return () => {
      window.cancelAnimationFrame(rafId);
      if (refreshTimer) window.clearTimeout(refreshTimer);
      if (ctx) ctx.revert();
      document.querySelectorAll('[data-scroll-animated="true"]').forEach((el) => {
        delete el.dataset.scrollAnimated;
        delete el.dataset.revealState;
      });
    };
  }, [pathname]);
}

export default useEditorialScrollReveal;
