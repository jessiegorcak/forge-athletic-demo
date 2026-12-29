export interface ExerciseItem {
  name: string;
  setsReps: string;
  tempo: string;
  equipment: string;
  cue: string;
}

export interface MuscleGroup {
  id: string;
  name: string;
  anatomicalName: string;
  view: "front" | "back";
  hotspots: { x: number; y: number }[];
  programName: string;
  discipline: "Strength" | "Conditioning" | "Mobility" | "Recovery";
  biomechanics: string;
  recoveryHours: string;
  forceFocus: string;
  coach: string;
  exercises: ExerciseItem[];
}

export const MUSCLE_GROUPS: MuscleGroup[] = [
  {
    id: "chest",
    name: "Chest",
    anatomicalName: "Pectoralis Major & Minor",
    view: "front",
    hotspots: [
      { x: 44, y: 23.5 },
      { x: 56, y: 23.5 },
    ],
    programName: "Upper Torso Push / Pull Precision",
    discipline: "Strength",
    biomechanics:
      "Converging horizontal adduction with full scapular retraction. Our custom-cambered bars extend stretched-position mechanical tension by 18%.",
    recoveryHours: "48–72h",
    forceFocus: "Eccentric Overload · 3-1-1-0",
    coach: "Marcus Vance",
    exercises: [
      {
        name: "30° Incline Dumbbell Press",
        setsReps: "4 × 6–8",
        tempo: "3-1-1-0",
        equipment: "Calibrated Steel Dumbbells",
        cue: "Drive elbows at 45° path; pause 1 second on deep clavicular stretch.",
      },
      {
        name: "Weighted Ring Dip (Forward Lean)",
        setsReps: "3 × 8–10",
        tempo: "3-0-1-1",
        equipment: "Suspended Birch Rings",
        cue: "Depress scapulae throughout; turn rings out 15° at lockout.",
      },
      {
        name: "Seated Dual-Cable Converging Fly",
        setsReps: "3 × 12–15",
        tempo: "2-1-1-2",
        equipment: "Dual Functional Trainer",
        cue: "Sweep knuckles inward across sternum without protracting shoulders.",
      },
    ],
  },
  {
    id: "shoulders",
    name: "Shoulders",
    anatomicalName: "Anterior, Lateral & Posterior Deltoid",
    view: "front",
    hotspots: [
      { x: 35, y: 23 },
      { x: 65, y: 23 },
    ],
    programName: "Overhead Stability & Scapular Torque",
    discipline: "Strength",
    biomechanics:
      "Scapular-plane elevation (30° anterior to coronal plane) maximizes supraspinatus clearance while loading lateral deltoid fibers safely.",
    recoveryHours: "36–48h",
    forceFocus: "Isometric Stabilization",
    coach: "Elena Lindqvist",
    exercises: [
      {
        name: "Seated Strict Overhead Barbell Press",
        setsReps: "4 × 5–6",
        tempo: "2-1-X-0",
        equipment: "20kg Competition Bar",
        cue: "Stack ribcage over pelvis; press bar directly over mid-foot axis.",
      },
      {
        name: "Cable Cuff Lateral Raise",
        setsReps: "4 × 12–15",
        tempo: "2-0-1-1",
        equipment: "Low-Friction Pulley",
        cue: "Set pulley at hip height to match peak torque in the lengthened range.",
      },
      {
        name: "Kettlebell Bottoms-Up Press",
        setsReps: "3 × 8 / side",
        tempo: "2-1-2-0",
        equipment: "Cast Iron Kettlebell",
        cue: "Crush handle to fire rotator cuff co-contraction before pressing.",
      },
    ],
  },
  {
    id: "core",
    name: "Core & Trunk",
    anatomicalName: "Rectus Abdominis & Oblique Sling",
    view: "front",
    hotspots: [{ x: 50, y: 33.5 }],
    programName: "Anti-Rotation & Force Transfer",
    discipline: "Mobility",
    biomechanics:
      "The trunk acts as a rigid hydraulic cylinder transferring ground reaction force from lower limbs to the bar. We train anti-extension and rotational braking.",
    recoveryHours: "24–36h",
    forceFocus: "Intra-Abdominal Bracing",
    coach: "Elena Lindqvist",
    exercises: [
      {
        name: "Hanging Strict Toes-to-Bar",
        setsReps: "4 × 8–10",
        tempo: "2-1-1-0",
        equipment: "Knurled Pull-Up Rig",
        cue: "Initiate via posterior pelvic tilt; zero kip or momentum.",
      },
      {
        name: "Heavy Cable Pallof Press Hold",
        setsReps: "3 × 20s / side",
        tempo: "ISO",
        equipment: "Dual Pulley Column",
        cue: "Exhale through pursed lips while resisting rotational shear.",
      },
      {
        name: "Ab-Wheel Long-Lever Rollout",
        setsReps: "3 × 10–12",
        tempo: "3-1-1-0",
        equipment: "Dual-Bearing Wheel",
        cue: "Maintain subtle hollow spine; stop before lumbar extension.",
      },
    ],
  },
  {
    id: "arms",
    name: "Arms",
    anatomicalName: "Biceps Brachii & Brachioradialis",
    view: "front",
    hotspots: [
      { x: 32, y: 31 },
      { x: 68, y: 31 },
    ],
    programName: "Upper Torso Push / Pull Precision",
    discipline: "Strength",
    biomechanics:
      "Dual-joint elbow flexors respond best when trained across shoulder-extended (incline) and shoulder-flexed (preacher) length-tension profiles.",
    recoveryHours: "36–48h",
    forceFocus: "Full-Range Supination",
    coach: "Marcus Vance",
    exercises: [
      {
        name: "Incline Bench Supinated Curl",
        setsReps: "3 × 10–12",
        tempo: "3-1-1-0",
        equipment: "Adjustable Bench & Dumbbells",
        cue: "Keep humerus pinned behind torso for maximal long-head stretch.",
      },
      {
        name: "Weighted Neutral-Grip Chin-Up",
        setsReps: "4 × 6",
        tempo: "3-0-1-1",
        equipment: "Dip Belt & Rig",
        cue: "Drive chest toward bar; lower to dead-hang with controlled tempo.",
      },
      {
        name: "Bayesian Single-Arm Cable Curl",
        setsReps: "3 × 12–15",
        tempo: "2-1-1-1",
        equipment: "Low Cable Stack",
        cue: "Step forward of pulley so peak tension hits at full elbow extension.",
      },
    ],
  },
  {
    id: "quads",
    name: "Quadriceps",
    anatomicalName: "Vastus Lateralis, Medialis & Rectus Femoris",
    view: "front",
    hotspots: [
      { x: 41.5, y: 61 },
      { x: 58.5, y: 61 },
    ],
    programName: "Barbell Biomechanics & Force",
    discipline: "Strength",
    biomechanics:
      "Full knee flexion under load builds patellar tendon stiffness and VMO symmetry. Force-plate asymmetry is monitored live on every working set.",
    recoveryHours: "72h",
    forceFocus: "Peak Knee-Extension Torque",
    coach: "Marcus Vance",
    exercises: [
      {
        name: "Heel-Elevated Safety Bar Squat",
        setsReps: "4 × 5–6",
        tempo: "3-1-X-0",
        equipment: "25° Slant Board & SSB",
        cue: "Keep torso upright; allow knees to track far past toes smoothly.",
      },
      {
        name: "Bulgarian Split Squat (Contralateral)",
        setsReps: "3 × 8 / leg",
        tempo: "3-1-1-0",
        equipment: "Single-Leg Roller & DB",
        cue: "Sink vertically over front mid-foot; drive smoothly out of hole.",
      },
      {
        name: "Heavy Forward Prowler Sled Drive",
        setsReps: "6 × 20m",
        tempo: "Explosive",
        equipment: "40m Brass-Marked Turf",
        cue: "45° shin angle; forceful triple extension without bouncing.",
      },
    ],
  },
  {
    id: "upper-back",
    name: "Upper Back & Lats",
    anatomicalName: "Trapezius, Rhomboids & Latissimus Dorsi",
    view: "back",
    hotspots: [
      { x: 50, y: 21 },
      { x: 41, y: 30 },
      { x: 59, y: 30 },
    ],
    programName: "Posterior Armor & Pulling Power",
    discipline: "Strength",
    biomechanics:
      "Balanced vertical and horizontal pulling aligns the thoracic spine and builds the structural shelf required for heavy deadlifts and overhead work.",
    recoveryHours: "48–72h",
    forceFocus: "Scapular Retraction & Depression",
    coach: "Marcus Vance",
    exercises: [
      {
        name: "Chest-Supported T-Bar Row",
        setsReps: "4 × 8",
        tempo: "2-1-1-1",
        equipment: "Plate-Loaded Row Station",
        cue: "Let scapulae protract fully at bottom before driving elbows back.",
      },
      {
        name: "Single-Arm Iliac Cable Pulldown",
        setsReps: "3 × 10–12 / side",
        tempo: "2-1-1-1",
        equipment: "Single Pulley Tower",
        cue: "Pull elbow toward hip pocket to bias lower latissimus fibers.",
      },
      {
        name: "Snatch-Grip Barbell Rack Pull",
        setsReps: "4 × 5",
        tempo: "2-0-X-1",
        equipment: "Force-Plate Platform",
        cue: "Lock lats down hard; hold 1-second isometric pause at lockout.",
      },
    ],
  },
  {
    id: "glutes",
    name: "Glutes",
    anatomicalName: "Gluteus Maximus & Medius",
    view: "back",
    hotspots: [
      { x: 44, y: 49 },
      { x: 56, y: 49 },
    ],
    programName: "Posterior Chain Hypertrophy",
    discipline: "Strength",
    biomechanics:
      "Primary engine of horizontal propulsion and sprint velocity. Combining deep hip-flexed loading with terminal hip extension creates complete fiber recruitment.",
    recoveryHours: "48–72h",
    forceFocus: "Horizontal Hip Extension",
    coach: "Marcus Vance",
    exercises: [
      {
        name: "Competition Barbell Deadlift",
        setsReps: "5 × 3",
        tempo: "2-0-X-0",
        equipment: "Calibrated Plates & Stiff Bar",
        cue: "Pull slack out of bar; wedge hips in and push floor away.",
      },
      {
        name: "Barbell Hip Thrust (Paused)",
        setsReps: "4 × 8–10",
        tempo: "2-0-1-2",
        equipment: "Padded Thrust Bench",
        cue: "Maintain neutral chin and posterior pelvic tuck at top lockout.",
      },
      {
        name: "45° Back Extension (Glute Bias)",
        setsReps: "3 × 12–15",
        tempo: "2-1-1-1",
        equipment: "45° Hyper Bench",
        cue: "Slightly round upper back; hinge purely around hip joint.",
      },
    ],
  },
  {
    id: "hamstrings",
    name: "Hamstrings",
    anatomicalName: "Biceps Femoris & Semitendinosus",
    view: "back",
    hotspots: [
      { x: 41, y: 62 },
      { x: 59, y: 62 },
    ],
    programName: "Posterior Chain Hypertrophy",
    discipline: "Strength",
    biomechanics:
      "Bi-articular musculature demanding both hip-hinge eccentric loading and seated knee flexion to maximize fascicle length and sprint injury resilience.",
    recoveryHours: "72h",
    forceFocus: "Eccentric Fascicle Length",
    coach: "Kenji Takahashi",
    exercises: [
      {
        name: "Barbell Romanian Deadlift",
        setsReps: "4 × 6–8",
        tempo: "3-1-1-0",
        equipment: "Calibrated Barbell",
        cue: "Shave thighs with bar; stop descent the moment hips cease moving back.",
      },
      {
        name: "Seated Leg Curl (Hip-Flexed)",
        setsReps: "3 × 10–12",
        tempo: "3-1-1-1",
        equipment: "Cam-Profiled Leg Curl",
        cue: "Lock lap pad firmly; control the final 30° of eccentric extension.",
      },
      {
        name: "Eccentric Nordic Hamstring Lower",
        setsReps: "3 × 5",
        tempo: "5-0-X-0",
        equipment: "Nordic Anchor Pad",
        cue: "Keep hips extended; brake smoothly for 5 full seconds toward turf.",
      },
    ],
  },
  {
    id: "calves",
    name: "Calves & Achilles",
    anatomicalName: "Gastrocnemius & Soleus",
    view: "back",
    hotspots: [
      { x: 40, y: 73 },
      { x: 60, y: 73 },
    ],
    programName: "Athletic Power & Sled Acceleration",
    discipline: "Conditioning",
    biomechanics:
      "Elastic tendon spring capacity governs running economy and deceleration safety. Paused stretched-position reps eliminate bounce reflex.",
    recoveryHours: "24–36h",
    forceFocus: "Achilles Tendon Stiffness",
    coach: "Kenji Takahashi",
    exercises: [
      {
        name: "Standing Straight-Knee Calf Raise",
        setsReps: "4 × 10–12",
        tempo: "2-2-1-1",
        equipment: "Standing Calf Tower",
        cue: "Pause 2 full seconds in deep dorsiflexion to kill stretch reflex.",
      },
      {
        name: "Seated Bent-Knee Soleus Raise",
        setsReps: "3 × 15",
        tempo: "2-1-1-1",
        equipment: "Plate-Loaded Soleus Machine",
        cue: "Drive through big-toe metatarsal; zero ankle rolling.",
      },
      {
        name: "Pogo Reactive Ankle Hops",
        setsReps: "4 × 15 contacts",
        tempo: "Elastic",
        equipment: "Conditioning Turf",
        cue: "Minimal ground contact time (<180ms); keep knees stiff.",
      },
    ],
  },
];

