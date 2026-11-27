// js/engine.js - Biometric Computation, Health Metrics & Routine Personalization Engine
import { EXERCISE_DATABASE } from '../data/exercises.js';
import { SPLIT_TEMPLATES } from '../data/splits.js';

export class GymEngine {
  /**
   * Calculate all biometric & nutritional benchmarks
   * @param {Object} profile - { heightCm, weightKg, age, gender, goal, frequency }
   */
  calculateBiometrics(profile) {
    const { heightCm, weightKg, age, gender = 'male', frequency = 5, goal = 'hypertrophy' } = profile;

    // Height in meters
    const heightM = heightCm / 100;
    const bmi = parseFloat((weightKg / (heightM * heightM)).toFixed(1));

    // BMI Classification
    let bmiCategory = '';
    let bmiColor = '';
    if (bmi < 18.5) {
      bmiCategory = 'Underweight (Hypertrophy & Caloric Surplus Priority)';
      bmiColor = '#38bdf8';
    } else if (bmi <= 24.9) {
      bmiCategory = 'Normal Healthy Weight (Optimal Athletic Range)';
      bmiColor = '#22c55e';
    } else if (bmi <= 29.9) {
      bmiCategory = 'Overweight (Body Recomposition & Hypertrophy)';
      bmiColor = '#f59e0b';
    } else {
      bmiCategory = 'Obesity Class (Joint-Friendly Movements & Fat Loss)';
      bmiColor = '#ef4444';
    }

    // Ideal Weight Range (BMI 19 to 24)
    const minIdealWeightKg = Math.round(19 * heightM * heightM);
    const maxIdealWeightKg = Math.round(24.5 * heightM * heightM);

    // Basal Metabolic Rate (BMR) - Mifflin-St Jeor
    let bmr = (10 * weightKg) + (6.25 * heightCm) - (5 * age);
    if (gender === 'female') {
      bmr -= 161;
    } else {
      bmr += 5;
    }
    bmr = Math.round(bmr);

    // Activity Multiplier based on gym frequency
    const activityMultipliers = {
      4: 1.45, // Moderate-Active
      5: 1.55, // Very Active
      6: 1.65, // Highly Athletic
      7: 1.72  // Extreme Daily Training
    };
    const multiplier = activityMultipliers[frequency] || 1.5;
    const tdee = Math.round(bmr * multiplier);

    // Target Caloric & Macro Targets based on Goal
    let targetCalories = tdee;
    let goalGuidance = '';

    if (goal === 'hypertrophy') {
      targetCalories = tdee + 300; // Lean mass surplus
      goalGuidance = 'Lean Bulk Surplus (+300 kcal). Focus on progressive overload, 8-12 rep range, and maximum mechanical tension.';
    } else if (goal === 'fat_loss') {
      targetCalories = Math.max(1200, tdee - 450); // Moderate deficit
      goalGuidance = 'Caloric Deficit (-450 kcal). Preserve lean mass with heavy lifting, increase training density, and complete cardio finishers.';
    } else if (goal === 'strength') {
      targetCalories = tdee + 150;
      goalGuidance = 'Strength & Power Focus (+150 kcal). Emphasize low rep compounds (5-6 reps) and prolonged 2-3 minute rest intervals.';
    } else {
      // Longevity
      targetCalories = tdee;
      goalGuidance = 'Maintenance & Longevity. Emphasize functional mobility, joint integrity, cardiovascular endurance, and structural balance.';
    }

    // Daily Protein Target: 2.0g per kg of bodyweight
    const proteinGrams = Math.round(weightKg * 2.0);
    // Fats: 25% of target calories (9 kcal/g)
    const fatGrams = Math.round((targetCalories * 0.25) / 9);
    // Remaining calories to Carbohydrates (4 kcal/g)
    const carbGrams = Math.max(50, Math.round((targetCalories - (proteinGrams * 4) - (fatGrams * 9)) / 4));

    // Daily Hydration target in liters (35-40 ml per kg + training sweat replenishment)
    const dailyWaterLiters = ((weightKg * 0.038) + (frequency >= 6 ? 0.8 : 0.5)).toFixed(1);

    // Age-specific adaptations
    const ageInsights = this.generateAgeInsights(age);

    return {
      bmi,
      bmiCategory,
      bmiColor,
      idealWeightRange: `${minIdealWeightKg} kg - ${maxIdealWeightKg} kg (${Math.round(minIdealWeightKg * 2.204)} lbs - ${Math.round(maxIdealWeightKg * 2.204)} lbs)`,
      bmr,
      tdee,
      targetCalories,
      proteinGrams,
      carbGrams,
      fatGrams,
      dailyWaterLiters,
      goalGuidance,
      ageInsights
    };
  }

