// js/visualizer.js - Realistic Human Muscle Biomechanical & Anatomical Visualization Engine
// Implements authentic human anatomy, detailed athletic musculature, and prominent commercial gym equipment.

export class ExerciseVisualizer {
  constructor() {
    this.animationSpeed = 2.5;
  }

  /**
   * Generates interactive card with Realistic Anatomical Muscle Visualizer
   * @param {Object} exercise - Exercise data object
   * @param {string} mode - 'animated' | 'anatomy' | 'angles'
   */
  renderExerciseSVG(exercise, mode = 'animated') {
    const visualType = exercise.visualType || 'bench_press';
    const svgContent = this.getSVGContent(visualType, exercise, mode);

    return `
      <div class="exercise-visualizer-container" data-exercise-id="${exercise.id}">
        <div class="visualizer-header">
          <div class="visualizer-badges">
            <span class="badge badge-primary">${exercise.category}</span>
            <span class="badge badge-equip">${exercise.equipment}</span>
          </div>
          <div class="visual-mode-controls">
            <button class="mode-btn ${mode === 'animated' ? 'active' : ''}" data-mode="animated" title="Realistic Muscular Motion Animation">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>
              Muscle Motion
            </button>
            <button class="mode-btn ${mode === 'anatomy' ? 'active' : ''}" data-mode="anatomy" title="Full Anatomical Muscle Atlas & Activation Heatmap">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2a4 4 0 0 0-4 4v1H6a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h1v7a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2v-7h1a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2V6a4 4 0 0 0-4-4z"></path></svg>
              Muscle Heatmap
            </button>
            <button class="mode-btn ${mode === 'angles' ? 'active' : ''}" data-mode="angles" title="Biomechanical Angles & Alignment Guides">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><path d="M12 6v6l4 2"></path></svg>
              Joint Angles
            </button>
          </div>
        </div>

        <div class="svg-canvas-wrapper mode-${mode}">
          ${svgContent}
        </div>

        <div class="visualizer-footer">
          <div class="form-golden-cue">
            <span class="golden-cue-icon">★</span>
            <span class="golden-cue-text"><strong>Anatomical Cue:</strong> ${exercise.formSummary}</span>
          </div>
          <div class="muscle-legend">
            <div class="legend-item"><span class="legend-dot primary"></span> Primary Driver: <strong>${exercise.primaryMuscles.join(', ')}</strong></div>
            <div class="legend-item"><span class="legend-dot secondary"></span> Stabilizer: <strong>${exercise.secondaryMuscles.slice(0, 2).join(', ')}</strong></div>
          </div>
        </div>
      </div>
    `;
  }

  getSVGContent(visualType, exercise, mode) {
    if (mode === 'anatomy') {
      return this.renderAnatomicalBodyHeatmap(exercise);
    }

    switch (visualType) {
      case 'bench_press':
      case 'incline_press':
        return this.renderRealisticBenchPressSVG(exercise, mode);
      case 'dips':
        return this.renderRealisticTricepPushdownSVG(exercise, mode);
      case 'squat':
      case 'leg_press':
      case 'split_squat':
      case 'leg_extension':
        return this.renderRealisticSquatSVG(exercise, mode);
      case 'deadlift':
      case 'rdl':
      case 'leg_curl':
        return this.renderRealisticDeadliftSVG(exercise, mode);
      case 'lat_pulldown':
      case 'bent_row':
      case 'seated_row':
        return this.renderRealisticLatPulldownSVG(exercise, mode);
      case 'overhead_press':
        return this.renderRealisticOverheadPressSVG(exercise, mode);
      case 'lateral_raise':
      case 'cable_flye':
        return this.renderRealisticLateralRaiseSVG(exercise, mode);
      case 'bicep_curl':
        return this.renderRealisticBicepCurlSVG(exercise, mode);
      case 'tricep_pushdown':
      case 'overhead_tricep':
      case 'face_pull':
        return this.renderRealisticTricepPushdownSVG(exercise, mode);
      case 'calf_raise':
      case 'standing_calf':
        return this.renderRealisticCalfRaiseSVG(exercise, mode);
      case 'core_raise':
      case 'woodchopper':
        return this.renderRealisticCoreSVG(exercise, mode);
      case 'cardio_walk':
      case 'mobility_flow':
        return this.renderAnatomicalBodyHeatmap(exercise);
      default:
        return this.renderRealisticBenchPressSVG(exercise, mode);
    }
  }

  // =========================================================================
  // SHARED ANATOMICAL & GYM EQUIPMENT SHADERS
  // =========================================================================
  getAnatomicalDefs() {
    return `
      <defs>
        <!-- Dark Gym Vignette Atmosphere -->
        <radialGradient id="gymVignette" cx="50%" cy="50%" r="75%">
          <stop offset="0%" stop-color="#141d2e" />
          <stop offset="60%" stop-color="#0a0f1d" />
          <stop offset="100%" stop-color="#04060c" />
        </radialGradient>

        <!-- Athletic Human Muscular Flesh (Warm Living Muscle Tone) -->
        <linearGradient id="humanFleshBase" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#c58c6a" />
          <stop offset="45%" stop-color="#ab7353" />
          <stop offset="100%" stop-color="#7e4c32" />
        </linearGradient>

        <linearGradient id="humanFleshShade" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#9b6345" />
          <stop offset="100%" stop-color="#693b22" />
        </linearGradient>

        <linearGradient id="humanFleshHighlight" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#deb091" />
          <stop offset="100%" stop-color="#c58c6a" />
        </linearGradient>

        <!-- Contracting Active Muscle Fire (Primary Driver) -->
        <linearGradient id="muscleActiveCrimson" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#ff3b4e" />
          <stop offset="35%" stop-color="#ff6b81" />
          <stop offset="70%" stop-color="#ee5253" />
          <stop offset="100%" stop-color="#b33939" />
        </linearGradient>

        <!-- Secondary Stabilizer Glowing Cyan -->
        <linearGradient id="muscleStabilizerCyan" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#00f2fe" />
          <stop offset="70%" stop-color="#4facfe" />
          <stop offset="100%" stop-color="#0984e3" />
        </linearGradient>

        <filter id="muscleGlowFilter" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="3.5" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>

        <!-- Commercial Steel Rack Uprights (3x3" Box Steel) -->
        <linearGradient id="steelRackGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#1e293b" />
          <stop offset="50%" stop-color="#334155" />
          <stop offset="100%" stop-color="#0f172a" />
        </linearGradient>

        <!-- Competition Urethane / Cast Iron Red Plates -->
        <linearGradient id="plateRedGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#ef4444" />
          <stop offset="40%" stop-color="#dc2626" />
          <stop offset="100%" stop-color="#991b1b" />
        </linearGradient>

        <!-- Textured Leather Bench Surface -->
        <linearGradient id="leatherBenchGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#1e293b" />
          <stop offset="50%" stop-color="#0f172a" />
          <stop offset="100%" stop-color="#020617" />
        </linearGradient>

        <!-- Heavy Iron Hex Dumbbell -->
        <linearGradient id="hexIronGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#334155" />
          <stop offset="50%" stop-color="#1e293b" />
          <stop offset="100%" stop-color="#0f172a" />
        </linearGradient>
      </defs>
    `;
  }

