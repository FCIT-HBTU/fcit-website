import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

// Exact tip hotspot in displayed CSS pixels (22x28 rendering, 2/3 of 33x42, preserving aspect & tip accuracy)
const HOTSPOT_X = 0.27;
const HOTSPOT_Y = 0.13;

// Exact ribbon rest placement inside the 22x28 quill coordinate space
const RIBBON_REST_LEFT = 10.71;
const RIBBON_REST_TOP = 20.61;
const RIBBON_REST_W = 11.29;
const RIBBON_REST_H = 5.65;

// Compact padded canvas bounds around the ribbon so flowing motion stays subtle and unclipped
const CANVAS_LEFT = 8;
const CANVAS_TOP = 17.33;
const CANVAS_W = 19.33;
const CANVAS_H = 14;
const DRAW_ORIGIN_X = RIBBON_REST_LEFT - CANVAS_LEFT;
const DRAW_ORIGIN_Y = RIBBON_REST_TOP - CANVAS_TOP;

// Spring-chain simulation constants (10 nodes interpolated into 22 silk slices)
const CHAIN_NODES = 10;
const SLICE_COUNT = 22;

const INTERACTIVE_SELECTOR =
  'a, button, select, summary, label[for], [role="button"], [role="link"], [role="menuitem"], [data-cursor-interactive], .magnetic';

const TEXT_INPUT_SELECTOR =
  'input:not([type="button"]):not([type="submit"]):not([type="reset"]):not([type="checkbox"]):not([type="radio"]):not([type="range"]):not([type="color"]):not([type="file"]), textarea, [contenteditable="true"], [contenteditable=""]';

