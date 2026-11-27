// data/exercises.js - Comprehensive Gym Exercise Database with Biomechanical Form Cues & Visual Data
export const EXERCISE_DATABASE = {
  // ==================== CHEST ====================
  'barbell-bench-press': {
    id: 'barbell-bench-press',
    name: 'Barbell Flat Bench Press',
    category: 'Chest',
    equipment: 'Olympic Barbell & Flat Bench',
    primaryMuscles: ['Pectoralis Major (Mid & Lower)', 'Anterior Deltoids'],
    secondaryMuscles: ['Triceps Brachii', 'Serratus Anterior', 'Core Stabilizers'],
    difficulty: 'Intermediate',
    defaultSets: 4,
    defaultReps: '6 - 8 reps',
    restSeconds: 120,
    tempo: '3-1-1-0 (3s Lower, 1s Pause, 1s Explode, 0s Rest)',
    visualType: 'bench_press',
    formSummary: 'Retract scapula into bench, lower bar to mid-sternum with 75° elbow tuck, press in slight j-curve.',
    setupSteps: [
      'Lie flat with eyes directly under the racked bar. Plant both feet flat and wide on the floor for drive.',
      'Grip the bar slightly wider than shoulder-width with a full, thumb-around suicide-free grip.',
      'Retract and depress your shoulder blades (pinch them back and down into the pad) creating a natural arch.',
      'Unrack by pulling the bar forward over your sternum with elbows locked and lats engaged.'
    ],
    executionSteps: [
      'Take a deep diaphragmatic breath into your belly, brace your core tightly (Valsalva maneuver).',
      'Lower the bar under control over 3 seconds, letting it gently touch the lower-to-mid sternum (nipple line).',
      'Keep elbows tucked at roughly 70°–75° relative to your torso—never flare elbows out at 90°.',
      'Drive aggressively upward pushing through your heels, pressing the bar in a subtle arc back over your shoulders.'
    ],
    formCues: [
      'Wrists stacked directly over elbows throughout entire press path.',
      'Pinch shoulder blades hard into the bench—never let shoulders roll forward at the top.',
      'Drive feet down into the ground to create stable leg drive without lifting your glutes off the bench.'
    ],
    breathingGuide: 'Inhale deep and brace at the top; hold breath through the descent and chest touch; exhale through the sticking point.',
    commonMistakes: [
      { mistake: 'Flaring elbows out at 90°', consequence: 'Severe shoulder impingement & rotator cuff wear', fix: 'Tuck elbows to 70° forming an arrow shape (not a T-shape) with your torso.' },
      { mistake: 'Bouncing bar off the ribcage', consequence: 'Rib trauma and zero muscular tension at the reversal', fix: 'Control the descent for 3 full seconds and make a controlled touch with zero bounce.' },
      { mistake: 'Lifting glutes off the pad', consequence: 'Excessive hyperextension of lumbar spine', fix: 'Keep hips glued to the bench while driving feet horizontally forward into the floor.' }
    ]
  },

  'incline-dumbbell-press': {
    id: 'incline-dumbbell-press',
    name: 'Incline Dumbbell Bench Press',
    category: 'Chest',
    equipment: 'Adjustable Bench (30°-45°) & Dumbbells',
    primaryMuscles: ['Clavicular Pectoralis (Upper Chest)', 'Anterior Deltoids'],
    secondaryMuscles: ['Triceps Brachii', 'Core'],
    difficulty: 'Beginner - Intermediate',
    defaultSets: 3,
    defaultReps: '8 - 12 reps',
    restSeconds: 90,
    tempo: '3-0-1-0 (3s Lower, 0s Pause, 1s Drive)',
    visualType: 'incline_press',
    formSummary: 'Set bench to 30 degrees, press dumbbells in a slight triangle arc while pinning shoulder blades back.',
    setupSteps: [
      'Set the incline bench to 30° to 45° (30° maximizes upper chest while minimizing front delt takeover).',
      'Sit down with dumbbells resting vertically on your knees.',
      'Kick the dumbbells up with your knees one at a time as you lie back onto the bench.',
      'Pack shoulders down, pin blades together, and hold dumbbells at 45° wrist angle outside upper chest.'
    ],
    executionSteps: [
      'Lower the weights smoothly over 3 seconds until you feel a deep, comfortable stretch in the upper pec fibers.',
      'Keep forearms strictly vertical to the floor at the bottom of the movement.',
      'Press upward and slightly inward along an arc, focusing on squeezing the upper chest at peak contraction.',
      'Do not clang the dumbbells together at the top; maintain constant continuous tension on the pecs.'
    ],
    formCues: [
      'Maintain a 30° bench angle—steeper angles shift load to front shoulders.',
      'Keep wrists neutral and directly over forearms.',
      'Focus on bringing your biceps together toward your chest line at the top.'
    ],
    breathingGuide: 'Inhale on the controlled lowering phase; exhale forcefully as you press the dumbbells upward.',
    commonMistakes: [
      { mistake: 'Bench angle too steep (>45°)', consequence: 'Front deltoids take over 80% of the movement', fix: 'Lower bench to 30° for optimal clavicular head isolation.' },
      { mistake: 'Collapsing shoulder blades forward at top', consequence: 'Loss of chest tension and shoulder instability', fix: 'Keep chest proud and shoulder blades pinned down and back throughout.' }
    ]
  },

  'cable-chest-crossover': {
    id: 'cable-chest-crossover',
    name: 'Standing Cable Chest Flye / Crossover',
    category: 'Chest',
    equipment: 'Dual Cable Machine (D-Handles)',
    primaryMuscles: ['Pectoralis Major (Sternal & Costal Heads)'],
    secondaryMuscles: ['Anterior Deltoids', 'Biceps Short Head (Stabilizer)'],
    difficulty: 'Beginner',
    defaultSets: 3,
    defaultReps: '12 - 15 reps',
    restSeconds: 60,
    tempo: '2-1-1-1 (2s Open, 1s Peak Stretch, 1s Hug, 1s Peak Contraction)',
    visualType: 'cable_flye',
    formSummary: 'Staggered stance, slight elbow bend, sweep arms forward in a hugging arc squeezing chest at center.',
    setupSteps: [
      'Set cable pulleys at chest or shoulder height with single D-handles attached.',
      'Grasp handles and step forward into a staggered lunge stance for a solid base of balance.',
      'Maintain a slight forward torso lean (approx. 15°-20°) with chest proud and core braced.',
      'Establish a slight 15° bend in both elbows and lock that joint angle.'
    ],
    executionSteps: [
      'Open your arms wide in an arc until you feel a complete stretch across your chest muscles.',
      'Without changing the angle of your elbows, sweep your hands forward and inward as if hugging a wide tree trunk.',
      'Cross hands slightly or touch knuckles in front of your mid-chest line.',
      'Hold the peak contraction for 1 full second with maximum voluntary chest squeeze before opening slowly.'
    ],
    formCues: [
      'Imagine hugging a large barrel—elbow angle must remain fixed.',
      'Do not allow shoulders to shrug up into your ears.',
      'Lead with your elbows and feel the stretch across the pectoral fibers.'
    ],
    breathingGuide: 'Inhale smoothly as arms open wide; exhale as you bring hands together at the front.',
    commonMistakes: [
      { mistake: 'Turning the flye into a pressing motion', consequence: 'Triceps do the work instead of chest adduction', fix: 'Lock elbow bend at 15° and maintain that static angle through the entire sweep.' },
      { mistake: 'Excessive momentum and torso swinging', consequence: 'Decreased tension and lower back stress', fix: 'Lock core and hips; only your shoulder joints should articulate.' }
    ]
  },

  'dips-chest-triceps': {
    id: 'dips-chest-triceps',
    name: 'Parallel Bar Chest & Triceps Dips',
    category: 'Chest',
    equipment: 'Parallel Dip Bars / Assisted Dip Machine',
    primaryMuscles: ['Lower Pectoralis Major', 'Triceps Brachii'],
    secondaryMuscles: ['Anterior Deltoids', 'Core Stabilizers'],
    difficulty: 'Intermediate - Advanced',
    defaultSets: 3,
    defaultReps: '8 - 12 reps',
    restSeconds: 90,
    tempo: '3-0-1-0',
    visualType: 'dips',
    formSummary: 'Lean torso forward 30° to target chest, lower until upper arms are parallel to floor, push through palms.',
    setupSteps: [
      'Mount the parallel bars with arms fully locked and core braced.',
      'Cross your ankles behind you and tilt your torso forward approximately 30° for chest recruitment (stay vertical for triceps).',
      'Depress your shoulders downward away from your ears to engage the lats and serratus.'
    ],
    executionSteps: [
      'Lower your body by bending at the elbows and shoulders in a controlled descent over 3 seconds.',
      'Descend until your upper arms are roughly parallel to the ground (elbows at 90°).',
      'Keep your elbows slightly flared outwards (approx 45°) to stretch the lower chest fibers.',
      'Press firmly through your palms to return to the starting position without locking out hard.'
    ],
    formCues: [
      'Control the descent; do not drop into the bottom of the stretch.',
      'Avoid dipping too deep if you have shoulder mobility limitations.',
      'Keep shoulder blades packed down throughout.'
    ],
    breathingGuide: 'Inhale on the way down; exhale as you press your body back up.',
    commonMistakes: [
      { mistake: 'Shoulders shrugging up toward ears', consequence: 'Extreme anterior capsule strain', fix: 'Actively push the bars down and keep a long, extended neck.' }
    ]
  },

  // ==================== BACK ====================
  'barbell-deadlift': {
    id: 'barbell-deadlift',
    name: 'Conventional Barbell Deadlift',
    category: 'Back',
    equipment: 'Olympic Barbell & Bumper/Iron Plates',
    primaryMuscles: ['Erector Spinae', 'Gluteus Maximus', 'Hamstrings', 'Latissimus Dorsi'],
    secondaryMuscles: ['Trapezius', 'Forearms/Grip', 'Quadriceps', 'Core'],
    difficulty: 'Intermediate - Advanced',
    defaultSets: 4,
    defaultReps: '5 reps',
    restSeconds: 180,
    tempo: '2-1-1-0 (Controlled Pull, 1s Lockout, 2s Return)',
    visualType: 'deadlift',
    formSummary: 'Bar over midfoot, hip hinge setup, pull slack out of bar, drive floor away while keeping spine neutral.',
    setupSteps: [
      'Step up to the bar with feet hip-width apart. The barbell must cut your feet directly in half (1 inch from shins).',
      'Without moving the bar, hinge at your hips and grip the bar just outside your knees with a double overhand or mixed grip.',
      'Bend knees forward until your shins make contact with the bar. Do not let the bar roll forward.',
      'Pull your chest up proud, pull the slack out of the barbell until it clicks, and wedge your lats down into your back pockets.'
    ],
    executionSteps: [
      'Take a massive belly breath and brace your core 360 degrees.',
      'Drive the floor away with your leg drive like a leg press, keeping the bar glued against your shins and thighs.',
      'Once the bar clears your knees, extend hips forward aggressively to stand tall.',
      'Lock out with glutes clenched and ribcage down—do NOT hyperextend or lean backward at the top.',
      'Hinge back at the hips to lower the bar along the same vertical path back to dead-stop on the floor.'
    ],
    formCues: [
      'Barbell path must be perfectly vertical over the midfoot.',
      'Spine remains neutral from tailbone to the crown of your head (no rounded back).',
      'Engage lats by "bending the bar around your shins".'
    ],
    breathingGuide: 'Deep diaphragmatic inhale and intra-abdominal brace before liftoff; exhale only after standing lockout or upon return.',
    commonMistakes: [
      { mistake: 'Rounding the lumbar spine (cat back)', consequence: 'High herniated disc risk under heavy axial loads', fix: 'Hinge hips deeper, pull chest tall, brace core, and reset between every rep.' },
      { mistake: 'Bar drifting away from the body', consequence: 'Massive lever arm on lower back', fix: 'Keep lats fully engaged to drag the bar up your shins and quads.' },
      { mistake: 'Hyperextending lumbar at top lockout', consequence: 'Pinching lumbar facet joints', fix: 'Finish the rep by squeezing glutes tight; stop once body is straight.' }
    ]
  },

  'lat-pulldown': {
    id: 'lat-pulldown',
    name: 'Lat Pulldown (Wide Grip)',
    category: 'Back',
    equipment: 'Lat Pulldown Cable Machine & Wide Bar',
    primaryMuscles: ['Latissimus Dorsi (Outer V-Taper)', 'Teres Major'],
    secondaryMuscles: ['Biceps Brachii', 'Brachialis', 'Rhomboids', 'Middle/Lower Trapezius'],
    difficulty: 'Beginner',
    defaultSets: 4,
    defaultReps: '10 - 12 reps',
    restSeconds: 90,
    tempo: '3-1-1-1 (3s Eccentric stretch, 1s Squeeze at collarbone)',
    visualType: 'lat_pulldown',
    formSummary: 'Slight backward lean, drive elbows down and back toward your hip pockets, squeeze lats hard.',
    setupSteps: [
      'Adjust the thigh roller pad so your legs are snugly secured with feet flat on the floor.',
      'Grip the wide bar with an overhand grip about 1.5 times shoulder-width apart.',
      'Sit down under the pads, lean your torso back slightly (approx 10°-15°), and lift your chest high.',
      'Depress your scapula (pull shoulder blades down) before beginning the pull.'
    ],
    executionSteps: [
      'Pull the bar down toward your upper chest/collarbone by driving your elbows down and back.',
      'Lead the movement with your back muscles rather than pulling solely with your biceps.',
      'Touch or bring the bar within 1 inch of upper chest; squeeze your lats forcefully for 1 second.',
      'Slowly resist the bar over 3 seconds as your arms extend back up, achieving a full overhead stretch.'
    ],
    formCues: [
      'Think of your hands as hooks; pull with your elbows.',
      'Keep chest arched slightly upward toward the pulley.',
      'Never swing your torso back and forth to generate momentum.'
    ],
    breathingGuide: 'Exhale as you pull the bar down; inhale smoothly as the bar returns to the top stretch.',
    commonMistakes: [
      { mistake: 'Pulling the bar behind the neck', consequence: 'Severe cervical spine trauma and rotator cuff impingement', fix: 'Always pull in front of your face to upper collarbone.' },
      { mistake: 'Swinging torso back 45 degrees', consequence: 'Turns a vertical lat pull into a low-efficiency horizontal row', fix: 'Keep torso stationary with only a subtle 10° natural angle.' }
    ]
  },

  'barbell-bent-over-row': {
    id: 'barbell-bent-over-row',
    name: 'Barbell Bent-Over Row (Overhand)',
    category: 'Back',
    equipment: 'Olympic Barbell & Plates',
    primaryMuscles: ['Latissimus Dorsi', 'Rhomboids', 'Middle Trapezius'],
    secondaryMuscles: ['Rear Deltoids', 'Biceps', 'Erector Spinae', 'Forearms'],
    difficulty: 'Intermediate',
    defaultSets: 4,
    defaultReps: '8 - 10 reps',
    restSeconds: 90,
    tempo: '2-1-1-0',
    visualType: 'bent_row',
    formSummary: 'Hinge hips to 45°, flat back, pull bar to lower ribcage by driving elbows toward ceiling.',
    setupSteps: [
      'Stand hip-width apart holding a barbell with a shoulder-width overhand (pronated) grip.',
      'Hinge deeply at your hips, bending your knees slightly until your torso is between 45° and parallel to the floor.',
      'Keep your back completely flat, neck in neutral alignment, and arms hanging vertically.'
    ],
    executionSteps: [
      'Brace your abdominal wall to protect your lower back.',
      'Pull the barbell upward toward your lower ribcage/belly button by driving your elbows toward the ceiling.',
      'Retract your shoulder blades forcefully at the peak contraction for 1 count.',
      'Lower the bar under control until arms are fully extended and lats stretch.'
    ],
    formCues: [
      'Drive elbows up and back; do not jerk with your biceps.',
      'Maintain steady torso angle—do not stand up during the pull.',
      'Keep core braced like an iron pillar.'
    ],
    breathingGuide: 'Exhale as you pull the weight to your torso; inhale as you lower the weight.',
    commonMistakes: [
      { mistake: 'Rounding the lower back', consequence: 'Severe shear stress on lumbar spine', fix: 'Keep chest lifted and hips pushed back in a clean hinge posture.' },
      { mistake: 'Using body English/jerking torso upright', consequence: 'Reduces back recruitment and risks hamstring strain', fix: 'Drop weight 20% and keep torso motionless.' }
    ]
  },

  'seated-cable-row': {
    id: 'seated-cable-row',
    name: 'Seated Cable Row (Close-Grip V-Bar)',
    category: 'Back',
    equipment: 'Low Pulley Cable Machine & V-Grip Handle',
    primaryMuscles: ['Middle Trapezius', 'Rhomboids', 'Latissimus Dorsi'],
    secondaryMuscles: ['Biceps Brachii', 'Rear Deltoids', 'Erectors'],
    difficulty: 'Beginner',
    defaultSets: 3,
    defaultReps: '10 - 12 reps',
    restSeconds: 75,
    tempo: '2-1-1-1',
    visualType: 'seated_row',
    formSummary: 'Sit upright with knees slightly bent, pull handle to navel while pinching shoulder blades back.',
    setupSteps: [
      'Sit on the bench, place feet on footrests with knees slightly bent (never locked out).',
      'Reach forward to grasp the V-bar handle and push back to an upright 90° torso position.',
      'Pull shoulders down, broaden chest, and maintain a neutral spine.'
    ],
    executionSteps: [
      'Pull the handle smoothly into your lower abdomen/navel by driving your elbows backward close to your sides.',
      'Squeeze shoulder blades firmly together as handle touches abdomen.',
      'Hold the contraction for 1 second, then release forward under control.',
      'Allow shoulder blades to protract slightly at the end of the stretch without rounding your lower back.'
    ],
    formCues: [
      'Keep elbows tucked close to your ribs.',
      'Torso stays almost motionless—do not rock back and forth like a rowing boat.',
      'Focus on mid-back squeeze.'
    ],
    breathingGuide: 'Exhale as you row inward; inhale as you let the weight pull your arms forward into the stretch.',
    commonMistakes: [
      { mistake: 'Excessive leaning back past 110°', consequence: 'Turns back row into lower back hyperextension', fix: 'Stay strictly vertical at 90° throughout the rep.' }
    ]
  },

  // ==================== LEGS ====================
  'barbell-back-squat': {
    id: 'barbell-back-squat',
    name: 'Barbell Back Squat',
    category: 'Legs',
    equipment: 'Squat Rack & Olympic Barbell',
    primaryMuscles: ['Quadriceps', 'Gluteus Maximus'],
    secondaryMuscles: ['Hamstrings', 'Adductors', 'Calves', 'Core / Erector Spinae'],
    difficulty: 'Intermediate',
    defaultSets: 4,
    defaultReps: '6 - 8 reps',
    restSeconds: 150,
    tempo: '3-1-1-0 (3s Descent, 1s Hole Pause, Explode up)',
    visualType: 'squat',
    formSummary: 'Bar on upper traps/rear delts, feet shoulder-width, break at hips and knees, descend below parallel.',
    setupSteps: [
      'Step under bar in squat rack; place bar securely across upper trapezius (high bar) or across rear delts (low bar).',
      'Grip the bar firmly with hands as close as shoulder mobility allows to pack upper back muscles.',
      'Unrack with both feet under hips, step back 2-3 controlled steps, and set feet shoulder-width apart, toes flared 15°-30°.'
    ],
    executionSteps: [
      'Take a deep 360° belly breath, push abs out against lifting belt or core wall, and brace.',
      'Initiate by breaking simultaneously at hips and knees, sitting down between your thighs.',
      'Descend under control for 3 seconds until hip crease dips just below top of kneecaps (parallel or below).',
      'Keep knees tracking inline with your toes; do not let knees cave inward.',
      'Drive hard out of the hole pushing the floor away through midfoot, driving chest and hips up at the same rate.'
    ],
    formCues: [
      'Maintain tripod foot pressure (big toe, pinky toe, heel planted firmly).',
      'Chest proud, spine neutral—avoid good-morning squatting where hips rise prematurely.',
      'Knees track over second toe.'
    ],
    breathingGuide: 'Breathe into stomach and brace at the top; hold breath through bottom transition; exhale past sticking point on ascent.',
    commonMistakes: [
      { mistake: 'Knee valgus (knees collapsing inward on ascent)', consequence: 'High stress on ACL, meniscus, and patella', fix: 'Screw feet into the floor and actively think "spread the floor" to keep knees outward.' },
      { mistake: 'Heels rising off the floor', consequence: 'Shift of load onto patellar tendon and balance loss', fix: 'Elevate heels with squat shoes/plates or improve ankle dorsiflexion mobility.' },
      { mistake: 'Butt wink (severe pelvic tuck at bottom)', consequence: 'Lumbar flexion under compression', fix: 'Squat only as deep as your hip mobility permits without pelvic rotation.' }
    ]
  },

  'romanian-deadlift': {
    id: 'romanian-deadlift',
    name: 'Barbell Romanian Deadlift (RDL)',
    category: 'Legs',
    equipment: 'Olympic Barbell or Heavy Dumbbells',
    primaryMuscles: ['Hamstrings', 'Gluteus Maximus'],
    secondaryMuscles: ['Erector Spinae', 'Adductor Magnus', 'Lats & Traps'],
    difficulty: 'Intermediate',
    defaultSets: 3,
    defaultReps: '8 - 10 reps',
    restSeconds: 120,
    tempo: '3-1-1-0 (3s Hip Hinge descent, 1s Glute stretch, 1s Drive)',
    visualType: 'rdl',
    formSummary: 'Slight knee bend, push hips backward as far as possible, feel intense hamstring stretch, snap hips forward.',
    setupSteps: [
      'Hold barbell at hip level with an overhand grip, feet hip-width apart and toes pointing straight ahead.',
      'Set shoulders back, engage lats, lock core tight, and establish a soft 15°-20° knee bend.',
      'Keep this knee angle strictly static throughout the entire exercise—do NOT turn this into a squat.'
    ],
    executionSteps: [
      'Push your hips backward toward the wall behind you as if closing a car door with your glutes.',
      'Slide the barbell down your thighs, keeping it in continuous light contact with your legs.',
      'Descend until the bar reaches mid-shin or when your hips can no longer travel backward without spine rounding.',
      'Feel an intense stretch in the muscle bellies of your hamstrings.',
      'Drive hips forward and contract glutes aggressively to return to standing tall.'
    ],
    formCues: [
      'Think "hips back", NOT "bend over".',
      'Barbell stays glued to your shins/thighs—never let it drift out.',
      'Keep neck neutral by looking at a point 6 feet on the floor in front of you.'
    ],
    breathingGuide: 'Inhale and brace at the top; maintain pressure through the hinge; exhale as hips snap through to lockout.',
    commonMistakes: [
      { mistake: 'Bending knees into a conventional squat', consequence: 'Completely eliminates tension on hamstrings', fix: 'Keep knees unlocked but stationary; all movement comes from hip hinge.' },
      { mistake: 'Rounding lower back to touch floor', consequence: 'Puts massive sheer strain on lumbar discs', fix: 'Range of motion ends when your hips stop moving backward (usually mid-shin).' }
    ]
  },

  'leg-press': {
    id: 'leg-press',
    name: '45-Degree Incline Leg Press',
    category: 'Legs',
    equipment: '45-Degree Leg Press Machine',
    primaryMuscles: ['Quadriceps', 'Gluteus Maximus'],
    secondaryMuscles: ['Hamstrings', 'Adductors', 'Calves'],
    difficulty: 'Beginner',
    defaultSets: 4,
    defaultReps: '10 - 12 reps',
    restSeconds: 90,
    tempo: '3-0-1-0',
    visualType: 'leg_press',
    formSummary: 'Feet shoulder-width on platform, lower sled until knees reach 90°, press through heels without locking knees.',
    setupSteps: [
      'Sit deep into the seat with your lower back and glutes firmly pressed against the pads.',
      'Place feet in the center of the sled platform, shoulder-width apart with toes turned slightly outward.',
      'Release safety handles and extend sled to start position without locking knees.'
    ],
    executionSteps: [
      'Lower the sled slowly over 3 seconds toward your chest, bending at hips and knees.',
      'Descend until knees are bent to at least 90° or just before your lower back peels off the seat.',
      'Press through the midfoot and heels to drive the sled back up powerfully.',
      'Stop just before full knee lockout to keep constant mechanical tension on quads.'
    ],
    formCues: [
      'Never allow your tailbone or lower back to round off the back pad.',
      'Never lock knees out completely into hyperextension.',
      'Keep knees pushed out in line with toes.'
    ],
    breathingGuide: 'Inhale as the weight sled lowers toward you; exhale as you push the platform away.',
    commonMistakes: [
      { mistake: 'Locking knees hard into hyperextension', consequence: 'Severe knee joint hyperextension injury risk', fix: 'Maintain a soft 5° micro-bend at the top of every rep.' },
      { mistake: 'Sacrum/glutes curling off the pad at bottom', consequence: 'Heavy lumbar spine shear stress', fix: 'Hold handles tightly to pull your hips down and stop before pelvic tuck.' }
    ]
  },

  'bulgarian-split-squat': {
    id: 'bulgarian-split-squat',
    name: 'Bulgarian Split Squat',
    category: 'Legs',
    equipment: 'Flat Bench & Dumbbells',
    primaryMuscles: ['Quadriceps', 'Gluteus Medius & Maximus'],
    secondaryMuscles: ['Hamstrings', 'Core Stabilizers', 'Calves'],
    difficulty: 'Intermediate',
    defaultSets: 3,
    defaultReps: '10 - 12 reps per leg',
    restSeconds: 90,
    tempo: '3-1-1-0',
    visualType: 'split_squat',
    formSummary: 'Rear foot elevated on bench, drop back knee straight down, front knee tracks over toes, drive up.',
    setupSteps: [
      'Stand roughly 2 to 3 feet in front of a flat bench holding dumbbells at your sides.',
      'Reach one leg back and rest the top of your foot (laces down) on the bench surface.',
      'Square your hips forward and brace your abdominal wall.'
    ],
    executionSteps: [
      'Lower your rear knee toward the floor by bending both knees.',
      'Descend until your front thigh is parallel to the ground and rear knee is hovering 1-2 inches above floor.',
      'Maintain an upright or slight forward torso lean to emphasize glutes or quads.',
      'Drive forcefully through the heel and midfoot of your front leg to return to standing.'
    ],
    formCues: [
      '85% of your weight should be on the front working leg.',
      'Front knee tracks directly over middle toes.',
      'Keep pelvis level and avoid twisting.'
    ],
    breathingGuide: 'Inhale during descent; exhale as you drive back to the top.',
    commonMistakes: [
      { mistake: 'Front foot too close to bench', consequence: 'Excessive patellar tendon load and heel lift', fix: 'Hop front foot forward so shin stays close to vertical.' }
    ]
  },

  'leg-extension': {
    id: 'leg-extension',
    name: 'Seated Leg Extension (Quad Isolator)',
    category: 'Legs',
    equipment: 'Leg Extension Machine',
    primaryMuscles: ['Quadriceps (Rectus Femoris, Vastus Medialis/Lateralis)'],
    secondaryMuscles: ['Patellar Tendon / Stabilizers'],
    difficulty: 'Beginner',
    defaultSets: 3,
    defaultReps: '12 - 15 reps',
    restSeconds: 60,
    tempo: '2-1-1-1 (1s Peak Quad Squeeze at top)',
    visualType: 'leg_extension',
    formSummary: 'Align knee joint with machine pivot axis, extend legs to full contraction, squeeze quads hard for 1 second.',
    setupSteps: [
      'Adjust backrest so your knee joints align precisely with the machine pivot axis.',
      'Set shin pad so it rests comfortably against your lower shins just above ankles.',
      'Grasp side handles firmly to anchor your hips into the seat.'
    ],
    executionSteps: [
      'Extend your knees smoothly, lifting the pad upward until legs are straight.',
      'Lock in a peak voluntary contraction of the quadriceps for 1 full second at the top.',
      'Lower the weight pad slowly over 2-3 seconds resisting the stack.',
      'Do not let the weight stack touch down between reps to maintain constant tension.'
    ],
    formCues: [
      'Keep hips glued to the seat—do not use momentum to hoist the weight.',
      'Control the descent; do not let the weights free-fall.',
      'Point toes straight up to evenly recruit all quad heads.'
    ],
    breathingGuide: 'Exhale as you extend knees up; inhale as you lower the weight.',
    commonMistakes: [
      { mistake: 'Jerking hips out of the seat', consequence: 'Knee joint shear and loss of quad activation', fix: 'Pull up firmly on the hand grips to anchor your pelvis.' }
    ]
  },

  'seated-leg-curl': {
    id: 'seated-leg-curl',
    name: 'Seated Hamstring Leg Curl',
    category: 'Legs',
    equipment: 'Seated Hamstring Curl Machine',
    primaryMuscles: ['Hamstrings (Biceps Femoris, Semitendinosus, Semimembranosus)'],
    secondaryMuscles: ['Gastrocnemius (Calf Assist)'],
    difficulty: 'Beginner',
    defaultSets: 3,
    defaultReps: '12 - 15 reps',
    restSeconds: 60,
    tempo: '2-1-1-1',
    visualType: 'leg_curl',
    formSummary: 'Thigh pad clamped tight, curl heels under toward glutes, squeeze hamstrings, controlled return.',
    setupSteps: [
      'Sit with knee joint aligned with machine pivot; adjust pad behind lower calves/Achilles tendon.',
      'Clamp the upper thigh pad down snugly against your thighs to prevent hips from rising.',
      'Grip the handles and pull yourself securely down into the seat.'
    ],
    executionSteps: [
      'Flex your knees to curl the lever down and back toward your glutes as far as range allows.',
      'Squeeze your hamstrings intensely at peak contraction for 1 second.',
      'Slowly allow the pad to return upward over 3 seconds, feeling the deep stretch in your hamstrings.',
      'Keep toes dorsiflexed (pointed toward shins) for maximum hamstring recruitment.'
    ],
    formCues: [
      'Control the negative phase—this is where hamstring hypertrophy is stimulated.',
      'Keep upper body quiet without rocking.',
      'Maintain continuous contact with back support.'
    ],
    breathingGuide: 'Exhale as you curl the pad down; inhale as it rises back up.',
    commonMistakes: [
      { mistake: 'Letting the weight stack slam on the way up', consequence: 'Removes the high-value eccentric hypertrophy stimulus', fix: 'Take 3 full seconds on the return phase.' }
    ]
  },

  'standing-calf-raise': {
    id: 'standing-calf-raise',
    name: 'Standing Calf Raise',
    category: 'Legs',
    equipment: 'Standing Calf Machine or Smith Machine on Step',
    primaryMuscles: ['Gastrocnemius (Upper Calf Heart)'],
    secondaryMuscles: ['Soleus', 'Achilles Tendon'],
    difficulty: 'Beginner',
    defaultSets: 4,
    defaultReps: '12 - 15 reps',
    restSeconds: 60,
    tempo: '3-2-1-1 (3s Lower, 2s Deep Stretch at bottom, 1s Peak Tip-Toe)',
    visualType: 'calf_raise',
    formSummary: 'Balls of feet on edge of block, drop heels deep for 2s stretch, rise onto big toes for peak squeeze.',
    setupSteps: [
      'Place balls of feet on platform edge, letting heels hang freely off the edge.',
      'Position shoulder pads comfortably and stand tall with knees straight but not hyperextended.'
    ],
    executionSteps: [
      'Lower your heels as far as comfortably possible into a deep calf stretch; hold for 2 full seconds to dissipate Achilles bounce.',
      'Drive powerfully up onto the balls of your feet, pressing through your big toe joint.',
      'Squeeze calves maximally at the very peak for 1 second before lowering slowly.'
    ],
    formCues: [
      'Pause at the bottom stretch to eliminate elastic recoil of the Achilles tendon.',
      'Push through the base of the big toe to prevent ankle rolling outwards.',
      'Keep knees stiff with only a microscopic unlock.'
    ],
    breathingGuide: 'Inhale on the descent; exhale at the top contraction.',
    commonMistakes: [
      { mistake: 'Bouncing up and down rapidly', consequence: 'Achilles tendon does 90% of the work instead of muscle fibers', fix: 'Hold dead-stop 2-second stretch at bottom of every single rep.' }
    ]
  },

  // ==================== SHOULDERS ====================
  'standing-overhead-press': {
    id: 'standing-overhead-press',
    name: 'Standing Overhead Barbell Press (OHP)',
    category: 'Shoulders',
    equipment: 'Olympic Barbell & Squat/Press Rack',
    primaryMuscles: ['Anterior & Lateral Deltoids', 'Clavicular Pec'],
    secondaryMuscles: ['Triceps Brachii', 'Trapezius', 'Core & Glutes'],
    difficulty: 'Intermediate',
    defaultSets: 4,
    defaultReps: '6 - 8 reps',
    restSeconds: 120,
    tempo: '2-1-1-0',
    visualType: 'overhead_press',
    formSummary: 'Bar on front delts, glutes and abs clenched tight, press bar straight up clearing face, lock out overhead.',
    setupSteps: [
      'Set bar at mid-chest height. Grip bar slightly wider than shoulder width.',
      'Rest bar across front deltoids and clavicles with forearms vertical and wrists slightly cocked.',
      'Step back, set feet hip-to-shoulder width, squeeze glutes hard and brace abs like getting punched.'
    ],
    executionSteps: [
      'Pull chin back slightly (make a double chin) so the bar can travel straight up without hitting your face.',
      'Press the bar upward in a direct vertical line.',
      'Once bar clears forehead, push your head and torso forward back into neutral position.',
      'Lock out overhead with the bar directly over your midfoot, ears, and shoulders in a straight vertical plumb line.',
      'Lower bar with control back onto front shoulders.'
    ],
    formCues: [
      'Glutes and quads stay flexed tight to prevent lumbar hyperextension.',
      'Vertical bar path—do not press forward away from your body.',
      'Shrug shoulders up slightly at top lockout to engage serratus and upper traps for joint stability.'
    ],
    breathingGuide: 'Inhale deep into belly and brace at shoulders; press up; exhale at top lockout.',
    commonMistakes: [
      { mistake: 'Excessive lumbar arching (leaning back like a limbo dancer)', consequence: 'High risk of lower back pinch and spine injury', fix: 'Clench glutes and pull lower ribs down toward pelvis before every rep.' }
    ]
  },

  'dumbbell-lateral-raise': {
    id: 'dumbbell-lateral-raise',
    name: 'Dumbbell Lateral Raise',
    category: 'Shoulders',
    equipment: 'Pair of Light-to-Medium Dumbbells',
    primaryMuscles: ['Lateral Deltoids (Shoulder Width)'],
    secondaryMuscles: ['Anterior Deltoids', 'Supraspinatus', 'Upper Trapezius'],
    difficulty: 'Beginner',
    defaultSets: 4,
    defaultReps: '12 - 15 reps',
    restSeconds: 60,
    tempo: '2-1-1-1 (1s Hold at shoulder height)',
    visualType: 'lateral_raise',
    formSummary: 'Slight forward torso tilt, raise dumbbells in scapular plane (30° forward), lead with elbows, pause at parallel.',
    setupSteps: [
      'Stand with feet hip-width apart holding dumbbells at sides or slightly in front of thighs.',
      'Hinge forward at the hips approximately 10°-15° with soft knees and tight core.',
      'Set shoulders down and establish a slight 15° bend in your elbows.'
    ],
    executionSteps: [
      'Raise the dumbbells out to the sides along the scapular plane (approx 30° in front of the coronal plane).',
      'Lead with your elbows and maintain the fixed elbow bend throughout the raise.',
      'Lift until dumbbells reach parallel with shoulder height (never higher to avoid trap dominance).',
      'Pause for 1 second, then lower under strict control over 2 seconds.'
    ],
    formCues: [
      'Think "push the walls away" rather than lifting the weights up.',
      'Pinkies slightly higher than or level with thumbs at the top (like pouring water from a pitcher, but gentle).',
      'Do not shrug your traps up into your ears.'
    ],
    breathingGuide: 'Exhale as you raise the dumbbells out; inhale as you lower them.',
    commonMistakes: [
      { mistake: 'Swinging torso and heaving heavy dumbbells', consequence: 'Momentum does all the work, lateral delts receive zero tension', fix: 'Drop weight by 40% and keep torso dead still.' },
      { mistake: 'Lifting hands higher than elbows', consequence: 'Shifts tension to front delts and risks subacromial impingement', fix: 'Lead with the elbow; elbow should always be the highest point.' }
    ]
  },

  'cable-face-pull': {
    id: 'cable-face-pull',
    name: 'Cable Face Pull with External Rotation',
    category: 'Shoulders',
    equipment: 'Cable Machine & Tricep Rope Attachment',
    primaryMuscles: ['Rear Deltoids (Posterior)', 'Infraspinatus & Teres Minor (Rotator Cuff)'],
    secondaryMuscles: ['Rhomboids', 'Middle Trapezius'],
    difficulty: 'Beginner',
    defaultSets: 3,
    defaultReps: '15 reps',
    restSeconds: 60,
    tempo: '2-1-1-1',
    visualType: 'face_pull',
    formSummary: 'Set pulley at eye height, pull rope toward forehead while spreading hands apart and rotating wrists back.',
    setupSteps: [
      'Set cable pulley at upper chest/eye level with a long rope attachment.',
      'Grip the rope with thumbs pointing backward or facing you (neutral/hammer grip).',
      'Step back into a solid staggered stance to counterbalance the weight.'
    ],
    executionSteps: [
      'Pull the rope directly toward your eyes and bridge of nose.',
      'As you pull back, flare elbows out high and externally rotate your shoulders so hands end up beside your ears.',
      'Squeeze the rear deltoids and upper back muscles together hard at peak contraction.',
      'Return slowly to starting position allowing shoulders to protract and stretch.'
    ],
    formCues: [
      'Hands should finish higher than elbows at the back of the movement (external rotation).',
      'Do not thrust head forward to meet the rope.',
      'Keep chest elevated and ribcage locked down.'
    ],
    breathingGuide: 'Exhale as you pull and rotate to your face; inhale as arms extend forward.',
    commonMistakes: [
      { mistake: 'Pulling to the neck without external rotation', consequence: 'Misses the rotator cuff benefits and reduces rear delt load', fix: 'Pull to eyes and pull hands wide apart past your ears.' }
    ]
  },

  // ==================== ARMS (BICEPS & TRICEPS) ====================
  'barbell-bicep-curl': {
    id: 'barbell-bicep-curl',
    name: 'Standing Barbell / EZ-Bar Bicep Curl',
    category: 'Arms',
    equipment: 'EZ-Curl Bar or Olympic Barbell',
    primaryMuscles: ['Biceps Brachii (Long Head & Short Head)'],
    secondaryMuscles: ['Brachialis', 'Brachioradialis (Forearm)'],
    difficulty: 'Beginner',
    defaultSets: 3,
    defaultReps: '10 - 12 reps',
    restSeconds: 60,
    tempo: '3-0-1-1 (3s Lower, 1s Squeeze at top)',
    visualType: 'bicep_curl',
    formSummary: 'Elbows pinned to sides, curl bar upward in smooth arc, squeeze biceps at top, resist on 3s descent.',
    setupSteps: [
      'Stand tall holding EZ-bar with an underhand (supinated) grip shoulder-width apart.',
      'Pin elbows against your ribcage, pull shoulders back, and engage core.'
    ],
    executionSteps: [
      'Curl the bar upward by flexing your biceps, keeping elbows glued firmly in place.',
      'Bring the bar up to shoulder height and squeeze the biceps maximally for 1 full second.',
      'Lower the bar under strict control over 3 seconds until arms are fully extended at the bottom.',
      'Achieve a full stretch at the bottom before initiating the next rep.'
    ],
    formCues: [
      'Elbows must not drift forward or flare outwards.',
      'No swinging torso or leaning back to hoist the bar.',
      'Keep wrists straight and neutral (avoid wrist curling).'
    ],
    breathingGuide: 'Exhale as you curl upward; inhale as you lower the barbell.',
    commonMistakes: [
      { mistake: 'Swinging hips and rocking back', consequence: 'Momentum robs the biceps of tension and strains lower back', fix: 'Stand with your back against a wall or drop weight.' }
    ]
  },

  'cable-tricep-pushdown': {
    id: 'cable-tricep-pushdown',
    name: 'Cable Tricep Rope Pushdown',
    category: 'Arms',
    equipment: 'High Cable Pulley & Rope Attachment',
    primaryMuscles: ['Triceps Brachii (Lateral & Medial Heads)'],
    secondaryMuscles: ['Triceps Long Head', 'Forearms'],
    difficulty: 'Beginner',
    defaultSets: 3,
    defaultReps: '12 - 15 reps',
    restSeconds: 60,
    tempo: '2-1-1-1',
    visualType: 'tricep_pushdown',
    formSummary: 'Elbows locked at sides, push rope down and spread ends apart at bottom, lock out triceps.',
    setupSteps: [
      'Attach rope to top pulley. Grasp rope near ends with thumbs pointing up.',
      'Step back slightly, lean forward 10° at the hips, and glue upper arms directly against your ribcage.'
    ],
    executionSteps: [
      'Push the rope straight down toward the floor by extending your elbows.',
      'At the bottom of the movement, spread the rope ends apart outwards to maximize lateral tricep contraction.',
      'Lock out elbows fully and flex triceps intensely for 1 second.',
      'Allow the rope to return upward until forearms are slightly above parallel (90° bend).'
    ],
    formCues: [
      'Upper arms must remain completely motionless like a door hinge.',
      'Do not allow elbows to flare out or drift forward on the eccentric.',
      'Spread the rope apart at the very bottom.'
    ],
    breathingGuide: 'Exhale as you push down to lockout; inhale as hands rise back up.',
    commonMistakes: [
      { mistake: 'Elbows swinging forward and backward', consequence: 'Front delts and lats take over the motion', fix: 'Clamp elbows to your ribs throughout the entire set.' }
    ]
  },

  'overhead-cable-tricep-extension': {
    id: 'overhead-cable-tricep-extension',
    name: 'Overhead Cable Tricep Extension',
    category: 'Arms',
    equipment: 'Cable Machine & Rope (Pitched High or Mid)',
    primaryMuscles: ['Triceps Brachii (Long Head)'],
    secondaryMuscles: ['Triceps Lateral/Medial Heads', 'Core'],
    difficulty: 'Intermediate',
    defaultSets: 3,
    defaultReps: '12 - 15 reps',
    restSeconds: 60,
    tempo: '3-0-1-1',
    visualType: 'overhead_tricep',
    formSummary: 'Face away from cable, hold rope behind head, extend forearms forward overhead into deep long-head tricep stretch.',
    setupSteps: [
      'Set pulley at head height, face away from machine holding rope behind your head.',
      'Step into a lunge stance with torso leaned forward 30°-45° for balance.',
      'Upper arms held high beside your ears with elbows bent.'
    ],
    executionSteps: [
      'Extend your elbows forward and slightly upward until arms are straight.',
      'Flare rope ends apart at full lockout, feeling the long head contract.',
      'Lower hands back behind your head over 3 seconds to feel an intense long-head tricep stretch.',
      'Maintain fixed upper arm position.'
    ],
    formCues: [
      'Keep elbows from flaring out too wide.',
      'Maintain stable core to avoid arching back.',
      'Emphasize the deep stretch behind the head.'
    ],
    breathingGuide: 'Exhale on extension; inhale on the deep stretch behind head.',
    commonMistakes: [
      { mistake: 'Flaring elbows outward excessively', consequence: 'Shoulder joint discomfort', fix: 'Keep upper arms parallel alongside your ears.' }
    ]
  },

  'incline-dumbbell-curl': {
    id: 'incline-dumbbell-curl',
    name: 'Incline Dumbbell Curl (Long Head Stretch)',
    category: 'Arms',
    equipment: 'Incline Bench (45°-60°) & Dumbbells',
    primaryMuscles: ['Biceps Brachii (Long Head Outer Peak)'],
    secondaryMuscles: ['Brachialis', 'Forearms'],
    difficulty: 'Intermediate',
    defaultSets: 3,
    defaultReps: '10 - 12 reps',
    restSeconds: 60,
    tempo: '3-1-1-1',
    visualType: 'bicep_curl',
    formSummary: 'Sit back on 45° incline bench, let arms hang straight down behind torso, curl with full supination.',
    setupSteps: [
      'Set bench to 45° or 60° incline. Sit back with head and back against pad.',
      'Hold dumbbells with arms hanging completely vertical toward the floor behind your torso line.'
    ],
    executionSteps: [
      'Curl dumbbells upward while simultaneously supinating wrists (turn thumbs outward).',
      'Keep upper arms stationary; do not swing elbows forward.',
      'Squeeze biceps at the top for 1 full second.',
      'Lower under control for 3 seconds into a full, deep stretch at the bottom.'
    ],
    formCues: [
      'The magic of this lift is the stretch at the bottom—do not cut the range short.',
      'Keep head back on the pad to avoid neck strain.'
    ],
    breathingGuide: 'Exhale on the curl; inhale on the lowering stretch.',
    commonMistakes: [
      { mistake: 'Pulling elbows forward to meet the chest', consequence: 'Removes tension from long head of bicep', fix: 'Keep upper arms pointing straight down at the ground throughout.' }
    ]
  },

  // ==================== CORE & ABS ====================
  'hanging-leg-raise': {
    id: 'hanging-leg-raise',
    name: 'Hanging Leg / Knee Raise',
    category: 'Core',
    equipment: 'Pull-Up Bar / Captain\'s Chair',
    primaryMuscles: ['Rectus Abdominis (Lower & Upper)', 'Iliopsoas (Hip Flexors)'],
    secondaryMuscles: ['Obliques', 'Forearm Grip / Lats'],
    difficulty: 'Intermediate - Advanced',
    defaultSets: 3,
    defaultReps: '12 - 15 reps',
    restSeconds: 60,
    tempo: '2-1-1-1',
    visualType: 'core_raise',
    formSummary: 'Hang from bar with active shoulders, roll pelvis up toward ribcage, raise legs to 90° without swinging.',
    setupSteps: [
      'Grip pull-up bar shoulder-width apart with an overhand grip.',
      'Engage lats slightly into an active dead hang so shoulders are protected.',
      'Engage core and point toes slightly forward to eliminate swinging.'
    ],
    executionSteps: [
      'Roll your pelvis upward and raise your straight legs (or bent knees for beginner) toward your chest.',
      'The key is posterior pelvic tilt: curl your tailbone toward your chin at the top.',
      'Pause for 1 second at 90° or higher with maximum ab crunch.',
      'Lower legs under strict control; do not allow body to pendulum swing.'
    ],
    formCues: [
      'Do not just lift the thighs—curl the pelvis up toward the ribcage.',
      'Stop completely at the bottom before starting the next rep.',
      'Breathe out all air at the peak contraction.'
    ],
    breathingGuide: 'Exhale aggressively as legs raise and pelvis tucks; inhale as legs lower.',
    commonMistakes: [
      { mistake: 'Swinging like a gymnast on a high bar', consequence: 'Momentum replaces abdominal muscle fiber recruitment', fix: 'Pause at the bottom or do knee raises with strict cadence.' }
    ]
  },

  'cable-woodchoppers': {
    id: 'cable-woodchoppers',
    name: 'Standing Cable Woodchopper (Rotational)',
    category: 'Core',
    equipment: 'Cable Machine & Single D-Handle',
    primaryMuscles: ['Internal & External Obliques', 'Transverse Abdominis'],
    secondaryMuscles: ['Shoulders', 'Glutes / Hips'],
    difficulty: 'Intermediate',
    defaultSets: 3,
    defaultReps: '12 reps per side',
    restSeconds: 60,
    tempo: '2-1-1-1',
    visualType: 'woodchopper',
    formSummary: 'High-to-low or low-to-high diagonal chop across torso, pivot back foot, core stays braced.',
    setupSteps: [
      'Set cable pulley high above shoulder height. Stand sideways to the pulley with feet wider than shoulder-width.',
      'Grasp handle with both hands, arms extended with only a slight elbow unlock.'
    ],
    executionSteps: [
      'Rotate your torso and pull handle diagonally downward across your body toward your opposite hip.',
      'Pivot on the ball of your back foot like a baseball swing, driving from the hips and obliques.',
      'Squeeze rotational core at bottom for 1 count.',
      'Return smoothly back to top with control, resisting the cable pull.'
    ],
    formCues: [
      'Rotate from your core and hips, not just pulling with arms.',
      'Arms remain relatively straight throughout the chop.',
      'Keep chest proud and back flat.'
    ],
    breathingGuide: 'Exhale forcefully during the chop; inhale on the controlled return.',
    commonMistakes: [
      { mistake: 'Bending elbows into a tricep pushdown', consequence: 'Arms do the work instead of rotational core', fix: 'Keep arms extended in a fixed long lever.' }
    ]
  },

  // ==================== CARDIO & RECOVERY / MOBILITY ====================
  'incline-treadmill-walk': {
    id: 'incline-treadmill-walk',
    name: '12-3-30 Incline Treadmill Fat-Burn Walk',
    category: 'Cardio & Mobility',
    equipment: 'Commercial Motorized Treadmill',
    primaryMuscles: ['Cardiovascular System', 'Calves', 'Hamstrings', 'Glutes'],
    secondaryMuscles: ['Core Stabilizers'],
    difficulty: 'Beginner',
    defaultSets: 1,
    defaultReps: '20 - 30 minutes',
    restSeconds: 0,
    tempo: 'Steady State Zone 2 Aerobic (Heart Rate 120-140 bpm)',
    visualType: 'cardio_walk',
    formSummary: '10%-12% incline, 3.0 mph speed, upright posture, pump arms naturally without holding handrails.',
    setupSteps: [
      'Set treadmill incline between 10% and 12%.',
      'Set speed between 2.8 and 3.2 mph.',
      'Step onto belt maintaining upright posture with chest tall.'
    ],
    executionSteps: [
      'Walk with purposeful strides, striking midfoot to heel and driving off the big toe.',
      'Pump arms naturally at 90° angles to engage upper body and burn extra calories.',
      'Breathe rhythmically in through nose, out through mouth at a conversational Zone 2 pace.',
      'Do NOT hold onto the handrails—holding rails destroys the caloric burn and spinal alignment.'
    ],
    formCues: [
      'Hands off the rails—let your core and legs stabilize your body.',
      'Look straight ahead, avoiding forward neck slouching.',
      'Maintain steady cadence throughout the duration.'
    ],
    breathingGuide: 'Rhythmic nasal diaphragmatic breathing to stay strictly in aerobic Zone 2.',
    commonMistakes: [
      { mistake: 'Holding onto the handrails and leaning backward', consequence: 'Negates the incline gradient completely', fix: 'Drop the speed to 2.5 mph until you can walk hands-free.' }
    ]
  },

  'spine-decompression-mobility': {
    id: 'spine-decompression-mobility',
    name: 'Dynamic Thoracic & Spine Decompression Flow',
    category: 'Cardio & Mobility',
    equipment: 'Pull-Up Bar & Yoga Mat / Foam Roller',
    primaryMuscles: ['Thoracic Spine', 'Hip Flexors', 'Erectors', 'Lats'],
    secondaryMuscles: ['Pectorals', 'Glute Medius'],
    difficulty: 'Beginner',
    defaultSets: 3,
    defaultReps: '10 minutes flow',
    restSeconds: 30,
    tempo: 'Fluid & Controlled with 5-second deep holds',
    visualType: 'mobility_flow',
    formSummary: 'Dead hang 45s, World\'s Greatest Stretch, Cat-Cow spinal articulation, Foam roll thoracic spine.',
    setupSteps: [
      'Complete 45 seconds passive dead hang from a pull-up bar with feet off floor to decompress discs.',
      'Move to mat for Cat-Cow: 10 slow spinal flexions and extensions synchronized with breathing.',
      'World\'s Greatest Stretch: deep lunge with elbow to instep followed by thoracic torso twist toward ceiling.'
    ],
    executionSteps: [
      'Perform each mobility movement smoothly without bouncing.',
      'Focus on expanding ribcage and releasing hip capsule tightness.',
      'Hold end ranges for 3-5 deep breaths to downregulate the nervous system.'
    ],
    formCues: [
      'Breathe deeply into diaphragm to release parasympathetic recovery hormones.',
      'Never force into sharp joint pinches.',
      'Gentle traction and decompression.'
    ],
    breathingGuide: 'Slow 4-second inhales, 6-second relaxing exhales.',
    commonMistakes: [
      { mistake: 'Rushing through mobility like high intensity cardio', consequence: 'Fails to trigger fascial release or CNS relaxation', fix: 'Slow down and sink into each breath.' }
    ]
  }
};
