import React from 'react';

export default function DevsGuildOverlay({ overlayClass, isStage }) {
  return (
        <div className={overlayClass} aria-hidden="true">
          {isStage ? (
            /* DEDICATED WORKING GUILDS STAGE (viewBox 0 0 834 469) */
            <svg viewBox="0 0 834 469" className="guild-artwork-overlay-svg" preserveAspectRatio="none">
              <defs>
                <radialGradient id="devsPortalGlowStage" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#D6AD54" stopOpacity="0.6" />
                  <stop offset="65%" stopColor="#D6AD54" stopOpacity="0.18" />
                  <stop offset="100%" stopColor="#D6AD54" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="devsRailGradStage" x1="0%" y1="100%" x2="70%" y2="0%">
                  <stop offset="0%" stopColor="#D6AD54" stopOpacity="0.85" />
                  <stop offset="50%" stopColor="#FFF8E8" stopOpacity="0.95" />
                  <stop offset="100%" stopColor="#D6AD54" stopOpacity="0.65" />
                </linearGradient>
                <linearGradient id="devsBridgeBeamGradStage" x1="0%" y1="100%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#D6AD54" stopOpacity="0" />
                  <stop offset="50%" stopColor="#FFF8E8" stopOpacity="0.95" />
                  <stop offset="100%" stopColor="#D6AD54" stopOpacity="0" />
                </linearGradient>
              </defs>

              {/* 1. S-Curved Golden Pathway Rails flowing towards the Gateway */}
              <path
                d="M 75 469 C 180 435, 305 365, 425 295 C 468 260, 488 230, 498 188"
                fill="none"
                stroke="url(#devsRailGradStage)"
                strokeWidth="2.2"
                strokeDasharray="18 22"
                className="devs-highway-stream stream-left"
              />
              <path
                d="M 112 469 C 218 435, 338 365, 452 295 C 490 260, 508 230, 518 188"
                fill="none"
                stroke="url(#devsRailGradStage)"
                strokeWidth="2.2"
                strokeDasharray="18 22"
                className="devs-highway-stream stream-right"
              />

              {/* High-intensity traveling light pulse along the bridge center */}
              <path
                d="M 94 469 C 199 435, 322 365, 438 295 C 479 260, 498 230, 508 188"
                fill="none"
                stroke="url(#devsBridgeBeamGradStage)"
                strokeWidth="3.4"
                strokeDasharray="45 320"
                className="devs-bridge-pulse"
              />

              {/* Continuous Golden Photons Travelling towards Portal */}
              <circle r="4.2" fill="#D6AD54" className="devs-travel-photon photon-1" />
              <circle r="3.2" fill="#FFF8E8" className="devs-travel-photon photon-2" />

              {/* 2. Gateway Arch Illumination & Radiant Portal Chamber */}
              <ellipse cx="514" cy="172" rx="48" ry="52" fill="url(#devsPortalGlowStage)" className="devs-portal-ambient" />
              <path
                d="M 466 182 A 48 54 0 0 1 562 182"
                fill="none"
                stroke="#D6AD54"
                strokeWidth="2.4"
                className="devs-arch-contour"
              />

              {/* 3. Floating 3D Cloud Icon Accent over Right Bastion Terrace */}
              <g className="devs-cloud-group">
                <path
                  d="M 668 112 Q 668 96 684 96 Q 692 88 705 92 Q 718 89 722 101 Q 732 104 732 113 Q 732 122 720 122 L 680 122 Q 668 122 668 112 Z"
                  fill="none"
                  stroke="#D6AD54"
                  strokeWidth="1.6"
                  className="devs-cloud-frame"
                />
                <line x1="700" y1="117" x2="700" y2="103" stroke="#D6AD54" strokeWidth="1.6" className="devs-cloud-arrow" />
                <polyline points="696,107 700,102 704,107" fill="none" stroke="#D6AD54" strokeWidth="1.6" className="devs-cloud-arrow" />
              </g>

              {/* 4. Small Code Symbols Appearing and Disappearing in Architectural Space */}
              <g className="devs-code-symbols">
                <text x="350" y="240" className="devs-code-glyph glyph-1">&lt;/&gt;</text>
                <text x="635" y="165" className="devs-code-glyph glyph-2">&#123; &#125;</text>
                <text x="445" y="340" className="devs-code-glyph glyph-3">01</text>
                <text x="605" y="295" className="devs-code-glyph glyph-4">&lambda;</text>
                <text x="270" y="390" className="devs-code-glyph glyph-5">//</text>
              </g>

              {/* 5. Subtle Flowing Burgundy Ribbon Shimmer */}
              <path
                d="M 310 90 C 210 210, 150 330, 130 460"
                fill="none"
                stroke="rgba(141, 16, 34, 0.5)"
                strokeWidth="3.2"
                strokeDasharray="30 55"
                className="devs-ribbon-shimmer"
              />

              {/* 6. Architectural Edge Shimmer along Upper Entablature */}
              <line x1="450" y1="102" x2="578" y2="102" stroke="#FFF8E8" strokeWidth="1.5" strokeDasharray="24 48" className="devs-entablature-shimmer" />

              {/* Server Rack LED Status Blips on Right Terrace */}
              <circle cx="675" cy="255" r="2.2" fill="#D6AD54" className="devs-server-led led-a" />
              <circle cx="695" cy="255" r="2.2" fill="#D6AD54" className="devs-server-led led-b" />
              <circle cx="715" cy="255" r="2.2" fill="#D6AD54" className="devs-server-led led-c" />
            </svg>
          ) : (
            /* HOMEPAGE COMPACT PORTRAIT CARD (viewBox 0 0 400 500) */
            <svg viewBox="0 0 400 500" className="guild-artwork-overlay-svg" preserveAspectRatio="none">
              <defs>
                <radialGradient id="devsPortalGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#D6AD54" stopOpacity="0.55" />
                  <stop offset="70%" stopColor="#D6AD54" stopOpacity="0.16" />
                  <stop offset="100%" stopColor="#D6AD54" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="devsRailGrad" x1="0%" y1="100%" x2="70%" y2="0%">
                  <stop offset="0%" stopColor="#D6AD54" stopOpacity="0.85" />
                  <stop offset="50%" stopColor="#FFF8E8" stopOpacity="0.95" />
                  <stop offset="100%" stopColor="#D6AD54" stopOpacity="0.6" />
                </linearGradient>
                <linearGradient id="devsBridgeBeamGrad" x1="0%" y1="100%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#D6AD54" stopOpacity="0" />
                  <stop offset="50%" stopColor="#FFF8E8" stopOpacity="0.95" />
                  <stop offset="100%" stopColor="#D6AD54" stopOpacity="0" />
                </linearGradient>
              </defs>

              {/* 1. S-Curved Golden Pathway Rails flowing towards the Gateway */}
              <path
                d="M 35 490 C 85 430, 150 350, 210 270 C 224 250, 233 225, 238 185"
                fill="none"
                stroke="url(#devsRailGrad)"
                strokeWidth="1.6"
                strokeDasharray="14 18"
                className="devs-highway-stream stream-left"
              />
              <path
                d="M 58 490 C 108 430, 172 350, 230 270 C 242 250, 248 225, 252 185"
                fill="none"
                stroke="url(#devsRailGrad)"
                strokeWidth="1.6"
                strokeDasharray="14 18"
                className="devs-highway-stream stream-right"
              />

              {/* Traveling light pulse along the bridge center */}
              <path
                d="M 46 490 C 96 430, 161 350, 220 270 C 233 250, 240 225, 245 185"
                fill="none"
                stroke="url(#devsBridgeBeamGrad)"
                strokeWidth="2.6"
                strokeDasharray="35 240"
                className="devs-bridge-pulse"
              />

              {/* Continuous Golden Photons Travelling towards Portal */}
              <circle r="3.2" fill="#D6AD54" className="devs-travel-photon photon-1" />
              <circle r="2.4" fill="#FFF8E8" className="devs-travel-photon photon-2" />

              {/* 2. Gateway Arch Illumination & Radiant Portal Chamber */}
              <ellipse cx="245" cy="182" rx="28" ry="30" fill="url(#devsPortalGlow)" className="devs-portal-ambient" />
              <path
                d="M 218 192 A 28 32 0 0 1 272 192"
                fill="none"
                stroke="#D6AD54"
                strokeWidth="1.8"
                className="devs-arch-contour"
              />

              {/* 3. Floating 3D Cloud Icon Accent over Right Bastion Terrace */}
              <g className="devs-cloud-group">
                <path
                  d="M 306 118 Q 306 108 316 108 Q 321 102 329 105 Q 337 103 339 111 Q 345 113 345 119 Q 345 125 337 125 L 314 125 Q 306 125 306 118 Z"
                  fill="none"
                  stroke="#D6AD54"
                  strokeWidth="1.3"
                  className="devs-cloud-frame"
                />
                <line x1="325" y1="122" x2="325" y2="113" stroke="#D6AD54" strokeWidth="1.4" className="devs-cloud-arrow" />
                <polyline points="322,116 325,112 328,116" fill="none" stroke="#D6AD54" strokeWidth="1.4" className="devs-cloud-arrow" />
              </g>

              {/* 4. Small Code Symbols Appearing and Disappearing in Architectural Space */}
              <g className="devs-code-symbols">
                <text x="165" y="245" className="devs-code-glyph glyph-1">&lt;/&gt;</text>
                <text x="295" y="150" className="devs-code-glyph glyph-2">&#123; &#125;</text>
                <text x="210" y="325" className="devs-code-glyph glyph-3">01</text>
                <text x="275" y="275" className="devs-code-glyph glyph-4">&lambda;</text>
                <text x="115" y="385" className="devs-code-glyph glyph-5">//</text>
              </g>

              {/* 5. Subtle Flowing Burgundy Ribbon Shimmer */}
              <path
                d="M 142 95 C 100 180, 80 270, 72 380"
                fill="none"
                stroke="rgba(141, 16, 34, 0.45)"
                strokeWidth="2.5"
                strokeDasharray="25 50"
                className="devs-ribbon-shimmer"
              />

              {/* 6. Architectural Edge Shimmer along Upper Entablature */}
              <line x1="210" y1="120" x2="280" y2="120" stroke="#FFF8E8" strokeWidth="1.2" strokeDasharray="18 40" className="devs-entablature-shimmer" />

              {/* Server Rack LED Status Blips on Right Terrace */}
              <circle cx="316" cy="154" r="1.5" fill="#D6AD54" className="devs-server-led led-a" />
              <circle cx="328" cy="154" r="1.5" fill="#D6AD54" className="devs-server-led led-b" />
              <circle cx="340" cy="154" r="1.5" fill="#D6AD54" className="devs-server-led led-c" />
            </svg>
          )}
        </div>
  );
}