  // =========================================================================
  // 1. STANDING OVERHEAD BARBELL PRESS (OHP) - ACTUAL HUMAN & CLEAR EQUIPMENT
  // =========================================================================
  renderRealisticOverheadPressSVG(exercise, mode) {
    const isAngles = mode === 'angles';

    return `
      <svg class="exercise-svg" viewBox="0 0 620 350" xmlns="http://www.w3.org/2000/svg">
        ${this.getAnatomicalDefs()}

        <!-- Studio Atmosphere -->
        <rect width="620" height="350" fill="url(#gymVignette)" />
        <rect x="20" y="320" width="580" height="25" fill="#0c1322" stroke="#1e293b" stroke-width="1.5" />
        <line x1="20" y1="320" x2="600" y2="320" stroke="#38bdf8" stroke-width="1.5" opacity="0.6" />

        <!-- ================= COMMERCIAL SQUAT/PRESS RACK (CLEARLY VISIBLE) ================= -->
        <g id="squatRack">
          <rect x="95" y="45" width="22" height="275" rx="2" fill="url(#steelRackGrad)" stroke="#334155" stroke-width="1.5" />
          <g fill="#090e18" stroke="#1e293b" stroke-width="0.8">
            <circle cx="106" cy="70" r="2.5" />
            <circle cx="106" cy="95" r="2.5" />
            <circle cx="106" cy="120" r="2.5" />
            <circle cx="106" cy="145" r="2.5" />
            <circle cx="106" cy="170" r="2.5" />
            <circle cx="106" cy="195" r="2.5" />
            <circle cx="106" cy="220" r="2.5" />
          </g>
          <polygon points="117,120 135,120 135,130 117,126" fill="#64748b" stroke="#334155" stroke-width="1" />

          <rect x="503" y="45" width="22" height="275" rx="2" fill="url(#steelRackGrad)" stroke="#334155" stroke-width="1.5" />
          <g fill="#090e18" stroke="#1e293b" stroke-width="0.8">
            <circle cx="514" cy="70" r="2.5" />
            <circle cx="514" cy="95" r="2.5" />
            <circle cx="514" cy="120" r="2.5" />
            <circle cx="514" cy="145" r="2.5" />
            <circle cx="514" cy="170" r="2.5" />
            <circle cx="514" cy="195" r="2.5" />
            <circle cx="514" cy="220" r="2.5" />
          </g>
          <polygon points="503,120 485,120 485,130 503,126" fill="#64748b" stroke="#334155" stroke-width="1" />

          <rect x="95" y="45" width="430" height="12" fill="#1e293b" stroke="#334155" stroke-width="1.5" />
        </g>

        <!-- ================= ACTUAL HUMAN MUSCULAR ATHLETE ================= -->
        <g id="humanAthlete">
          <!-- Shoes (Planted Stable Tripod Footing) -->
          <g id="shoes">
            <path d="M 270 312 L 270 320 L 242 320 Q 238 318 244 312 Z" fill="#0f172a" stroke="#00f2fe" stroke-width="1.5" />
            <polygon points="244,320 270,320 270,317 244,317" fill="#ffffff" />
            <line x1="248" y1="315" x2="266" y2="315" stroke="#38bdf8" stroke-width="1" />

            <path d="M 350 312 L 350 320 L 378 320 Q 382 318 376 312 Z" fill="#0f172a" stroke="#00f2fe" stroke-width="1.5" />
            <polygon points="350,320 376,320 376,317 350,317" fill="#ffffff" />
            <line x1="354" y1="315" x2="372" y2="315" stroke="#38bdf8" stroke-width="1" />
          </g>

          <!-- Muscular Calves (Gastrocnemius Medial & Lateral Bellies) -->
          <g id="calves">
            <path d="M 268 256 Q 250 278 256 312 L 272 312 Q 278 288 274 256 Z" fill="url(#humanFleshBase)" stroke="#693b22" stroke-width="1.2" />
            <path d="M 258 272 Q 254 286 260 298" stroke="url(#humanFleshHighlight)" stroke-width="2" stroke-linecap="round" fill="none" opacity="0.6" />

            <path d="M 352 256 Q 370 278 364 312 L 348 312 Q 342 288 346 256 Z" fill="url(#humanFleshBase)" stroke="#693b22" stroke-width="1.2" />
            <path d="M 362 272 Q 366 286 360 298" stroke="url(#humanFleshHighlight)" stroke-width="2" stroke-linecap="round" fill="none" opacity="0.6" />
          </g>

          <!-- Knee Joints & Patellae -->
          <ellipse cx="270" cy="254" rx="7" ry="5.5" fill="#a06b4c" stroke="#693b22" stroke-width="1" />
          <ellipse cx="350" cy="254" rx="7" ry="5.5" fill="#a06b4c" stroke="#693b22" stroke-width="1" />

          <!-- Muscular Thighs (Vastus Lateralis Sweep & Vastus Medialis Teardrop) -->
          <g id="quadriceps">
            <path d="M 284 190 Q 248 210 256 254 Q 268 258 274 254 Q 292 225 292 190 Z" fill="url(#humanFleshBase)" stroke="#693b22" stroke-width="1.2" />
            <path d="M 276 238 Q 270 248 276 254 Q 282 248 276 238 Z" fill="url(#humanFleshHighlight)" stroke="#7e4c32" stroke-width="0.8" opacity="0.9" />
            <path d="M 256 210 Q 252 230 260 246" stroke="url(#humanFleshHighlight)" stroke-width="2.5" stroke-linecap="round" fill="none" opacity="0.5" />

            <path d="M 336 190 Q 372 210 364 254 Q 352 258 346 254 Q 328 225 328 190 Z" fill="url(#humanFleshBase)" stroke="#693b22" stroke-width="1.2" />
            <path d="M 344 238 Q 350 248 344 254 Q 338 248 344 238 Z" fill="url(#humanFleshHighlight)" stroke="#7e4c32" stroke-width="0.8" opacity="0.9" />
            <path d="M 364 210 Q 368 230 360 246" stroke="url(#humanFleshHighlight)" stroke-width="2.5" stroke-linecap="round" fill="none" opacity="0.5" />

            <polygon points="290,190 330,190 310,225" fill="#7e4c32" />
          </g>

          <!-- Pelvis & Athletic Waistband -->
          <path d="M 280 186 Q 310 190 340 186 L 336 205 Q 310 212 284 205 Z" fill="#0f172a" stroke="#00f2fe" stroke-width="1.2" />

          <!-- ================= TORSO, 6-PACK ABS & OBLIQUES ================= -->
          <g id="torsoMusculature">
            <path d="M 272 130 Q 275 158 282 186 L 338 186 Q 345 158 348 130 Z" fill="url(#humanFleshBase)" stroke="#693b22" stroke-width="1.2" />

            <g fill="url(#humanFleshHighlight)" stroke="#693b22" stroke-width="1">
              <rect x="296" y="140" width="12" height="11" rx="2.5" />
              <rect x="312" y="140" width="12" height="11" rx="2.5" />
              <rect x="296" y="154" width="12" height="11" rx="2.5" />
              <rect x="312" y="154" width="12" height="11" rx="2.5" />
              <rect x="297" y="168" width="11" height="12" rx="2.5" />
              <rect x="312" y="168" width="11" height="12" rx="2.5" />
            </g>

            <line x1="310" y1="136" x2="310" y2="183" stroke="#693b22" stroke-width="1.8" />
            <ellipse cx="310" cy="174" rx="1.5" ry="2" fill="#542c16" />

            <g stroke="#693b22" stroke-width="1.2" stroke-linecap="round" opacity="0.75">
              <line x1="278" y1="146" x2="288" y2="152" />
              <line x1="280" y1="156" x2="290" y2="162" />
              <line x1="342" y1="146" x2="332" y2="152" />
              <line x1="340" y1="156" x2="330" y2="162" />
            </g>
          </g>

          <!-- ================= PECTORALIS MAJOR (CHEST) ================= -->
          <g id="pectoralisMajor">
            <path d="M 276 126 Q 308 130 309 142 Q 304 148 278 143 Q 272 134 276 126 Z" fill="url(#humanFleshHighlight)" stroke="#693b22" stroke-width="1.2" />
            <line x1="284" y1="132" x2="304" y2="136" stroke="#ffffff" stroke-width="0.8" opacity="0.4" />

            <path d="M 344 126 Q 312 130 311 142 Q 316 148 342 143 Q 348 134 344 126 Z" fill="url(#humanFleshHighlight)" stroke="#693b22" stroke-width="1.2" />
            <line x1="336" y1="132" x2="316" y2="136" stroke="#ffffff" stroke-width="0.8" opacity="0.4" />

            <line x1="310" y1="124" x2="310" y2="144" stroke="#693b22" stroke-width="1.6" />
          </g>

          <!-- ================= ATHLETIC HEAD, NECK & TRAPEZIUS ================= -->
          <g id="headNeckTraps">
            <path d="M 288 112 Q 310 106 332 112 L 344 128 L 276 128 Z" fill="url(#humanFleshBase)" stroke="#693b22" stroke-width="1" />
            <line x1="298" y1="102" x2="307" y2="122" stroke="#8c5335" stroke-width="2.2" stroke-linecap="round" />
            <line x1="322" y1="102" x2="313" y2="122" stroke="#8c5335" stroke-width="2.2" stroke-linecap="round" />

            <path d="M 294 74 Q 310 60 326 74 Q 330 84 326 88 Q 310 76 294 88 Z" fill="#1e293b" />
            <path d="M 298 76 Q 310 70 322 76 Q 328 86 325 96 Q 322 106 318 108 Q 310 112 302 108 Q 298 106 295 96 Q 292 86 298 76 Z" 
                  fill="url(#humanFleshBase)" stroke="#693b22" stroke-width="1.4" />
            <line x1="303" y1="86" x2="309" y2="86" stroke="#334155" stroke-width="1.5" stroke-linecap="round" />
            <line x1="311" y1="86" x2="317" y2="86" stroke="#334155" stroke-width="1.5" stroke-linecap="round" />
            <line x1="310" y1="87" x2="310" y2="94" stroke="#8c5335" stroke-width="1.2" stroke-linecap="round" />
            <line x1="306" y1="99" x2="314" y2="99" stroke="#693b22" stroke-width="1.4" stroke-linecap="round" />
          </g>

          <!-- ================= ACTIVE DELTOIDS (SHOULDER CANNONBALLS) ================= -->
          <g id="activeDeltoidCaps" filter="url(#muscleGlowFilter)">
            <path d="M 276 124 Q 250 126 250 144 Q 254 158 272 154 Q 280 148 276 124 Z" fill="url(#muscleActiveCrimson)">
              <animate attributeName="opacity" values="0.65;1;0.65" dur="2.6s" repeatCount="indefinite" />
            </path>
            <path d="M 268 130 Q 258 140 264 150 M 272 128 Q 264 140 268 151" stroke="#ffffff" stroke-width="0.8" opacity="0.7" fill="none" />

            <path d="M 344 124 Q 370 126 370 144 Q 366 158 348 154 Q 340 148 344 124 Z" fill="url(#muscleActiveCrimson)">
              <animate attributeName="opacity" values="0.65;1;0.65" dur="2.6s" repeatCount="indefinite" />
            </path>
            <path d="M 352 130 Q 362 140 356 150 M 348 128 Q 356 140 352 151" stroke="#ffffff" stroke-width="0.8" opacity="0.7" fill="none" />
          </g>

          <!-- ================= SYNCHRONIZED MUSCULAR ARMS ================= -->
          <!-- LEFT ARM -->
          <g id="leftArmMuscular">
            <path d="M 264 134 L 242 175 L 244 120" stroke="url(#humanFleshBase)" stroke-width="15" stroke-linecap="round" stroke-linejoin="round" fill="none">
              <animate attributeName="d"
                values="M 264 134 L 242 175 L 244 120;
                        M 264 126 L 262 78 L 260 34;
                        M 264 134 L 242 175 L 244 120"
                dur="2.6s" repeatCount="indefinite" />
            </path>
            <ellipse cx="242" cy="175" rx="6.5" ry="11" fill="url(#muscleStabilizerCyan)" opacity="0.85">
              <animate attributeName="cx" values="242;262;242" dur="2.6s" repeatCount="indefinite" />
              <animate attributeName="cy" values="175;78;175" dur="2.6s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0.4;0.95;0.4" dur="2.6s" repeatCount="indefinite" />
            </ellipse>
            <circle cx="244" cy="120" r="7.5" fill="#ab7353" stroke="#693b22" stroke-width="1.4">
              <animate attributeName="cx" values="244;260;244" dur="2.6s" repeatCount="indefinite" />
              <animate attributeName="cy" values="120;34;120" dur="2.6s" repeatCount="indefinite" />
            </circle>
          </g>

          <!-- RIGHT ARM -->
          <g id="rightArmMuscular">
            <path d="M 356 134 L 378 175 L 376 120" stroke="url(#humanFleshBase)" stroke-width="15" stroke-linecap="round" stroke-linejoin="round" fill="none">
              <animate attributeName="d"
                values="M 356 134 L 378 175 L 376 120;
                        M 356 126 L 358 78 L 360 34;
                        M 356 134 L 378 175 L 376 120"
                dur="2.6s" repeatCount="indefinite" />
            </path>
            <ellipse cx="378" cy="175" rx="6.5" ry="11" fill="url(#muscleStabilizerCyan)" opacity="0.85">
              <animate attributeName="cx" values="378;358;378" dur="2.6s" repeatCount="indefinite" />
              <animate attributeName="cy" values="175;78;175" dur="2.6s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0.4;0.95;0.4" dur="2.6s" repeatCount="indefinite" />
            </ellipse>
            <circle cx="376" cy="120" r="7.5" fill="#ab7353" stroke="#693b22" stroke-width="1.4">
              <animate attributeName="cx" values="376;360;376" dur="2.6s" repeatCount="indefinite" />
              <animate attributeName="cy" values="120;34;120" dur="2.6s" repeatCount="indefinite" />
            </circle>
          </g>

          <!-- ================= PROMINENT OLYMPIC BARBELL & BUMPER PLATES ================= -->
          <g id="olympicBarbellAssembly">
            <!-- Chrome Barbell Bar (Solid, Bright Chrome with 3D Depth) -->
            <line x1="135" y1="120" x2="485" y2="120" stroke="#f8fafc" stroke-width="6.5" stroke-linecap="round">
              <animate attributeName="y1" values="120;34;120" dur="2.6s" repeatCount="indefinite" />
              <animate attributeName="y2" values="120;34;120" dur="2.6s" repeatCount="indefinite" />
            </line>
            <!-- Chrome Highlight Core -->
            <line x1="135" y1="119.2" x2="485" y2="119.2" stroke="#ffffff" stroke-width="2" stroke-linecap="round">
              <animate attributeName="y1" values="119.2;33.2;119.2" dur="2.6s" repeatCount="indefinite" />
              <animate attributeName="y2" values="119.2;33.2;119.2" dur="2.6s" repeatCount="indefinite" />
            </line>
            <!-- Knurling Grip Texture Bands -->
            <line x1="225" y1="120" x2="255" y2="120" stroke="#94a3b8" stroke-width="6.5" stroke-dasharray="2,2">
              <animate attributeName="y1" values="120;34;120" dur="2.6s" repeatCount="indefinite" />
              <animate attributeName="y2" values="120;34;120" dur="2.6s" repeatCount="indefinite" />
            </line>
            <line x1="365" y1="120" x2="395" y2="120" stroke="#94a3b8" stroke-width="6.5" stroke-dasharray="2,2">
              <animate attributeName="y1" values="120;34;120" dur="2.6s" repeatCount="indefinite" />
              <animate attributeName="y2" values="120;34;120" dur="2.6s" repeatCount="indefinite" />
            </line>

            <!-- LEFT WEIGHT PLATES & COLLAR -->
            <rect x="194" y="106" width="6" height="28" rx="2" fill="#475569" stroke="#1e293b" stroke-width="1">
              <animate attributeName="y" values="106;20;106" dur="2.6s" repeatCount="indefinite" />
            </rect>
            <rect x="176" y="78" width="18" height="84" rx="4" fill="url(#plateRedGrad)" stroke="#1e293b" stroke-width="1.8">
              <animate attributeName="y" values="78;-8;78" dur="2.6s" repeatCount="indefinite" />
            </rect>
            <circle cx="185" cy="120" r="7" fill="#64748b" stroke="#0f172a" stroke-width="1.2">
              <animate attributeName="cy" values="120;34;120" dur="2.6s" repeatCount="indefinite" />
            </circle>
            <circle cx="185" cy="120" r="3.5" fill="#f8fafc">
              <animate attributeName="cy" values="120;34;120" dur="2.6s" repeatCount="indefinite" />
            </circle>
            <rect x="166" y="108" width="8" height="24" rx="2" fill="#f59e0b" stroke="#0f172a" stroke-width="1">
              <animate attributeName="y" values="108;22;108" dur="2.6s" repeatCount="indefinite" />
            </rect>

            <!-- RIGHT WEIGHT PLATES & COLLAR -->
            <rect x="420" y="106" width="6" height="28" rx="2" fill="#475569" stroke="#1e293b" stroke-width="1">
              <animate attributeName="y" values="106;20;106" dur="2.6s" repeatCount="indefinite" />
            </rect>
            <rect x="426" y="78" width="18" height="84" rx="4" fill="url(#plateRedGrad)" stroke="#1e293b" stroke-width="1.8">
              <animate attributeName="y" values="78;-8;78" dur="2.6s" repeatCount="indefinite" />
            </rect>
            <circle cx="435" cy="120" r="7" fill="#64748b" stroke="#0f172a" stroke-width="1.2">
              <animate attributeName="cy" values="120;34;120" dur="2.6s" repeatCount="indefinite" />
            </circle>
            <circle cx="435" cy="120" r="3.5" fill="#f8fafc">
              <animate attributeName="cy" values="120;34;120" dur="2.6s" repeatCount="indefinite" />
            </circle>
            <rect x="446" y="108" width="8" height="24" rx="2" fill="#f59e0b" stroke="#0f172a" stroke-width="1">
              <animate attributeName="y" values="108;22;108" dur="2.6s" repeatCount="indefinite" />
            </rect>
          </g>
        </g>

        <!-- ================= BIOMECHANICAL ANGLES OVERLAY ================= -->
        ${isAngles ? `
          <line x1="310" y1="15" x2="310" y2="320" stroke="#00f2fe" stroke-width="2" stroke-dasharray="4,4" />
          <text x="318" y="45" fill="#00f2fe" font-size="10" font-weight="800">Vertical Gravity Line</text>

          <circle cx="310" cy="34" r="14" fill="none" stroke="#22c55e" stroke-width="2" stroke-dasharray="3,3" />
          <rect x="40" y="30" width="210" height="42" rx="6" fill="#090e18" stroke="#22c55e" stroke-width="1.5" />
          <text x="50" y="48" fill="#22c55e" font-size="11" font-weight="800">✓ HEAD THROUGH AT LOCKOUT</text>
          <text x="50" y="62" fill="#94a3b8" font-size="9.5">Push head through window to stack spine</text>

          <rect x="380" y="240" width="200" height="42" rx="6" fill="#090e18" stroke="#f59e0b" stroke-width="1.5" />
          <text x="390" y="258" fill="#f59e0b" font-size="11" font-weight="800">✓ GLUTES & ABS BRACED</text>
          <text x="390" y="272" fill="#94a3b8" font-size="9.5">Prevents dangerous lumbar hyperextension</text>
        ` : ''}
      </svg>
    `;
  }

