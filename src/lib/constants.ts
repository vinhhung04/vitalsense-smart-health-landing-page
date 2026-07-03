export const navLinks = [
  { label: "Features", href: "#features" },
  { label: "Experience", href: "#experience" },
  { label: "Specs", href: "#specs" },
  { label: "App", href: "#app" },
  { label: "Contact", href: "#contact" }
] as const;

export const heroMetrics = [
  { label: "Heart Rate", value: "72 bpm", detail: "Steady resting trend" },
  { label: "Sleep Score", value: "91", detail: "Deep sleep improved" },
  { label: "Stress Level", value: "18%", detail: "Calm focus window" },
  { label: "SpO2", value: "99%", detail: "Healthy oxygen balance" }
] as const;

export const trustStats = [
  {
    value: "7 days",
    label: "Battery life",
    description: "Built for a full week of tracking.",
    marker: "01"
  },
  {
    value: "24/7",
    label: "Monitoring",
    description: "Always-on wellness tracking in the background.",
    marker: "02"
  },
  {
    value: "50m",
    label: "Water resistance",
    description: "Ready for workouts, rain, and recovery.",
    marker: "03"
  },
  {
    value: "AI",
    label: "Insights",
    description: "Clear next steps from your daily health data.",
    marker: "04"
  }
] as const;

export const featureCards = [
  {
    title: "Real-time Heart Rate",
    description: "See live heart rate zones, recovery signals, and activity peaks as they happen.",
    accent: "from-sky-400 to-cyan-300",
    badge: "HR"
  },
  {
    title: "Sleep Quality Tracking",
    description: "Understand sleep stages, restfulness, and wake-up readiness with a simple score.",
    accent: "from-blue-500 to-indigo-300",
    badge: "SS"
  },
  {
    title: "Stress Monitoring",
    description: "Get subtle stress cues before burnout and receive helpful recovery nudges.",
    accent: "from-cyan-400 to-emerald-300",
    badge: "ST"
  },
  {
    title: "Blood Oxygen Tracking",
    description: "Monitor SpO2 throughout the day with fast access to any concerning changes.",
    accent: "from-emerald-400 to-teal-300",
    badge: "O2"
  },
  {
    title: "Smart Activity Detection",
    description: "Automatically recognize movement, workouts, and inactive stretches.",
    accent: "from-blue-400 to-sky-300",
    badge: "AT"
  },
  {
    title: "AI Health Insights",
    description: "Turn raw metrics into practical guidance your body can actually use.",
    accent: "from-cyan-500 to-blue-300",
    badge: "AI"
  }
] as const;

export const experienceSteps = [
  {
    period: "Morning",
    title: "Wake up with a clear sleep score.",
    description: "VitalSense summarizes recovery, sleep quality, and readiness before your day begins."
  },
  {
    period: "Workday",
    title: "Receive stress alerts before burnout.",
    description: "A calm pulse check and smart reminders help you reset before a long meeting runs hot."
  },
  {
    period: "Evening",
    title: "Review your wellness summary.",
    description: "See how activity, recovery, and oxygen trends shaped your day in one clean timeline."
  }
] as const;

export const specRows = [
  { label: "Display", value: "AMOLED Touch Display", badge: "01" },
  { label: "Sensors", value: "Heart Rate, SpO2, Motion, Skin Temperature", badge: "02" },
  { label: "Battery", value: "Up to 7 days", badge: "03" },
  { label: "Connectivity", value: "Bluetooth 5.3", badge: "04" },
  { label: "Water Resistance", value: "5ATM", badge: "05" },
  { label: "Compatibility", value: "iOS and Android", badge: "06" },
  { label: "Charging", value: "Magnetic fast charging", badge: "07" },
  { label: "Weight", value: "28g", badge: "08" }
] as const;

export const appBenefits = [
  "Personal dashboard with the metrics you check most",
  "Weekly health report that turns data into a story",
  "AI recommendations tailored to your habits",
  "Habit tracking that stays simple and motivating"
] as const;

export const interestOptions = [
  "Early access",
  "Product demo",
  "Team wellness",
  "Enterprise pilot"
] as const;

export const chatbotMessages = [
  {
    role: "VitalSense",
    text: "Need a quick health check-in? I can guide you through the dashboard and key metrics."
  },
  {
    role: "VitalSense",
    text: "Many early users start with sleep and stress tracking for the first week."
  },
  {
    role: "You",
    text: "Can I see a weekly report preview?"
  }
] as const;

export const footerLinks = [
  { label: "Features", href: "#features" },
  { label: "Specs", href: "#specs" },
  { label: "App", href: "#app" },
  { label: "Contact", href: "#contact" }
] as const;
