/**
 * Upright SVG Graphics Engine
 * Generates crisp, scalable vector graphics for the Upright logo, bottles (with all 10 colors & 10 designs),
 * small Upright bottom logo on every bottle, smart chips, and attachable/detachable bases.
 */

window.UPRIGHT_GRAPHICS = (() => {
  const { getBottleColor, getBaseColor } = window.UPRIGHT_DATA;

  let uidCounter = 0;
  function nextUid(prefix = "up") {
    uidCounter += 1;
    return `${prefix}-${uidCounter}`;
  }

  /**
   * Upright Brand Logo (uses the user's official logo.png everywhere)
   */
  function renderLogoSVG({ size = 48, light = false } = {}) {
    return `<img src="logo.png" alt="Upright logo" class="upright-logo-img ${light ? "upright-logo-on-dark" : "upright-logo-on-light"}" style="height:${size}px; width:auto;" />`;
  }

  /**
   * Returns SVG pattern/artwork elements tailored for each of the 10 designs.
   * Coordinates sit inside bottle body box: x=[48..152], y=[76..295].
   */
  function renderDesignArtwork(designId, colorObj, uid) {
    const ink = colorObj.isDark ? "rgba(255,255,255,0.9)" : "rgba(15,23,42,0.85)";
    const inkSoft = colorObj.isDark ? "rgba(255,255,255,0.26)" : "rgba(15,23,42,0.16)";
    const inkMid = colorObj.isDark ? "rgba(255,255,255,0.55)" : "rgba(15,23,42,0.45)";

    switch (designId) {
      case "no-design":
        return `
          <rect x="48" y="76" width="104" height="220" fill="transparent"/>
          <path d="M56 155H144" stroke="${inkSoft}" stroke-width="1" stroke-dasharray="3 4"/>
        `;

      case "checkered": {
        const patId = `${uid}-check`;
        return `
          <defs>
            <pattern id="${patId}" width="20" height="20" patternUnits="userSpaceOnUse">
              <rect width="10" height="10" fill="${inkSoft}" />
              <rect x="10" y="10" width="10" height="10" fill="${inkSoft}" />
              <rect x="10" y="0" width="10" height="10" fill="rgba(255,255,255,0.06)" />
              <rect x="0" y="10" width="10" height="10" fill="rgba(255,255,255,0.06)" />
            </pattern>
          </defs>
          <rect x="46" y="74" width="108" height="184" fill="url(#${patId})" />
        `;
      }

      case "space":
        return `
          <g>
            <!-- Stars & constellations -->
            <circle cx="58" cy="94" r="1.7" fill="#FDE047"/>
            <circle cx="140" cy="92" r="2" fill="#FFFFFF"/>
            <circle cx="88" cy="146" r="1.5" fill="#FDE047"/>
            <circle cx="142" cy="176" r="1.7" fill="#BAE6FD"/>
            <circle cx="58" cy="212" r="2" fill="#FFFFFF"/>
            <circle cx="112" cy="236" r="1.5" fill="#FDE047"/>
            <circle cx="136" cy="222" r="1.4" fill="#FFFFFF"/>
            <path d="M126 110l2 4 4 2-4 2-2 4-2-4-4-2 4-2z" fill="#FDE047"/>
            <path d="M62 172l1.6 3.2 3.2 1.6-3.2 1.6-1.6 3.2-1.6-3.2-3.2-1.6 3.2-1.6z" fill="#FFFFFF"/>
            <!-- Spiral Galaxy -->
            <g transform="translate(66, 98) rotate(-25)">
              <ellipse cx="0" cy="0" rx="11" ry="4.5" fill="none" stroke="#C084FC" stroke-width="1.6" opacity="0.85"/>
              <ellipse cx="0" cy="0" rx="6.5" ry="2.5" fill="none" stroke="#E9D5FF" stroke-width="1.4"/>
              <circle cx="0" cy="0" r="2.3" fill="#FFFFFF"/>
            </g>
            <!-- Shooting Comet -->
            <g transform="translate(106, 96)">
              <path d="M-18 -8 L-2 0 L-15 -2 Z" fill="#7DD3FC" opacity="0.8"/>
              <line x1="-22" y1="-10" x2="-2" y2="0" stroke="#BAE6FD" stroke-width="1.8" stroke-linecap="round"/>
              <circle cx="0" cy="0" r="3" fill="#E0F2FE"/>
            </g>
            <!-- Planet 1: Saturn Ringed Planet -->
            <circle cx="122" cy="140" r="14" fill="#F59E0B" stroke="${ink}" stroke-width="1.3"/>
            <path d="M110 137c5 3 19 4 24 0" stroke="#FEF3C7" stroke-width="1.8" fill="none"/>
            <ellipse cx="122" cy="140" rx="23" ry="6" transform="rotate(-18 122 140)" stroke="#FDE68A" stroke-width="2.2" fill="none"/>
            <!-- Planet 2: Red Mars with craters -->
            <circle cx="67" cy="144" r="10.5" fill="#EF4444" stroke="${ink}" stroke-width="1.2"/>
            <circle cx="63" cy="141" r="2.2" fill="#B91C1C"/>
            <circle cx="71" cy="147" r="1.8" fill="#B91C1C"/>
            <!-- Planet 3: Blue Neptune Ice Giant -->
            <circle cx="131" cy="196" r="11.5" fill="#38BDF8" stroke="${ink}" stroke-width="1.2"/>
            <path d="M121 194 Q131 198 141 194 M122 200 Q131 203 140 200" stroke="#BAE6FD" stroke-width="1.4" fill="none"/>
            <!-- Planet 4: Purple Exoplanet -->
            <circle cx="95" cy="176" r="7.5" fill="#A855F7" stroke="${ink}" stroke-width="1.1"/>
            <!-- Cratered Moon -->
            <circle cx="72" cy="222" r="9.5" fill="#E2E8F0" stroke="#94A3B8" stroke-width="1.1"/>
            <circle cx="69" cy="219" r="2" fill="#94A3B8"/>
            <circle cx="75" cy="225" r="1.5" fill="#94A3B8"/>
            <!-- Asteroid Belt (rocky tumbling asteroids) -->
            <polygon points="88,118 93,115 96,120 92,124 87,122" fill="#94A3B8" stroke="#475569" stroke-width="1"/>
            <polygon points="103,124 107,122 109,126 105,129 102,127" fill="#CBD5E1" stroke="#475569" stroke-width="1"/>
            <polygon points="86,195 92,192 95,197 90,202 85,199" fill="#94A3B8" stroke="#475569" stroke-width="1"/>
            <polygon points="106,214 111,212 113,217 109,220 105,218" fill="#64748B" stroke="#334155" stroke-width="1"/>
            <polygon points="139,162 144,160 146,165 141,168 138,165" fill="#94A3B8" stroke="#475569" stroke-width="1"/>
            <!-- Rocket -->
            <g transform="translate(88 126) rotate(-32)">
              <path d="M0 -12 C5 -5 5 5 3.5 10 L-3.5 10 C-5 5 -5 -5 0 -12Z" fill="#F8FAFC" stroke="#0F172A" stroke-width="1.3"/>
              <path d="M-3.5 5 L-8 11 L-3.5 10Z" fill="#EF4444"/>
              <path d="M3.5 5 L8 11 L3.5 10Z" fill="#EF4444"/>
              <circle cx="0" cy="-2" r="2.2" fill="#38BDF8"/>
              <path d="M-2 11 L0 17 L2 11Z" fill="#FB923C"/>
            </g>
          </g>
        `;

      case "dinosaurs":
        return `
          <g>
            <!-- Erupting Volcano in background -->
            <g transform="translate(118, 92)">
              <path d="M-16 32 L-6 6 L6 6 L16 32 Z" fill="#78350F" stroke="#451A03" stroke-width="1.2"/>
              <path d="M-5 6 L-1 14 L2 8 L5 13 L6 6 Z" fill="#F97316"/>
              <circle cx="-1" cy="-2" r="4" fill="#CBD5E1" opacity="0.8"/>
              <circle cx="5" cy="-6" r="5" fill="#E2E8F0" opacity="0.7"/>
              <circle cx="0" cy="3" r="2" fill="#EF4444"/>
            </g>
            <!-- Flying Pterodactyl -->
            <g transform="translate(74, 100)">
              <path d="M-14 4 Q-6 -4 0 2 Q8 -4 16 3 Q6 4 0 6 Q-6 4 -14 4 Z" fill="#A855F7" stroke="#581C87" stroke-width="1.2"/>
              <path d="M0 3 L8 8 L2 6 Z" fill="#C084FC" stroke="#581C87" stroke-width="1"/>
            </g>
            <!-- Long-neck Brachiosaurus -->
            <g transform="translate(60, 128)">
              <ellipse cx="20" cy="22" rx="14" ry="9" fill="#4ADE80" stroke="#14532D" stroke-width="1.4"/>
              <path d="M30 18 Q40 6 42 -6 Q44 -11 49 -9 Q53 -6 49 -2 Q45 1 42 12 L36 24" fill="#4ADE80" stroke="#14532D" stroke-width="1.4"/>
              <path d="M7 22 Q-4 26 -9 21" stroke="#14532D" stroke-width="2.8" stroke-linecap="round" fill="none"/>
              <rect x="12" y="28" width="4.5" height="9" rx="2" fill="#22C55E" stroke="#14532D" stroke-width="1.2"/>
              <rect x="24" y="28" width="4.5" height="9" rx="2" fill="#22C55E" stroke="#14532D" stroke-width="1.2"/>
              <circle cx="47" cy="-7" r="1.2" fill="#14532D"/>
            </g>
            <!-- T-Rex -->
            <g transform="translate(108, 152)">
              <path d="M-8 14 C-12 6 0 2 8 6 C14 0 24 0 24 8 C24 12 18 12 15 11 L15 15 L22 15 L15 18 C12 22 6 24 0 24 L-12 28 L-8 18 Z" fill="#16A34A" stroke="#14532D" stroke-width="1.4"/>
              <rect x="0" y="23" width="5" height="9" rx="1.5" fill="#15803D" stroke="#14532D" stroke-width="1.1"/>
              <rect x="8" y="23" width="5" height="9" rx="1.5" fill="#15803D" stroke="#14532D" stroke-width="1.1"/>
              <circle cx="19" cy="5" r="1.3" fill="#FFFFFF"/>
            </g>
            <!-- Spiky Stegosaurus -->
            <g transform="translate(60, 188)">
              <path d="M8 10 L13 2 L18 9 L24 0 L30 9 L36 3 L40 12Z" fill="#FBBF24" stroke="#78350F" stroke-width="1.2"/>
              <path d="M4 22 C4 10 40 10 44 22 L44 28 L4 28 Z" fill="#FB923C" stroke="#7C2D12" stroke-width="1.4"/>
              <circle cx="41" cy="18" r="1.3" fill="#0F172A"/>
              <rect x="10" y="27" width="4.5" height="7" rx="1.5" fill="#EA580C"/>
              <rect x="31" y="27" width="4.5" height="7" rx="1.5" fill="#EA580C"/>
            </g>
            <!-- Dino Egg Nest & Prehistoric Ferns -->
            <g transform="translate(122, 222)">
              <ellipse cx="0" cy="8" rx="15" ry="5" fill="#92400E"/>
              <ellipse cx="-6" cy="4" rx="4.5" ry="6" fill="#FEF3C7" stroke="#B45309" stroke-width="1"/>
              <ellipse cx="2" cy="3" rx="4.5" ry="6.5" fill="#FDE68A" stroke="#B45309" stroke-width="1"/>
              <ellipse cx="9" cy="5" rx="4" ry="5.5" fill="#FEF3C7" stroke="#B45309" stroke-width="1"/>
            </g>
            <path d="M55 242 Q62 226 72 222 M60 236 Q54 228 50 227" stroke="#22C55E" stroke-width="2.2" stroke-linecap="round" fill="none"/>
            <!-- Dino footprints -->
            <circle cx="96" cy="236" r="2" fill="${inkMid}"/>
            <circle cx="92" cy="231" r="1.2" fill="${inkMid}"/>
            <circle cx="96" cy="230" r="1.2" fill="${inkMid}"/>
            <circle cx="100" cy="231" r="1.2" fill="${inkMid}"/>
          </g>
        `;

      case "jungle-animals":
        return `
          <g>
            <!-- Lush Canopy Vines & Monstera Leaves -->
            <path d="M50 88 Q98 98 148 84" stroke="#16A34A" stroke-width="2.8" fill="none"/>
            <path d="M52 104 C66 95 74 110 62 122 C54 119 48 111 52 104Z" fill="#16A34A" opacity="0.9"/>
            <path d="M148 142 C132 135 124 150 135 162 C144 159 150 151 148 142Z" fill="#15803D" opacity="0.9"/>
            <!-- 1. Full-Body Monkey hanging from vine -->
            <g transform="translate(80, 114)">
              <!-- Arms holding vine -->
              <path d="M-5 -8 L-9 -24 M5 -8 L10 -24" stroke="#78350F" stroke-width="3" stroke-linecap="round"/>
              <!-- Curled tail -->
              <path d="M0 14 Q14 20 16 10 Q18 3 12 4" stroke="#78350F" stroke-width="2.4" stroke-linecap="round" fill="none"/>
              <!-- Body & legs -->
              <ellipse cx="0" cy="6" rx="7" ry="10" fill="#78350F"/>
              <ellipse cx="0" cy="6" rx="4" ry="6.5" fill="#FDE68A"/>
              <path d="M-4 14 L-7 23 M4 14 L7 23" stroke="#78350F" stroke-width="2.8" stroke-linecap="round"/>
              <!-- Head -->
              <circle cx="-8" cy="-8" r="3.2" fill="#92400E"/>
              <circle cx="8" cy="-8" r="3.2" fill="#92400E"/>
              <circle cx="0" cy="-8" r="7.5" fill="#78350F"/>
              <ellipse cx="0" cy="-6" rx="5" ry="4" fill="#FDE68A"/>
              <circle cx="-2.2" cy="-9" r="1.2" fill="#0F172A"/>
              <circle cx="2.2" cy="-9" r="1.2" fill="#0F172A"/>
            </g>
            <!-- 2. Full-Body Toucan on branch -->
            <g transform="translate(122, 116)">
              <path d="M-12 18 H22" stroke="#78350F" stroke-width="2.8" stroke-linecap="round"/>
              <path d="M-4 16 L-12 24 L-7 24 L0 16 Z" fill="#0F172A"/>
              <ellipse cx="0" cy="8" rx="8" ry="11" fill="#1E293B"/>
              <circle cx="0" cy="0" r="5" fill="#FEF08A"/>
              <path d="M4 -2 Q17 -3 19 4 Q10 6 4 3 Z" fill="#F97316" stroke="#EA580C" stroke-width="0.9"/>
              <circle cx="1" cy="-1" r="1.2" fill="#0F172A"/>
              <path d="M-2 17 V21 M3 17 V21" stroke="#F59E0B" stroke-width="1.6"/>
            </g>
            <!-- 3. Full-Body Giraffe -->
            <g transform="translate(64, 174)">
              <!-- Tail -->
              <path d="M-12 28 L-16 40" stroke="#D97706" stroke-width="2" stroke-linecap="round"/>
              <!-- Legs -->
              <rect x="-10" y="34" width="3.5" height="22" rx="1.5" fill="#FBBF24" stroke="#92400E" stroke-width="1"/>
              <rect x="-4" y="34" width="3.5" height="22" rx="1.5" fill="#FBBF24" stroke="#92400E" stroke-width="1"/>
              <rect x="4" y="34" width="3.5" height="22" rx="1.5" fill="#FBBF24" stroke="#92400E" stroke-width="1"/>
              <rect x="10" y="34" width="3.5" height="22" rx="1.5" fill="#FBBF24" stroke="#92400E" stroke-width="1"/>
              <!-- Body -->
              <ellipse cx="0" cy="28" rx="13" ry="9" fill="#FBBF24" stroke="#92400E" stroke-width="1.2"/>
              <!-- Long neck & head -->
              <path d="M6 22 L12 -8 L18 -8 L13 24 Z" fill="#FBBF24" stroke="#92400E" stroke-width="1.2"/>
              <ellipse cx="17" cy="-9" rx="6" ry="4" fill="#FBBF24" stroke="#92400E" stroke-width="1.2"/>
              <line x1="14" y1="-13" x2="13" y2="-17" stroke="#92400E" stroke-width="1.5"/>
              <line x1="17" y1="-13" x2="17" y2="-17" stroke="#92400E" stroke-width="1.5"/>
              <circle cx="19" cy="-10" r="1.2" fill="#0F172A"/>
              <!-- Spots -->
              <circle cx="-3" cy="27" r="2.4" fill="#92400E"/>
              <circle cx="4" cy="30" r="2" fill="#92400E"/>
              <circle cx="12" cy="6" r="1.8" fill="#92400E"/>
              <circle cx="11" cy="14" r="2" fill="#92400E"/>
            </g>
            <!-- 4. Full-Body Jungle Tiger -->
            <g transform="translate(118, 206)">
              <!-- Tail -->
              <path d="M14 8 Q24 2 22 -6" stroke="#F97316" stroke-width="3" stroke-linecap="round" fill="none"/>
              <!-- Legs -->
              <rect x="-12" y="14" width="4" height="12" rx="1.5" fill="#F97316" stroke="#7C2D12" stroke-width="1"/>
              <rect x="-4" y="14" width="4" height="12" rx="1.5" fill="#F97316" stroke="#7C2D12" stroke-width="1"/>
              <rect x="4" y="14" width="4" height="12" rx="1.5" fill="#F97316" stroke="#7C2D12" stroke-width="1"/>
              <rect x="11" y="14" width="4" height="12" rx="1.5" fill="#F97316" stroke="#7C2D12" stroke-width="1"/>
              <!-- Body -->
              <ellipse cx="2" cy="10" rx="15" ry="8.5" fill="#F97316" stroke="#7C2D12" stroke-width="1.2"/>
              <!-- Stripes -->
              <path d="M-3 4 V12 M3 3 V13 M9 5 V12" stroke="#1E293B" stroke-width="1.8" stroke-linecap="round"/>
              <!-- Head -->
              <circle cx="-13" cy="4" r="7.5" fill="#F97316" stroke="#7C2D12" stroke-width="1.2"/>
              <circle cx="-18" cy="-2" r="2.2" fill="#F97316" stroke="#7C2D12" stroke-width="1"/>
              <circle cx="-8" cy="-2" r="2.2" fill="#F97316" stroke="#7C2D12" stroke-width="1"/>
              <ellipse cx="-13" cy="6.5" rx="4" ry="2.8" fill="#FEF3C7"/>
              <circle cx="-15.5" cy="3" r="1.1" fill="#0F172A"/>
              <circle cx="-10.5" cy="3" r="1.1" fill="#0F172A"/>
            </g>
          </g>
        `;

      case "tsunami":
        return `
          <g>
            <!-- Massive background ocean swell -->
            <path d="M46 135 Q76 105 108 130 T154 120 L154 250 L46 250 Z" fill="#0369A1" opacity="0.6"/>
            <!-- Towering Great Tsunami Wave -->
            <path d="M46 190 C56 142 74 88 112 86 C138 85 152 108 138 132 C128 148 112 136 121 122 C110 116 95 128 93 150 C91 174 122 186 154 174 L154 250 L46 250 Z" fill="#0284C7" stroke="#E0F2FE" stroke-width="2.4"/>
            <!-- Secondary surging wave in front -->
            <path d="M46 218 C72 192 98 182 126 196 C140 203 148 214 154 210 L154 250 L46 250 Z" fill="#0EA5E9" opacity="0.88"/>
            <!-- Huge Crest Foam & Spray -->
            <path d="M108 87 C124 80 142 88 148 104 C150 114 146 124 139 129" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" fill="none"/>
            <path d="M98 94 C112 88 126 92 133 102" stroke="#E0F2FE" stroke-width="2.5" stroke-linecap="round" fill="none"/>
            <circle cx="144" cy="90" r="3" fill="#FFFFFF"/>
            <circle cx="150" cy="100" r="2.2" fill="#E0F2FE"/>
            <circle cx="132" cy="82" r="2.5" fill="#FFFFFF"/>
            <circle cx="122" cy="80" r="1.8" fill="#FFFFFF"/>
            <circle cx="145" cy="116" r="2.2" fill="#FFFFFF"/>
            <!-- Bold surging wave streaks -->
            <path d="M52 204 Q82 182 114 202 T152 198" stroke="#FFFFFF" stroke-width="2.4" fill="none"/>
            <path d="M50 226 Q84 208 118 224 T152 220" stroke="#BAE6FD" stroke-width="2.2" fill="none"/>
            <path d="M52 240 Q88 228 122 240 T152 237" stroke="#E0F2FE" stroke-width="1.8" fill="none"/>
          </g>
        `;

      case "unicorns":
        return `
          <g>
            <!-- Rainbow arc -->
            <path d="M56 150 A44 44 0 0 1 144 150" stroke="#F43F5E" stroke-width="4" fill="none" opacity="0.85"/>
            <path d="M61 150 A39 39 0 0 1 139 150" stroke="#FACC15" stroke-width="4" fill="none" opacity="0.85"/>
            <path d="M66 150 A34 34 0 0 1 134 150" stroke="#38BDF8" stroke-width="4" fill="none" opacity="0.85"/>
            <!-- Clouds -->
            <path d="M54 152 Q58 144 66 147 Q72 142 78 149 Q82 154 74 156 L56 156 Z" fill="#FFFFFF"/>
            <path d="M122 152 Q126 144 134 147 Q140 142 146 149 Q148 154 141 156 L124 156 Z" fill="#FFFFFF"/>
            <!-- Unicorn head & horn -->
            <g transform="translate(100, 198)">
              <polygon points="4,-22 10,-40 13,-20" fill="#FDE047" stroke="#CA8A04" stroke-width="1.2"/>
              <path d="M-12 -18 Q-22 -8 -18 8 Q-12 14 -6 10" fill="#EC4899"/>
              <path d="M-10 -12 Q-18 -2 -14 12" stroke="#A855F7" stroke-width="4" stroke-linecap="round" fill="none"/>
              <path d="M-8 -18 C2 -22 14 -14 20 -2 C22 4 17 10 10 8 L0 5 L-6 18 L-16 14 Z" fill="#FFFFFF" stroke="#64748B" stroke-width="1.4"/>
              <circle cx="8" cy="-8" r="1.8" fill="#0F172A"/>
              <circle cx="15" cy="-1" r="1.1" fill="#F472B6"/>
            </g>
            <!-- Sparkles -->
            <path d="M68 182 l2 4 4 2-4 2-2 4-2-4-4-2 4-2z" fill="#FDE047"/>
            <path d="M135 190 l2 4 4 2-4 2-2 4-2-4-4-2 4-2z" fill="#FFFFFF"/>
          </g>
        `;

      case "oceans-creatures":
        return `
          <g>
            <!-- Bubbles -->
            <circle cx="64" cy="100" r="3" fill="none" stroke="#E0F2FE" stroke-width="1.5"/>
            <circle cx="71" cy="88" r="2" fill="none" stroke="#E0F2FE" stroke-width="1.3"/>
            <circle cx="136" cy="116" r="3" fill="none" stroke="#E0F2FE" stroke-width="1.5"/>
            <!-- SHARK (bold focal ocean predator) -->
            <g transform="translate(100, 122)">
              <!-- Dorsal fin -->
              <path d="M-4 -8 L4 -24 L10 -7 Z" fill="#475569" stroke="#1E293B" stroke-width="1.3"/>
              <!-- Tail fin -->
              <path d="M-24 0 L-36 -11 L-31 0 L-36 11 Z" fill="#64748B" stroke="#1E293B" stroke-width="1.3"/>
              <!-- Shark body -->
              <path d="M-26 0 C-14 -12 14 -13 28 0 C18 9 -12 10 -26 0 Z" fill="#64748B" stroke="#1E293B" stroke-width="1.4"/>
              <!-- White underbelly -->
              <path d="M-18 2 C-6 7 12 7 24 1 C14 5 -6 5 -18 2 Z" fill="#F1F5F9"/>
              <!-- Pectoral fin -->
              <path d="M2 4 L-4 14 L8 6 Z" fill="#475569" stroke="#1E293B" stroke-width="1.1"/>
              <!-- Gills, eye & teeth grin -->
              <path d="M8 -3 V3 M11 -3 V3 M14 -2 V2" stroke="#1E293B" stroke-width="1.1"/>
              <circle cx="19" cy="-3" r="1.6" fill="#0F172A"/>
              <path d="M17 3 L24 2" stroke="#FFFFFF" stroke-width="1.6" stroke-linecap="round"/>
            </g>
            <!-- Sea Turtle -->
            <g transform="translate(76, 174) rotate(-16)">
              <ellipse cx="0" cy="0" rx="11" ry="14" fill="#10B981" stroke="#064E3B" stroke-width="1.4"/>
              <circle cx="0" cy="-17" r="4.5" fill="#34D399" stroke="#064E3B" stroke-width="1.2"/>
              <path d="M-10 -7 L-19 -12 L-15 -1Z" fill="#34D399" stroke="#064E3B" stroke-width="1.1"/>
              <path d="M10 -7 L19 -12 L15 -1Z" fill="#34D399" stroke="#064E3B" stroke-width="1.1"/>
              <path d="M-7 11 L-12 19 L-3 15Z" fill="#34D399" stroke="#064E3B" stroke-width="1.1"/>
              <path d="M7 11 L12 19 L3 15Z" fill="#34D399" stroke="#064E3B" stroke-width="1.1"/>
            </g>
            <!-- Cute Whale / Dolphin -->
            <g transform="translate(122, 186)">
              <path d="M-15 5 C-15 -8 7 -11 15 -1 C18 2 16 7 10 8 L-8 8 L-18 14 L-14 6 Z" fill="#38BDF8" stroke="#075985" stroke-width="1.3"/>
              <circle cx="8" cy="0" r="1.4" fill="#0F172A"/>
            </g>
            <!-- Jellyfish & Coral -->
            <g transform="translate(70, 218)">
              <path d="M-9 0 A9 9 0 0 1 9 0 Z" fill="#F472B6" stroke="#BE185D" stroke-width="1.2"/>
              <path d="M-5 0 Q-7 9 -3 14 M0 0 Q2 9 -1 15 M5 0 Q7 9 4 14" stroke="#FBCFE8" stroke-width="1.5" fill="none"/>
            </g>
            <path d="M120 244 L120 226 M120 234 L128 226 M120 238 L112 230" stroke="#FB7185" stroke-width="3" stroke-linecap="round"/>
          </g>
        `;

      case "flowers":
        return `
          <g>
            <!-- Flower 1 (Daisy) -->
            <g transform="translate(80, 126)">
              <circle cx="0" cy="-11" r="6" fill="#FFFFFF"/>
              <circle cx="10" cy="-3" r="6" fill="#FFFFFF"/>
              <circle cx="6" cy="9" r="6" fill="#FFFFFF"/>
              <circle cx="-6" cy="9" r="6" fill="#FFFFFF"/>
              <circle cx="-10" cy="-3" r="6" fill="#FFFFFF"/>
              <circle cx="0" cy="0" r="6.5" fill="#FACC15" stroke="#CA8A04" stroke-width="1"/>
            </g>
            <!-- Flower 2 (Hibiscus / Pink) -->
            <g transform="translate(122, 168)">
              <circle cx="0" cy="-11" r="6.5" fill="#F472B6"/>
              <circle cx="10" cy="-3" r="6.5" fill="#F472B6"/>
              <circle cx="6" cy="9" r="6.5" fill="#F472B6"/>
              <circle cx="-6" cy="9" r="6.5" fill="#F472B6"/>
              <circle cx="-10" cy="-3" r="6.5" fill="#F472B6"/>
              <circle cx="0" cy="0" r="5" fill="#FEF08A"/>
            </g>
            <!-- Flower 3 (Lavender) -->
            <g transform="translate(78, 206)">
              <circle cx="0" cy="-9" r="5.5" fill="#C084FC"/>
              <circle cx="8" cy="-2" r="5.5" fill="#C084FC"/>
              <circle cx="5" cy="8" r="5.5" fill="#C084FC"/>
              <circle cx="-5" cy="8" r="5.5" fill="#C084FC"/>
              <circle cx="-8" cy="-2" r="5.5" fill="#C084FC"/>
              <circle cx="0" cy="0" r="4.5" fill="#FDE047"/>
            </g>
            <!-- Stems & Leaves -->
            <path d="M80 144 Q82 162 76 174 M122 186 Q120 206 126 220" stroke="#22C55E" stroke-width="2.4" stroke-linecap="round" fill="none"/>
            <ellipse cx="88" cy="158" rx="6" ry="3" transform="rotate(-25 88 158)" fill="#4ADE80"/>
            <ellipse cx="114" cy="204" rx="6" ry="3" transform="rotate(25 114 204)" fill="#4ADE80"/>
          </g>
        `;

      case "surfboard-themed": {
        const miniBoards = [
          { x: 62, y: 92, rot: -16, fill: "#FB7185", stripe: "#FEF08A" },
          { x: 86, y: 84, rot: 12, fill: "#FACC15", stripe: "#FFFFFF" },
          { x: 112, y: 95, rot: -10, fill: "#4ADE80", stripe: "#FFFFFF" },
          { x: 138, y: 88, rot: 18, fill: "#38BDF8", stripe: "#FEF08A" },
          { x: 58, y: 123, rot: 16, fill: "#A855F7", stripe: "#FFFFFF" },
          { x: 88, y: 115, rot: -20, fill: "#F97316", stripe: "#FEF08A" },
          { x: 118, y: 126, rot: 14, fill: "#E11D48", stripe: "#FFFFFF" },
          { x: 141, y: 121, rot: -15, fill: "#14B8A6", stripe: "#FFFFFF" },
          { x: 67, y: 152, rot: -12, fill: "#FACC15", stripe: "#0284C7" },
          { x: 135, y: 150, rot: 16, fill: "#FB7185", stripe: "#FFFFFF" }
        ];
        const rainDrops = [
          [55, 80, 52, 91], [74, 78, 71, 89], [100, 77, 97, 88], [126, 80, 123, 91],
          [72, 108, 69, 119], [104, 105, 101, 116], [130, 107, 127, 118],
          [54, 139, 51, 150], [96, 136, 93, 147], [124, 140, 121, 151],
          [82, 158, 79, 168], [116, 156, 113, 166]
        ];
        const boardOutline = colorObj.isDark ? "#FFFFFF" : "#0F172A";
        const rainStroke = colorObj.isDark ? "#BAE6FD" : "#0284C7";
        return `
          <g>
            <!-- Rain streaks -->
            ${rainDrops
              .map(
                ([x1, y1, x2, y2]) =>
                  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${rainStroke}" stroke-width="1.35" stroke-linecap="round" opacity="0.72"/>`
              )
              .join("")}
            <!-- Raining mini surfboards -->
            ${miniBoards
              .map(
                (b) => `
              <g transform="translate(${b.x}, ${b.y}) rotate(${b.rot})">
                <path d="M0 -9 C3.2 -6 3.9 0 2.9 7.8 L0 8.8 L-2.9 7.8 C-3.9 0 -3.2 -6 0 -9 Z" fill="${b.fill}" stroke="${boardOutline}" stroke-width="1.05"/>
                <line x1="0" y1="-6.8" x2="0" y2="7" stroke="${b.stripe}" stroke-width="1.35" stroke-linecap="round"/>
              </g>
            `
              )
              .join("")}
            <!-- Curling Surf Wave & Surfer riding a surfboard -->
            <path d="M48 206 C66 184 98 172 128 184 C140 189 148 198 152 204 L152 252 L48 252 Z" fill="#0284C7" opacity="0.92"/>
            <path d="M48 210 C70 188 102 180 132 192" stroke="#E0F2FE" stroke-width="2.6" stroke-linecap="round" fill="none"/>
            <g transform="translate(96, 198) rotate(-12) scale(0.86)">
              <ellipse cx="0" cy="12" rx="28" ry="6" fill="#FB7185" stroke="#FFFFFF" stroke-width="1.6"/>
              <line x1="-22" y1="12" x2="22" y2="12" stroke="#FEF08A" stroke-width="2.4"/>
              <path d="M-3 -2 L-9 10 M4 -2 L10 10" stroke="#FDBA74" stroke-width="4" stroke-linecap="round"/>
              <path d="M-6 -4 H7 L9 3 H-7 Z" fill="#1E3A8A"/>
              <path d="M-6 -18 H6 L7 -4 H-7 Z" fill="#0EA5E9" stroke="#FFFFFF" stroke-width="1"/>
              <path d="M-6 -15 L-19 -20 M6 -15 L19 -11" stroke="#FDBA74" stroke-width="3.6" stroke-linecap="round"/>
              <circle cx="0" cy="-25" r="5.5" fill="#FDBA74" stroke="#9A3412" stroke-width="0.9"/>
              <path d="M-5 -27 Q0 -33 5 -26" stroke="#78350F" stroke-width="3" stroke-linecap="round" fill="none"/>
            </g>
            <circle cx="64" cy="212" r="2.6" fill="#FFFFFF"/>
            <circle cx="58" cy="206" r="2" fill="#E0F2FE"/>
            <path d="M48 230 Q76 220 104 230 T152 227" stroke="#FFFFFF" stroke-width="1.8" fill="none"/>
            <path d="M48 242 Q80 233 112 242 T152 239" stroke="#BAE6FD" stroke-width="1.6" fill="none"/>
          </g>
        `;
      }

      default:
        return "";
    }
  }

  /**
   * Renders the full Upright Bottle SVG.
   * Always includes the small Upright logo at the bottom of the bottle!
   */
  function renderBottleSVG({
    colorId = "light-blue",
    designId = "no-design",
    baseColorId = null,
    baseDetached = false,
    hasSmartChip = false,
    width = 220,
    height = 360
  } = {}) {
    const uid = nextUid("btl");
    const colorObj = getBottleColor(colorId);
    const baseObj = baseColorId ? getBaseColor(baseColorId) : null;

    const logoInk = colorObj.isDark ? "#FFFFFF" : "#0F172A";
    const logoAccent = colorObj.isDark ? "#38BDF8" : "#0284C7";
    const bottleShiftY = baseDetached ? -10 : 0;
    const baseShiftY = baseDetached ? 18 : 0;

    return `
      <svg width="${width}" height="${height}" viewBox="0 0 200 360" fill="none" xmlns="http://www.w3.org/2000/svg" class="bottle-svg">
        <defs>
          <!-- Bottle body clip path -->
          <clipPath id="${uid}-body-clip">
            <path d="M74 62 H126 L146 84 C150 90 152 98 152 106 V278 C152 292 142 300 128 300 H72 C58 300 48 292 48 278 V106 C48 98 50 90 54 84 L74 62 Z" />
          </clipPath>

          <!-- Cylindrical lighting overlay -->
          <linearGradient id="${uid}-cyl-light" x1="48" y1="0" x2="152" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#000000" stop-opacity="0.16"/>
            <stop offset="22%" stop-color="#FFFFFF" stop-opacity="0.28"/>
            <stop offset="45%" stop-color="#FFFFFF" stop-opacity="0.04"/>
            <stop offset="82%" stop-color="#000000" stop-opacity="0.12"/>
            <stop offset="100%" stop-color="#000000" stop-opacity="0.24"/>
          </linearGradient>

          <linearGradient id="${uid}-cap-grad" x1="70" y1="0" x2="130" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#1E293B"/>
            <stop offset="35%" stop-color="#475569"/>
            <stop offset="100%" stop-color="#0F172A"/>
          </linearGradient>
        </defs>

        <!-- Ground shadow -->
        <ellipse cx="100" cy="340" rx="${baseObj ? 62 : 52}" ry="9" fill="rgba(15, 23, 42, 0.14)"/>

        <!-- BOTTLE ASSEMBLY -->
        <g transform="translate(0, ${bottleShiftY})">
          <!-- Carry Loop & Cap -->
          <path d="M84 26 C84 14 116 14 116 26" stroke="#334155" stroke-width="5.5" stroke-linecap="round" fill="none"/>
          <rect x="70" y="26" width="60" height="24" rx="7" fill="url(#${uid}-cap-grad)"/>
          <rect x="73" y="50" width="54" height="12" rx="3" fill="${hasSmartChip ? "#0EA5E9" : "#334155"}"/>

          ${
            hasSmartChip
              ? `
            <!-- Smart Chip LED Ring & Sensor Pod -->
            <rect x="72" y="53" width="56" height="6" rx="3" fill="#38BDF8"/>
            <circle cx="100" cy="56" r="3" fill="#FFFFFF"/>
            <!-- Wireless signal arcs near neck -->
            <path d="M138 48 A10 10 0 0 1 143 58" stroke="#0EA5E9" stroke-width="2" stroke-linecap="round" fill="none"/>
            <path d="M144 43 A16 16 0 0 1 151 60" stroke="#38BDF8" stroke-width="2" stroke-linecap="round" fill="none"/>
          `
              : ""
          }

          <!-- Bottle Base Color Fill + Design Layer + Cylindrical Shading -->
          <g clip-path="url(#${uid}-body-clip)">
            <rect x="46" y="60" width="108" height="245" fill="${colorObj.hex}" />
            ${renderDesignArtwork(designId, colorObj, uid)}
            <rect x="46" y="60" width="108" height="245" fill="url(#${uid}-cyl-light)" />
            <!-- Glossy vertical highlight -->
            <rect x="61" y="76" width="8" height="212" rx="4" fill="#FFFFFF" opacity="0.22"/>
          </g>

          <!-- Bottle Outer Contour -->
          <path d="M74 62 H126 L146 84 C150 90 152 98 152 106 V278 C152 292 142 300 128 300 H72 C58 300 48 292 48 278 V106 C48 98 50 90 54 84 L74 62 Z"
                stroke="${colorObj.id === "white" ? "#94A3B8" : "rgba(15,23,42,0.22)"}" stroke-width="1.8" fill="none"/>

          <!-- Smart Chip Embedded Module Badge (if Bottle+smartness or Full Pack) -->
          ${
            hasSmartChip
              ? `
            <g transform="translate(100, 79)">
              <rect x="-24" y="-8" width="48" height="16" rx="8" fill="#0F172A" stroke="#38BDF8" stroke-width="1.4"/>
              <circle cx="-13" cy="0" r="2.8" fill="#22D3EE"/>
              <text x="4" y="3.2" text-anchor="middle" font-family="system-ui, sans-serif" font-size="7.5" font-weight="700" fill="#F8FAFC" letter-spacing="0.4">SMART</text>
            </g>
          `
              : ""
          }

          <!-- SMALL OFFICIAL UPRIGHT LOGO AT THE BOTTOM OF EVERY BOTTLE -->
          <g aria-label="Small Upright logo at bottom of bottle">
            ${
              !colorObj.isDark
                ? `<rect x="54" y="251" width="92" height="28" rx="8" fill="rgba(15,23,42,0.82)" />`
                : `<rect x="54" y="251" width="92" height="28" rx="8" fill="rgba(0,0,0,0.38)" />`
            }
            <image href="logo.png" x="57" y="252.5" width="86" height="25" preserveAspectRatio="xMidYMid meet" />
          </g>
        </g>

        <!-- ATTACHABLE / DETACHABLE STABLE BASE CUP -->
        ${
          baseObj
            ? `
          <g transform="translate(0, ${baseShiftY})">
            ${
              baseDetached
                ? `
              <!-- Snap-fit dashed arrows when previewing detached state -->
              <path d="M72 293 V308 M128 293 V308" stroke="#0284C7" stroke-width="1.8" stroke-dasharray="3 3"/>
              <path d="M68 298 L72 292 L76 298 M124 298 L128 292 L132 298" stroke="#0284C7" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
            `
                : ""
            }
            <!-- Cup interior rim (shows it's a cup) -->
            <ellipse cx="100" cy="285" rx="54" ry="6" fill="${baseObj.accent}" opacity="0.55"/>
            <!-- Cup outer body -->
            <path d="M44 284 C44 288 156 288 156 284 L163 318 C165 326 156 332 145 332 H55 C44 332 35 326 37 318 L44 284 Z"
                  fill="${baseObj.hex}" stroke="rgba(15,23,42,0.28)" stroke-width="1.8"/>
            <!-- Highlight & grip ribs on cup -->
            <path d="M56 290 L52 326" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round" opacity="0.22"/>
            <path d="M56 306 H144 M54 316 H146" stroke="${baseObj.isDark ? "rgba(255,255,255,0.24)" : "rgba(15,23,42,0.16)"}" stroke-width="1.6" stroke-linecap="round"/>
            <!-- Non-slip wide bottom ring -->
            <rect x="44" y="328" width="112" height="6" rx="3" fill="${baseObj.accent}"/>
          </g>
        `
            : ""
        }
      </svg>
    `;
  }

  /**
   * Renders a standalone attachable/detachable cup base (for the "Bases" screen).
   */
  function renderBaseOnlySVG({
    baseColorId = "light-blue",
    showFitPreview = true,
    width = 210,
    height = 220
  } = {}) {
    const baseObj = getBaseColor(baseColorId);
    return `
      <svg width="${width}" height="${height}" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" class="base-svg">
        <ellipse cx="100" cy="176" rx="68" ry="10" fill="rgba(15, 23, 42, 0.14)"/>

        ${
          showFitPreview
            ? `
          <!-- Ghost standard bottle silhouette showing snap-in fit -->
          <path d="M56 18 V88 C56 96 63 102 74 102 H126 C137 102 144 96 144 88 V18" stroke="#94A3B8" stroke-width="2" stroke-dasharray="5 4" fill="rgba(148,163,184,0.08)"/>
          <path d="M100 66 V92 M100 92 L93 85 M100 92 L107 85" stroke="#0284C7" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
          <text x="100" y="42" text-anchor="middle" font-family="system-ui, sans-serif" font-size="8.5" font-weight="700" fill="#64748B">Fits Standard</text>
          <text x="100" y="53" text-anchor="middle" font-family="system-ui, sans-serif" font-size="8.5" font-weight="700" fill="#64748B">Bottle</text>
        `
            : ""
        }

        <!-- Cup cavity -->
        <ellipse cx="100" cy="112" rx="58" ry="12" fill="${baseObj.accent}" stroke="rgba(15,23,42,0.22)" stroke-width="1.6"/>
        <ellipse cx="100" cy="113" rx="48" ry="8" fill="rgba(15,23,42,0.28)"/>

        <!-- Cup body -->
        <path d="M42 112 C42 121 158 121 158 112 L166 158 C168 167 158 174 146 174 H54 C42 174 32 167 34 158 L42 112 Z"
              fill="${baseObj.hex}" stroke="rgba(15,23,42,0.28)" stroke-width="1.8"/>

        <!-- Gloss highlight -->
        <path d="M56 124 L50 164" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round" opacity="0.25"/>
        <!-- Grip lines -->
        <path d="M55 142 H145 M52 154 H148" stroke="${baseObj.isDark ? "rgba(255,255,255,0.25)" : "rgba(15,23,42,0.16)"}" stroke-width="1.8" stroke-linecap="round"/>
        <!-- Weighted grip bottom foot -->
        <rect x="43" y="168" width="114" height="7" rx="3.5" fill="${baseObj.accent}"/>
        <text x="100" y="137" text-anchor="middle" font-family="system-ui, sans-serif" font-size="9" font-weight="800" fill="${baseObj.isDark ? "#FFFFFF" : "#0F172A"}" opacity="0.85" letter-spacing="1">UPRIGHT</text>
      </svg>
    `;
  }

  /**
   * Cute little SVG illustration for each of the 8 holiday deals.
   */
  function renderHolidayIconSVG(holidayId, size = 44) {
    let inner = "";
    switch (holidayId) {
      case "winter-holiday":
        // Cute wrapped holiday gift box + snowflake
        inner = `
          <rect x="10" y="20" width="28" height="20" rx="4" fill="#38BDF8" stroke="#E0F2FE" stroke-width="1.8"/>
          <rect x="8" y="15" width="32" height="7" rx="2.5" fill="#0EA5E9" stroke="#E0F2FE" stroke-width="1.6"/>
          <rect x="21" y="15" width="6" height="25" fill="#FACC15"/>
          <path d="M24 15 C18 8 12 12 16 15 M24 15 C30 8 36 12 32 15" stroke="#FDE047" stroke-width="2.4" stroke-linecap="round" fill="none"/>
          <circle cx="40" cy="9" r="2" fill="#FFFFFF"/>
          <circle cx="9" cy="10" r="1.5" fill="#BAE6FD"/>
        `;
        break;

      case "valentines":
        // Cute glossy heart with sparkle
        inner = `
          <path d="M24 41 C24 41 7 30 7 18 C7 11.5 12 7 17.5 7 C21 7 23.2 9 24 11 C24.8 9 27 7 30.5 7 C36 7 41 11.5 41 18 C41 30 24 41 24 41 Z"
                fill="#F43F5E" stroke="#FDA4AF" stroke-width="1.8"/>
          <path d="M13 16 C13 13 15.5 11.5 17.5 12" stroke="#FFE4E6" stroke-width="2.4" stroke-linecap="round" fill="none"/>
          <circle cx="37" cy="9" r="1.8" fill="#FDE047"/>
        `;
        break;

      case "earth-day":
        // Cute smiling Earth globe with green continents + sprout
        inner = `
          <circle cx="24" cy="25" r="16" fill="#0284C7" stroke="#BAE6FD" stroke-width="1.8"/>
          <path d="M13 19 C17 15 22 17 21 22 C20 26 15 27 12 24 Z" fill="#4ADE80"/>
          <path d="M26 15 C32 15 37 20 35 26 C33 30 28 31 27 26 C26 22 24 19 26 15 Z" fill="#22C55E"/>
          <path d="M18 32 C22 30 26 32 27 36 C23 39 18 37 18 32 Z" fill="#4ADE80"/>
          <circle cx="19" cy="24" r="1.4" fill="#0F172A"/>
          <circle cx="29" cy="24" r="1.4" fill="#0F172A"/>
          <path d="M21 28 Q24 31 27 28" stroke="#0F172A" stroke-width="1.5" stroke-linecap="round" fill="none"/>
          <path d="M24 9 V5 M24 6 C27 3 31 4 30 7 C28 8 25 8 24 6 Z" stroke="#4ADE80" stroke-width="1.8" fill="#4ADE80" stroke-linecap="round"/>
        `;
        break;

      case "mothers-fathers":
        // Cute blooming flower + tie/heart gift
        inner = `
          <g transform="translate(17, 22)">
            <circle cx="0" cy="-8" r="5" fill="#F472B6"/>
            <circle cx="8" cy="-2" r="5" fill="#F472B6"/>
            <circle cx="5" cy="7" r="5" fill="#F472B6"/>
            <circle cx="-5" cy="7" r="5" fill="#F472B6"/>
            <circle cx="-8" cy="-2" r="5" fill="#F472B6"/>
            <circle cx="0" cy="0" r="4.5" fill="#FDE047"/>
            <path d="M0 10 V20" stroke="#4ADE80" stroke-width="2.4" stroke-linecap="round"/>
          </g>
          <g transform="translate(34, 24)">
            <polygon points="-3,-10 3,-10 2,-5 -2,-5" fill="#38BDF8"/>
            <polygon points="-2,-5 2,-5 5,11 0,16 -5,11" fill="#0EA5E9" stroke="#BAE6FD" stroke-width="1.3"/>
          </g>
        `;
        break;

      case "memorial-summer":
        // Cute bright sun + summer ocean wave
        inner = `
          <circle cx="24" cy="18" r="9" fill="#FACC15" stroke="#FEF08A" stroke-width="1.6"/>
          <path d="M24 4 V7 M11 9 L13.5 11.5 M37 9 L34.5 11.5 M7 19 H10 M38 19 H41" stroke="#FDE047" stroke-width="2" stroke-linecap="round"/>
          <path d="M6 31 Q13 24 20 30 T34 29 T42 31 V40 H6 Z" fill="#0EA5E9" stroke="#BAE6FD" stroke-width="1.5"/>
          <path d="M9 35 Q16 32 23 35 T39 34" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" fill="none"/>
        `;
        break;

      case "back-to-school":
        // Cute school backpack with pocket & pencil
        inner = `
          <path d="M18 13 C18 8 30 8 30 13" stroke="#93C5FD" stroke-width="2.6" stroke-linecap="round" fill="none"/>
          <rect x="11" y="13" width="26" height="28" rx="8" fill="#2563EB" stroke="#93C5FD" stroke-width="1.6"/>
          <rect x="15" y="25" width="18" height="12" rx="4" fill="#1D4ED8" stroke="#BAE6FD" stroke-width="1.3"/>
          <path d="M17 20 H31" stroke="#FACC15" stroke-width="2.5" stroke-linecap="round"/>
          <circle cx="24" cy="30" r="1.8" fill="#FDE047"/>
        `;
        break;

      case "halloween":
        // Cute glowing Jack-o'-lantern pumpkin
        inner = `
          <path d="M24 12 C24 8 27 7 29 8" stroke="#4ADE80" stroke-width="2.8" stroke-linecap="round" fill="none"/>
          <ellipse cx="24" cy="27" rx="16" ry="13" fill="#F97316" stroke="#FED7AA" stroke-width="1.5"/>
          <ellipse cx="24" cy="27" rx="8.5" ry="13" fill="#FB923C" opacity="0.55"/>
          <polygon points="16,24 19,20 21,24" fill="#FEF08A"/>
          <polygon points="27,24 29,20 32,24" fill="#FEF08A"/>
          <path d="M17 31 Q24 36 31 31" stroke="#FEF08A" stroke-width="2.2" stroke-linecap="round" fill="none"/>
        `;
        break;

      case "black-friday":
      default:
        // Cute shopping tag + golden lightning bolt
        inner = `
          <path d="M10 14 L25 9 L39 23 L24 39 L10 25 Z" fill="#1E293B" stroke="#FACC15" stroke-width="1.8" stroke-linejoin="round"/>
          <circle cx="17" cy="17" r="2.2" fill="#FACC15"/>
          <polygon points="26,16 20,25 25,25 22,34 31,23 26,23" fill="#FDE047"/>
        `;
        break;
    }

    return `
      <svg width="${size}" height="${size}" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" class="holiday-mini-pic" aria-hidden="true">
        ${inner}
      </svg>
    `;
  }

  return {
    renderLogoSVG,
    renderBottleSVG,
    renderBaseOnlySVG,
    renderHolidayIconSVG
  };
})();