  // =========================================================================
  // 2. REALISTIC BENCH PRESS - PADDED COMMERCIAL BENCH & OLYMPIC BARBELL
  // =========================================================================
  renderRealisticBenchPressSVG(exercise, mode) {
    const isAngles = mode === 'angles';

    return `
      <svg class="exercise-svg" viewBox="0 0 620 350" xmlns="http://www.w3.org/2000/svg">
        ${this.getAnatomicalDefs()}

        <rect width="620" height="350" fill="url(#gymVignette)" />
        <rect x="20" y="310" width="580" height="30" fill="#0c1322" stroke="#1e293b" stroke-width="1.5" />
        <line x1="20" y1="310" x2="600" y2="310" stroke="#38bdf8" stroke-width="1.5" opacity="0.6" />

        <!-- Heavy Duty Commercial Olympic Bench Press Station -->
        <!-- Rack Upright Post -->
        <rect x="120" y="60" width="20" height="250" rx="3" fill="url(#steelRackGrad)" stroke="#334155" stroke-width="1.5" />
        <polygon points="140,115 158,115 158,126 140,122" fill="#64748b" stroke="#334155" stroke-width="1" />
        <rect x="135" y="160" width="22" height="14" rx="2" fill="#475569" stroke="#1e293b" stroke-width="1" />

        <!-- Commercial Padded Bench Pad (Textured Vinyl with Stitching) -->
        <rect x="110" y="235" width="340" height="26" rx="6" fill="url(#leatherBenchGrad)" stroke="#475569" stroke-width="2" />
        <line x1="115" y1="240" x2="445" y2="240" stroke="#38bdf8" stroke-width="0.8" stroke-dasharray="4,2" opacity="0.5" />
        <!-- Heavy Steel Bench Legs -->
        <rect x="175" y="261" width="20" height="49" fill="#1e293b" stroke="#334155" stroke-width="1.2" />
        <rect x="385" y="261" width="20" height="49" fill="#1e293b" stroke="#334155" stroke-width="1.2" />

        <!-- ================= ACTUAL HUMAN MUSCULAR LIFTER (SUPINE) ================= -->
        <g id="lifterHumanBench">
          <!-- Head on Pad with Defined Jawline & Athletic Hair -->
          <path d="M 134 226 Q 130 206 145 206 Q 160 206 160 226 Q 160 240 145 240 Z" fill="url(#humanFleshBase)" stroke="#693b22" stroke-width="1.2" />
          <path d="M 132 216 Q 140 206 150 206 Q 158 206 158 216 Z" fill="#1e293b" />
          <!-- Neck connecting to Pad -->
          <path d="M 152 230 Q 165 235 175 238 L 170 246 Z" fill="url(#humanFleshShade)" />

          <!-- Torso with Biomechanical Power Arch (Scapulae Retracted) -->
          <path d="M 165 236 Q 225 212 285 235 L 285 248 Q 225 242 165 248 Z" fill="url(#humanFleshBase)" stroke="#693b22" stroke-width="1.2" />

          <!-- Serratus Anterior Rib Interdigitations -->
          <g stroke="#693b22" stroke-width="1.2" opacity="0.7">
            <line x1="225" y1="228" x2="232" y2="235" />
            <line x1="232" y1="226" x2="239" y2="233" />
            <line x1="239" y1="224" x2="246" y2="231" />
          </g>

          <!-- Clenched Gluteus Maximus on Bench -->
          <path d="M 280 232 Q 305 232 305 250 Q 300 260 280 252 Z" fill="#0f172a" stroke="#00f2fe" stroke-width="1.2" />

          <!-- Muscular Quadriceps & Calves Driving into Platform -->
          <path d="M 300 242 Q 330 255 355 275 L 350 286 Q 320 268 295 252 Z" fill="url(#humanFleshBase)" stroke="#693b22" stroke-width="1.2" />
          <path d="M 352 278 L 355 310 L 378 310 Q 380 300 365 282 Z" fill="url(#humanFleshBase)" stroke="#693b22" stroke-width="1.2" />
          <!-- Planted Athletic Shoe with Sole -->
          <polygon points="348,310 384,310 380,302 348,302" fill="#0f172a" stroke="#00f2fe" stroke-width="1.5" />
          <line x1="350" y1="309" x2="382" y2="309" stroke="#ffffff" stroke-width="1.2" />

          <!-- ================= PECTORALIS MAJOR (ACTIVE CONTRACTION) ================= -->
          <g filter="url(#muscleGlowFilter)">
            <path id="pecMajorBelly" d="M 180 236 Q 205 210 238 218 Q 245 228 220 238 Q 195 242 180 236 Z" 
                  fill="url(#muscleActiveCrimson)">
              <animate attributeName="d" 
                values="M 180 236 Q 205 210 238 218 Q 245 228 220 238 Q 195 242 180 236 Z;
                        M 180 236 Q 205 218 232 224 Q 238 232 218 240 Q 195 242 180 236 Z;
                        M 180 236 Q 205 210 238 218 Q 245 228 220 238 Q 195 242 180 236 Z"
                dur="2.5s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="1;0.45;1" dur="2.5s" repeatCount="indefinite" />
            </path>
            <!-- Clavicular Upper Pec Head -->
            <path d="M 175 232 Q 192 218 210 220 Q 205 226 175 232 Z" fill="#ff6b81" opacity="0.85">
              <animate attributeName="opacity" values="0.9;0.4;0.9" dur="2.5s" repeatCount="indefinite" />
            </path>
            <!-- Contracting Muscle Striations -->
            <path d="M 190 232 Q 208 220 225 224 M 195 235 Q 212 225 228 228" 
                  stroke="#ffffff" stroke-width="0.8" opacity="0.6" fill="none" />
          </g>

          <!-- Anterior Deltoid Cap -->
          <path d="M 175 230 Q 185 218 195 228 Q 188 238 175 230 Z" fill="#f59e0b" opacity="0.85">
            <animate attributeName="opacity" values="0.9;0.5;0.9" dur="2.5s" repeatCount="indefinite" />
          </path>

          <!-- ================= ARMS & TRICEPS BIOMECHANICAL CYCLE ================= -->
          <g>
            <path d="M 182 230 Q 198 190 205 155" stroke="url(#humanFleshBase)" stroke-width="14" stroke-linecap="round" fill="none">
              <animate attributeName="d"
                values="M 182 230 Q 198 190 205 155;
                        M 182 230 Q 170 215 198 210;
                        M 182 230 Q 198 190 205 155"
                dur="2.5s" repeatCount="indefinite" />
            </path>
            <!-- Triceps Horseshoe Activation Overlay -->
            <ellipse cx="190" cy="185" rx="7" ry="12" fill="url(#muscleStabilizerCyan)" opacity="0.85">
              <animate attributeName="cx" values="190;178;190" dur="2.5s" repeatCount="indefinite" />
              <animate attributeName="cy" values="185;218;185" dur="2.5s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0.9;0.35;0.9" dur="2.5s" repeatCount="indefinite" />
            </ellipse>
            <!-- Forearm & Gripping Hand -->
            <path d="M 205 155 L 210 135" stroke="url(#humanFleshBase)" stroke-width="12" stroke-linecap="round" fill="none">
              <animate attributeName="d"
                values="M 205 155 L 210 135;
                        M 198 210 L 208 200;
                        M 205 155 L 210 135"
                dur="2.5s" repeatCount="indefinite" />
            </path>
            <circle cx="210" cy="135" r="7" fill="#ab7353" stroke="#693b22" stroke-width="1.2">
              <animate attributeName="cx" values="210;208;210" dur="2.5s" repeatCount="indefinite" />
              <animate attributeName="cy" values="135;200;135" dur="2.5s" repeatCount="indefinite" />
            </circle>
          </g>

          <!-- ================= PROMINENT OLYMPIC BARBELL & PLATES ================= -->
          <g id="benchBarbell">
            <!-- Chrome Barbell Bar -->
            <line x1="70" y1="135" x2="350" y2="135" stroke="#f8fafc" stroke-width="6.5" stroke-linecap="round">
              <animate attributeName="y1" values="135;200;135" dur="2.5s" repeatCount="indefinite" />
              <animate attributeName="y2" values="135;200;135" dur="2.5s" repeatCount="indefinite" />
            </line>
            <line x1="70" y1="136.5" x2="350" y2="136.5" stroke="#64748b" stroke-width="1.5" stroke-linecap="round">
              <animate attributeName="y1" values="136.5;201.5;136.5" dur="2.5s" repeatCount="indefinite" />
              <animate attributeName="y2" values="136.5;201.5;136.5" dur="2.5s" repeatCount="indefinite" />
            </line>

            <!-- Outer Red Competition Bumper Plates with Hubs -->
            <rect x="90" y="98" width="16" height="74" rx="3" fill="url(#plateRedGrad)" stroke="#1e293b" stroke-width="1.5">
              <animate attributeName="y" values="98;163;98" dur="2.5s" repeatCount="indefinite" />
            </rect>
            <circle cx="98" cy="135" r="5" fill="#64748b" stroke="#0f172a" stroke-width="1">
              <animate attributeName="cy" values="135;200;135" dur="2.5s" repeatCount="indefinite" />
            </circle>

            <rect x="320" y="98" width="16" height="74" rx="3" fill="url(#plateRedGrad)" stroke="#1e293b" stroke-width="1.5">
              <animate attributeName="y" values="98;163;98" dur="2.5s" repeatCount="indefinite" />
            </rect>
            <circle cx="328" cy="135" r="5" fill="#64748b" stroke="#0f172a" stroke-width="1">
              <animate attributeName="cy" values="135;200;135" dur="2.5s" repeatCount="indefinite" />
            </circle>
          </g>
        </g>

        <!-- ================= BIOMECHANICAL ANGLES ================= -->
        ${isAngles ? `
          <g>
            <path d="M 170 215 Q 185 198 205 208" fill="none" stroke="#22c55e" stroke-width="2.5" stroke-dasharray="3,3" />
            <circle cx="170" cy="215" r="4" fill="#22c55e" />
            <rect x="70" y="25" width="220" height="40" rx="6" fill="#090e18" stroke="#22c55e" stroke-width="1.5" />
            <text x="80" y="42" fill="#22c55e" font-size="11" font-weight="800">✓ 75° ELBOW TUCK</text>
            <text x="80" y="56" fill="#94a3b8" font-size="9.5">Prevents subacromial rotator cuff wear</text>
          </g>

          <g>
            <rect x="360" y="25" width="220" height="40" rx="6" fill="#090e18" stroke="#38bdf8" stroke-width="1.5" />
            <text x="370" y="42" fill="#38bdf8" font-size="11" font-weight="800">✓ RETRACT SCAPULAE</text>
            <text x="370" y="56" fill="#94a3b8" font-size="9.5">Pinch shoulder blades into pad</text>
          </g>

          <g>
            <line x1="375" y1="310" x2="340" y2="270" stroke="#f59e0b" stroke-width="2" stroke-dasharray="3,3" />
            <polygon points="340,270 348,272 344,278" fill="#f59e0b" />
            <text x="380" y="295" fill="#f59e0b" font-size="10" font-weight="700">Leg Drive Vector</text>
          </g>
        ` : ''}
      </svg>
    `;
  }

