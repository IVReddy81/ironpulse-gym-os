// data/splits.js - Weekly Routine Templates for 4, 5, 6, and 7-Day Splits
export const SPLIT_TEMPLATES = {
  4: {
    name: '4-Day Upper / Lower Power & Hypertrophy Split',
    tagline: 'Optimal frequency for building balanced strength and muscle with 3 full recovery days.',
    frequency: 4,
    recoveryDays: 3,
    description: 'Separates the body into Upper and Lower sessions twice weekly. First wave focuses on high mechanical tension and strength, second wave triggers maximum metabolic hypertrophy and volume.',
    days: [
      {
        dayNumber: 1,
        dayName: 'Day 1: Upper Body Strength & Power',
        focus: 'Chest, Back, Shoulders & Heavy Arms',
        intensity: 'High (80-85% 1RM)',
        estimatedDuration: '60 - 70 mins',
        isRest: false,
        exerciseIds: [
          'barbell-bench-press',
          'barbell-bent-over-row',
          'standing-overhead-press',
          'lat-pulldown',
          'barbell-bicep-curl',
          'cable-tricep-pushdown'
        ]
      },
      {
        dayNumber: 2,
        dayName: 'Day 2: Lower Body Power & Core',
        focus: 'Quadriceps, Hamstrings, Glutes & Abs',
        intensity: 'High (80-85% 1RM)',
        estimatedDuration: '60 - 70 mins',
        isRest: false,
        exerciseIds: [
          'barbell-back-squat',
          'romanian-deadlift',
          'leg-press',
          'standing-calf-raise',
          'hanging-leg-raise'
        ]
      },
      {
        dayNumber: 3,
        dayName: 'Day 3: Mid-Week Active Rest & Recovery',
        focus: 'Systemic Neural Recovery & Tissue Healing',
        intensity: 'Low / Restorative',
        estimatedDuration: '20 - 30 mins',
        isRest: true,
        restMessage: 'Active Recovery Day: Prioritize 8 hours of sleep, hydrate with electrolytes, and complete light mobility flow.',
        exerciseIds: [
          'spine-decompression-mobility',
          'incline-treadmill-walk'
        ]
      },
      {
        dayNumber: 4,
        dayName: 'Day 4: Upper Body Hypertrophy & Pump',
        focus: 'Upper Chest, Lat Width, Deltoids & Arms',
        intensity: 'Moderate-High (70-75% 1RM)',
        estimatedDuration: '60 mins',
        isRest: false,
        exerciseIds: [
          'incline-dumbbell-press',
          'seated-cable-row',
          'dumbbell-lateral-raise',
          'cable-chest-crossover',
          'incline-dumbbell-curl',
          'overhead-cable-tricep-extension'
        ]
      },
      {
        dayNumber: 5,
        dayName: 'Day 5: Lower Body Hypertrophy & Posterior Chain',
        focus: 'Hamstring Deep Stretch, Quads & Calves',
        intensity: 'Moderate-High (70-75% 1RM)',
        estimatedDuration: '60 mins',
        isRest: false,
        exerciseIds: [
          'romanian-deadlift',
          'bulgarian-split-squat',
          'leg-extension',
          'seated-leg-curl',
          'standing-calf-raise',
          'cable-woodchoppers'
        ]
      },
      {
        dayNumber: 6,
        dayName: 'Day 6: Cardiovascular Health & Zone 2',
        focus: 'Aerobic Base Conditioning & Mitochondrial Health',
        intensity: 'Low-Moderate (Zone 2)',
        estimatedDuration: '30 mins',
        isRest: true,
        restMessage: 'Low impact Zone 2 cardio promotes active blood flow and nutrient delivery without placing stress on joints.',
        exerciseIds: [
          'incline-treadmill-walk',
          'spine-decompression-mobility'
        ]
      },
      {
        dayNumber: 7,
        dayName: 'Day 7: Full Rest & CNS Regeneration',
        focus: 'Complete Rest',
        intensity: 'Zero',
        estimatedDuration: 'Rest',
        isRest: true,
        restMessage: 'Take complete rest today. Meal prep high-protein nutrition, relax, and prepare for next week\'s progression.',
        exerciseIds: []
      }
    ]
  },

  5: {
    name: '5-Day Push / Pull / Legs + Upper / Lower Split',
    tagline: 'The sweet spot for serious aesthetic development and athletic conditioning.',
    frequency: 5,
    recoveryDays: 2,
    description: 'Combines the targeted muscle stimulation of a 3-day Push/Pull/Legs rotation with a comprehensive 2-day Upper/Lower volume finisher. Ideal for dedicated gym-goers.',
    days: [
      {
        dayNumber: 1,
        dayName: 'Day 1: Push A (Chest, Anterior Delts & Triceps)',
        focus: 'Chest Power, Shoulders & Triceps',
        intensity: 'High',
        estimatedDuration: '65 mins',
        isRest: false,
        exerciseIds: [
          'barbell-bench-press',
          'incline-dumbbell-press',
          'standing-overhead-press',
          'dumbbell-lateral-raise',
          'cable-tricep-pushdown'
        ]
      },
      {
        dayNumber: 2,
        dayName: 'Day 2: Pull A (Back Thickness, Width & Biceps)',
        focus: 'Lats, Rhomboids, Rear Delts & Biceps',
        intensity: 'High',
        estimatedDuration: '65 mins',
        isRest: false,
        exerciseIds: [
          'barbell-deadlift',
          'lat-pulldown',
          'seated-cable-row',
          'cable-face-pull',
          'barbell-bicep-curl'
        ]
      },
      {
        dayNumber: 3,
        dayName: 'Day 3: Legs A (Quad Dominant & Calves)',
        focus: 'Quadriceps, Glutes, Hamstrings & Calves',
        intensity: 'High',
        estimatedDuration: '65 mins',
        isRest: false,
        exerciseIds: [
          'barbell-back-squat',
          'leg-press',
          'leg-extension',
          'seated-leg-curl',
          'standing-calf-raise',
          'hanging-leg-raise'
        ]
      },
      {
        dayNumber: 4,
        dayName: 'Day 4: Mid-Week Active Rest & Mobility',
        focus: 'Spine Decompression & Flexibility',
        intensity: 'Low',
        estimatedDuration: '25 mins',
        isRest: true,
        restMessage: 'Rest and replenish glycogen stores. Perform gentle mobility and keep hydration high.',
        exerciseIds: [
          'spine-decompression-mobility'
        ]
      },
      {
        dayNumber: 5,
        dayName: 'Day 5: Upper Body Hypertrophy & Sculpt',
        focus: 'Upper Chest, Back Density, Deltoid Caps & Arm Pump',
        intensity: 'Moderate-High',
        estimatedDuration: '60 mins',
        isRest: false,
        exerciseIds: [
          'incline-dumbbell-press',
          'barbell-bent-over-row',
          'cable-chest-crossover',
          'dumbbell-lateral-raise',
          'incline-dumbbell-curl',
          'overhead-cable-tricep-extension'
        ]
      },
      {
        dayNumber: 6,
        dayName: 'Day 6: Lower Body Hypertrophy & Posterior Chain',
        focus: 'Hamstring Stretch, Glutes, Core & Calves',
        intensity: 'Moderate-High',
        estimatedDuration: '60 mins',
        isRest: false,
        exerciseIds: [
          'romanian-deadlift',
          'bulgarian-split-squat',
          'seated-leg-curl',
          'standing-calf-raise',
          'cable-woodchoppers',
          'incline-treadmill-walk'
        ]
      },
      {
        dayNumber: 7,
        dayName: 'Day 7: Full Systemic Recovery',
        focus: 'Mental & Physical Reset',
        intensity: 'Zero',
        estimatedDuration: 'Rest',
        isRest: true,
        restMessage: 'Complete rest day. Maximize sleep quality, foam roll if desired, and recover fully.',
        exerciseIds: []
      }
    ]
  },

  6: {
    name: '6-Day Push / Pull / Legs (PPL x 2) Elite Split',
    tagline: 'The undisputed bodybuilding champion split hitting every muscle group twice every 7 days.',
    frequency: 6,
    recoveryDays: 1,
    description: 'High frequency routine hitting every muscle group twice every 7 days with alternating heavy strength and hypertrophy focus days. Demands disciplined nutrition and sleep.',
    days: [
      {
        dayNumber: 1,
        dayName: 'Day 1: Push 1 (Heavy Chest & Shoulders)',
        focus: 'Mid Chest, Anterior Delts, Lateral Delts & Triceps',
        intensity: 'Heavy Strength (80-85% 1RM)',
        estimatedDuration: '65 mins',
        isRest: false,
        exerciseIds: [
          'barbell-bench-press',
          'standing-overhead-press',
          'incline-dumbbell-press',
          'dumbbell-lateral-raise',
          'cable-tricep-pushdown'
        ]
      },
      {
        dayNumber: 2,
        dayName: 'Day 2: Pull 1 (Lat Width & Heavy Row)',
        focus: 'Upper Lats, Mid-Back, Rear Delts & Biceps',
        intensity: 'Heavy Strength (80-85% 1RM)',
        estimatedDuration: '65 mins',
        isRest: false,
        exerciseIds: [
          'barbell-bent-over-row',
          'lat-pulldown',
          'seated-cable-row',
          'cable-face-pull',
          'barbell-bicep-curl'
        ]
      },
      {
        dayNumber: 3,
        dayName: 'Day 3: Legs 1 (Quad Power & Knee Flexion)',
        focus: 'Quadriceps, Glutes, Calves & Abs',
        intensity: 'Heavy Strength (80-85% 1RM)',
        estimatedDuration: '65 mins',
        isRest: false,
        exerciseIds: [
          'barbell-back-squat',
          'leg-press',
          'leg-extension',
          'standing-calf-raise',
          'hanging-leg-raise'
        ]
      },
      {
        dayNumber: 4,
        dayName: 'Day 4: Push 2 (Incline Chest & Delt Hypertrophy)',
        focus: 'Upper Chest, Pec Flye Stretch, Lateral Delts & Triceps Long Head',
        intensity: 'Hypertrophy Volume (70-75% 1RM)',
        estimatedDuration: '60 mins',
        isRest: false,
        exerciseIds: [
          'incline-dumbbell-press',
          'dips-chest-triceps',
          'cable-chest-crossover',
          'dumbbell-lateral-raise',
          'overhead-cable-tricep-extension'
        ]
      },
      {
        dayNumber: 5,
        dayName: 'Day 5: Pull 2 (Deadlift & Posterior Width)',
        focus: 'Full Posterior Chain, Lats & Peak Biceps',
        intensity: 'Hypertrophy Volume (70-75% 1RM)',
        estimatedDuration: '65 mins',
        isRest: false,
        exerciseIds: [
          'barbell-deadlift',
          'lat-pulldown',
          'seated-cable-row',
          'cable-face-pull',
          'incline-dumbbell-curl'
        ]
      },
      {
        dayNumber: 6,
        dayName: 'Day 6: Legs 2 (Hamstring Stretch & Glute Isolation)',
        focus: 'Hamstrings, Unilateral Balance, Calves & Core',
        intensity: 'Hypertrophy Volume (70-75% 1RM)',
        estimatedDuration: '60 mins',
        isRest: false,
        exerciseIds: [
          'romanian-deadlift',
          'bulgarian-split-squat',
          'seated-leg-curl',
          'standing-calf-raise',
          'cable-woodchoppers'
        ]
      },
      {
        dayNumber: 7,
        dayName: 'Day 7: Deep Recovery & Central Nervous Reset',
        focus: 'Full Rest & Cellular Recovery',
        intensity: 'Zero',
        estimatedDuration: 'Rest',
        isRest: true,
        restMessage: 'Your body grows during deep rest, not in the gym! Take today off, eat nutritious meals, and hydrate.',
        exerciseIds: [
          'spine-decompression-mobility'
        ]
      }
    ]
  },

  7: {
    name: '7-Day Comprehensive Athlete & Longevity Split',
    tagline: 'Daily movement architecture combining 5 hyper-targeted lifting days, 1 functional day, and 1 active recovery day.',
    frequency: 7,
    recoveryDays: 0,
    description: 'Specifically engineered so you can exercise 7 days without central nervous burnout! Isolates body parts across 5 focused sessions, accompanied by functional core conditioning and spinal decompression mobility.',
    days: [
      {
        dayNumber: 1,
        dayName: 'Day 1: Chest & Triceps (Horizontal Push)',
        focus: 'Pectoralis Major/Minor & Triceps Brachii',
        intensity: 'Moderate-High',
        estimatedDuration: '55 mins',
        isRest: false,
        exerciseIds: [
          'barbell-bench-press',
          'incline-dumbbell-press',
          'cable-chest-crossover',
          'cable-tricep-pushdown',
          'overhead-cable-tricep-extension'
        ]
      },
      {
        dayNumber: 2,
        dayName: 'Day 2: Back & Biceps (Vertical & Horizontal Pull)',
        focus: 'Latissimus Dorsi, Rhomboids, Mid Traps & Biceps',
        intensity: 'Moderate-High',
        estimatedDuration: '55 mins',
        isRest: false,
        exerciseIds: [
          'lat-pulldown',
          'barbell-bent-over-row',
          'seated-cable-row',
          'barbell-bicep-curl',
          'incline-dumbbell-curl'
        ]
      },
      {
        dayNumber: 3,
        dayName: 'Day 3: Quads, Calves & Core (Lower Anterior)',
        focus: 'Quadriceps, Patellar Alignment, Calves & Core',
        intensity: 'Moderate-High',
        estimatedDuration: '55 mins',
        isRest: false,
        exerciseIds: [
          'barbell-back-squat',
          'leg-press',
          'leg-extension',
          'standing-calf-raise',
          'hanging-leg-raise'
        ]
      },
      {
        dayNumber: 4,
        dayName: 'Day 4: Shoulders & Rotator Cuff Health',
        focus: 'Deltoid Trio (Front, Lateral, Rear) & Scapular Stability',
        intensity: 'Moderate (Joint Friendly)',
        estimatedDuration: '50 mins',
        isRest: false,
        exerciseIds: [
          'standing-overhead-press',
          'dumbbell-lateral-raise',
          'cable-face-pull',
          'dips-chest-triceps',
          'cable-woodchoppers'
        ]
      },
      {
        dayNumber: 5,
        dayName: 'Day 5: Hamstrings, Glutes & Posterior Chain',
        focus: 'Hip Hinge Mastery, Hamstring Length & Glute Power',
        intensity: 'Moderate-High',
        estimatedDuration: '55 mins',
        isRest: false,
        exerciseIds: [
          'barbell-deadlift',
          'romanian-deadlift',
          'bulgarian-split-squat',
          'seated-leg-curl',
          'standing-calf-raise'
        ]
      },
      {
        dayNumber: 6,
        dayName: 'Day 6: Functional Conditioning & Cardio Engine',
        focus: 'Aerobic Threshold, Core Stability & Mitochondrial Density',
        intensity: 'Moderate (Metabolic)',
        estimatedDuration: '45 mins',
        isRest: false,
        exerciseIds: [
          'incline-treadmill-walk',
          'cable-chest-crossover',
          'hanging-leg-raise',
          'cable-woodchoppers',
          'spine-decompression-mobility'
        ]
      },
      {
        dayNumber: 7,
        dayName: 'Day 7: Active Spinal Decompression & Deep Mobility Flow',
        focus: 'Fascial Release, Thoracic Opening & Parasympathetic Reset',
        intensity: 'Low (Restorative Regeneration)',
        estimatedDuration: '30 mins',
        isRest: false,
        restMessage: 'Active recovery day designed to reset your spine, open tight hips, and downregulate stress hormones for the upcoming week.',
        exerciseIds: [
          'spine-decompression-mobility',
          'incline-treadmill-walk'
        ]
      }
    ]
  }
};
