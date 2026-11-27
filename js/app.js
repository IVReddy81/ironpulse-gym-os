// js/app.js - Main IronPulse Application Controller with Inline Biomechanical Visualizers
import { EXERCISE_DATABASE } from '../data/exercises.js';
import { SPLIT_TEMPLATES } from '../data/splits.js';
import { GymEngine } from './engine.js';
import { ExerciseVisualizer } from './visualizer.js';
import { RestTimer } from './timer.js';

class GymApp {
  constructor() {
    this.engine = new GymEngine();
    this.visualizer = new ExerciseVisualizer();
    this.timer = new RestTimer();

    // Application State
    this.state = {
      heightCm: 178,
      weightKg: 75,
      age: 25,
      gender: 'male',
      frequency: 5,
      goal: 'hypertrophy',
      heightUnit: 'cm', // 'cm' | 'ft'
      weightUnit: 'kg', // 'kg' | 'lbs'
      selectedDayIndex: 0,
      activeModalExercise: null,
      cardViewModes: {}, // key: exerciseId -> 'animated' | 'angles' | 'breakdown'
      completedSets: {} // key: `${exerciseId}_set_${setIndex}` -> boolean
    };

    this.currentRoutine = null;
    this.biometrics = null;

    this.initElements();
    this.bindEvents();
    this.initTimer();
    this.generate();
  }

  initElements() {
    // Inputs & Sliders
    this.inputHeight = document.getElementById('inputHeight');
    this.sliderHeight = document.getElementById('sliderHeight');
    this.heightUnitToggle = document.getElementById('heightUnitToggle');
    this.heightUnitLabel = document.getElementById('heightUnitLabel');

    this.inputWeight = document.getElementById('inputWeight');
    this.sliderWeight = document.getElementById('sliderWeight');
    this.weightUnitToggle = document.getElementById('weightUnitToggle');
    this.weightUnitLabel = document.getElementById('weightUnitLabel');

    this.inputAge = document.getElementById('inputAge');
    this.sliderAge = document.getElementById('sliderAge');
    this.ageBadge = document.getElementById('ageBadge');

    this.genderSelector = document.getElementById('genderSelector');
    this.frequencySelector = document.getElementById('frequencySelector');
    this.goalSelector = document.getElementById('goalSelector');
    this.profileForm = document.getElementById('profileForm');

    // Biometrics Displays
    this.bmiValue = document.getElementById('bmiValue');
    this.bmiPill = document.getElementById('bmiPill');
    this.idealWeightText = document.getElementById('idealWeightText');
    this.tdeeValue = document.getElementById('tdeeValue');
    this.bmrSub = document.getElementById('bmrSub');
    this.targetCalorieText = document.getElementById('targetCalorieText');
    this.proteinValue = document.getElementById('proteinValue');
    this.macroRatioText = document.getElementById('macroRatioText');
    this.waterText = document.getElementById('waterText');
    this.insightCalloutBox = document.getElementById('insightCalloutBox');
    this.insightBadge = document.getElementById('insightBadge');
    this.insightList = document.getElementById('insightList');

    // Routine Displays
    this.routineName = document.getElementById('routineName');
    this.routineTagline = document.getElementById('routineTagline');
    this.tagFrequency = document.getElementById('tagFrequency');
    this.tagRecovery = document.getElementById('tagRecovery');
    this.daysTabsContainer = document.getElementById('daysTabsContainer');
    this.dayRoutineView = document.getElementById('dayRoutineView');

    // Modal Elements
    this.visualModalOverlay = document.getElementById('visualModalOverlay');
    this.modalExerciseTitle = document.getElementById('modalExerciseTitle');
    this.modalCategoryBadge = document.getElementById('modalCategoryBadge');
    this.modalBody = document.getElementById('modalBody');
    this.btnCloseModal = document.getElementById('btnCloseModal');

    // Timer Elements
    this.timerDigits = document.getElementById('timerDigits');
    this.timerProgressCircle = document.getElementById('timerProgressCircle');
    this.btnTimerToggle = document.getElementById('btnTimerToggle');
    this.btnTimerAdd30 = document.getElementById('btnTimerAdd30');
    this.btnTimerReset = document.getElementById('btnTimerReset');
    this.timerLabel = document.getElementById('timerLabel');

    // Presets & Print
    this.btnPrintRoutine = document.getElementById('btnPrintRoutine');
  }