export interface TourHotspot {
  id: string;
  x: number;
  y: number;
  title: string;
  spec: string;
  detail: string;
}

export interface TourSpace {
  id: string;
  name: string;
  subtitle: string;
  image: string;
  areaSqFt: string;
  climate: string;
  capacity: string;
  description: string;
  hotspots: TourHotspot[];
}

export const TOUR_SPACES: TourSpace[] = [
  {
    id: "strength",
    name: "The Strength Hall",
    subtitle: "Monolithic Concrete & Calibrated Iron",
    image: "/media/images/tour-strength.webp",
    areaSqFt: "4,800 sq ft",
    climate: "19.5°C · 45% RH",
    capacity: "Max 14 Athletes",
    description:
      "Six custom matte-black power stations bolted with brushed brass hardware, calibrated competition steel plates, and floor-to-ceiling rain-mist glass overlooking coastal evergreens.",
    hotspots: [
      {
        id: "hs-racks",
        x: 24,
        y: 44,
        title: "Custom Brass-Bolted Racks",
        spec: "3×3 7-Gauge Steel · Laser-Indexed",
        detail: "Integrated velocity-based training optical sensors track bar speed (m/s) on every set.",
      },
      {
        id: "hs-plates",
        x: 42,
        y: 62,
        title: "Calibrated Competition Plates",
        spec: "±10g Tolerance · Matte Urethane",
        detail: "Zero-logo matte obsidian plates engineered for dead-quiet acoustic damping.",
      },
      {
        id: "hs-glass",
        x: 84,
        y: 48,
        title: "Biophilic Coastal Glazing",
        spec: "Acoustic Triple-Pane · Daylight Tuned",
        detail: "Circadian overhead linear fixtures shift from 4000K morning focus to 2700K evening wind-down.",
      },
    ],
  },
  {
    id: "recovery",
    name: "Thermal Recovery Suite",
    subtitle: "Dark Cedar & Basalt Contrast Therapy",
    image: "/media/images/tour-recovery.webp",
    areaSqFt: "2,100 sq ft",
    climate: "92°C Sauna · 4°C Plunge",
    capacity: "Max 6 Members",
    description:
      "Architectural Finnish dry sauna crafted from kiln-dried western red cedar, paired with a monolithic black basalt cold plunge kept continuously filtered at 4°C.",
    hotspots: [
      {
        id: "hs-sauna",
        x: 26,
        y: 52,
        title: "92°C Architectural Cedar Sauna",
        spec: "Dual Commercial Finnish Heaters",
        detail: "Indirect amber backlighting and fresh-air intake engineered for 20–30 minute heat shock sessions.",
      },
      {
        id: "hs-plunge",
        x: 68,
        y: 72,
        title: "4°C Basalt Cold Plunge",
        spec: "Ozone + UV Continuous Filtration",
        detail: "Recessed dark stone basin with gentle laminar flow to prevent thermal boundary layers.",
      },
      {
        id: "hs-stone",
        x: 72,
        y: 46,
        title: "Volcanic Basalt Acoustic Wall",
        spec: "Whisper-Quiet < 32 dBA",
        detail: "Phone-free sanctuary designed for parasympathetic nervous system down-regulation.",
      },
    ],
  },
  {
    id: "turf",
    name: "Conditioning Turf Hall",
    subtitle: "40-Meter Sled & Sprint Runway",
    image: "/media/images/tour-turf.webp",
    areaSqFt: "3,400 sq ft",
    climate: "18.5°C · High-CFM Fresh Air",
    capacity: "Max 12 Athletes",
    description:
      "High-density charcoal sprint turf inlaid with flush brushed-brass distance markers, weighted prowler sleds, and directional overhead beam lighting for zero glare.",
    hotspots: [
      {
        id: "hs-markers",
        x: 28,
        y: 66,
        title: "Inlaid Brass Distance Markers",
        spec: "5m · 10m · 20m · 40m Splits",
        detail: "Flush architectural brass strips paired with infrared timing gates for sprint profiling.",
      },
      {
        id: "hs-sleds",
        x: 78,
        y: 64,
        title: "Weighted Prowler Sleds",
        spec: "Low-Friction UHMW Runners",
        detail: "Engineered for concentric-only quad and glute drive with minimal eccentric soreness.",
      },
      {
        id: "hs-lights",
        x: 34,
        y: 34,
        title: "Architectural Wall Washers",
        spec: "Warm 2900K Anti-Glare Optics",
        detail: "Creates crisp visual cadence lines along the full 40-meter acceleration lane.",
      },
    ],
  },
  {
    id: "biolab",
    name: "The Biomechanics Lab",
    subtitle: "Force Plates & Metabolic Telemetry",
    image: "/media/images/tour-biolab.webp",
    areaSqFt: "1,650 sq ft",
    climate: "20.0°C · Lab Grade",
    capacity: "1-on-1 Assessment",
    description:
      "Private diagnostic studio behind smoked architectural glass featuring embedded dual-axis force plates, VO2 max metabolic carts, and DEXA-grade body composition tracking.",
    hotspots: [
      {
        id: "hs-plates-bio",
        x: 52,
        y: 78,
        title: "Embedded 1000Hz Force Plates",
        spec: "Left/Right Asymmetry & RFD",
        detail: "Measures countermovement jump power, braking impulse, and bilateral balance within 0.1%.",
      },
      {
        id: "hs-metabolic",
        x: 80,
        y: 48,
        title: "VO2 Max & RMR Metabolic Cart",
        spec: "Breath-by-Breath Gas Analysis",
        detail: "Determines exact Zone 2 fat-oxidation heart rate and true resting metabolic rate.",
      },
      {
        id: "hs-glass-bio",
        x: 26,
        y: 50,
        title: "Smoked Glass Consultation Suite",
        spec: "Private Quarterly Reviews",
        detail: "Every member receives a quarterly 60-minute data review with their lead sports scientist.",
      },
    ],
  },
];