export function QuillCursor() {
  const [enabled, setEnabled] = useState(false);
  const trackerRef = useRef(null);
  const quillRef = useRef(null);
  const bodyImgRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;

    const mediaQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
    const syncPointerSupport = () => setEnabled(mediaQuery.matches);
    syncPointerSupport();

    mediaQuery.addEventListener('change', syncPointerSupport);
    return () => mediaQuery.removeEventListener('change', syncPointerSupport);
  }, []);

  useEffect(() => {
    if (!enabled) {
      document.documentElement.classList.remove('has-quill-cursor');
      return;
    }

    const tracker = trackerRef.current;
    const quill = quillRef.current;
    const bodyImg = bodyImgRef.current;
    const canvas = canvasRef.current;
    if (!tracker || !quill || !bodyImg || !canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.max(2, Math.min(window.devicePixelRatio || 1, 3));
    canvas.width = Math.round(CANVAS_W * dpr);
    canvas.height = Math.round(CANVAS_H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';

    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let isReducedMotion = reducedMotionQuery.matches;

    let isBodyReady = false;
    let isRibbonReady = false;
    let isVisible = false;
    let isOverText = false;
    let isTabHidden = document.hidden;

    let mouseX = -9999;
    let mouseY = -9999;
    let prevMouseX = -9999;
    let prevMouseY = -9999;
    let hasMoved = false;

    // Smoothed cursor velocity (px / sec) driving ribbon drag
    let velX = 0;
    let velY = 0;

    // Spring-damper offset chain (dx/dy relative to rest along the ribbon)
    const nodes = Array.from({ length: CHAIN_NODES }, () => ({
      ox: 0,
      oy: 0,
      vx: 0,
      vy: 0,
    }));

    let rafId = 0;
    let clickTimeout = 0;
    let lastTime = performance.now();
    const startTime = lastTime;

    // Load exact separated burgundy silk ribbon image
    const ribbonImg = new Image();
    ribbonImg.decoding = 'async';
    ribbonImg.src = `${import.meta.env.BASE_URL}assets/cursors/fcit-quill-ribbon.png`;

    const drawRibbonFrame = (nowSec) => {
      if (!isRibbonReady) return;
      ctx.clearRect(0, 0, CANVAS_W, CANVAS_H);

      const srcW = ribbonImg.naturalWidth;
      const srcH = ribbonImg.naturalHeight;
      if (!srcW || !srcH) return;

      const sliceSrcW = srcW / SLICE_COUNT;
      const sliceDstW = RIBBON_REST_W / SLICE_COUNT;

      // Helper to linearly interpolate spring offsets at normalized position u in [0..1]
      const sampleNode = (u) => {
        const f = u * (CHAIN_NODES - 1);
        const idx = Math.floor(f);
        const next = Math.min(CHAIN_NODES - 1, idx + 1);
        const frac = f - idx;
        return {
          ox: nodes[idx].ox + (nodes[next].ox - nodes[idx].ox) * frac,
          oy: nodes[idx].oy + (nodes[next].oy - nodes[idx].oy) * frac,
        };
      };

      for (let i = 0; i < SLICE_COUNT; i++) {
        const u = (i + 0.5) / SLICE_COUNT;
        const flex = Math.pow(u, 1.55); // Rigidly pinned at collar (u=0), supple at tip (u=1)

        // Subtle multi-harmonic silk breeze scaled proportionally to 33x42 quill
        const breezeY = isReducedMotion
          ? 0
          : (
              Math.sin(nowSec * 2.55 - u * 3.35) * 0.65 +
              Math.sin(nowSec * 4.35 - u * 5.8) * 0.24 +
              Math.sin(nowSec * 1.35 - u * 1.9) * 0.20
            ) * flex;

        const breezeX = isReducedMotion
          ? 0
          : (
              Math.cos(nowSec * 2.05 - u * 2.8) * 0.16 +
              Math.sin(nowSec * 3.6 - u * 4.5) * 0.08
            ) * flex;

        const spring = isReducedMotion ? { ox: 0, oy: 0 } : sampleNode(u);

        const sx = i * sliceSrcW;
        const dx = DRAW_ORIGIN_X + i * sliceDstW + spring.ox + breezeX;
        const dy = DRAW_ORIGIN_Y + spring.oy + breezeY;

        // Slight overlap (+0.35px) eliminates hairline seams between silk strips
        ctx.drawImage(
          ribbonImg,
          sx,
          0,
          sliceSrcW,
          srcH,
          dx,
          dy,
          sliceDstW + 0.35,
          RIBBON_REST_H
        );
      }
    };

    const activateIfReady = () => {
      if (isBodyReady) {
        document.documentElement.classList.add('has-quill-cursor');
      }
      if (isRibbonReady) {
        drawRibbonFrame(0);
      }
    };

    const onBodyLoad = () => {
      isBodyReady = true;
      activateIfReady();
    };

    const onBodyError = () => {
      isBodyReady = false;
      document.documentElement.classList.remove('has-quill-cursor');
      tracker.style.opacity = '0';
      tracker.style.visibility = 'hidden';
    };

    const onRibbonLoad = () => {
      isRibbonReady = true;
      activateIfReady();
      startLoop();
    };

    if (bodyImg.complete && bodyImg.naturalWidth > 0) {
      isBodyReady = true;
    }
    bodyImg.addEventListener('load', onBodyLoad);
    bodyImg.addEventListener('error', onBodyError);
    ribbonImg.addEventListener('load', onRibbonLoad);
    activateIfReady();

    const updateVisibility = () => {
      const show = isBodyReady && isVisible && !isOverText;
      tracker.style.opacity = show ? '1' : '0';
      tracker.style.visibility = show ? 'visible' : 'hidden';
    };

    const syncTargetState = (target) => {
      if (!target || typeof target.closest !== 'function') {
        isOverText = false;
        quill.classList.remove('is-interactive');
        updateVisibility();
        return;
      }

      const overText = Boolean(target.closest(TEXT_INPUT_SELECTOR));
      if (overText !== isOverText) {
        isOverText = overText;
        updateVisibility();
      }

      const interactive = !overText && Boolean(target.closest(INTERACTIVE_SELECTOR));
      quill.classList.toggle('is-interactive', interactive);
    };

    const stepPhysics = (dt) => {
      // Exponentially decay velocity back toward 0 when cursor stops
      const velDecay = Math.exp(-9.5 * dt);
      velX *= velDecay;
      velY *= velDecay;

      // Normalized inertial drag opposite to cursor movement (scaled to 33x42 quill)
      const dragTargetX = Math.max(-3.0, Math.min(2.7, -velX * 0.0030));
      const dragTargetY = Math.max(-2.8, Math.min(2.8, -velY * 0.0029));

      // Root stays pinned solidly at the collar rings
      nodes[0].ox = 0;
      nodes[0].oy = 0;
      nodes[0].vx = 0;
      nodes[0].vy = 0;

      // Propagate spring-damper motion progressively from collar to free tip
      for (let i = 1; i < CHAIN_NODES; i++) {
        const u = i / (CHAIN_NODES - 1);
        const flex = Math.pow(u, 1.35);
        const prev = nodes[i - 1];
        const cur = nodes[i];

        // Target blends previous node's delayed offset + local inertial pull
        const targetX = prev.ox * 0.78 + dragTargetX * flex * 0.42;
        const targetY = prev.oy * 0.80 + dragTargetY * flex * 0.48;

        const stiffness = 135 - u * 45; // Suppler toward the tip
        const damping = 12.5 - u * 2.2;

        const ax = (targetX - cur.ox) * stiffness - cur.vx * damping;
        const ay = (targetY - cur.oy) * stiffness - cur.vy * damping;

        cur.vx += ax * dt;
        cur.vy += ay * dt;
        cur.ox += cur.vx * dt;
        cur.oy += cur.vy * dt;
      }
    };

    const tick = (now) => {
      rafId = 0;
      if (isTabHidden || !isVisible || isOverText) return;

      const dt = Math.min(0.032, Math.max(0.001, (now - lastTime) * 0.001));
      lastTime = now;

      // Update quill position with 1:1 immediate precision (exact tip hotspot)
      if (hasMoved) {
        tracker.style.transform = `translate3d(${mouseX - HOTSPOT_X}px, ${mouseY - HOTSPOT_Y}px, 0)`;
      }

      if (!isReducedMotion) {
        stepPhysics(dt);
        drawRibbonFrame((now - startTime) * 0.001);
        rafId = requestAnimationFrame(tick);
      } else {
        drawRibbonFrame(0);
      }
    };

    const startLoop = () => {
      if (rafId || isTabHidden || !isVisible || isOverText) return;
      if (isReducedMotion) {
        if (hasMoved) {
          tracker.style.transform = `translate3d(${mouseX - HOTSPOT_X}px, ${mouseY - HOTSPOT_Y}px, 0)`;
        }
        drawRibbonFrame(0);
        return;
      }
      lastTime = performance.now();
      rafId = requestAnimationFrame(tick);
    };

    const onPointerMove = (e) => {
      if (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;

      const x = e.clientX;
      const y = e.clientY;
      if (hasMoved) {
        const dx = x - prevMouseX;
        const dy = y - prevMouseY;
        // Blend into velocity estimate (px/sec approximation at ~60fps)
        velX = velX * 0.55 + dx * 60 * 0.45;
        velY = velY * 0.55 + dy * 60 * 0.45;
      } else {
        hasMoved = true;
      }
      prevMouseX = x;
      prevMouseY = y;
      mouseX = x;
      mouseY = y;
      isVisible = true;

      // Apply immediate transform for zero-latency pointer tracking
      tracker.style.transform = `translate3d(${mouseX - HOTSPOT_X}px, ${mouseY - HOTSPOT_Y}px, 0)`;

      syncTargetState(e.target);
      updateVisibility();
      startLoop();
    };

    const onPointerOver = (e) => {
      if (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
      syncTargetState(e.target);
    };

    const onPointerDown = (e) => {
      if (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
      mouseX = e.clientX;
      mouseY = e.clientY;
      isVisible = true;
      tracker.style.transform = `translate3d(${mouseX - HOTSPOT_X}px, ${mouseY - HOTSPOT_Y}px, 0)`;
      quill.classList.add('is-clicking');
      // Subtle flick impulse on click
      velY -= 140;
      velX += 70;
      startLoop();
      if (clickTimeout) clearTimeout(clickTimeout);
      clickTimeout = window.setTimeout(() => {
        quill.classList.remove('is-clicking');
      }, 140);
    };

    const onPointerUp = () => {
      quill.classList.remove('is-clicking');
    };

    const onPointerEnter = (e) => {
      isVisible = true;
      if (typeof e.clientX === 'number' && typeof e.clientY === 'number') {
        mouseX = e.clientX;
        mouseY = e.clientY;
        prevMouseX = e.clientX;
        prevMouseY = e.clientY;
        hasMoved = true;
        tracker.style.transform = `translate3d(${mouseX - HOTSPOT_X}px, ${mouseY - HOTSPOT_Y}px, 0)`;
      }
      updateVisibility();
      startLoop();
    };

    const onPointerLeave = () => {
      isVisible = false;
      quill.classList.remove('is-interactive', 'is-clicking');
      updateVisibility();
    };

    const onVisibilityChange = () => {
      isTabHidden = document.hidden;
      if (!isTabHidden) {
        startLoop();
      } else if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const onMotionChange = (e) => {
      isReducedMotion = e.matches;
      if (isReducedMotion) {
        if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
        drawRibbonFrame(0);
      } else {
        startLoop();
      }
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true, capture: true });
    window.addEventListener('pointerover', onPointerOver, { passive: true, capture: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true, capture: true });
    window.addEventListener('pointerup', onPointerUp, { passive: true, capture: true });
    window.addEventListener('pointercancel', onPointerUp, { passive: true, capture: true });
    document.addEventListener('mouseenter', onPointerEnter, { passive: true });
    document.addEventListener('mouseleave', onPointerLeave, { passive: true });
    window.addEventListener('blur', onPointerLeave, { passive: true });
    document.addEventListener('visibilitychange', onVisibilityChange);
    reducedMotionQuery.addEventListener('change', onMotionChange);

    return () => {
      document.documentElement.classList.remove('has-quill-cursor');
      bodyImg.removeEventListener('load', onBodyLoad);
      bodyImg.removeEventListener('error', onBodyError);
      ribbonImg.removeEventListener('load', onRibbonLoad);
      window.removeEventListener('pointermove', onPointerMove, { capture: true });
      window.removeEventListener('pointerover', onPointerOver, { capture: true });
      window.removeEventListener('pointerdown', onPointerDown, { capture: true });
      window.removeEventListener('pointerup', onPointerUp, { capture: true });
      window.removeEventListener('pointercancel', onPointerUp, { capture: true });
      document.removeEventListener('mouseenter', onPointerEnter);
      document.removeEventListener('mouseleave', onPointerLeave);
      window.removeEventListener('blur', onPointerLeave);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      reducedMotionQuery.removeEventListener('change', onMotionChange);
      if (rafId) cancelAnimationFrame(rafId);
      if (clickTimeout) clearTimeout(clickTimeout);
    };
  }, [enabled]);

  if (!enabled || typeof document === 'undefined' || !document.body) return null;

  const bodySrc = `${import.meta.env.BASE_URL}assets/cursors/fcit-quill-body.png`;

  return createPortal(
    <div
      ref={trackerRef}
      className="quill-cursor-tracker"
      aria-hidden="true"
      style={{
        opacity: 0,
        visibility: 'hidden',
        transform: 'translate3d(-9999px, -9999px, 0)',
      }}
    >
      <div ref={quillRef} className="quill-cursor-visual">
        <canvas
          ref={canvasRef}
          className="quill-cursor-ribbon-canvas"
          style={{
            left: `${CANVAS_LEFT}px`,
            top: `${CANVAS_TOP}px`,
            width: `${CANVAS_W}px`,
            height: `${CANVAS_H}px`,
          }}
        />
        <img
          ref={bodyImgRef}
          src={bodySrc}
          alt=""
          width="22"
          height="28"
          draggable={false}
          className="quill-cursor-img"
        />
      </div>
    </div>,
    document.body
  );
}

export default QuillCursor;