  // =========================================================================
  // 3. REALISTIC SQUAT - POWER CAGE & QUADRICEPS ANATOMY
  // =========================================================================
  renderRealisticSquatSVG(exercise, mode) {
    const isAngles = mode === 'angles';

    return `
      <svg class="exercise-svg" viewBox="0 0 620 350" xmlns="http://www.w3.org/2000/svg">
        ${this.getAnatomicalDefs()}

        <rect width="620" height="350" fill="url(#gymVignette)" />
        <rect x="20" y="320" width="580" height="25" fill="#0c1322" stroke="#1e293b" stroke-width="1.5" />
        <line x1="20" y1="320" x2="600" y2="320" stroke="#38bdf8" stroke-width="1.5" opacity="0.6" />

        <!-- Power Squat Rack Steel Uprights & Spotter Bars -->
        <rect x="100" y="35" width="20" height="285" rx="3" fill="url(#steelRackGrad)" stroke="#334155" stroke-width="1.5" />
        <rect x="500" y="35" width="20" height="285" rx="3" fill="url(#steelRackGrad)" stroke="#334155" stroke-width="1.5" />
        <line x1="100" y1="260" x2="520" y2="260" stroke="#64748b" stroke-width="3" stroke-dasharray="6,4" opacity="0.4" /> <!-- Safety Spotter Bar -->

        <!-- ================= ACTUAL HUMAN MUSCULAR SQUATTER ================= -->
        <g id="lifterSquat">
          <!-- Head & Face Profile -->
          <circle cx="300" cy="85" r="16" fill="url(#humanFleshBase)" stroke="#693b22" stroke-width="1.2">
            <animate attributeName="cy" values="85;180;85" dur="2.8s" repeatCount="indefinite" />
          </circle>
          <path d="M 292 78 Q 300 70 312 74 Q 316 80 314 85 Q 302 78 292 84 Z" fill="#1e293b">
            <animate attributeName="transform" type="translate" values="0,0; 0,95; 0,0" dur="2.8s" repeatCount="indefinite" />
          </path>

          <!-- Upper Back & Trapezius Shelf Carrying Bar -->
          <path d="M 275 98 Q 300 90 325 98 L 320 110 Q 300 102 280 110 Z" fill="url(#humanFleshBase)" stroke="#693b22" stroke-width="1">
            <animate attributeName="transform" type="translate" values="0,0; 0,95; 0,0" dur="2.8s" repeatCount="indefinite" />
          </path>

          <!-- Spine & Torso Core Bracing (Erector Spinae & Rectus Abdominis) -->
          <path d="M 300 105 L 290 190" stroke="url(#humanFleshBase)" stroke-width="32" stroke-linecap="round">
            <animate attributeName="d"
              values="M 300 105 L 295 190;
                      M 295 195 L 255 240;
                      M 300 105 L 295 190"
              dur="2.8s" repeatCount="indefinite" />
          </path>

          <!-- Gluteus Maximus Powerful Hip Drive -->
          <ellipse cx="280" cy="200" rx="20" ry="18" fill="url(#humanFleshShade)" stroke="#693b22" stroke-width="1.2">
            <animate attributeName="cx" values="290;245;290" dur="2.8s" repeatCount="indefinite" />
            <animate attributeName="cy" values="200;242;200" dur="2.8s" repeatCount="indefinite" />
          </ellipse>

          <!-- ================= REALISTIC QUADRICEPS (ACTIVE CONTRACTION) ================= -->
          <g filter="url(#muscleGlowFilter)">
            <!-- Vastus Lateralis Outer Quad Sweep -->
            <path d="M 295 195 Q 315 220 310 255 L 285 250 Q 288 220 295 195 Z" 
                  fill="url(#muscleActiveCrimson)">
              <animate attributeName="d"
                values="M 295 195 Q 315 220 310 255 L 285 250 Q 288 220 295 195 Z;
                        M 245 240 Q 285 235 325 248 L 315 262 Q 275 255 245 240 Z;
                        M 295 195 Q 315 220 310 255 L 285 250 Q 288 220 295 195 Z"
                dur="2.8s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0.55;1;0.55" dur="2.8s" repeatCount="indefinite" />
            </path>
            <!-- Vastus Medialis (Teardrop Muscle) -->
            <ellipse cx="305" cy="250" rx="8" ry="12" fill="#ff6b81">
              <animate attributeName="cx" values="305;318;305" dur="2.8s" repeatCount="indefinite" />
              <animate attributeName="cy" values="250;255;250" dur="2.8s" repeatCount="indefinite" />
            </ellipse>
            <line x1="298" y1="210" x2="305" y2="245" stroke="#ffffff" stroke-width="0.8" opacity="0.4" />
          </g>

          <!-- Lower Leg: Gastrocnemius (Calf) & Tibia -->
          <path d="M 310 255 Q 320 280 315 320" stroke="url(#humanFleshBase)" stroke-width="20" stroke-linecap="round">
            <animate attributeName="d"
              values="M 310 255 Q 320 280 315 320;
                      M 325 255 Q 328 280 318 320;
                      M 310 255 Q 320 280 315 320"
              dur="2.8s" repeatCount="indefinite" />
          </path>
          <polygon points="298,320 350,320 345,310 298,310" fill="#0f172a" stroke="#00f2fe" stroke-width="1.5" />
          <line x1="300" y1="319" x2="348" y2="319" stroke="#ffffff" stroke-width="1.2" />

          <!-- ================= SQUAT BARBELL & 45LB RED BUMPER PLATES ================= -->
          <g id="squatBarbell">
            <line x1="75" y1="108" x2="525" y2="108" stroke="#f8fafc" stroke-width="7.5" stroke-linecap="round">
              <animate attributeName="y1" values="108;200;108" dur="2.8s" repeatCount="indefinite" />
              <animate attributeName="y2" values="108;200;108" dur="2.8s" repeatCount="indefinite" />
            </line>
            <line x1="75" y1="109.5" x2="525" y2="109.5" stroke="#64748b" stroke-width="1.5" stroke-linecap="round">
              <animate attributeName="y1" values="109.5;201.5;109.5" dur="2.8s" repeatCount="indefinite" />
              <animate attributeName="y2" values="109.5;201.5;109.5" dur="2.8s" repeatCount="indefinite" />
            </line>

            <!-- Big Red Competition Bumper Plates with Steel Hubs -->
            <rect x="115" y="66" width="18" height="84" rx="4" fill="url(#plateRedGrad)" stroke="#1e293b" stroke-width="1.8">
              <animate attributeName="y" values="66;158;66" dur="2.8s" repeatCount="indefinite" />
            </rect>
            <circle cx="124" cy="108" r="6" fill="#64748b" stroke="#0f172a" stroke-width="1">
              <animate attributeName="cy" values="108;200;108" dur="2.8s" repeatCount="indefinite" />
            </circle>

            <rect x="465" y="66" width="18" height="84" rx="4" fill="url(#plateRedGrad)" stroke="#1e293b" stroke-width="1.8">
              <animate attributeName="y" values="66;158;66" dur="2.8s" repeatCount="indefinite" />
            </rect>
            <circle cx="474" cy="108" r="6" fill="#64748b" stroke="#0f172a" stroke-width="1">
              <animate attributeName="cy" values="108;200;108" dur="2.8s" repeatCount="indefinite" />
            </circle>
          </g>
        </g>

        <!-- ================= BIOMECHANICAL ANGLES ================= -->
        ${isAngles ? `
          <line x1="180" y1="248" x2="420" y2="248" stroke="#22c55e" stroke-width="2" stroke-dasharray="4,4" />
          <text x="430" y="252" fill="#22c55e" font-size="10.5" font-weight="800">Parallel Depth (Hip Crease below Patella)</text>

          <line x1="318" y1="50" x2="318" y2="320" stroke="#00f2fe" stroke-width="2" stroke-dasharray="4,4" />
          <text x="210" y="65" fill="#00f2fe" font-size="10" font-weight="700">Midfoot Gravity Plumb Line</text>

          <rect x="40" y="110" width="190" height="40" rx="6" fill="#090e18" stroke="#22c55e" stroke-width="1.5" />
          <text x="50" y="127" fill="#22c55e" font-size="11" font-weight="800">✓ KNEES TRACK TOES</text>
          <text x="50" y="141" fill="#94a3b8" font-size="9.5">Spread floor with tripod foot pressure</text>
        ` : ''}
      </svg>
    `;
  }