export interface TransformationCase {
  id: string;
  memberName: string;
  role: string;
  duration: string;
  program: string;
  image: string;
  headline: string;
  quote: string;
  metrics: { label: string; before: string; after: string; delta: string }[];
}

export const TRANSFORMATION_CASES: TransformationCase[] = [
  {
    id: "res-1",
    memberName: "Daniel K.",
    role: "Managing Partner, 38",
    duration: "16 Weeks",
    program: "Executive Recomposition & Strength",
    image: "/media/images/result-1.webp",
    headline: "Dropped 9.4% body fat while adding 85 lbs to his deadlift.",
    quote:
      "Forge replaced guesswork with real numbers. Four 60-minute sessions a week, exact Zone 2 targets, and sauna recovery completely changed my energy in boardrooms.",
    metrics: [
      { label: "Body Fat (DEXA)", before: "21.8%", after: "12.4%", delta: "-9.4%" },
      { label: "Deadlift 1RM", before: "275 lb", after: "360 lb", delta: "+85 lb" },
      { label: "VO2 Max", before: "41 ml/kg", after: "51 ml/kg", delta: "+24%" },
      { label: "Resting HRV", before: "48 ms", after: "74 ms", delta: "+54%" },
    ],
  },
  {
    id: "res-2",
    memberName: "Claire M.",
    role: "Architectural Director, 34",
    duration: "20 Weeks",
    program: "Hybrid Power & Posterior Chain",
    image: "/media/images/result-2.webp",
    headline: "Built 7.2 lbs of lean muscle and eliminated chronic lower-back pain.",
    quote:
      "The force-plate assessment caught a 14% left-hip deficit in ten minutes. Five months later I'm pushing heavy sleds pain-free and sleeping deeper than ever.",
    metrics: [
      { label: "Lean Muscle Mass", before: "101.4 lb", after: "108.6 lb", delta: "+7.2 lb" },
      { label: "L/R Force Asymmetry", before: "14.2%", after: "1.8%", delta: "-12.4%" },
      { label: "Back Squat 1RM", before: "135 lb", after: "205 lb", delta: "+70 lb" },
      { label: "Deep Sleep / Night", before: "52 min", after: "88 min", delta: "+69%" },
    ],
  },
  {
    id: "res-3",
    memberName: "Soren T.",
    role: "Endurance Athlete & Founder, 41",
    duration: "12 Weeks",
    program: "VO2 Engine & Plyometric Economy",
    image: "/media/images/result-3.webp",
    headline: "Shaved 19 minutes off his marathon PR without increasing weekly mileage.",
    quote:
      "Instead of junk miles, Kenji rebuilt my Achilles stiffness, lactate threshold, and peri-workout fueling. My race heart rate stayed 11 bpm lower.",
    metrics: [
      { label: "Marathon Time", before: "3:18:40", after: "2:59:12", delta: "-19m 28s" },
      { label: "VO2 Max", before: "54 ml/kg", after: "62 ml/kg", delta: "+15%" },
      { label: "CMJ Peak Power", before: "48 W/kg", after: "57 W/kg", delta: "+19%" },
      { label: "Zone 2 Pace", before: "5:08/km", after: "4:34/km", delta: "-34s/km" },
    ],
  },
];

