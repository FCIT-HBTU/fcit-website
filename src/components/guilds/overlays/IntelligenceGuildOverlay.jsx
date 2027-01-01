import React from 'react';

export default function IntelligenceGuildOverlay({ overlayClass, isStage }) {
  return (
        <div className={overlayClass} aria-hidden="true">
          {isStage ? (
            /* DEDICATED WORKING GUILDS STAGE (viewBox 0 0 835 469) */
            <svg viewBox="0 0 835 469" className="guild-artwork-overlay-svg" preserveAspectRatio="none">
              <defs>
                <radialGradient id="intelBrainGlowStage" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#D6AD54" stopOpacity="0.55" />
                  <stop offset="60%" stopColor="#D6AD54" stopOpacity="0.16" />
                  <stop offset="100%" stopColor="#D6AD54" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* 1. Very Slow Orbital Rings surrounding Marble Bust Cranium (Center: 672, 195) */}
              <g className="intel-orbit-group intel-orbit-group--cw">
                <ellipse cx="672" cy="195" rx="124" ry="54" fill="none" stroke="rgba(214, 173, 84, 0.45)" strokeWidth="1.2" className="intel-orbit-ellipse" />
                <circle cx="796" cy="195" r="3.4" fill="#D6AD54" className="intel-orbit-dot" />
              </g>
              <g className="intel-orbit-group intel-orbit-group--ccw">
                <ellipse cx="672" cy="195" rx="148" ry="46" fill="none" stroke="rgba(242, 232, 213, 0.35)" strokeWidth="1" className="intel-orbit-ellipse" />
                <circle cx="524" cy="195" r="2.8" fill="#FFF8E8" className="intel-orbit-dot" />
              </g>

              {/* 2. Central Neural Network Ambient Core Glow & Expanding Resonance Waves */}
              <circle cx="672" cy="195" r="58" fill="url(#intelBrainGlowStage)" className="intel-core-aura" />
              <circle cx="672" cy="195" r="26" fill="none" stroke="#D6AD54" strokeWidth="1.4" className="intel-resonance-wave wave-1" />
              <circle cx="672" cy="195" r="48" fill="none" stroke="rgba(255, 248, 232, 0.7)" strokeWidth="1" className="intel-resonance-wave wave-2" />

              {/* 3. Neural Network Connecting Lines (Synapses) with Sequential Signal Pulses */}
              <g className="intel-synapses">
                <line x1="618" y1="152" x2="672" y2="195" className="intel-syn-edge syn-1" />
                <line x1="668" y1="128" x2="672" y2="195" className="intel-syn-edge syn-2" />
                <line x1="672" y1="195" x2="726" y2="150" className="intel-syn-edge syn-3" />
                <line x1="672" y1="195" x2="746" y2="200" className="intel-syn-edge syn-4" />
                <line x1="672" y1="195" x2="712" y2="240" className="intel-syn-edge syn-5" />
                <line x1="672" y1="195" x2="642" y2="235" className="intel-syn-edge syn-6" />
                <line x1="612" y1="192" x2="672" y2="195" className="intel-syn-edge syn-7" />

                {/* Perimeter Geodesic Facet Lines */}
                <line x1="618" y1="152" x2="668" y2="128" className="intel-facet-edge facet-1" />
                <line x1="668" y1="128" x2="726" y2="150" className="intel-facet-edge facet-2" />
                <line x1="726" y1="150" x2="746" y2="200" className="intel-facet-edge facet-3" />
                <line x1="746" y1="200" x2="712" y2="240" className="intel-facet-edge facet-4" />
                <line x1="712" y1="240" x2="642" y2="235" className="intel-facet-edge facet-5" />
                <line x1="642" y1="235" x2="612" y2="192" className="intel-facet-edge facet-6" />
                <line x1="612" y1="192" x2="618" y2="152" className="intel-facet-edge facet-7" />
              </g>

              {/* 4. Sequential Neural Nodes */}
              <circle cx="618" cy="152" r="4.2" fill="#FFF8E8" className="intel-neural-node node-1" />
              <circle cx="668" cy="128" r="4.2" fill="#D6AD54" className="intel-neural-node node-2" />
              <circle cx="726" cy="150" r="4.2" fill="#FFF8E8" className="intel-neural-node node-3" />
              <circle cx="746" cy="200" r="4.2" fill="#D6AD54" className="intel-neural-node node-4" />
              <circle cx="712" cy="240" r="4.2" fill="#FFF8E8" className="intel-neural-node node-5" />
              <circle cx="642" cy="235" r="4.2" fill="#D6AD54" className="intel-neural-node node-6" />
              <circle cx="612" cy="192" r="4.2" fill="#FFF8E8" className="intel-neural-node node-7" />

              {/* Cognitive Hub Node (Primary Focal Point) */}
              <circle cx="672" cy="195" r="6.5" fill="#D6AD54" className="intel-neural-node node-hub" />
              <circle cx="672" cy="195" r="14" fill="none" stroke="#D6AD54" strokeWidth="1.2" strokeDasharray="3 3" className="intel-hub-halo" />

              {/* 5. Holographic Signal Wave & Graph Traces on Left Panels */}
              <path d="M 140 280 Q 165 250 190 280 T 240 280 T 280 280" fill="none" stroke="#D6AD54" strokeWidth="1.4" className="intel-waveform-trace" />
              <polyline points="140,220 175,200 215,225 250,185 285,195" fill="none" stroke="rgba(214, 173, 84, 0.45)" strokeWidth="1.1" strokeDasharray="4 4" />
            </svg>
          ) : (
            /* HOMEPAGE COMPACT PORTRAIT CARD (viewBox 0 0 400 500) */
            <svg viewBox="0 0 400 500" className="guild-artwork-overlay-svg" preserveAspectRatio="none">
              <defs>
                <radialGradient id="intelBrainGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#D6AD54" stopOpacity="0.5" />
                  <stop offset="60%" stopColor="#D6AD54" stopOpacity="0.14" />
                  <stop offset="100%" stopColor="#D6AD54" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* 1. Very Slow Orbital Rings surrounding the Head (Center: 270, 155) */}
              <g className="intel-orbit-group intel-orbit-group--cw">
                <ellipse cx="270" cy="155" rx="76" ry="32" fill="none" stroke="rgba(214, 173, 84, 0.45)" strokeWidth="1" className="intel-orbit-ellipse" />
                <circle cx="346" cy="155" r="2.6" fill="#D6AD54" className="intel-orbit-dot" />
              </g>
              <g className="intel-orbit-group intel-orbit-group--ccw">
                <ellipse cx="270" cy="155" rx="94" ry="26" fill="none" stroke="rgba(242, 232, 213, 0.32)" strokeWidth="0.85" className="intel-orbit-ellipse" />
                <circle cx="176" cy="155" r="2.2" fill="#FFF8E8" className="intel-orbit-dot" />
              </g>

              {/* 2. Central Neural Network Ambient Core Glow & Expanding Resonance Waves */}
              <circle cx="270" cy="155" r="42" fill="url(#intelBrainGlow)" className="intel-core-aura" />
              <circle cx="270" cy="155" r="18" fill="none" stroke="#D6AD54" strokeWidth="1.2" className="intel-resonance-wave wave-1" />
              <circle cx="270" cy="155" r="32" fill="none" stroke="rgba(255, 248, 232, 0.7)" strokeWidth="0.8" className="intel-resonance-wave wave-2" />

              {/* 3. Neural Network Connecting Lines (Synapses) */}
              <g className="intel-synapses">
                <line x1="236" y1="125" x2="270" y2="155" className="intel-syn-edge syn-1" />
                <line x1="268" y1="108" x2="270" y2="155" className="intel-syn-edge syn-2" />
                <line x1="270" y1="155" x2="306" y2="124" className="intel-syn-edge syn-3" />
                <line x1="270" y1="155" x2="318" y2="158" className="intel-syn-edge syn-4" />
                <line x1="270" y1="155" x2="296" y2="186" className="intel-syn-edge syn-5" />
                <line x1="270" y1="155" x2="250" y2="182" className="intel-syn-edge syn-6" />
                <line x1="232" y1="150" x2="270" y2="155" className="intel-syn-edge syn-7" />

                {/* Perimeter Geodesic Facet Lines */}
                <line x1="236" y1="125" x2="268" y2="108" className="intel-facet-edge facet-1" />
                <line x1="268" y1="108" x2="306" y2="124" className="intel-facet-edge facet-2" />
                <line x1="306" y1="124" x2="318" y2="158" className="intel-facet-edge facet-3" />
                <line x1="318" y1="158" x2="296" y2="186" className="intel-facet-edge facet-4" />
                <line x1="296" y1="186" x2="250" y2="182" className="intel-facet-edge facet-5" />
                <line x1="250" y1="182" x2="232" y2="150" className="intel-facet-edge facet-6" />
                <line x1="232" y1="150" x2="236" y2="125" className="intel-facet-edge facet-7" />
              </g>

              {/* 4. Sequential Neural Nodes */}
              <circle cx="236" cy="125" r="3.2" fill="#FFF8E8" className="intel-neural-node node-1" />
              <circle cx="268" cy="108" r="3.2" fill="#D6AD54" className="intel-neural-node node-2" />
              <circle cx="306" cy="124" r="3.2" fill="#FFF8E8" className="intel-neural-node node-3" />
              <circle cx="318" cy="158" r="3.2" fill="#D6AD54" className="intel-neural-node node-4" />
              <circle cx="296" cy="186" r="3.2" fill="#FFF8E8" className="intel-neural-node node-5" />
              <circle cx="250" cy="182" r="3.2" fill="#D6AD54" className="intel-neural-node node-6" />
              <circle cx="232" cy="150" r="3.2" fill="#FFF8E8" className="intel-neural-node node-7" />

              {/* Cognitive Hub Node (Primary Focal Point) */}
              <circle cx="270" cy="155" r="5" fill="#D6AD54" className="intel-neural-node node-hub" />
              <circle cx="270" cy="155" r="11" fill="none" stroke="#D6AD54" strokeWidth="1" strokeDasharray="3 3" className="intel-hub-halo" />

              {/* 5. Holographic Signal Wave on Left */}
              <path d="M 85 185 Q 98 168 110 185 T 135 185 T 155 185" fill="none" stroke="#D6AD54" strokeWidth="1.2" className="intel-waveform-trace" />
            </svg>
          )}
        </div>
  );
}