  // =========================================================================
  // 4. REALISTIC DEADLIFT & RDL - DEADLIFT PLATFORM & POSTERIOR CHAIN
  // =========================================================================
  renderRealisticDeadliftSVG(exercise, mode) {
    const isAngles = mode === 'angles';

    return `
      <svg class="exercise-svg" viewBox="0 0 620 350" xmlns="http://www.w3.org/2000/svg">
        ${this.getAnatomicalDefs()}

        <rect width="620" height="350" fill="url(#gymVignette)" />
        <!-- Deadlift Wood / Rubber Platform -->
        <rect x="20" y="318" width="580" height="25" fill="#0c1322" stroke="#1e293b" stroke-width="1.5" />
        <rect x="200" y="318" width="220" height="8" fill="#78350f" opacity="0.8" /> <!-- Oak Center -->
        <line x1="20" y1="318" x2="600" y2="318" stroke="#38bdf8" stroke-width="1.5" opacity="0.6" />

        <g id="lifterDeadlift">
          <circle cx="310" cy="100" r="16" fill="url(#humanFleshBase)" stroke="#693b22" stroke-width="1.2">
            <animate attributeName="cy" values="100;165;100" dur="3s" repeatCount="indefinite" />
            <animate attributeName="cx" values="310;285;310" dur="3s" repeatCount="indefinite" />
          </circle>

          <!-- Back Torso & Packed Latissimus Dorsi -->
          <path d="M 310 115 L 305 200" stroke="url(#humanFleshBase)" stroke-width="30" stroke-linecap="round">
            <animate attributeName="d"
              values="M 310 115 L 305 200;
                      M 285 180 L 220 215;
                      M 310 115 L 305 200"
              dur="3s" repeatCount="indefinite" />
          </path>

          <!-- Gluteus Maximus & Erector Spinae (Active Fire) -->
          <g filter="url(#muscleGlowFilter)">
            <ellipse cx="295" cy="205" rx="20" ry="16" fill="url(#muscleActiveCrimson)">
              <animate attributeName="cx" values="295;220;295" dur="3s" repeatCount="indefinite" />
              <animate attributeName="cy" values="205;220;205" dur="3s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0.45;1;0.45" dur="3s" repeatCount="indefinite" />
            </ellipse>
            <path d="M 285 200 Q 305 205 305 220 Q 295 230 285 215 Z" fill="#ff4757" opacity="0.8">
              <animate attributeName="opacity" values="0.9;0.4;0.9" dur="3s" repeatCount="indefinite" />
            </path>
          </g>

          <!-- Hamstrings (Biceps Femoris & Semitendinosus) -->
          <g filter="url(#muscleGlowFilter)">
            <path d="M 305 205 Q 315 240 315 270" stroke="url(#muscleActiveCrimson)" stroke-width="18" stroke-linecap="round">
              <animate attributeName="d"
                values="M 305 205 Q 315 240 315 270;
                        M 220 220 Q 270 250 305 270;
                        M 305 205 Q 315 240 315 270"
                dur="3s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0.5;1;0.5" dur="3s" repeatCount="indefinite" />
            </path>
            <line x1="298" y1="215" x2="310" y2="265" stroke="#ffffff" stroke-width="0.8" opacity="0.4" />
          </g>

          <!-- Shins & Planted Shoes -->
          <path d="M 315 270 L 320 318" stroke="url(#humanFleshBase)" stroke-width="18" stroke-linecap="round" />
          <polygon points="305,318 355,318 350,308 305,308" fill="#0f172a" stroke="#00f2fe" stroke-width="1.5" />

          <!-- Arms Gripping Bar -->
          <path d="M 310 135 L 325 240" stroke="url(#humanFleshBase)" stroke-width="12" stroke-linecap="round">
            <animate attributeName="d"
              values="M 310 135 L 325 235;
                      M 280 195 L 325 285;
                      M 310 135 L 325 235"
              dur="3s" repeatCount="indefinite" />
          </path>
          <circle cx="325" cy="235" r="7" fill="#ab7353" stroke="#693b22" stroke-width="1.2">
            <animate attributeName="cy" values="235;285;235" dur="3s" repeatCount="indefinite" />
          </circle>

          <!-- Olympic Barbell & 450mm Bumper Plate Dragging Close -->
          <g id="deadliftBarbell">
            <line x1="215" y1="235" x2="435" y2="235" stroke="#f8fafc" stroke-width="7.5" stroke-linecap="round">
              <animate attributeName="y1" values="235;285;235" dur="3s" repeatCount="indefinite" />
              <animate attributeName="y2" values="235;285;235" dur="3s" repeatCount="indefinite" />
            </line>
            <!-- Big 450mm Red Bumper Plate -->
            <circle cx="325" cy="235" r="34" fill="url(#plateRedGrad)" stroke="#1e293b" stroke-width="2.5">
              <animate attributeName="cy" values="235;285;235" dur="3s" repeatCount="indefinite" />
            </circle>
            <circle cx="325" cy="235" r="10" fill="#64748b" stroke="#0f172a" stroke-width="1.5">
              <animate attributeName="cy" values="235;285;235" dur="3s" repeatCount="indefinite" />
            </circle>
            <circle cx="325" cy="235" r="4.5" fill="#f8fafc">
              <animate attributeName="cy" values="235;285;235" dur="3s" repeatCount="indefinite" />
            </circle>
          </g>
        </g>

        ${isAngles ? `
          <line x1="325" y1="120" x2="325" y2="318" stroke="#22c55e" stroke-width="2" stroke-dasharray="4,4" />
          <text x="340" y="150" fill="#22c55e" font-size="11" font-weight="800">✓ BAR DRAGS ON SHINS</text>
          <text x="340" y="165" fill="#94a3b8" font-size="9.5">Minimizes lever arm on lumbar vertebrae</text>

          <rect x="40" y="80" width="190" height="40" rx="6" fill="#090e18" stroke="#38bdf8" stroke-width="1.5" />
          <text x="50" y="97" fill="#38bdf8" font-size="11" font-weight="800">✓ HIP HINGE MASTERY</text>
          <text x="50" y="111" fill="#94a3b8" font-size="9.5">Push hips back, keep spine neutral</text>
        ` : ''}
      </svg>
    `;
  }

  // =========================================================================
  // 5. REALISTIC LAT PULLDOWN - LAT TOWER & V-TAPER LATS
  // =========================================================================
  renderRealisticLatPulldownSVG(exercise, mode) {
    const isAngles = mode === 'angles';

    return `
      <svg class="exercise-svg" viewBox="0 0 620 350" xmlns="http://www.w3.org/2000/svg">
        ${this.getAnatomicalDefs()}

        <rect width="620" height="350" fill="url(#gymVignette)" />
        <rect x="20" y="320" width="580" height="25" fill="#0c1322" stroke="#1e293b" stroke-width="1.5" />
        <line x1="20" y1="320" x2="600" y2="320" stroke="#38bdf8" stroke-width="1.5" opacity="0.6" />

        <!-- Lat Tower Machine Frame & Weight Stack -->
        <rect x="290" y="20" width="18" height="300" fill="url(#steelRackGrad)" stroke="#334155" stroke-width="1.5" />
        <!-- Weight Stack with Selector Pin -->
        <rect x="312" y="120" width="34" height="180" fill="#1e293b" stroke="#334155" stroke-width="1.2" />
        <g stroke="#334155" stroke-width="1">
          <line x1="312" y1="140" x2="346" y2="140" />
          <line x1="312" y1="160" x2="346" y2="160" />
          <line x1="312" y1="180" x2="346" y2="180" />
          <line x1="312" y1="200" x2="346" y2="200" />
        </g>
        <circle cx="320" cy="180" r="3" fill="#f59e0b" /> <!-- Weight Pin -->

        <circle cx="220" cy="30" r="10" fill="#64748b" stroke="#1e293b" stroke-width="1.5" />
        <rect x="180" y="240" width="80" height="16" rx="4" fill="url(#leatherBenchGrad)" stroke="#334155" stroke-width="1.5" />
        <circle cx="215" cy="205" r="14" fill="#334155" stroke="#475569" stroke-width="2.5" />

        <!-- ================= ACTUAL HUMAN LIFTER (POSTERIOR VIEW) ================= -->
        <g id="lifterBackView">
          <rect x="185" y="210" width="70" height="20" rx="6" fill="url(#humanFleshBase)" />
          <circle cx="195" cy="130" r="15" fill="url(#humanFleshBase)" stroke="#693b22" stroke-width="1.2" />
          <line x1="195" y1="145" x2="215" y2="240" stroke="url(#humanFleshBase)" stroke-width="26" stroke-linecap="round" />

          <!-- ================= REALISTIC LATISSIMUS DORSI V-TAPER WINGS ================= -->
          <g filter="url(#muscleGlowFilter)">
            <path d="M 180 148 Q 160 170 175 220 Q 200 230 205 155 Z" fill="url(#muscleActiveCrimson)">
              <animate attributeName="d"
                values="M 180 148 Q 155 170 175 220 Q 200 230 205 155 Z;
                        M 180 148 Q 140 185 168 220 Q 200 230 205 155 Z;
                        M 180 148 Q 155 170 175 220 Q 200 230 205 155 Z"
                dur="2.5s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0.45;1;0.45" dur="2.5s" repeatCount="indefinite" />
            </path>
            <path d="M 175 160 Q 165 180 178 205 M 185 165 Q 175 185 185 210" stroke="#ffffff" stroke-width="0.8" opacity="0.5" fill="none" />
          </g>

          <!-- Steel Cable -->
          <line x1="220" y1="30" x2="200" y2="80" stroke="#cbd5e1" stroke-width="3">
            <animate attributeName="y2" values="80;150;80" dur="2.5s" repeatCount="indefinite" />
          </line>

          <!-- Wide Grip Ergonomic Pulldown Bar -->
          <path d="M 120 75 Q 200 85 280 75" fill="none" stroke="#f8fafc" stroke-width="6.5" stroke-linecap="round">
            <animate attributeName="d"
              values="M 120 75 Q 200 85 280 75;
                      M 120 145 Q 200 155 280 145;
                      M 120 75 Q 200 85 280 75"
              dur="2.5s" repeatCount="indefinite" />
          </path>

          <!-- Arms Pulling (Biceps & Rear Deltoids) -->
          <path d="M 195 150 L 160 110 L 140 75" stroke="url(#humanFleshBase)" stroke-width="12" stroke-linecap="round" stroke-linejoin="round">
            <animate attributeName="d"
              values="M 195 150 L 160 110 L 140 75;
                      M 195 150 L 175 180 L 145 145;
                      M 195 150 L 160 110 L 140 75"
              dur="2.5s" repeatCount="indefinite" />
          </path>
        </g>

        ${isAngles ? `
          <rect x="360" y="80" width="230" height="40" rx="6" fill="#090e18" stroke="#22c55e" stroke-width="1.5" />
          <text x="370" y="97" fill="#22c55e" font-size="11" font-weight="800">✓ PULL TO CLAVICLE (FRONT)</text>
          <text x="370" y="111" fill="#94a3b8" font-size="9.5">Never pull behind neck to protect spine</text>
        ` : ''}
      </svg>
    `;
  }