  generateAgeInsights(age) {
    if (age >= 50) {
      return {
        badge: 'Longevity & Joint Armor Protocol (Age 50+)',
        recommendations: [
          'Extended 10-minute dynamic mobility and shoulder rotator-cuff warmups before every compound lift.',
          'Focus on controlled eccentrics (3 seconds lowering) and higher rep ranges (10 - 15 reps) to reduce axial spinal compression.',
          'Add +30 seconds of rest between sets to ensure optimal cardiovascular and muscular ATP recovery.',
          'Hydrate thoroughly with magnesium and sodium to prevent tendon tightness.'
        ]
      };
    } else if (age >= 40) {
      return {
        badge: 'Optimized Recovery & Structural Longevity (Age 40-49)',
        recommendations: [
          'Incorporate thorough warmup sets ramping up weight (e.g., bar only, 50%, 70% before working sets).',
          'Prioritize scapular retraction and hip hinge mechanics to safeguard lower back and shoulders.',
          'Ensure 7.5 to 8 hours of restorative sleep—human growth hormone peaks during deep stage 3-4 REM sleep.'
        ]
      };
    } else if (age >= 28) {
      return {
        badge: 'Peak Athletic Performance & Progressive Overload',
        recommendations: [
          'Ideal age bracket for high mechanical tension, progressive overload, and explosive power.',
          'Track weights and reps meticulously; aim to add 2.5kg or 1 rep every 1-2 weeks on main compounds.',
          'Incorporate Zone 2 cardio twice weekly to maximize mitochondrial density and capillary delivery.'
        ]
      };
    } else {
      return {
        badge: 'Rapid Adaptation & High Recovery Bandwidth (Under 28)',
        recommendations: [
          'High anabolic hormone environment and high connective tissue plasticity.',
          'Focus on mastering flawless foundational lifting biomechanics early before chasing heavy ego loads.',
          'Eat a consistent caloric surplus with plenty of whole foods to fuel rapid hypertrophy.'
        ]
      };
    }
  }

  /**
   * Generates a fully personalized, customized weekly routine for 4, 5, 6, or 7 days
   * @param {Object} profile - { heightCm, weightKg, age, gender, goal, frequency }
   */
  generateWeeklyRoutine(profile) {
    const { frequency = 5, age, goal = 'hypertrophy', heightCm } = profile;
    const splitTemplate = SPLIT_TEMPLATES[frequency] || SPLIT_TEMPLATES[5];

    // Deep clone template days
    const customizedDays = splitTemplate.days.map(day => {
      if (day.isRest && day.exerciseIds.length === 0) {
        return {
          ...day,
          exercises: []
        };
      }

      const dayExercises = day.exerciseIds.map(exerciseId => {
        const rawExercise = EXERCISE_DATABASE[exerciseId];
        if (!rawExercise) return null;

        // Clone and customize sets/reps based on user parameters
        let sets = rawExercise.defaultSets;
        let reps = rawExercise.defaultReps;
        let restSec = rawExercise.restSeconds;
        let tempo = rawExercise.tempo;

        // Customizations for Older Lifters (Age >= 45)
        if (age >= 45) {
          restSec += 30; // Extra recovery
          // Modify rep ranges to joint-friendly hypertrophic brackets
          if (reps.includes('5') || reps.includes('6')) {
            reps = '8 - 10 reps (Joint-Protective Tempo)';
          }
        }

        // Customizations for Goal
        if (goal === 'strength') {
          if (rawExercise.category === 'Chest' || rawExercise.category === 'Back' || rawExercise.category === 'Legs') {
            sets = Math.min(5, sets + 1);
            if (!reps.includes('mins')) reps = '5 reps (Heavy Mechanical Load)';
            restSec = Math.max(150, restSec + 30);
          }
        } else if (goal === 'fat_loss') {
          restSec = Math.max(45, restSec - 20); // Denser workouts
          if (!reps.includes('mins')) reps = '12 - 15 reps (Metabolic Density)';
        }

        // Height biomechanical note
        let heightFormNote = '';
        if (heightCm >= 186) {
          if (rawExercise.id.includes('squat')) {
            heightFormNote = 'Tall Lifter Cue: Take a slightly wider stance with toes flared 25° to accommodate longer femurs.';
          } else if (rawExercise.id.includes('deadlift')) {
            heightFormNote = 'Tall Lifter Cue: Focus on driving hips deep into the hinge to prevent lumbar rounding over your long lever arm.';
          }
        }

        return {
          ...rawExercise,
          customSets: sets,
          customReps: reps,
          customRest: restSec,
          customTempo: tempo,
          heightFormNote
        };
      }).filter(Boolean);

      return {
        ...day,
        exercises: dayExercises
      };
    });

    return {
      templateName: splitTemplate.name,
      tagline: splitTemplate.tagline,
      description: splitTemplate.description,
      frequency,
      days: customizedDays
    };
  }
}