export interface CoachProfile {
  id: string;
  name: string;
  title: string;
  credentials: string;
  experience: string;
  image: string;
  specialty: string;
  bio: string;
}

export const COACHES: CoachProfile[] = [
  {
    id: "marcus",
    name: "Marcus Vance",
    title: "Head of Strength & Biomechanics",
    credentials: "CSCS · M.Sc. Kinesiology",
    experience: "14 Years · Olympic & Pro Athletes",
    image: "/media/images/coach-marcus.webp",
    specialty: "Force-Plate Diagnostics & Hypertrophy",
    bio: "Former national-team strength director specializing in velocity-based training, structural balance, and pain-free heavy barbell progression.",
  },
  {
    id: "elena",
    name: "Elena Lindqvist",
    title: "Director of Mobility & Thermal Recovery",
    credentials: "DPT · FRCms · Breathwork",
    experience: "11 Years · Clinical Performance",
    image: "/media/images/coach-elena.webp",
    specialty: "Joint Longevity & Contrast Therapy",
    bio: "Doctor of Physical Therapy blending end-range articular strength, autonomic nervous system recovery, and Nordic contrast protocols.",
  },
  {
    id: "kenji",
    name: "Kenji Takahashi",
    title: "Lead Sports Scientist & Conditioning",
    credentials: "Ph.D. Exercise Physiology",
    experience: "12 Years · Metabolic Lab Director",
    image: "/media/images/coach-kenji.webp",
    specialty: "VO2 Max, Zone 2 & Nutrition",
    bio: "Metabolic researcher designing precision aerobic conditioning, lactate-threshold blocks, and individualized macro fueling protocols.",
  },
];