  // =========================================================================
  // 6. REALISTIC LATERAL RAISE - DUMBBELL RACK & HEX DUMBBELLS
  // =========================================================================
  renderRealisticLateralRaiseSVG(exercise, mode) {
    const isAngles = mode === 'angles';

    return `
      <svg class="exercise-svg" viewBox="0 0 620 350" xmlns="http://www.w3.org/2000/svg">
        ${this.getAnatomicalDefs()}

        <rect width="620" height="350" fill="url(#gymVignette)" />
        <rect x="20" y="325" width="580" height="20" fill="#0c1322" stroke="#1e293b" stroke-width="1.5" />
        <line x1="20" y1="325" x2="600" y2="325" stroke="#38bdf8" stroke-width="1.5" opacity="0.6" />

        <!-- Dumbbell Rack in Background -->
        <g opacity="0.35">
          <line x1="60" y1="240" x2="200" y2="240" stroke="#475569" stroke-width="4" />
          <line x1="420" y1="240" x2="560" y2="240" stroke="#475569" stroke-width="4" />
          <rect x="80" y="230" width="22" height="18" rx="3" fill="#1e293b" />
          <rect x="120" y="230" width="26" height="18" rx="3" fill="#1e293b" />
          <rect x="440" y="230" width="22" height="18" rx="3" fill="#1e293b" />
          <rect x="480" y="230" width="26" height="18" rx="3" fill="#1e293b" />
        </g>

        <!-- ================= ACTUAL HUMAN MUSCULAR ATHLETE ================= -->
        <g id="lifterLateralRaise">
          <!-- Shoes -->
          <path d="M 270 318 L 270 325 L 246 325 Q 242 323 248 318 Z" fill="#0f172a" stroke="#00f2fe" stroke-width="1.5" />
          <path d="M 350 318 L 350 325 L 374 325 Q 378 323 372 318 Z" fill="#0f172a" stroke="#00f2fe" stroke-width="1.5" />

          <!-- Calves & Legs -->
          <path d="M 264 270 Q 254 288 260 318 L 272 318 Q 276 292 274 270 Z" fill="url(#humanFleshBase)" stroke="#693b22" stroke-width="1.2" />
          <path d="M 356 270 Q 366 288 360 318 L 348 318 Q 344 292 346 270 Z" fill="url(#humanFleshBase)" stroke="#693b22" stroke-width="1.2" />

          <!-- Quads & Pelvis -->
          <path d="M 278 200 Q 248 215 256 265 Q 268 268 276 265 Q 284 235 285 200 Z" fill="url(#humanFleshBase)" stroke="#693b22" stroke-width="1.2" />
          <path d="M 342 200 Q 372 215 364 265 Q 352 268 344 265 Q 336 235 335 200 Z" fill="url(#humanFleshBase)" stroke="#693b22" stroke-width="1.2" />
          <path d="M 276 195 Q 310 198 344 195 L 340 212 Q 310 218 280 212 Z" fill="#0f172a" stroke="#00f2fe" stroke-width="1.2" />

          <!-- Torso & 6-Pack Abs -->
          <path d="M 272 135 Q 275 165 280 195 L 340 195 Q 345 165 348 135 Z" fill="url(#humanFleshBase)" stroke="#693b22" stroke-width="1.2" />
          <g fill="url(#humanFleshHighlight)" stroke="#693b22" stroke-width="1">
            <rect x="296" y="146" width="12" height="11" rx="2" />
            <rect x="312" y="146" width="12" height="11" rx="2" />
            <rect x="296" y="160" width="12" height="11" rx="2" />
            <rect x="312" y="160" width="12" height="11" rx="2" />
            <rect x="297" y="174" width="11" height="12" rx="2" />
            <rect x="312" y="174" width="11" height="12" rx="2" />
          </g>

          <!-- Chest & Neck -->
          <path d="M 276 130 Q 308 133 309 146 Q 304 152 278 147 Z" fill="url(#humanFleshHighlight)" stroke="#693b22" stroke-width="1.2" />
          <path d="M 344 130 Q 312 133 311 146 Q 316 152 342 147 Z" fill="url(#humanFleshHighlight)" stroke="#693b22" stroke-width="1.2" />
          <path d="M 288 116 Q 310 110 332 116 L 344 132 L 276 132 Z" fill="url(#humanFleshBase)" stroke="#693b22" stroke-width="1" />

          <!-- Head with Hair & Features -->
          <path d="M 294 74 Q 310 60 326 74 Q 330 84 326 88 Q 310 76 294 88 Z" fill="#1e293b" />
          <path d="M 298 76 Q 310 70 322 76 Q 328 86 325 96 Q 322 106 318 108 Q 310 112 302 108 Q 298 106 295 96 Q 292 86 298 76 Z" 
                fill="url(#humanFleshBase)" stroke="#693b22" stroke-width="1.4" />

          <!-- ================= LATERAL DELTOIDS GLOW & SWELL ================= -->
          <g filter="url(#muscleGlowFilter)">
            <ellipse cx="260" cy="138" rx="14" ry="16" fill="url(#muscleActiveCrimson)">
              <animate attributeName="rx" values="12;18;12" dur="2.4s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0.55;1;0.55" dur="2.4s" repeatCount="indefinite" />
            </ellipse>
            <ellipse cx="360" cy="138" rx="14" ry="16" fill="url(#muscleActiveCrimson)">
              <animate attributeName="rx" values="12;18;12" dur="2.4s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0.55;1;0.55" dur="2.4s" repeatCount="indefinite" />
            </ellipse>
            <path d="M 254 130 Q 248 140 256 150 M 366 130 Q 372 140 364 150" stroke="#ffffff" stroke-width="0.8" opacity="0.6" fill="none" />
          </g>

          <!-- ================= PROMINENT CAST IRON HEX DUMBBELLS ================= -->
          <!-- Left Arm & Dumbbell -->
          <g>
            <path d="M 264 140 Q 240 180 232 230" stroke="url(#humanFleshBase)" stroke-width="14" stroke-linecap="round" fill="none">
              <animate attributeName="d"
                values="M 264 140 Q 240 180 232 230;
                        M 264 140 Q 200 135 150 145;
                        M 264 140 Q 240 180 232 230"
                dur="2.4s" repeatCount="indefinite" />
            </path>
            <!-- Hex Dumbbell -->
            <polygon points="216,220 224,216 232,220 232,236 224,240 216,236" fill="url(#hexIronGrad)" stroke="#64748b" stroke-width="1.2">
              <animate attributeName="transform" type="translate" values="0,0; -82,-85; 0,0" dur="2.4s" repeatCount="indefinite" />
            </polygon>
            <rect x="228" y="224" width="8" height="8" rx="1" fill="#f8fafc">
              <animate attributeName="transform" type="translate" values="0,0; -82,-85; 0,0" dur="2.4s" repeatCount="indefinite" />
            </rect>
            <polygon points="232,220 240,216 248,220 248,236 240,240 232,236" fill="url(#hexIronGrad)" stroke="#64748b" stroke-width="1.2">
              <animate attributeName="transform" type="translate" values="0,0; -82,-85; 0,0" dur="2.4s" repeatCount="indefinite" />
            </polygon>
          </g>

          <!-- Right Arm & Dumbbell -->
          <g>
            <path d="M 356 140 Q 380 180 388 230" stroke="url(#humanFleshBase)" stroke-width="14" stroke-linecap="round" fill="none">
              <animate attributeName="d"
                values="M 356 140 Q 380 180 388 230;
                        M 356 140 Q 420 135 470 145;
                        M 356 140 Q 380 180 388 230"
                dur="2.4s" repeatCount="indefinite" />
            </path>
            <polygon points="372,220 380,216 388,220 388,236 380,240 372,236" fill="url(#hexIronGrad)" stroke="#64748b" stroke-width="1.2">
              <animate attributeName="transform" type="translate" values="0,0; 82,-85; 0,0" dur="2.4s" repeatCount="indefinite" />
            </polygon>
            <rect x="384" y="224" width="8" height="8" rx="1" fill="#f8fafc">
              <animate attributeName="transform" type="translate" values="0,0; 82,-85; 0,0" dur="2.4s" repeatCount="indefinite" />
            </rect>
            <polygon points="388,220 396,216 404,220 404,236 396,240 388,236" fill="url(#hexIronGrad)" stroke="#64748b" stroke-width="1.2">
              <animate attributeName="transform" type="translate" values="0,0; 82,-85; 0,0" dur="2.4s" repeatCount="indefinite" />
            </polygon>
          </g>
        </g>

        ${isAngles ? `
          <line x1="120" y1="145" x2="500" y2="145" stroke="#22c55e" stroke-width="1.8" stroke-dasharray="4,4" />
          <text x="130" y="135" fill="#22c55e" font-size="10" font-weight="800">90° Shoulder Abduction Limit</text>

          <rect x="40" y="30" width="220" height="42" rx="6" fill="#090e18" stroke="#22c55e" stroke-width="1.5" />
          <text x="50" y="48" fill="#22c55e" font-size="11" font-weight="800">✓ LEAD WITH ELBOWS</text>
          <text x="50" y="62" fill="#94a3b8" font-size="9.5">Pinky slightly higher than thumb (pour water)</text>

          <rect x="360" y="30" width="220" height="42" rx="6" fill="#090e18" stroke="#38bdf8" stroke-width="1.5" />
          <text x="370" y="48" fill="#38bdf8" font-size="11" font-weight="800">✓ SCAPULAR PLANE (15°)</text>
          <text x="370" y="62" fill="#94a3b8" font-size="9.5">Keep arms slightly forward to protect rotators</text>
        ` : ''}
      </svg>
    `;
  }

  // =========================================================================
  // 7. REALISTIC BICEP CURL - EZ-BARBELL & PEAK BICEP CONTRACTION
  // =========================================================================
  renderRealisticBicepCurlSVG(exercise, mode) {
    const isAngles = mode === 'angles';

    return `
      <svg class="exercise-svg" viewBox="0 0 620 350" xmlns="http://www.w3.org/2000/svg">
        ${this.getAnatomicalDefs()}

        <rect width="620" height="350" fill="url(#gymVignette)" />
        <rect x="20" y="320" width="580" height="25" fill="#0c1322" stroke="#1e293b" stroke-width="1.5" />
        <line x1="20" y1="320" x2="600" y2="320" stroke="#38bdf8" stroke-width="1.5" opacity="0.6" />

        <g id="lifterBicep">
          <!-- Legs Standing Base -->
          <line x1="280" y1="210" x2="280" y2="320" stroke="url(#humanFleshBase)" stroke-width="22" stroke-linecap="round" />
          <polygon points="270,320 310,320 305,310 270,310" fill="#0f172a" stroke="#00f2fe" stroke-width="1.5" />

          <!-- Torso with Tight 6-Pack Abs -->
          <path d="M 260 110 L 260 210 L 300 210 L 300 110 Z" fill="url(#humanFleshBase)" rx="8" stroke="#693b22" stroke-width="1.2" />
          <circle cx="280" cy="85" r="16" fill="url(#humanFleshBase)" stroke="#693b22" stroke-width="1.2" />

          <!-- Upper Arm Locked to Ribcage -->
          <line x1="285" y1="125" x2="285" y2="185" stroke="url(#humanFleshBase)" stroke-width="15" stroke-linecap="round" />

          <!-- ================= BICEP BELLY SWELLING AT PEAK CONTRACTION ================= -->
          <g filter="url(#muscleGlowFilter)">
            <ellipse cx="282" cy="155" rx="12" ry="18" fill="url(#muscleActiveCrimson)">
              <animate attributeName="rx" values="10;17;10" dur="2.4s" repeatCount="indefinite" />
              <animate attributeName="ry" values="14;21;14" dur="2.4s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0.45;1;0.45" dur="2.4s" repeatCount="indefinite" />
            </ellipse>
            <path d="M 280 148 Q 288 155 280 162" stroke="#ffffff" stroke-width="0.8" opacity="0.6" fill="none" />
          </g>

          <!-- Forearm & Gripping Hand Curling Upward -->
          <path d="M 285 185 L 290 265" stroke="url(#humanFleshBase)" stroke-width="12" stroke-linecap="round">
            <animate attributeName="d"
              values="M 285 185 L 290 265;
                      M 285 185 L 315 135;
                      M 285 185 L 290 265"
              dur="2.4s" repeatCount="indefinite" />
          </path>
          <circle cx="290" cy="265" r="7" fill="#ab7353" stroke="#693b22" stroke-width="1.2">
            <animate attributeName="cx" values="290;315;290" dur="2.4s" repeatCount="indefinite" />
            <animate attributeName="cy" values="265;135;265" dur="2.4s" repeatCount="indefinite" />
          </circle>

          <!-- EZ-Curl Chrome Barbell with Loaded Plates -->
          <g id="ezBarbell">
            <circle cx="290" cy="265" r="16" fill="url(#plateRedGrad)" stroke="#1e293b" stroke-width="2">
              <animate attributeName="cx" values="290;315;290" dur="2.4s" repeatCount="indefinite" />
              <animate attributeName="cy" values="265;135;265" dur="2.4s" repeatCount="indefinite" />
            </circle>
            <circle cx="290" cy="265" r="6" fill="#f8fafc" stroke="#334155" stroke-width="1">
              <animate attributeName="cx" values="290;315;290" dur="2.4s" repeatCount="indefinite" />
              <animate attributeName="cy" values="265;135;265" dur="2.4s" repeatCount="indefinite" />
            </circle>
          </g>
        </g>

        ${isAngles ? `
          <circle cx="285" cy="185" r="6" fill="#22c55e" />
          <line x1="285" y1="185" x2="380" y2="185" stroke="#22c55e" stroke-width="1.5" stroke-dasharray="3,3" />
          <rect x="380" y="165" width="200" height="40" rx="6" fill="#090e18" stroke="#22c55e" stroke-width="1.5" />
          <text x="390" y="182" fill="#22c55e" font-size="11" font-weight="800">✓ ELBOW GLUED TO RIBS</text>
          <text x="390" y="196" fill="#94a3b8" font-size="9.5">Elbow acts as a motionless hinge</text>
        ` : ''}
      </svg>
    `;
  }

  // =========================================================================
  // 8. REALISTIC TRICEPS PUSHDOWN - CABLE COLUMN & TRICEPS HORSESHOE
  // =========================================================================
  renderRealisticTricepPushdownSVG(exercise, mode) {
    const isAngles = mode === 'angles';

    return `
      <svg class="exercise-svg" viewBox="0 0 620 350" xmlns="http://www.w3.org/2000/svg">
        ${this.getAnatomicalDefs()}

        <rect width="620" height="350" fill="url(#gymVignette)" />
        <rect x="20" y="320" width="580" height="25" fill="#0c1322" stroke="#1e293b" stroke-width="1.5" />
        <line x1="20" y1="320" x2="600" y2="320" stroke="#38bdf8" stroke-width="1.5" opacity="0.6" />

        <!-- Commercial Cable Column -->
        <rect x="380" y="20" width="18" height="300" fill="url(#steelRackGrad)" stroke="#334155" stroke-width="1.5" />
        <circle cx="350" cy="30" r="10" fill="#64748b" stroke="#1e293b" stroke-width="1.5" />

        <g id="lifterTriceps">
          <!-- Athletic Legs & Shoes -->
          <path d="M 260 210 L 260 320" stroke="url(#humanFleshBase)" stroke-width="20" stroke-linecap="round" />
          <polygon points="250,320 290,320 285,310 250,310" fill="#0f172a" stroke="#00f2fe" stroke-width="1.5" />

          <!-- Torso Leaning 10° Forward -->
          <path d="M 255 110 L 270 210 L 245 210 L 235 110 Z" fill="url(#humanFleshBase)" stroke="#693b22" stroke-width="1.2" />
          <circle cx="260" cy="85" r="16" fill="url(#humanFleshBase)" stroke="#693b22" stroke-width="1.2" />

          <!-- Upper Arm Locked Vertical Beside Ribs -->
          <line x1="262" y1="125" x2="265" y2="185" stroke="url(#humanFleshBase)" stroke-width="15" stroke-linecap="round" />

          <!-- ================= TRICEPS HORSESHOE EXPANSION & GLOW ================= -->
          <g filter="url(#muscleGlowFilter)">
            <ellipse cx="258" cy="155" rx="10" ry="16" fill="url(#muscleActiveCrimson)">
              <animate attributeName="rx" values="8;14;8" dur="2.4s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0.5;1;0.5" dur="2.4s" repeatCount="indefinite" />
            </ellipse>
            <path d="M 256 148 Q 262 155 256 162" stroke="#ffffff" stroke-width="1.2" opacity="0.8" fill="none" />
          </g>

          <!-- Steel Cable Wire -->
          <line x1="350" y1="30" x2="310" y2="180" stroke="#cbd5e1" stroke-width="2.5">
            <animate attributeName="x2" values="310;290;310" dur="2.4s" repeatCount="indefinite" />
            <animate attributeName="y2" values="180;265;180" dur="2.4s" repeatCount="indefinite" />
          </line>

          <!-- Forearm & Braided Pushdown Rope Extending Down to Lockout -->
          <path d="M 265 185 L 310 180" stroke="url(#humanFleshBase)" stroke-width="12" stroke-linecap="round">
            <animate attributeName="d"
              values="M 265 185 L 310 180;
                      M 265 185 L 290 265;
                      M 265 185 L 310 180"
              dur="2.4s" repeatCount="indefinite" />
          </path>
          <!-- Rubber End Ball Grips -->
          <circle cx="310" cy="180" r="7" fill="#0f172a" stroke="#f59e0b" stroke-width="1.5">
            <animate attributeName="cx" values="310;290;310" dur="2.4s" repeatCount="indefinite" />
            <animate attributeName="cy" values="180;265;180" dur="2.4s" repeatCount="indefinite" />
          </circle>
        </g>

        ${isAngles ? `
          <circle cx="265" cy="185" r="6" fill="#22c55e" />
          <rect x="40" y="50" width="220" height="40" rx="6" fill="#090e18" stroke="#22c55e" stroke-width="1.5" />
          <text x="50" y="67" fill="#22c55e" font-size="11" font-weight="800">✓ PIN ELBOWS TO SIDES</text>
          <text x="50" y="81" fill="#94a3b8" font-size="9.5">Only forearms articulate; zero shoulder swing</text>
        ` : ''}
      </svg>
    `;
  }

