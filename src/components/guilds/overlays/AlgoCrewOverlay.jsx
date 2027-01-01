import React from 'react';

export default function AlgoCrewOverlay({ overlayClass, isStage }) {
  return (
        <div className={overlayClass} aria-hidden="true">
          {isStage ? (
            /* DEDICATED WORKING GUILDS STAGE (viewBox 0 0 834 470) */
            <svg viewBox="0 0 834 470" className="guild-artwork-overlay-svg" preserveAspectRatio="none">
              <defs>
                <radialGradient id="algoJunctionGlowStage" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#D6AD54" stopOpacity="0.55" />
                  <stop offset="70%" stopColor="#D6AD54" stopOpacity="0.14" />
                  <stop offset="100%" stopColor="#D6AD54" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* 1. Algorithmic Graph Traversal Connections (Lines Drawing Themselves) */}
              <g className="algo-graph-connections">
                <line x1="150" y1="310" x2="265" y2="230" className="algo-graph-edge edge-step-1" />
                <line x1="265" y1="230" x2="350" y2="155" className="algo-graph-edge edge-step-2a" />
                <line x1="265" y1="230" x2="425" y2="235" className="algo-graph-edge edge-step-2b" />
                <line x1="265" y1="230" x2="435" y2="345" className="algo-graph-edge edge-step-2c" />
                <line x1="350" y1="155" x2="530" y2="275" className="algo-graph-edge edge-step-3a" />
                <line x1="425" y1="235" x2="530" y2="275" className="algo-graph-edge edge-step-3b" />
                <line x1="435" y1="345" x2="530" y2="275" className="algo-graph-edge edge-step-3c" />
                <line x1="530" y1="275" x2="650" y2="195" className="algo-graph-edge edge-step-4" />
              </g>

              {/* 2. Highlighted Algorithmic Shortest-Path Tracer (Dijkstra / Optimal Path) */}
              <path
                d="M 150 310 L 265 230 L 425 235 L 530 275 L 650 195"
                fill="none"
                stroke="#FFF8E8"
                strokeWidth="2.4"
                strokeDasharray="40 540"
                className="algo-shortest-path-beam"
              />

              {/* 3. Selected Isometric Cube Edge Traces */}
              <polygon
                points="425,185 480,215 425,245 370,215"
                fill="none"
                stroke="#D6AD54"
                strokeWidth="1.6"
                strokeDasharray="10 10"
                className="algo-cube-top-edge"
              />
              <line x1="425" y1="245" x2="425" y2="305" stroke="#D6AD54" strokeWidth="1.8" className="algo-cube-vertical-edge" />
              <circle cx="425" cy="235" r="45" fill="url(#algoJunctionGlowStage)" className="algo-junction-glow" />

              {/* 4. Graph Nodes Illuminating in Deliberate Traversal Sequence */}
              <circle cx="150" cy="310" r="4.5" fill="#D6AD54" className="algo-seq-node node-a" />
              <circle cx="265" cy="230" r="5.2" fill="#FFF8E8" className="algo-seq-node node-b" />
              <circle cx="350" cy="155" r="4.2" fill="#D6AD54" className="algo-seq-node node-c" />
              <circle cx="425" cy="235" r="6.2" fill="#D6AD54" className="algo-seq-node node-d" />
              <circle cx="435" cy="345" r="4.2" fill="#D6AD54" className="algo-seq-node node-e" />
              <circle cx="530" cy="275" r="5.2" fill="#FFF8E8" className="algo-seq-node node-f" />
              <circle cx="650" cy="195" r="5.8" fill="#D6AD54" className="algo-seq-node node-g" />

              {/* 5. Subtle Floating Geometric Accents */}
              <g className="algo-floating-accent accent-1">
                <rect x="176" y="206" width="10" height="10" fill="none" stroke="#D6AD54" strokeWidth="1.2" transform="rotate(45 181 211)" />
              </g>
              <g className="algo-floating-accent accent-2">
                <rect x="616" y="326" width="9" height="9" fill="none" stroke="#FFF8E8" strokeWidth="1.1" transform="rotate(45 620.5 330.5)" />
              </g>
            </svg>
          ) : (
            /* HOMEPAGE COMPACT PORTRAIT CARD (viewBox 0 0 400 500) */
            <svg viewBox="0 0 400 500" className="guild-artwork-overlay-svg" preserveAspectRatio="none">
              <defs>
                <radialGradient id="algoJunctionGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#D6AD54" stopOpacity="0.5" />
                  <stop offset="70%" stopColor="#D6AD54" stopOpacity="0.12" />
                  <stop offset="100%" stopColor="#D6AD54" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* 1. Algorithmic Graph Traversal Connections */}
              <g className="algo-graph-connections">
                <line x1="75" y1="275" x2="135" y2="215" className="algo-graph-edge edge-step-1" />
                <line x1="135" y1="215" x2="195" y2="165" className="algo-graph-edge edge-step-2a" />
                <line x1="135" y1="215" x2="200" y2="245" className="algo-graph-edge edge-step-2b" />
                <line x1="135" y1="215" x2="205" y2="325" className="algo-graph-edge edge-step-2c" />
                <line x1="195" y1="165" x2="265" y2="275" className="algo-graph-edge edge-step-3a" />
                <line x1="200" y1="245" x2="265" y2="275" className="algo-graph-edge edge-step-3b" />
                <line x1="205" y1="325" x2="265" y2="275" className="algo-graph-edge edge-step-3c" />
                <line x1="265" y1="275" x2="325" y2="215" className="algo-graph-edge edge-step-4" />
              </g>

              {/* 2. Highlighted Algorithmic Shortest-Path Tracer */}
              <path
                d="M 75 275 L 135 215 L 200 245 L 265 275 L 325 215"
                fill="none"
                stroke="#FFF8E8"
                strokeWidth="1.8"
                strokeDasharray="25 360"
                className="algo-shortest-path-beam"
              />

              {/* 3. Selected Isometric Cube Edge Traces */}
              <polygon
                points="200,215 235,235 200,255 165,235"
                fill="none"
                stroke="#D6AD54"
                strokeWidth="1.3"
                strokeDasharray="8 8"
                className="algo-cube-top-edge"
              />
              <line x1="200" y1="255" x2="200" y2="295" stroke="#D6AD54" strokeWidth="1.4" className="algo-cube-vertical-edge" />
              <circle cx="200" cy="245" r="28" fill="url(#algoJunctionGlow)" className="algo-junction-glow" />

              {/* 4. Graph Nodes Illuminating in Deliberate Traversal Sequence */}
              <circle cx="75" cy="275" r="3.5" fill="#D6AD54" className="algo-seq-node node-a" />
              <circle cx="135" cy="215" r="4.2" fill="#FFF8E8" className="algo-seq-node node-b" />
              <circle cx="195" cy="165" r="3.5" fill="#D6AD54" className="algo-seq-node node-c" />
              <circle cx="200" cy="245" r="5.0" fill="#D6AD54" className="algo-seq-node node-d" />
              <circle cx="205" cy="325" r="3.5" fill="#D6AD54" className="algo-seq-node node-e" />
              <circle cx="265" cy="275" r="4.2" fill="#FFF8E8" className="algo-seq-node node-f" />
              <circle cx="325" cy="215" r="4.8" fill="#D6AD54" className="algo-seq-node node-g" />

              {/* 5. Subtle Floating Geometric Accents */}
              <g className="algo-floating-accent accent-1">
                <rect x="88" y="180" width="8" height="8" fill="none" stroke="#D6AD54" strokeWidth="1" transform="rotate(45 92 184)" />
              </g>
              <g className="algo-floating-accent accent-2">
                <rect x="310" y="290" width="7" height="7" fill="none" stroke="#FFF8E8" strokeWidth="0.9" transform="rotate(45 313.5 293.5)" />
              </g>
            </svg>
          )}
        </div>
  );
}
