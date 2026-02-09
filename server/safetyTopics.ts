export interface SafetyTopic {
  title: string;
  category: string;
  trades: string[];
  keyPoints: string[];
}

export const SAFETY_TOPICS: SafetyTopic[] = [
  {
    title: "Fall Protection on Roofs and Elevated Work Areas",
    category: "Fall Protection",
    trades: ["roofing", "hvac", "general"],
    keyPoints: [
      "OSHA requires fall protection at 6 feet in construction",
      "Use guardrails, safety nets, or personal fall arrest systems",
      "Inspect harnesses and lanyards before each use",
      "Ladder safety and three-point contact"
    ]
  },
  {
    title: "Heat Illness Prevention on Job Sites",
    category: "Environmental Hazards",
    trades: ["roofing", "hvac", "landscaping", "general"],
    keyPoints: [
      "Water, rest, shade protocol",
      "Signs and symptoms of heat stroke vs heat exhaustion",
      "Acclimatization for new or returning workers",
      "Emergency procedures for heat-related illness"
    ]
  },
  {
    title: "Electrical Safety and Lockout/Tagout",
    category: "Electrical Safety",
    trades: ["hvac", "electrician", "general"],
    keyPoints: [
      "De-energize circuits before working on equipment",
      "Lockout/Tagout (LOTO) procedures per OSHA 1910.147",
      "Recognizing electrical hazards in the field",
      "Proper use of voltage testers and PPE for electrical work"
    ]
  },
  {
    title: "Personal Protective Equipment (PPE) Requirements",
    category: "PPE",
    trades: ["roofing", "hvac", "landscaping", "plumbing", "general"],
    keyPoints: [
      "Hard hats, safety glasses, gloves, steel-toe boots",
      "Employer responsibility to provide and train on PPE",
      "Hearing protection when noise exceeds 85 dB",
      "Inspecting and replacing damaged PPE"
    ]
  },
  {
    title: "Ladder Safety and Proper Use",
    category: "Fall Protection",
    trades: ["roofing", "hvac", "landscaping", "general"],
    keyPoints: [
      "Inspect ladders before use — no damaged rungs or rails",
      "Maintain 3-point contact at all times",
      "Extend ladder 3 feet above landing surface",
      "Set ladder at 4:1 ratio (base to height)"
    ]
  },
  {
    title: "Trenching and Excavation Safety",
    category: "Excavation",
    trades: ["plumbing", "landscaping", "general"],
    keyPoints: [
      "Trenches 5 feet or deeper require protective systems",
      "Sloping, shoring, or trench boxes",
      "Competent person must inspect trench daily",
      "Keep heavy equipment away from trench edges"
    ]
  },
  {
    title: "Hazard Communication (HazCom) and Chemical Safety",
    category: "Chemical Safety",
    trades: ["hvac", "landscaping", "plumbing", "general"],
    keyPoints: [
      "Safety Data Sheets (SDS) must be accessible",
      "GHS label reading: pictograms, signal words, hazard statements",
      "Proper storage and handling of chemicals",
      "Refrigerant handling safety for HVAC technicians"
    ]
  },
  {
    title: "Scaffolding Safety in Construction",
    category: "Fall Protection",
    trades: ["roofing", "general"],
    keyPoints: [
      "Scaffolds must support 4x maximum intended load",
      "Guardrails required at 10 feet or higher",
      "Only competent persons may erect/dismantle scaffolds",
      "Never use damaged scaffold components"
    ]
  },
  {
    title: "Power Tool and Hand Tool Safety",
    category: "Tool Safety",
    trades: ["roofing", "hvac", "landscaping", "plumbing", "general"],
    keyPoints: [
      "Inspect tools before each use",
      "Use guards and safety features — never disable them",
      "Proper training required before operating power tools",
      "Store tools properly to prevent injuries"
    ]
  },
  {
    title: "Vehicle and Driving Safety for Field Crews",
    category: "Vehicle Safety",
    trades: ["hvac", "landscaping", "plumbing", "roofing", "general"],
    keyPoints: [
      "Pre-trip vehicle inspections",
      "Secure tools and equipment in service vehicles",
      "Distracted driving policy and cell phone use",
      "Trailer towing safety and load securement"
    ]
  },
  {
    title: "Confined Space Entry Procedures",
    category: "Confined Spaces",
    trades: ["hvac", "plumbing", "general"],
    keyPoints: [
      "Identify permit-required confined spaces",
      "Atmospheric testing before entry",
      "Attendant, entrant, and entry supervisor roles",
      "Rescue plan and equipment requirements"
    ]
  },
  {
    title: "Cold Stress and Winter Weather Safety",
    category: "Environmental Hazards",
    trades: ["roofing", "hvac", "landscaping", "plumbing", "general"],
    keyPoints: [
      "Hypothermia and frostbite warning signs",
      "Layering clothing and staying dry",
      "Icy surface hazards and slip prevention",
      "Warming shelter requirements for outdoor workers"
    ]
  },
  {
    title: "Fire Safety and Extinguisher Use",
    category: "Fire Safety",
    trades: ["hvac", "roofing", "general"],
    keyPoints: [
      "Types of fire extinguishers (A, B, C, D, K)",
      "PASS technique: Pull, Aim, Squeeze, Sweep",
      "Hot work permits for soldering, brazing, welding",
      "Emergency evacuation routes on job sites"
    ]
  },
  {
    title: "Back Injury Prevention and Proper Lifting",
    category: "Ergonomics",
    trades: ["hvac", "landscaping", "plumbing", "roofing", "general"],
    keyPoints: [
      "Proper lifting technique: bend knees, keep load close",
      "Use mechanical aids when possible",
      "Team lifts for loads over 50 lbs",
      "Stretching and warm-up before physically demanding tasks"
    ]
  },
  {
    title: "Noise Exposure and Hearing Conservation",
    category: "Health Hazards",
    trades: ["landscaping", "hvac", "roofing", "general"],
    keyPoints: [
      "OSHA action level: 85 dB over 8-hour TWA",
      "Types of hearing protection: plugs vs muffs",
      "Common high-noise tasks: chainsaws, jackhammers, compressors",
      "Annual audiometric testing requirements"
    ]
  },
  {
    title: "Silica Dust Exposure Prevention",
    category: "Health Hazards",
    trades: ["roofing", "general"],
    keyPoints: [
      "OSHA silica standard (29 CFR 1926.1153)",
      "Wet cutting methods to reduce dust",
      "Respiratory protection for concrete and masonry work",
      "Medical surveillance for exposed workers"
    ]
  },
  {
    title: "First Aid and Emergency Response on Job Sites",
    category: "Emergency Preparedness",
    trades: ["roofing", "hvac", "landscaping", "plumbing", "general"],
    keyPoints: [
      "First aid kit requirements and inspection",
      "CPR/AED awareness and trained personnel",
      "Emergency contact information and site-specific plans",
      "Reporting injuries and near-misses"
    ]
  },
  {
    title: "Housekeeping and Slip, Trip, and Fall Prevention",
    category: "General Safety",
    trades: ["roofing", "hvac", "landscaping", "plumbing", "general"],
    keyPoints: [
      "Keep work areas clean and organized",
      "Proper cord management — no trip hazards",
      "Clean up spills immediately",
      "Mark or barricade hazardous areas"
    ]
  },
  {
    title: "Respiratory Protection Program Basics",
    category: "PPE",
    trades: ["hvac", "roofing", "general"],
    keyPoints: [
      "When respirators are required vs recommended",
      "Fit testing and medical evaluations",
      "N95 vs half-face vs full-face respirators",
      "Cleaning, storing, and inspecting respirators"
    ]
  },
  {
    title: "Eye and Face Protection",
    category: "PPE",
    trades: ["hvac", "landscaping", "plumbing", "roofing", "general"],
    keyPoints: [
      "Safety glasses vs goggles vs face shields",
      "Tasks requiring eye protection: grinding, cutting, spraying",
      "Chemical splash protection",
      "Inspecting and replacing damaged eyewear"
    ]
  },
  {
    title: "Insect and Animal Hazards on Job Sites",
    category: "Environmental Hazards",
    trades: ["landscaping", "roofing", "general"],
    keyPoints: [
      "Bee, wasp, and hornet awareness",
      "Tick-borne illness prevention (Lyme disease)",
      "Snake safety in tall grass and wooded areas",
      "Emergency treatment for allergic reactions"
    ]
  },
  {
    title: "Working Around Utilities — Call Before You Dig",
    category: "Excavation",
    trades: ["landscaping", "plumbing", "general"],
    keyPoints: [
      "Call 811 before any digging project",
      "Identifying underground utilities: gas, electric, water, sewer",
      "Safe distances from marked utilities",
      "Damaged utility reporting procedures"
    ]
  },
  {
    title: "Asbestos Awareness for Renovation Work",
    category: "Health Hazards",
    trades: ["hvac", "roofing", "plumbing", "general"],
    keyPoints: [
      "Common materials containing asbestos in older buildings",
      "Do not disturb suspected asbestos materials",
      "Licensed abatement requirements",
      "OSHA and EPA regulations for asbestos"
    ]
  },
  {
    title: "Forklift and Equipment Operation Safety",
    category: "Equipment Safety",
    trades: ["hvac", "landscaping", "general"],
    keyPoints: [
      "Operator training and certification requirements",
      "Pre-operation inspection checklist",
      "Load capacity and stability",
      "Pedestrian safety around equipment"
    ]
  },
  {
    title: "Sun Safety and UV Protection for Outdoor Workers",
    category: "Environmental Hazards",
    trades: ["roofing", "landscaping", "general"],
    keyPoints: [
      "Skin cancer risk for outdoor workers",
      "Sunscreen SPF 30+ applied every 2 hours",
      "UV-protective clothing and wide-brim hats",
      "Scheduling heavy work during cooler hours"
    ]
  },
  {
    title: "Struck-By Hazard Prevention",
    category: "General Safety",
    trades: ["roofing", "landscaping", "general"],
    keyPoints: [
      "Flying objects from power tools and equipment",
      "Falling objects from overhead work",
      "Vehicle and equipment proximity hazards",
      "High-visibility vests near roadways"
    ]
  },
  {
    title: "Workplace Violence Prevention and De-escalation",
    category: "General Safety",
    trades: ["hvac", "plumbing", "roofing", "landscaping", "general"],
    keyPoints: [
      "Recognizing warning signs of potential violence",
      "Buddy system for service calls in unfamiliar areas",
      "De-escalation techniques for hostile encounters",
      "Reporting procedures and zero-tolerance policies"
    ]
  },
  {
    title: "Mold Awareness and Prevention During Repairs",
    category: "Health Hazards",
    trades: ["hvac", "plumbing", "general"],
    keyPoints: [
      "Health effects of mold exposure",
      "Identifying mold vs mildew",
      "PPE requirements when mold is present",
      "When to stop work and call a specialist"
    ]
  },
  {
    title: "Chainsaw and Brush Cutter Safety",
    category: "Tool Safety",
    trades: ["landscaping", "general"],
    keyPoints: [
      "PPE: chaps, face shield, hearing protection, gloves",
      "Chain tension and sharpness checks",
      "Kickback zone awareness and prevention",
      "Fueling and starting procedures"
    ]
  },
  {
    title: "Crane and Rigging Safety Basics",
    category: "Equipment Safety",
    trades: ["hvac", "roofing", "general"],
    keyPoints: [
      "Load chart understanding and weight estimation",
      "Inspect slings, hooks, and hardware before lifts",
      "Communication signals between operator and rigger",
      "Never stand under a suspended load"
    ]
  },
  {
    title: "Aerial Lift and Boom Safety",
    category: "Equipment Safety",
    trades: ["hvac", "roofing", "landscaping", "general"],
    keyPoints: [
      "Fall protection required in aerial lifts",
      "Ground conditions and stability checks",
      "Overhead clearance and power line distances",
      "Operator training and daily inspections"
    ]
  },
  {
    title: "Preventing Struck-Against Injuries",
    category: "General Safety",
    trades: ["hvac", "plumbing", "roofing", "general"],
    keyPoints: [
      "Awareness of protruding objects in work areas",
      "Proper clearance when carrying materials",
      "Avoid working in cramped spaces without adequate lighting",
      "Marking sharp edges and low-clearance areas"
    ]
  },
  {
    title: "Drug and Alcohol Awareness on the Job",
    category: "General Safety",
    trades: ["roofing", "hvac", "landscaping", "plumbing", "general"],
    keyPoints: [
      "Zero-tolerance policies for impairment on job sites",
      "Prescription medication disclosure and side effects",
      "Recognizing signs of impairment in coworkers",
      "Employee assistance program (EAP) resources"
    ]
  },
  {
    title: "Welding, Cutting, and Brazing Safety",
    category: "Hot Work",
    trades: ["hvac", "plumbing", "general"],
    keyPoints: [
      "Hot work permits and fire watch requirements",
      "PPE: welding helmet, gloves, leather apron",
      "Ventilation to prevent fume inhalation",
      "Compressed gas cylinder storage and handling"
    ]
  },
  {
    title: "Ergonomics for Repetitive Tasks",
    category: "Ergonomics",
    trades: ["hvac", "plumbing", "landscaping", "general"],
    keyPoints: [
      "Common repetitive strain injuries in trades",
      "Tool selection to reduce vibration and grip force",
      "Micro-breaks and stretching during repetitive work",
      "Adjusting work height and posture"
    ]
  },
  {
    title: "Electrical Arc Flash Awareness",
    category: "Electrical Safety",
    trades: ["hvac", "electrician", "general"],
    keyPoints: [
      "What causes an arc flash and its devastating effects",
      "Arc flash boundary and approach distances",
      "Required PPE based on incident energy level",
      "De-energizing equipment before maintenance"
    ]
  },
  {
    title: "Lead Paint Safety in Renovation Projects",
    category: "Health Hazards",
    trades: ["hvac", "plumbing", "roofing", "general"],
    keyPoints: [
      "EPA RRP rule for pre-1978 buildings",
      "Testing for lead paint before disturbing surfaces",
      "Work practices to minimize lead dust",
      "Worker blood lead level monitoring"
    ]
  },
  {
    title: "Hurricane, Tornado, and Severe Weather Preparedness",
    category: "Emergency Preparedness",
    trades: ["roofing", "hvac", "landscaping", "general"],
    keyPoints: [
      "Weather monitoring and alert systems on job sites",
      "Shelter-in-place vs evacuation procedures",
      "Securing materials and equipment before storms",
      "Post-storm hazard assessment before resuming work"
    ]
  },
  {
    title: "Hand and Finger Safety — Preventing Lacerations and Amputations",
    category: "Tool Safety",
    trades: ["hvac", "landscaping", "plumbing", "roofing", "general"],
    keyPoints: [
      "Keep hands clear of pinch points and moving parts",
      "Cut-resistant gloves for handling sheet metal",
      "Proper guarding on saws, grinders, and bladed tools",
      "Line-of-fire awareness when using striking tools"
    ]
  },
  {
    title: "Flammable and Combustible Liquid Safety",
    category: "Chemical Safety",
    trades: ["hvac", "roofing", "general"],
    keyPoints: [
      "Proper storage in approved containers and cabinets",
      "No smoking or open flames near flammables",
      "Static discharge grounding when transferring liquids",
      "Spill cleanup and disposal procedures"
    ]
  },
  {
    title: "Carbon Monoxide Awareness for Indoor Work",
    category: "Health Hazards",
    trades: ["hvac", "plumbing", "general"],
    keyPoints: [
      "Sources: gas-powered equipment, heaters, engines",
      "CO is colorless and odorless — rely on detectors",
      "Symptoms: headache, dizziness, nausea, confusion",
      "Ventilation requirements when using fuel-burning equipment indoors"
    ]
  },
  {
    title: "Preventing Falls from Trucks and Trailers",
    category: "Fall Protection",
    trades: ["hvac", "landscaping", "roofing", "general"],
    keyPoints: [
      "Three-point contact when climbing on/off trucks",
      "Non-slip surfaces and proper footwear",
      "Loading and unloading equipment safely",
      "Securing cargo to prevent shifting during transport"
    ]
  },
  {
    title: "Toolbox Talk: New Employee Safety Orientation",
    category: "General Safety",
    trades: ["roofing", "hvac", "landscaping", "plumbing", "general"],
    keyPoints: [
      "Company safety policies and emergency procedures",
      "Hazard recognition and reporting expectations",
      "PPE requirements specific to the work",
      "Right to refuse unsafe work without retaliation"
    ]
  },
  {
    title: "Proper Hydration Practices for Outdoor Work",
    category: "Environmental Hazards",
    trades: ["roofing", "landscaping", "hvac", "general"],
    keyPoints: [
      "Drink water every 15-20 minutes in hot conditions",
      "Avoid energy drinks and excessive caffeine",
      "Signs of dehydration: dark urine, fatigue, cramps",
      "Employer duty to provide water on job sites"
    ]
  },
  {
    title: "Proper Use of Extension Cords and GFCI Protection",
    category: "Electrical Safety",
    trades: ["hvac", "roofing", "landscaping", "plumbing", "general"],
    keyPoints: [
      "GFCI required for all outdoor and wet-area outlets",
      "Inspect cords for damage before each use",
      "Never daisy-chain extension cords",
      "Cord ratings must match the tool's amperage"
    ]
  },
  {
    title: "Job Site Communication and Signage",
    category: "General Safety",
    trades: ["roofing", "hvac", "landscaping", "plumbing", "general"],
    keyPoints: [
      "Post OSHA required notices and emergency numbers",
      "Use hand signals around heavy equipment",
      "Language barriers and multilingual safety communication",
      "Daily safety briefing best practices"
    ]
  },
  {
    title: "Dust Control and Respiratory Hazards",
    category: "Health Hazards",
    trades: ["roofing", "hvac", "landscaping", "general"],
    keyPoints: [
      "Sources of hazardous dust on construction sites",
      "Wet methods and vacuum attachments for dust control",
      "Respirator selection based on exposure level",
      "Exposure monitoring requirements"
    ]
  },
  {
    title: "Working Near or Over Water Hazards",
    category: "General Safety",
    trades: ["landscaping", "general"],
    keyPoints: [
      "Life vest requirements near water",
      "Ring buoys and rescue equipment placement",
      "Drowning prevention for workers near ponds, canals, retention areas",
      "Buddy system and visual monitoring"
    ]
  },
  {
    title: "Pressure Testing and Compressed Air Safety",
    category: "Equipment Safety",
    trades: ["hvac", "plumbing", "general"],
    keyPoints: [
      "Never exceed rated pressure on systems",
      "Inspect hoses, fittings, and gauges before pressurizing",
      "Stand clear of pressurized components during testing",
      "Never use compressed air to clean skin or clothing"
    ]
  },
  {
    title: "Fatigue Management and Working Hours",
    category: "General Safety",
    trades: ["roofing", "hvac", "landscaping", "plumbing", "general"],
    keyPoints: [
      "Fatigue increases injury risk — especially during overtime",
      "Adequate sleep: 7-9 hours recommended",
      "Rotating tasks to prevent monotony and exhaustion",
      "Recognizing fatigue in yourself and coworkers"
    ]
  },
  {
    title: "Rodent and Pest Hazards in Crawl Spaces and Attics",
    category: "Health Hazards",
    trades: ["hvac", "plumbing", "general"],
    keyPoints: [
      "Hantavirus risk from rodent droppings",
      "PPE for entering infested areas: respirator, gloves",
      "Do not sweep or vacuum droppings dry — wet them first",
      "Report pest infestations to property owner"
    ]
  }
];

export function getWeeklyTopic(weekNumber: number): SafetyTopic {
  const index = weekNumber % SAFETY_TOPICS.length;
  return SAFETY_TOPICS[index];
}

export function getWeekNumber(): number {
  const now = new Date();
  const start = new Date(now.getFullYear(), 0, 1);
  const diff = now.getTime() - start.getTime();
  const oneWeek = 7 * 24 * 60 * 60 * 1000;
  return Math.floor(diff / oneWeek);
}