  // =========================================================================
  // 9. REALISTIC STANDING CALF RAISE - CALF BLOCK & GASTROCNEMIUS HEARTS
  // =========================================================================
  renderRealisticCalfRaiseSVG(exercise, mode) {
    const isAngles = mode === 'angles';

    return `
      <svg class="exercise-svg" viewBox="0 0 620 350" xmlns="http://www.w3.org/2000/svg">
        ${this.getAnatomicalDefs()}

        <rect width="620" height="350" fill="url(#gymVignette)" />
        <rect x="20" y="320" width="580" height="25" fill="#0c1322" stroke="#1e293b" stroke-width="1.5" />
        <line x1="20" y1="320" x2="600" y2="320" stroke="#38bdf8" stroke-width="1.5" opacity="0.6" />

        <!-- Heavy Steel Calf Raise Block with Diamond Plate Texture -->
        <rect x="220" y="302" width="180" height="18" rx="3" fill="#1e293b" stroke="#38bdf8" stroke-width="1.5" />
        <line x1="225" y1="305" x2="395" y2="305" stroke="#64748b" stroke-width="1" stroke-dasharray="3,3" />

        <g id="lifterCalf">
          <!-- Muscular Thighs Standing Tall -->
          <line x1="280" y1="100" x2="280" y2="195" stroke="url(#humanFleshBase)" stroke-width="26" stroke-linecap="round" />
          <line x1="340" y1="100" x2="340" y2="195" stroke="url(#humanFleshBase)" stroke-width="26" stroke-linecap="round" />

          <!-- ================= GASTROCNEMIUS (CALVES) SWELLING AT PEAK CONTRACTION ================= -->
          <g filter="url(#muscleGlowFilter)">
            <ellipse cx="276" cy="235" rx="14" ry="24" fill="url(#muscleActiveCrimson)">
              <animate attributeName="rx" values="12;18;12" dur="2.2s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0.5;1;0.5" dur="2.2s" repeatCount="indefinite" />
            </ellipse>
            <ellipse cx="344" cy="235" rx="14" ry="24" fill="url(#muscleActiveCrimson)">
              <animate attributeName="rx" values="12;18;12" dur="2.2s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0.5;1;0.5" dur="2.2s" repeatCount="indefinite" />
            </ellipse>
          </g>

          <!-- Achilles Tendon Insertion -->
          <line x1="276" y1="255" x2="276" y2="295" stroke="#ab7353" stroke-width="8" stroke-linecap="round">
            <animate attributeName="y2" values="295;280;295" dur="2.2s" repeatCount="indefinite" />
          </line>
          <line x1="344" y1="255" x2="344" y2="295" stroke="#ab7353" stroke-width="8" stroke-linecap="round">
            <animate attributeName="y2" values="295;280;295" dur="2.2s" repeatCount="indefinite" />
          </line>

          <!-- Plantarflexion Drive through Big Toe Knuckles -->
          <polygon points="266,302 296,302 290,292 266,292" fill="#0f172a" stroke="#00f2fe" stroke-width="1.5">
            <animate attributeName="transform" type="translate" values="0,0; 0,-15; 0,0" dur="2.2s" repeatCount="indefinite" />
          </polygon>
          <polygon points="334,302 364,302 358,292 334,292" fill="#0f172a" stroke="#00f2fe" stroke-width="1.5">
            <animate attributeName="transform" type="translate" values="0,0; 0,-15; 0,0" dur="2.2s" repeatCount="indefinite" />
          </polygon>
        </g>

        ${isAngles ? `
          <rect x="40" y="50" width="220" height="40" rx="6" fill="#090e18" stroke="#22c55e" stroke-width="1.5" />
          <text x="50" y="67" fill="#22c55e" font-size="11" font-weight="800">✓ FULL RANGE PLANTARFLEXION</text>
          <text x="50" y="81" fill="#94a3b8" font-size="9.5">Drive through big toe knuckle for peak contraction</text>
        ` : ''}
      </svg>
    `;
  }

  // =========================================================================
  // 10. REALISTIC CORE / ABDOMINAL CYCLE - PULL-UP RIG & HANGING LEG RAISE
  // =========================================================================
  renderRealisticCoreSVG(exercise, mode) {
    const isAngles = mode === 'angles';

    return `
      <svg class="exercise-svg" viewBox="0 0 620 350" xmlns="http://www.w3.org/2000/svg">
        ${this.getAnatomicalDefs()}

        <rect width="620" height="350" fill="url(#gymVignette)" />
        <rect x="20" y="320" width="580" height="25" fill="#0c1322" stroke="#1e293b" stroke-width="1.5" />

        <!-- Heavy Duty Steel Pull-Up Rig Frame -->
        <line x1="140" y1="40" x2="480" y2="40" stroke="#f8fafc" stroke-width="7" stroke-linecap="round" />
        <rect x="160" y="40" width="16" height="280" fill="url(#steelRackGrad)" stroke="#334155" stroke-width="1.5" />
        <rect x="444" y="40" width="16" height="280" fill="url(#steelRackGrad)" stroke="#334155" stroke-width="1.5" />

        <g id="lifterHangingCore">
          <!-- Formed Hands Gripping Bar Overhead -->
          <circle cx="270" cy="40" r="7.5" fill="#ab7353" stroke="#693b22" stroke-width="1.4" />
          <circle cx="350" cy="40" r="7.5" fill="#ab7353" stroke="#693b22" stroke-width="1.4" />

          <!-- Muscular Arms & Lats Reaching Upwards -->
          <line x1="270" y1="40" x2="280" y2="105" stroke="url(#humanFleshBase)" stroke-width="15" stroke-linecap="round" />
          <line x1="350" y1="40" x2="340" y2="105" stroke="url(#humanFleshBase)" stroke-width="15" stroke-linecap="round" />

          <!-- Head & Traps -->
          <circle cx="310" cy="85" r="16" fill="url(#humanFleshBase)" stroke="#693b22" stroke-width="1.2" />

          <!-- Torso & Ribcage -->
          <path d="M 285 105 L 290 185 L 330 185 L 335 105 Z" fill="url(#humanFleshBase)" stroke="#693b22" stroke-width="1.2" />

          <!-- ================= RECTUS ABDOMINIS & OBLIQUES PULSING CRIMSON ================= -->
          <g filter="url(#muscleGlowFilter)">
            <g fill="url(#muscleActiveCrimson)">
              <rect x="296" y="115" width="12" height="11" rx="2.5">
                <animate attributeName="opacity" values="0.5;1;0.5" dur="2.4s" repeatCount="indefinite" />
              </rect>
              <rect x="312" y="115" width="12" height="11" rx="2.5">
                <animate attributeName="opacity" values="0.5;1;0.5" dur="2.4s" repeatCount="indefinite" />
              </rect>
              <rect x="296" y="130" width="12" height="11" rx="2.5">
                <animate attributeName="opacity" values="0.5;1;0.5" dur="2.4s" repeatCount="indefinite" />
              </rect>
              <rect x="312" y="130" width="12" height="11" rx="2.5">
                <animate attributeName="opacity" values="0.5;1;0.5" dur="2.4s" repeatCount="indefinite" />
              </rect>
              <rect x="297" y="145" width="11" height="12" rx="2.5">
                <animate attributeName="opacity" values="0.5;1;0.5" dur="2.4s" repeatCount="indefinite" />
              </rect>
              <rect x="312" y="145" width="11" height="12" rx="2.5">
                <animate attributeName="opacity" values="0.5;1;0.5" dur="2.4s" repeatCount="indefinite" />
              </rect>
            </g>
            <line x1="310" y1="112" x2="310" y2="160" stroke="#693b22" stroke-width="1.6" />
          </g>

          <!-- Legs Elevating 90° into Hanging Leg Raise -->
          <g>
            <path d="M 310 185 L 310 300" stroke="url(#humanFleshBase)" stroke-width="20" stroke-linecap="round">
              <animate attributeName="d"
                values="M 310 185 L 310 300;
                        M 310 185 Q 260 185 200 185;
                        M 310 185 L 310 300"
                dur="2.4s" repeatCount="indefinite" />
            </path>
            <circle cx="310" cy="300" r="8" fill="#0f172a" stroke="#00f2fe" stroke-width="1.5">
              <animate attributeName="cx" values="310;195;310" dur="2.4s" repeatCount="indefinite" />
              <animate attributeName="cy" values="300;185;300" dur="2.4s" repeatCount="indefinite" />
            </circle>
          </g>
        </g>

        ${isAngles ? `
          <line x1="200" y1="185" x2="310" y2="185" stroke="#22c55e" stroke-width="2" stroke-dasharray="3,3" />
          <text x="140" y="175" fill="#22c55e" font-size="10" font-weight="800">90° Hip Flexion Peak</text>

          <rect x="40" y="50" width="220" height="42" rx="6" fill="#090e18" stroke="#22c55e" stroke-width="1.5" />
          <text x="50" y="68" fill="#22c55e" font-size="11" font-weight="800">✓ POSTERIOR PELVIC TILT</text>
          <text x="50" y="82" fill="#94a3b8" font-size="9.5">Roll pelvis toward sternum; zero swing momentum</text>
        ` : ''}
      </svg>
    `;
  }