  bindEvents() {
    // Height sync
    this.inputHeight.addEventListener('input', (e) => {
      this.state.heightCm = parseFloat(e.target.value) || 170;
      this.sliderHeight.value = this.state.heightCm;
      this.generate();
    });
    this.sliderHeight.addEventListener('input', (e) => {
      this.state.heightCm = parseFloat(e.target.value);
      this.inputHeight.value = this.state.heightCm;
      this.generate();
    });

    // Weight sync
    this.inputWeight.addEventListener('input', (e) => {
      this.state.weightKg = parseFloat(e.target.value) || 70;
      this.sliderWeight.value = this.state.weightKg;
      this.generate();
    });
    this.sliderWeight.addEventListener('input', (e) => {
      this.state.weightKg = parseFloat(e.target.value);
      this.inputWeight.value = this.state.weightKg;
      this.generate();
    });

    // Age sync
    this.inputAge.addEventListener('input', (e) => {
      this.state.age = parseInt(e.target.value) || 25;
      this.sliderAge.value = this.state.age;
      this.updateAgeBadge();
      this.generate();
    });
    this.sliderAge.addEventListener('input', (e) => {
      this.state.age = parseInt(e.target.value);
      this.inputAge.value = this.state.age;
      this.updateAgeBadge();
      this.generate();
    });

    // Unit Toggles
    this.heightUnitToggle.addEventListener('click', (e) => {
      const btn = e.target.closest('.unit-btn');
      if (!btn) return;
      this.heightUnitToggle.querySelectorAll('.unit-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      this.state.heightUnit = btn.dataset.unit;
      this.heightUnitLabel.textContent = this.state.heightUnit;
    });

    this.weightUnitToggle.addEventListener('click', (e) => {
      const btn = e.target.closest('.unit-btn');
      if (!btn) return;
      this.weightUnitToggle.querySelectorAll('.unit-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      this.state.weightUnit = btn.dataset.unit;
      this.weightUnitLabel.textContent = this.state.weightUnit;
    });

    // Gender Selection
    this.genderSelector.addEventListener('click', (e) => {
      const chip = e.target.closest('.choice-chip');
      if (!chip) return;
      this.genderSelector.querySelectorAll('.choice-chip').forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      this.state.gender = chip.dataset.gender;
      this.generate();
    });

    // Frequency Selector (4, 5, 6, 7 Days)
    this.frequencySelector.addEventListener('click', (e) => {
      const btn = e.target.closest('.freq-card-btn');
      if (!btn) return;
      this.frequencySelector.querySelectorAll('.freq-card-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      this.state.frequency = parseInt(btn.dataset.freq);
      this.state.selectedDayIndex = 0; // reset to day 1 on split change
      this.generate();
    });

    // Goal Selection
    this.goalSelector.addEventListener('click', (e) => {
      const chip = e.target.closest('.choice-chip');
      if (!chip) return;
      this.goalSelector.querySelectorAll('.choice-chip').forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      this.state.goal = chip.dataset.goal;
      this.generate();
    });

    // Form Submit
    this.profileForm.addEventListener('submit', (e) => {
      e.preventDefault();
      this.generate();
      document.getElementById('routineSection')?.scrollIntoView({ behavior: 'smooth' });
    });

    // Quick Presets
    document.querySelectorAll('.preset-chip').forEach(chip => {
      chip.addEventListener('click', () => {
        const presetKey = chip.dataset.preset;
        this.loadPreset(presetKey);
      });
    });

    // Print Button
    this.btnPrintRoutine.addEventListener('click', () => {
      window.print();
    });

    // Toggle Age Insights Drawer
    const btnToggleInsights = document.getElementById('btnToggleInsights');
    if (btnToggleInsights && this.insightCalloutBox) {
      btnToggleInsights.addEventListener('click', () => {
        const isHidden = this.insightCalloutBox.style.display === 'none' || !this.insightCalloutBox.style.display;
        this.insightCalloutBox.style.display = isHidden ? 'block' : 'none';
      });
    }

    // Modal Close
    this.btnCloseModal.addEventListener('click', () => this.closeModal());
    this.visualModalOverlay.addEventListener('click', (e) => {
      if (e.target === this.visualModalOverlay) this.closeModal();
    });
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') this.closeModal();
    });
  }

  initTimer() {
    this.timer.onTick((data) => {
      this.timerDigits.textContent = data.formatted;
      const circumference = 125.6;
      const offset = circumference - (data.percent / 100) * circumference;
      this.timerProgressCircle.style.strokeDashoffset = offset;
      this.btnTimerToggle.textContent = data.isRunning ? 'Pause' : 'Start';
    });

    this.timer.onComplete(() => {
      this.timerLabel.textContent = 'Rest Complete! Start Set!';
      this.btnTimerToggle.textContent = 'Start';
    });

    this.btnTimerToggle.addEventListener('click', () => {
      if (this.timer.isRunning) {
        this.timer.pause();
      } else {
        this.timer.start();
      }
    });

    this.btnTimerAdd30.addEventListener('click', () => {
      this.timer.addSeconds(30);
    });

    this.btnTimerReset.addEventListener('click', () => {
      this.timer.reset();
      this.timerLabel.textContent = 'Rest Interval';
    });
  }

  loadPreset(presetKey) {
    const presets = {
      male_hypertrophy: { height: 178, weight: 75, age: 25, gender: 'male', frequency: 5, goal: 'hypertrophy' },
      female_tone: { height: 166, weight: 63, age: 34, gender: 'female', frequency: 4, goal: 'fat_loss' },
      senior_vitality: { height: 175, weight: 82, age: 54, gender: 'male', frequency: 4, goal: 'longevity' },
      elite_athlete: { height: 186, weight: 88, age: 28, gender: 'male', frequency: 6, goal: 'hypertrophy' },
      daily_7day: { height: 180, weight: 80, age: 30, gender: 'male', frequency: 7, goal: 'strength' }
    };

    const p = presets[presetKey];
    if (!p) return;

    this.state.heightCm = p.height;
    this.state.weightKg = p.weight;
    this.state.age = p.age;
    this.state.gender = p.gender;
    this.state.frequency = p.frequency;
    this.state.goal = p.goal;
    this.state.selectedDayIndex = 0;

    // Update UI controls
    this.inputHeight.value = p.height;
    this.sliderHeight.value = p.height;
    this.inputWeight.value = p.weight;
    this.sliderWeight.value = p.weight;
    this.inputAge.value = p.age;
    this.sliderAge.value = p.age;

    // Update Chips
    this.genderSelector.querySelectorAll('.choice-chip').forEach(c => {
      c.classList.toggle('active', c.dataset.gender === p.gender);
    });
    this.frequencySelector.querySelectorAll('.freq-card-btn').forEach(b => {
      b.classList.toggle('active', parseInt(b.dataset.freq) === p.frequency);
    });
    this.goalSelector.querySelectorAll('.choice-chip').forEach(c => {
      c.classList.toggle('active', c.dataset.goal === p.goal);
    });

    this.updateAgeBadge();
    this.generate();
  }

  updateAgeBadge() {
    const age = this.state.age;
    let text = `${age} yrs`;
    if (age < 28) text = `Prime Adaptation (${age}y)`;
    else if (age < 45) text = `Peak Strength (${age}y)`;
    else if (age < 55) text = `Master Athlete (${age}y)`;
    else text = `Longevity Focus (${age}y)`;
    this.ageBadge.textContent = text;
  }

  generate() {
    // 1. Biometrics Calculation
    this.biometrics = this.engine.calculateBiometrics(this.state);
    this.renderBiometrics();

    // 2. Weekly Routine Generation
    this.currentRoutine = this.engine.generateWeeklyRoutine(this.state);
    this.renderRoutineOverview();
    this.renderDayTabs();
    this.renderSelectedDay();
  }

  renderBiometrics() {
    const b = this.biometrics;
    if (this.bmiValue) this.bmiValue.textContent = b.bmi;
    if (this.bmiPill) {
      this.bmiPill.textContent = b.bmiCategory.split('(')[0].trim();
      this.bmiPill.style.background = `${b.bmiColor}22`;
      this.bmiPill.style.color = b.bmiColor;
    }
    if (this.idealWeightText) {
      this.idealWeightText.textContent = `Ideal: ${b.idealWeightRange.split('(')[0].trim()}`;
    }

    if (this.tdeeValue) this.tdeeValue.textContent = `${b.tdee.toLocaleString()} kcal`;
    if (this.targetCalorieText) this.targetCalorieText.textContent = `Target: ${b.targetCalories.toLocaleString()} kcal`;

    if (this.proteinValue) this.proteinValue.textContent = `${b.proteinGrams}g`;
    if (this.macroRatioText) this.macroRatioText.textContent = `C: ${b.carbGrams}g • F: ${b.fatGrams}g`;
    if (this.waterText) this.waterText.textContent = `${b.dailyWaterLiters}L`;

    // Age insights
    if (this.insightBadge) this.insightBadge.textContent = `${b.ageInsights.badge.split('(')[0].trim()}`;
    const insightBadgeExpanded = document.getElementById('insightBadgeExpanded');
    if (insightBadgeExpanded) insightBadgeExpanded.textContent = b.ageInsights.badge;
    if (this.insightList) {
      this.insightList.innerHTML = b.ageInsights.recommendations.map(rec => `<li>${rec}</li>`).join('');
    }
  }

  renderRoutineOverview() {
    const r = this.currentRoutine;
    this.routineName.textContent = r.templateName;
    this.routineTagline.textContent = r.tagline;
    this.tagFrequency.textContent = `${this.state.frequency} Workout Days`;
    const restCount = 7 - this.state.frequency;
    this.tagRecovery.textContent = `${restCount} Recovery Days`;
  }

  renderDayTabs() {
    const days = this.currentRoutine.days;
    this.daysTabsContainer.innerHTML = days.map((day, idx) => {
      const isActive = idx === this.state.selectedDayIndex;
      return `
        <button class="day-tab-btn ${isActive ? 'active' : ''}" data-day-index="${idx}">
          <span class="day-tab-num">Day ${day.dayNumber}</span>
          <span class="day-tab-title">${day.dayName.split(':')[1]?.trim() || day.dayName}</span>
          <span class="day-tab-focus">${day.isRest ? 'Recovery' : `${day.exercises.length} Exercises`}</span>
        </button>
      `;
    }).join('');

    // Attach click listeners to day tabs
    this.daysTabsContainer.querySelectorAll('.day-tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        this.state.selectedDayIndex = parseInt(btn.dataset.dayIndex);
        this.renderDayTabs();
        this.renderSelectedDay();
      });
    });
  }

  renderSelectedDay() {
    const day = this.currentRoutine.days[this.state.selectedDayIndex];
    if (!day) return;

    if (day.isRest && day.exercises.length === 0) {
      this.dayRoutineView.innerHTML = `
        <div class="glass-card" style="text-align: center; padding: 48px 24px;">
          <div style="font-size: 3rem; margin-bottom: 12px;">🌿</div>
          <h3 style="font-size: 1.4rem; font-weight: 800; color: #fff;">${day.dayName}</h3>
          <p style="color: var(--text-secondary); max-width: 500px; margin: 10px auto;">
            ${day.restMessage || 'Take today off to recover your central nervous system, rehydrate, and sleep soundly.'}
          </p>
        </div>
      `;
      return;
    }

    // Render Active Day Header & Exercises with INLINE Visualizers
    this.dayRoutineView.innerHTML = `
      <div class="day-summary-banner">
        <div class="day-summary-left">
          <span class="day-intensity-badge">${day.intensity}</span>
          <div>
            <h3 style="font-size: 1.15rem; font-weight: 800; color: #fff;">${day.dayName}</h3>
            <span style="font-size: 0.78rem; color: var(--text-secondary);">${day.focus}</span>
          </div>
        </div>
        <div class="day-duration">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
          Estimated: <strong>${day.estimatedDuration}</strong>
        </div>
      </div>

      <div class="exercises-grid">
        ${day.exercises.map((exercise, exIndex) => this.renderExerciseCard(exercise, exIndex + 1)).join('')}
      </div>
    `;

    // Bind event handlers on rendered exercise cards
    this.bindExerciseCardEvents();
  }

  /**
   * Renders the 2-column exercise card with INLINE animated visualizer
   */
  renderExerciseCard(exercise, orderNum) {
    const isTallCue = exercise.heightFormNote;
    const setsArray = Array.from({ length: exercise.customSets }, (_, i) => i + 1);
    const activeMode = this.state.cardViewModes[exercise.id] || 'animated';
    const visualType = exercise.visualType || 'bench_press';
    const svgContent = this.visualizer.getSVGContent(visualType, exercise, activeMode);

    return `
      <div class="exercise-card" data-exercise-id="${exercise.id}">
        <!-- Header -->
        <div class="exercise-card-header">
          <div class="exercise-header-left">
            <div class="exercise-order-badge">#${orderNum}</div>
            <div class="exercise-main-title">
              <h3>
                ${exercise.name}
                <span class="equip-pill">${exercise.equipment}</span>
              </h3>
              <div class="exercise-target-tags">
                ${exercise.primaryMuscles.map(m => `<span class="muscle-pill primary">${m}</span>`).join('')}
                ${exercise.secondaryMuscles.slice(0, 2).map(m => `<span class="muscle-pill secondary">${m}</span>`).join('')}
              </div>
            </div>
          </div>
          <button class="btn-quick-timer" data-rest="${exercise.customRest}">
            ⏱️ Start ${exercise.customRest}s Rest
          </button>
        </div>

        <!-- 2-Column Responsive Body: Specs (Left) & Inline Visualizer (Right) -->
        <div class="exercise-card-body-grid">
          <!-- Left Specs Column -->
          <div class="exercise-specs-col">
            <div class="exercise-params-bar">
              <div class="param-item">
                <span class="param-title">Sets</span>
                <span class="param-val">${exercise.customSets}</span>
              </div>
              <div class="param-item">
                <span class="param-title">Reps</span>
                <span class="param-val" style="font-size: 0.8rem;">${exercise.customReps.split(' ')[0]}</span>
              </div>
              <div class="param-item">
                <span class="param-title">Rest</span>
                <span class="param-val">${exercise.customRest}s</span>
              </div>
              <div class="param-item">
                <span class="param-title">Tempo</span>
                <span class="param-val" style="font-size: 0.72rem;">${exercise.customTempo.split(' ')[0]}</span>
              </div>
            </div>

            <div class="exercise-form-cue-snippet">
              <div class="cue-badge">★ Form Checkpoint:</div>
              <div>${exercise.formSummary}</div>
              ${isTallCue ? `<div class="tall-cue">⚡ ${exercise.heightFormNote}</div>` : ''}
            </div>

            <!-- Set Tracker Checkboxes -->
            <div class="set-tracker-container">
              <div class="tracker-title">Log Completed Sets:</div>
              <div class="set-checkbox-group">
                ${setsArray.map(setNum => {
                  const key = `${exercise.id}_set_${setNum}`;
                  const isChecked = !!this.state.completedSets[key];
                  return `
                    <label class="set-check-box ${isChecked ? 'checked' : ''}" data-key="${key}">
                      <input type="checkbox" ${isChecked ? 'checked' : ''}>
                      Set ${setNum}
                    </label>
                  `;
                }).join('')}
              </div>
            </div>

            <!-- Execution Keys & Mistake Prevention -->
            <div class="form-pointers-box">
              <div class="pointers-header">
                <strong>Key Biomechanical Cues:</strong>
              </div>
              <ul class="pointers-list">
                ${exercise.formCues.map(c => `<li>${c}</li>`).join('')}
              </ul>
              ${exercise.commonMistakes.length > 0 ? `
                <div class="mistake-warning-pill">
                  <strong>Watch Out:</strong> ${exercise.commonMistakes[0].mistake} → <em>${exercise.commonMistakes[0].fix}</em>
                </div>
              ` : ''}
            </div>

            <button class="btn-expand-full-guide" data-exercise-id="${exercise.id}">
              📖 Full Step-by-Step Biomechanics & Mistakes Guide
            </button>
          </div>

          <!-- Right Column: INLINE ANIMATED VISUALIZER -->
          <div class="exercise-visualizer-col">
            <div class="inline-visualizer-box">
              <div class="visualizer-badge-bar">
                <span class="live-visual-tag">
                  <span class="pulse-dot"></span> LIVE FORM VISUALIZER
                </span>
                <div class="card-visual-mode-tabs" data-exercise-id="${exercise.id}">
                  <button class="cv-tab-btn ${activeMode === 'animated' ? 'active' : ''}" data-mode="animated">Muscle Motion</button>
                  <button class="cv-tab-btn ${activeMode === 'anatomy' ? 'active' : ''}" data-mode="anatomy">Muscle Heatmap</button>
                  <button class="cv-tab-btn ${activeMode === 'angles' ? 'active' : ''}" data-mode="angles">Joint Angles</button>
                </div>
              </div>

              <!-- SVG Canvas Viewport -->
              <div class="card-svg-viewport" id="viewport-${exercise.id}">
                ${svgContent}
              </div>

              <div class="card-visualizer-footer">
                <div class="muscle-legend-inline">
                  <span class="legend-chip primary">
                    <span class="legend-color-dot red"></span> 
                    Primary: <strong>${exercise.primaryMuscles[0]}</strong>
                  </span>
                  <span class="legend-chip secondary">
                    <span class="legend-color-dot cyan"></span> 
                    Stabilizer: <strong>${exercise.secondaryMuscles[0] || 'Core'}</strong>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  bindExerciseCardEvents() {
    // Mode toggles inside inline visualizers (Motion Animation / Angles / Breakdown)
    this.dayRoutineView.querySelectorAll('.card-visual-mode-tabs').forEach(tabGroup => {
      const exerciseId = tabGroup.dataset.exerciseId;
      tabGroup.querySelectorAll('.cv-tab-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const mode = btn.dataset.mode;
          this.state.cardViewModes[exerciseId] = mode;

          // Update active tab styling
          tabGroup.querySelectorAll('.cv-tab-btn').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');

          // Update SVG content in card viewport
          const exercise = EXERCISE_DATABASE[exerciseId];
          if (exercise) {
            const viewport = document.getElementById(`viewport-${exerciseId}`);
            if (viewport) {
              const visualType = exercise.visualType || 'bench_press';
              viewport.innerHTML = this.visualizer.getSVGContent(visualType, exercise, mode);
            }
          }
        });
      });
    });

    // Set checkbox toggles
    this.dayRoutineView.querySelectorAll('.set-check-box').forEach(box => {
      box.addEventListener('click', (e) => {
        e.preventDefault();
        const key = box.dataset.key;
        const input = box.querySelector('input');
        const nextVal = !this.state.completedSets[key];
        this.state.completedSets[key] = nextVal;
        input.checked = nextVal;
        box.classList.toggle('checked', nextVal);
      });
    });

    // Quick rest timer buttons
    this.dayRoutineView.querySelectorAll('.btn-quick-timer').forEach(btn => {
      btn.addEventListener('click', () => {
        const restSec = parseInt(btn.dataset.rest) || 90;
        this.timer.reset(restSec);
        this.timer.start();
        this.timerLabel.textContent = `Rest: ${restSec}s`;
      });
    });

    // Full 8-Step Biomechanics Guide Modal button
    this.dayRoutineView.querySelectorAll('.btn-expand-full-guide').forEach(btn => {
      btn.addEventListener('click', () => {
        const exId = btn.dataset.exerciseId;
        const exercise = EXERCISE_DATABASE[exId];
        if (exercise) this.openModal(exercise);
      });
    });
  }

  // ==========================================
  // MODAL CONTROLLER FOR DETAILED DEEP-DIVE
  // ==========================================
  openModal(exercise) {
    this.state.activeModalExercise = exercise;
    this.modalExerciseTitle.textContent = exercise.name;
    this.modalCategoryBadge.textContent = `${exercise.category} • ${exercise.equipment}`;

    this.renderModalContent();
    this.visualModalOverlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  closeModal() {
    this.visualModalOverlay.classList.remove('open');
    document.body.style.overflow = '';
  }

  renderModalContent() {
    const exercise = this.state.activeModalExercise;
    if (!exercise) return;

    this.modalBody.innerHTML = `
      <div class="modal-form-details-grid">
        <!-- Step by Step Biomechanics -->
        <div class="detail-section-card">
          <h4>
            <span style="color: var(--accent-cyan);">➔</span>
            Step-by-Step Biomechanical Execution
          </h4>
          <ul class="step-checklist">
            ${exercise.setupSteps.map((step, idx) => `
              <li>
                <span class="step-num">${idx + 1}</span>
                <span><strong>Setup:</strong> ${step}</span>
              </li>
            `).join('')}
            ${exercise.executionSteps.map((step, idx) => `
              <li>
                <span class="step-num">${exercise.setupSteps.length + idx + 1}</span>
                <span><strong>Drive:</strong> ${step}</span>
              </li>
            `).join('')}
          </ul>

          <div style="margin-top: 16px; background: rgba(0, 242, 254, 0.05); padding: 10px; border-radius: var(--radius-sm); border: 1px solid rgba(0, 242, 254, 0.15);">
            <div style="font-size: 0.74rem; text-transform: uppercase; color: var(--accent-cyan); font-weight: 700;">Breathing Protocol:</div>
            <div style="font-size: 0.8rem; color: #cbd5e1; margin-top: 2px;">${exercise.breathingGuide}</div>
          </div>
        </div>

        <!-- Common Mistakes & Fixes Table -->
        <div class="detail-section-card">
          <h4>
            <span style="color: var(--accent-crimson);">⚠️</span>
            Common Mistakes & Injury Prevention
          </h4>
          <table class="mistakes-table">
            <thead>
              <tr>
                <th>Error</th>
                <th>Injury Risk</th>
                <th>Biomechanical Fix</th>
              </tr>
            </thead>
            <tbody>
              ${exercise.commonMistakes.map(m => `
                <tr>
                  <td class="mistake-badge">✕ ${m.mistake}</td>
                  <td style="color: #94a3b8;">${m.consequence}</td>
                  <td class="fix-badge">✓ ${m.fix}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>

          <div style="margin-top: 16px; background: rgba(16, 185, 129, 0.08); padding: 10px; border-radius: var(--radius-sm); border: 1px solid rgba(16, 185, 129, 0.2);">
            <div style="font-size: 0.74rem; text-transform: uppercase; color: var(--accent-emerald); font-weight: 700;">Golden Form Checkpoints:</div>
            <ul style="padding-left: 14px; font-size: 0.78rem; color: #cbd5e1; margin-top: 4px;">
              ${exercise.formCues.map(c => `<li>${c}</li>`).join('')}
            </ul>
          </div>
        </div>
      </div>
    `;
  }
}

// Instantiate on DOM load
document.addEventListener('DOMContentLoaded', () => {
  window.app = new GymApp();
});
