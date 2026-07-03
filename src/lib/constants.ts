export const navLinks = [
  { label: "Features", href: "#features" },
  { label: "Insights", href: "#insights" },
  { label: "Experience", href: "#experience" },
  { label: "Specs", href: "#specs" },
  { label: "App", href: "#app" },
  { label: "Proof", href: "#proof" },
  { label: "Contact", href: "#contact" }
] as const;

export const heroMetrics = [
  { label: "Heart Rate", value: "72 BPM", detail: "Resting trend is steady" },
  { label: "Sleep Score", value: "91", detail: "Deep sleep improved this week" },
  { label: "Stress Level", value: "Low", detail: "Focus window is holding" },
  { label: "SpO2", value: "98%", detail: "Healthy oxygen balance" }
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
    period: "Training",
    title: "See heart zones and activity progress in real time.",
    description: "The dashboard keeps your effort visible so you can train with confidence."
  },
  {
    period: "Evening",
    title: "Receive AI recommendations for better recovery tomorrow.",
    description: "Close the day with a cleaner summary of what to repeat and what to adjust."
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
  { label: "Insights", href: "#insights" },
  { label: "Specs", href: "#specs" },
  { label: "App", href: "#app" },
  { label: "Proof", href: "#proof" },
  { label: "Contact", href: "#contact" }
] as const;

export const bentoCards = [
  {
    title: "Track signals in real time",
    description: "Heart rate, sleep, stress, and activity stay legible through calm visual hierarchy.",
    accent: "from-cyan-400 via-blue-500 to-sky-300",
    chip: "Live",
    graph: [35, 64, 52, 78, 56]
  },
  {
    title: "Understand patterns, not just numbers",
    description: "A weekly trend lens turns raw metrics into something the eye can actually parse.",
    accent: "from-emerald-400 via-teal-300 to-cyan-300",
    chip: "Trend",
    graph: [52, 48, 66, 74, 88]
  },
  {
    title: "Get AI-powered next steps",
    description: "Small, timely nudges suggest recovery windows and training adjustments.",
    accent: "from-blue-400 via-indigo-300 to-cyan-300",
    chip: "AI",
    graph: [24, 34, 46, 66, 76]
  },
  {
    title: "Build habits through daily feedback",
    description: "Motivation stays visible with quick wins instead of overwhelming reports.",
    accent: "from-sky-400 via-cyan-300 to-emerald-300",
    chip: "Habit",
    graph: [66, 58, 72, 64, 82]
  }
] as const;

export const dashboardTabs = [
  {
    id: "sleep",
    label: "Sleep",
    metric: "91",
    metricLabel: "Sleep Score",
    status: "Recovered",
    insight: "Your deep sleep improved by 18% this week.",
    chart: [42, 58, 74, 64, 82, 91]
  },
  {
    id: "stress",
    label: "Stress",
    metric: "Low",
    metricLabel: "Stress Level",
    status: "Focused",
    insight: "Your focus window is strongest between 9:30 and 11:00.",
    chart: [32, 28, 22, 26, 18, 24]
  },
  {
    id: "heart",
    label: "Heart",
    metric: "72 BPM",
    metricLabel: "Heart Rate",
    status: "Steady",
    insight: "Resting trend is steady and healthy.",
    chart: [48, 52, 50, 54, 51, 53]
  },
  {
    id: "activity",
    label: "Activity",
    metric: "8,420",
    metricLabel: "Steps",
    status: "78% Goal",
    insight: "You are 78% toward today's movement goal.",
    chart: [26, 44, 58, 63, 69, 78]
  }
] as const;

export const engineeringProofCards = [
  {
    title: "SEO-ready metadata",
    description: "Title, description, Open Graph, and Twitter metadata are already wired for launch.",
    mark: "01"
  },
  {
    title: "Webhook-ready lead form",
    description: "The form POSTs JSON when configured and gracefully simulates success without it.",
    mark: "02"
  },
  {
    title: "LocalStorage interactions",
    description: "Favorite and recently viewed states persist locally for a more product-like feel.",
    mark: "03"
  },
  {
    title: "Dark mode support",
    description: "Theme switching uses a persisted preference and is designed with contrast in mind.",
    mark: "04"
  },
  {
    title: "Responsive across devices",
    description: "Layouts are tuned for 390px through desktop widths without horizontal overflow.",
    mark: "05"
  },
  {
    title: "Performance-conscious UI",
    description: "The page stays lightweight with CSS motion, SVG visuals, and no heavy chart library.",
    mark: "06"
  }
] as const;

export const appPreviewCards = [
  {
    title: "Weekly report",
    description: "See a calm summary of sleep, stress, and recovery trends.",
    value: "92"
  },
  {
    title: "AI recommendations",
    description: "Next-step guidance adapts to your schedule and actual body signals.",
    value: "3"
  },
  {
    title: "Habit tracker",
    description: "Daily streaks keep the experience motivating without becoming noisy.",
    value: "4"
  },
  {
    title: "Privacy-first data",
    description: "Data stays legible, controlled, and clear about how it is used.",
    value: "On"
  }
] as const;