  // =========================================================================
  // 11. FULL HUMAN ANATOMICAL MUSCLE ATLAS & ACTIVATION HEATMAP
  // =========================================================================
  renderAnatomicalBodyHeatmap(exercise) {
    const isChest = exercise.category === 'Chest';
    const isBack = exercise.category === 'Back';
    const isLegs = exercise.category === 'Legs';
    const isShoulders = exercise.category === 'Shoulders';
    const isArms = exercise.category === 'Arms';
    const isCore = exercise.category === 'Core';

    return `
      <svg class="exercise-svg" viewBox="0 0 620 350" xmlns="http://www.w3.org/2000/svg">
        ${this.getAnatomicalDefs()}

        <rect width="620" height="350" fill="url(#gymVignette)" />

        <text x="30" y="26" fill="#ffffff" font-size="12" font-weight="800" letter-spacing="0.5">FULL BODY MUSCLE ACTIVATION HEATMAP</text>
        <text x="30" y="42" fill="#94a3b8" font-size="9.5">Biomechanical tension distribution atlas for ${exercise.name}</text>

        <!-- ================= ANTERIOR (FRONT BODY ANATOMY) ================= -->
        <g transform="translate(110, 68)">
          <text x="45" y="-6" fill="#00f2fe" font-size="9" font-weight="800" text-anchor="middle" letter-spacing="0.5">ANTERIOR (FRONT)</text>

          <ellipse cx="45" cy="18" rx="11" ry="14" fill="url(#humanFleshBase)" stroke="#693b22" stroke-width="1" />
          <path d="M 40 30 L 40 38 L 50 38 L 50 30 Z" fill="url(#humanFleshShade)" />

          <!-- Deltoids (Shoulders: Anterior & Lateral Caps) -->
          <g filter="${isShoulders ? 'url(#muscleGlowFilter)' : ''}">
            <path d="M 28 38 Q 16 42 18 56 Q 26 58 32 48 Z" fill="${isShoulders ? 'url(#muscleActiveCrimson)' : 'url(#humanFleshBase)'}" stroke="#693b22" stroke-width="0.8" />
            <path d="M 62 38 Q 74 42 72 56 Q 64 58 58 48 Z" fill="${isShoulders ? 'url(#muscleActiveCrimson)' : 'url(#humanFleshBase)'}" stroke="#693b22" stroke-width="0.8" />
          </g>

          <!-- Pectoralis Major (Chest Plates) -->
          <g filter="${isChest ? 'url(#muscleGlowFilter)' : ''}">
            <path d="M 28 44 Q 45 44 45 66 Q 28 66 24 52 Z" fill="${isChest ? 'url(#muscleActiveCrimson)' : 'url(#humanFleshHighlight)'}" stroke="#693b22" stroke-width="0.8" />
            <path d="M 62 44 Q 45 44 45 66 Q 62 66 66 52 Z" fill="${isChest ? 'url(#muscleActiveCrimson)' : 'url(#humanFleshHighlight)'}" stroke="#693b22" stroke-width="0.8" />
            <line x1="32" y1="48" x2="43" y2="52" stroke="#ffffff" stroke-width="0.6" opacity="0.4" />
            <line x1="58" y1="48" x2="47" y2="52" stroke="#ffffff" stroke-width="0.6" opacity="0.4" />
          </g>

          <!-- Biceps Brachii -->
          <g filter="${isArms && !isShoulders ? 'url(#muscleGlowFilter)' : ''}">
            <ellipse cx="16" cy="72" rx="6" ry="12" fill="${isArms ? 'url(#muscleActiveCrimson)' : 'url(#humanFleshBase)'}" stroke="#693b22" stroke-width="0.8" />
            <ellipse cx="74" cy="72" rx="6" ry="12" fill="${isArms ? 'url(#muscleActiveCrimson)' : 'url(#humanFleshBase)'}" stroke="#693b22" stroke-width="0.8" />
          </g>

          <!-- Forearms -->
          <path d="M 12 88 Q 11 110 14 122 L 18 122 Q 21 110 20 88 Z" fill="url(#humanFleshBase)" stroke="#693b22" stroke-width="0.8" />
          <path d="M 78 88 Q 79 110 76 122 L 72 122 Q 69 110 70 88 Z" fill="url(#humanFleshBase)" stroke="#693b22" stroke-width="0.8" />

          <!-- Rectus Abdominis (6-Pack Core) -->
          <g filter="${isCore ? 'url(#muscleGlowFilter)' : ''}">
            <rect x="36" y="70" width="8" height="10" rx="1.5" fill="${isCore ? 'url(#muscleActiveCrimson)' : 'url(#humanFleshHighlight)'}" stroke="#693b22" stroke-width="0.8" />
            <rect x="46" y="70" width="8" height="10" rx="1.5" fill="${isCore ? 'url(#muscleActiveCrimson)' : 'url(#humanFleshHighlight)'}" stroke="#693b22" stroke-width="0.8" />
            <rect x="36" y="82" width="8" height="10" rx="1.5" fill="${isCore ? 'url(#muscleActiveCrimson)' : 'url(#humanFleshHighlight)'}" stroke="#693b22" stroke-width="0.8" />
            <rect x="46" y="82" width="8" height="10" rx="1.5" fill="${isCore ? 'url(#muscleActiveCrimson)' : 'url(#humanFleshHighlight)'}" stroke="#693b22" stroke-width="0.8" />
            <rect x="37" y="94" width="7" height="10" rx="1.5" fill="${isCore ? 'url(#muscleActiveCrimson)' : 'url(#humanFleshHighlight)'}" stroke="#693b22" stroke-width="0.8" />
            <rect x="46" y="94" width="7" height="10" rx="1.5" fill="${isCore ? 'url(#muscleActiveCrimson)' : 'url(#humanFleshHighlight)'}" stroke="#693b22" stroke-width="0.8" />
          </g>

          <!-- Quadriceps Femoris (Thighs with Teardrop) -->
          <g filter="${isLegs ? 'url(#muscleGlowFilter)' : ''}">
            <path d="M 28 116 Q 18 145 24 180 Q 38 180 42 135 Z" fill="${isLegs ? 'url(#muscleActiveCrimson)' : 'url(#humanFleshBase)'}" stroke="#693b22" stroke-width="0.8" />
            <ellipse cx="32" cy="172" rx="4" ry="6" fill="${isLegs ? '#ff6b81' : '#deb091'}" />
            <path d="M 62 116 Q 72 145 66 180 Q 52 180 48 135 Z" fill="${isLegs ? 'url(#muscleActiveCrimson)' : 'url(#humanFleshBase)'}" stroke="#693b22" stroke-width="0.8" />
            <ellipse cx="58" cy="172" rx="4" ry="6" fill="${isLegs ? '#ff6b81' : '#deb091'}" />
          </g>

          <!-- Calves & Planted Shoes -->
          <path d="M 22 190 Q 18 215 25 245 L 30 245 Q 32 215 28 190 Z" fill="${isLegs ? '#f59e0b' : 'url(#humanFleshBase)'}" stroke="#693b22" stroke-width="0.8" />
          <path d="M 68 190 Q 72 215 65 245 L 60 245 Q 58 215 62 190 Z" fill="${isLegs ? '#f59e0b' : 'url(#humanFleshBase)'}" stroke="#693b22" stroke-width="0.8" />
          <polygon points="18,245 32,245 30,240 18,240" fill="#0f172a" />
          <polygon points="58,245 72,245 70,240 58,240" fill="#0f172a" />
        </g>

        <!-- ================= POSTERIOR (BACK BODY ANATOMY) ================= -->
        <g transform="translate(255, 68)">
          <text x="45" y="-6" fill="#00f2fe" font-size="9" font-weight="800" text-anchor="middle" letter-spacing="0.5">POSTERIOR (BACK)</text>

          <ellipse cx="45" cy="18" rx="11" ry="14" fill="url(#humanFleshBase)" stroke="#693b22" stroke-width="1" />

          <!-- Upper & Mid Trapezius Diamond Kite -->
          <polygon points="45,30 68,44 45,76 22,44" fill="${isBack ? 'url(#muscleActiveCrimson)' : 'url(#humanFleshBase)'}" filter="${isBack ? 'url(#muscleGlowFilter)' : ''}" stroke="#693b22" stroke-width="0.8" />

          <!-- Latissimus Dorsi V-Taper Wings -->
          <g filter="${isBack ? 'url(#muscleGlowFilter)' : ''}">
            <path d="M 22 48 Q 18 80 34 100 Q 45 90 45 76 Q 28 62 22 48 Z" fill="${isBack ? 'url(#muscleActiveCrimson)' : 'url(#humanFleshHighlight)'}" stroke="#693b22" stroke-width="0.8" />
            <path d="M 68 48 Q 72 80 56 100 Q 45 90 45 76 Q 62 62 68 48 Z" fill="${isBack ? 'url(#muscleActiveCrimson)' : 'url(#humanFleshHighlight)'}" stroke="#693b22" stroke-width="0.8" />
          </g>

          <!-- Triceps Brachii (Horseshoe) -->
          <g filter="${(isChest || isShoulders) ? 'url(#muscleGlowFilter)' : ''}">
            <ellipse cx="14" cy="72" rx="6" ry="13" fill="${(isChest || isShoulders) ? 'url(#muscleStabilizerCyan)' : 'url(#humanFleshBase)'}" stroke="#693b22" stroke-width="0.8" />
            <ellipse cx="76" cy="72" rx="6" ry="13" fill="${(isChest || isShoulders) ? 'url(#muscleStabilizerCyan)' : 'url(#humanFleshBase)'}" stroke="#693b22" stroke-width="0.8" />
          </g>

          <!-- Gluteus Maximus -->
          <g filter="${isLegs ? 'url(#muscleGlowFilter)' : ''}">
            <ellipse cx="34" cy="122" rx="12" ry="15" fill="${isLegs ? 'url(#muscleActiveCrimson)' : 'url(#humanFleshShade)'}" stroke="#693b22" stroke-width="0.8" />
            <ellipse cx="56" cy="122" rx="12" ry="15" fill="${isLegs ? 'url(#muscleActiveCrimson)' : 'url(#humanFleshShade)'}" stroke="#693b22" stroke-width="0.8" />
          </g>

          <!-- Hamstrings (Biceps Femoris & Semitendinosus) -->
          <g filter="${isLegs ? 'url(#muscleGlowFilter)' : ''}">
            <path d="M 24 138 L 40 138 L 36 180 L 26 180 Z" fill="${isLegs ? 'url(#muscleActiveCrimson)' : 'url(#humanFleshBase)'}" stroke="#693b22" stroke-width="0.8" />
            <path d="M 50 138 L 66 138 L 64 180 L 54 180 Z" fill="${isLegs ? 'url(#muscleActiveCrimson)' : 'url(#humanFleshBase)'}" stroke="#693b22" stroke-width="0.8" />
          </g>

          <!-- Gastrocnemius (Calf Hearts) -->
          <ellipse cx="30" cy="206" rx="8" ry="15" fill="${isLegs ? '#f59e0b' : 'url(#humanFleshBase)'}" stroke="#693b22" stroke-width="0.8" />
          <ellipse cx="60" cy="206" rx="8" ry="15" fill="${isLegs ? '#f59e0b' : 'url(#humanFleshBase)'}" stroke="#693b22" stroke-width="0.8" />
          <polygon points="22,245 36,245 34,240 22,240" fill="#0f172a" />
          <polygon points="54,245 68,245 66,240 54,240" fill="#0f172a" />
        </g>

        <!-- Right Side: Muscular Tension Rankings & Legend -->
        <g transform="translate(415, 68)">
          <rect x="0" y="0" width="175" height="205" rx="8" fill="#090e18" stroke="#1e293b" stroke-width="1.5" />
          <text x="14" y="24" fill="#00f2fe" font-size="10" font-weight="800" letter-spacing="0.5">ACTIVATION RANKINGS</text>

          <text x="14" y="48" fill="#ffffff" font-size="8.5" font-weight="700">${exercise.primaryMuscles[0] || 'Target Muscle'}</text>
          <rect x="14" y="54" width="145" height="6" rx="3" fill="#1e293b" />
          <rect x="14" y="54" width="138" height="6" rx="3" fill="url(#muscleActiveCrimson)" />
          <text x="14" y="72" fill="#ff6b81" font-size="7.5" font-weight="700">95% Peak Mechanical Tension</text>

          <text x="14" y="94" fill="#ffffff" font-size="8.5" font-weight="700">${exercise.secondaryMuscles[0] || 'Secondary'}</text>
          <rect x="14" y="100" width="145" height="6" rx="3" fill="#1e293b" />
          <rect x="14" y="100" width="102" height="6" rx="3" fill="url(#muscleStabilizerCyan)" />
          <text x="14" y="118" fill="#00f2fe" font-size="7.5" font-weight="700">70% Synergist Load</text>

          <circle cx="18" cy="144" r="4.5" fill="#ff4757" />
          <text x="28" y="147" fill="#e2e8f0" font-size="7.5" font-weight="600">Prime Mover (Target Agonist)</text>

          <circle cx="18" cy="164" r="4.5" fill="#00f2fe" />
          <text x="28" y="167" fill="#e2e8f0" font-size="7.5" font-weight="600">Synergist / Joint Stabilizer</text>

          <circle cx="18" cy="184" r="4.5" fill="#c58c6a" />
          <text x="28" y="187" fill="#94a3b8" font-size="7.5" font-weight="600">Passive Postural Support</text>
        </g>
      </svg>
    `;
  }
}