export interface MembershipTier {
  id: string;
  name: string;
  tagline: string;
  price: number;
  featured?: boolean;
  spotsRemaining: number;
  perks: string[];
}

export const MEMBERSHIP_TIERS: MembershipTier[] = [
  {
    id: "founding",
    name: "Founding Access",
    tagline: "Full architectural club & thermal suite",
    price: 320,
    spotsRemaining: 14,
    perks: [
      "Unlimited Strength Hall & 40m Conditioning Turf access",
      "Unlimited 92°C Cedar Sauna & 4°C Basalt Cold Plunge",
      "8 small-group performance classes per month",
      "Bi-annual force-plate & body composition scan",
      "Complimentary valet, laundry & organic post-workout bar",
    ],
  },
  {
    id: "performance",
    name: "Performance Black",
    tagline: "Data-driven coaching & unlimited classes",
    price: 540,
    featured: true,
    spotsRemaining: 7,
    perks: [
      "Everything in Founding Access, plus unlimited classes",
      "4 private 1-on-1 biomechanics coaching sessions / month",
      "Quarterly VO2 Max, RMR & 1000Hz force-plate diagnostic",
      "Custom macro & peri-workout nutrition protocol updates",
      "Dedicated permanent locker with overnight kit laundering",
    ],
  },
  {
    id: "longevity",
    name: "Private Longevity",
    tagline: "Concierge 1-on-1 director & full lab",
    price: 1150,
    spotsRemaining: 3,
    perks: [
      "Unlimited private coaching with your assigned director",
      "Monthly metabolic, HRV & biomechanical lab deep-dives",
      "Private after-hours Thermal Suite reservations",
      "Blood biomarker review coordination & travel programming",
      "2 complimentary guest passes every month",
    ],
  },
];
