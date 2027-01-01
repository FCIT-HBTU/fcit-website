import React from 'react';

export default function FusionXOverlay({ overlayClass, isStage }) {
  return (
        <div className={overlayClass} aria-hidden="true">
          {isStage ? (
            /* DEDICATED WORKING GUILDS STAGE (viewBox 0 0 835 470) */
            <svg viewBox="0 0 835 470" className="guild-artwork-overlay-svg" preserveAspectRatio="none">
              <defs>
                <radialGradient id="fusionCoreGlowStage" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#D6AD54" stopOpacity="0.6" />
                  <stop offset="60%" stopColor="#D6AD54" stopOpacity="0.18" />
                  <stop offset="100%" stopColor="#D6AD54" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="fusionGlintStage" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#D6AD54" stopOpacity="0" />
                  <stop offset="45%" stopColor="#FFF8E8" stopOpacity="0.9" />
                  <stop offset="55%" stopColor="#FFF8E8" stopOpacity="0.9" />
                  <stop offset="100%" stopColor="#D6AD54" stopOpacity="0" />
                </linearGradient>
              </defs>

              {/* 1. Slow Rotation of Nested Orbital Rings (Center: 490, 235) */}
              <g className="fusion-ring-rotator ring-cw">
                <ellipse cx="490" cy="235" rx="155" ry="68" fill="none" stroke="rgba(214, 173, 84, 0.55)" strokeWidth="1.3" className="fusion-ring-track" />
                <circle cx="645" cy="235" r="3.8" fill="#D6AD54" className="fusion-satellite sat-1" />
              </g>
              <g className="fusion-ring-rotator ring-ccw">
                <ellipse cx="490" cy="235" rx="142" ry="58" fill="none" stroke="rgba(242, 232, 213, 0.45)" strokeWidth="1.1" className="fusion-ring-track" />
                <circle cx="348" cy="235" r="3.2" fill="#FFF8E8" className="fusion-satellite sat-2" />
              </g>
              <g className="fusion-ring-rotator ring-equatorial">
                <ellipse cx="490" cy="235" rx="165" ry="76" fill="none" stroke="rgba(214, 173, 84, 0.38)" strokeWidth="0.95" className="fusion-ring-track" />
                <circle cx="490" cy="159" r="2.8" fill="#D6AD54" className="fusion-satellite sat-3" />
              </g>

              {/* 2. Floating Central Object & Gentle Central Illumination Pulses */}
              <g className="fusion-core-float">
                <circle cx="490" cy="235" r="54" fill="url(#fusionCoreGlowStage)" className="fusion-central-aura" />
                {/* Soft Specular Reflective Glint Passing Over Central Core */}
                <line x1="450" y1="205" x2="530" y2="265" stroke="url(#fusionGlintStage)" strokeWidth="2.8" className="fusion-core-glint-bar" />
              </g>

              {/* 3. Small Technical Symbols Illuminating Periodically */}
              <g className="fusion-tech-symbols">
                <text x="460" y="165" className="fusion-symbol-glyph glyph-a">&Delta;</text>
                <text x="540" y="180" className="fusion-symbol-glyph glyph-b">&int;</text>
                <text x="440" y="295" className="fusion-symbol-glyph glyph-c">&oplus;</text>
                <text x="535" y="315" className="fusion-symbol-glyph glyph-d">&#x26A1;</text>
                <text x="375" y="250" className="fusion-symbol-glyph glyph-e">&lambda;</text>
              </g>

              {/* 4. Subtle Floating Discipline Badges with Halo Accents */}
              <g className="fusion-badge-node badge-cpu">
                <circle cx="365" cy="135" r="18" fill="none" stroke="#D6AD54" strokeWidth="1.1" strokeDasharray="3 3" />
                <circle cx="365" cy="135" r="4.0" fill="#D6AD54" />
              </g>
              <g className="fusion-badge-node badge-atom">
                <circle cx="615" cy="120" r="18" fill="none" stroke="#FFF8E8" strokeWidth="1" strokeDasharray="3 3" />
                <circle cx="615" cy="120" r="4.0" fill="#FFF8E8" />
              </g>
              <g className="fusion-badge-node badge-leaf">
                <circle cx="595" cy="350" r="18" fill="none" stroke="#D6AD54" strokeWidth="1.1" strokeDasharray="3 3" />
                <circle cx="595" cy="350" r="4.0" fill="#D6AD54" />
              </g>
              <g className="fusion-badge-node badge-systems">
                <circle cx="385" cy="340" r="18" fill="none" stroke="#FFF8E8" strokeWidth="1" strokeDasharray="3 3" />
                <circle cx="385" cy="340" r="4.0" fill="#FFF8E8" />
              </g>
            </svg>
          ) : (
            /* HOMEPAGE COMPACT PORTRAIT CARD (viewBox 0 0 400 500) */
            <svg viewBox="0 0 400 500" className="guild-artwork-overlay-svg" preserveAspectRatio="none">
              <defs>
                <radialGradient id="fusionCoreGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#D6AD54" stopOpacity="0.55" />
                  <stop offset="60%" stopColor="#D6AD54" stopOpacity="0.14" />
                  <stop offset="100%" stopColor="#D6AD54" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="fusionGlint" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#D6AD54" stopOpacity="0" />
                  <stop offset="45%" stopColor="#FFF8E8" stopOpacity="0.9" />
                  <stop offset="55%" stopColor="#FFF8E8" stopOpacity="0.9" />
                  <stop offset="100%" stopColor="#D6AD54" stopOpacity="0" />
                </linearGradient>
              </defs>

              {/* 1. Slow Rotation of Nested Orbital Rings (Center: 215, 230) */}
              <g className="fusion-ring-rotator ring-cw">
                <ellipse cx="215" cy="230" rx="98" ry="42" fill="none" stroke="rgba(214, 173, 84, 0.55)" strokeWidth="1.1" className="fusion-ring-track" />
                <circle cx="313" cy="230" r="3" fill="#D6AD54" className="fusion-satellite sat-1" />
              </g>
              <g className="fusion-ring-rotator ring-ccw">
                <ellipse cx="215" cy="230" rx="90" ry="36" fill="none" stroke="rgba(242, 232, 213, 0.42)" strokeWidth="0.95" className="fusion-ring-track" />
                <circle cx="125" cy="230" r="2.5" fill="#FFF8E8" className="fusion-satellite sat-2" />
              </g>
              <g className="fusion-ring-rotator ring-equatorial">
                <ellipse cx="215" cy="230" rx="104" ry="48" fill="none" stroke="rgba(214, 173, 84, 0.35)" strokeWidth="0.85" className="fusion-ring-track" />
                <circle cx="215" cy="182" r="2.2" fill="#D6AD54" className="fusion-satellite sat-3" />
              </g>

              {/* 2. Floating Central Object & Gentle Central Illumination Pulses */}
              <g className="fusion-core-float">
                <circle cx="215" cy="230" r="34" fill="url(#fusionCoreGlow)" className="fusion-central-aura" />
                {/* Soft Specular Reflective Glint Passing Over Central Core */}
                <line x1="190" y1="210" x2="240" y2="250" stroke="url(#fusionGlint)" strokeWidth="2.2" className="fusion-core-glint-bar" />
              </g>

              {/* 3. Small Technical Symbols Illuminating Periodically */}
              <g className="fusion-tech-symbols">
                <text x="200" y="185" className="fusion-symbol-glyph glyph-a">&Delta;</text>
                <text x="240" y="195" className="fusion-symbol-glyph glyph-b">&int;</text>
                <text x="190" y="270" className="fusion-symbol-glyph glyph-c">&oplus;</text>
                <text x="240" y="280" className="fusion-symbol-glyph glyph-d">&#x26A1;</text>
                <text x="160" y="240" className="fusion-symbol-glyph glyph-e">&lambda;</text>
              </g>

              {/* 4. Subtle Floating Discipline Badges with Halo Accents */}
              <g className="fusion-badge-node badge-cpu">
                <circle cx="135" cy="165" r="14" fill="none" stroke="#D6AD54" strokeWidth="1" strokeDasharray="3 3" />
                <circle cx="135" cy="165" r="3.2" fill="#D6AD54" />
              </g>
              <g className="fusion-badge-node badge-atom">
                <circle cx="295" cy="155" r="14" fill="none" stroke="#FFF8E8" strokeWidth="0.9" strokeDasharray="3 3" />
                <circle cx="295" cy="155" r="3.2" fill="#FFF8E8" />
              </g>
              <g className="fusion-badge-node badge-leaf">
                <circle cx="280" cy="305" r="14" fill="none" stroke="#D6AD54" strokeWidth="1" strokeDasharray="3 3" />
                <circle cx="280" cy="305" r="3.2" fill="#D6AD54" />
              </g>
              <g className="fusion-badge-node badge-systems">
                <circle cx="150" cy="300" r="14" fill="none" stroke="#FFF8E8" strokeWidth="0.9" strokeDasharray="3 3" />
                <circle cx="150" cy="300" r="3.2" fill="#FFF8E8" />
              </g>
            </svg>
          )}
        </div>
  );
}
