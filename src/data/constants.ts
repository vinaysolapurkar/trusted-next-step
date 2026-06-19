export const DREY = ["Novice", "Adv. Beginner", "Competent", "Proficient", "Expert"] as const;
export type DreyfusLevel = 0 | 1 | 2 | 3 | 4;

export const SIXC_KEYS = ["Cog", "Cre", "Cur", "Col", "Com", "Con"] as const;
export type SixCKey = typeof SIXC_KEYS[number];

export const SIXC_FULL: Record<SixCKey, string> = {
  Cog: "Cognition",
  Cre: "Creativity",
  Cur: "Curiosity",
  Col: "Collaboration",
  Com: "Communication",
  Con: "Convincing",
};

export const SIXC_DESCRIPTIONS: Record<SixCKey, string> = {
  Cog: "Upgrade your mental OS — unlearn and learn.",
  Cre: "Connect unrelated dots in new ways.",
  Cur: "Keep asking and tinkering, fearlessly.",
  Col: "Work well with people — and with AI agents.",
  Com: "Make yourself understood, simply.",
  Con: "Move people to act — customers, employers.",
};

export const PLAN_LABELS: Record<string, [string, string]> = {
  free: ["Free Profile", "free"],
  plus: ["Pathfinder Plus", "plus"],
  pro: ["Pathfinder Pro", "pro"],
  spon: ["Sponsored seat", "spon"],
};

export const PHASES: [number, number, string][] = [
  [1, 3, "Mindset & setup"],
  [4, 7, "Explore & tinker"],
  [8, 8, "Checkpoint"],
  [9, 14, "Build something real"],
  [15, 15, "Milestone"],
  [16, 21, "Sharpen & specialise"],
  [22, 22, "Milestone"],
  [23, 27, "Go to market / apply"],
  [28, 29, "Decision"],
  [30, 30, "Next chapter"],
];

export function phaseOf(w: number): string {
  for (const p of PHASES) if (w >= p[0] && w <= p[1]) return p[2];
  return "Next chapter";
}

export const PAL = [
  "#1F6E8C", "#157A8C", "#0B6E4F", "#7A4F1F",
  "#5B2E8C", "#8C1F4F", "#2E6E8C", "#8C6A1F",
  "#1F8C7A", "#6A4C93",
];

export function getAvatar(name: string): { color: string; initials: string } {
  let h = 0;
  for (const c of name) h = (h * 31 + c.charCodeAt(0)) % PAL.length;
  const initials = name
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
  return { color: PAL[h], initials };
}

export const METRICS = [
  ["8,400+", "active members (demo)"],
  ["61%", "Pathfinder act-on rate"],
  ["3", "city leader pairs live"],
  ["12", "problems in the Outcome Engine"],
];

export const LOC_LABELS = {
  en: {
    greet: (n: string, w: number) => `Hi ${n}, your focus for week ${w}:`,
    can: "This week you can",
    try: "Try this",
    res: "Watch / read",
    local: "Local idea",
    biz: "Business idea",
    job: "Opportunity",
    mind: "Mindset",
    skill: "Skill stage",
    builds: "Builds",
    help: "Was this week helpful?",
    reply: "Reply",
  },
  hi: {
    greet: (n: string, w: number) => `नमस्ते ${n}, सप्ताह ${w} के लिए आपका लक्ष्य:`,
    can: "इस सप्ताह आप कर सकते हैं",
    try: "यह आज़माएँ",
    res: "देखें / पढ़ें",
    local: "स्थानीय अवसर",
    biz: "व्यवसाय विचार",
    job: "अवसर",
    mind: "सोच",
    skill: "कौशल स्तर",
    builds: "विकसित करता है",
    help: "क्या यह सप्ताह उपयोगी रहा?",
    reply: "उत्तर दें",
  },
  mr: {
    greet: (n: string, w: number) => `नमस्कार ${n}, आठवडा ${w} साठी तुमचे लक्ष्य:`,
    can: "या आठवड्यात तुम्ही करू शकता",
    try: "हे करून पाहा",
    res: "पाहा / वाचा",
    local: "स्थानिक संधी",
    biz: "व्यवसाय कल्पना",
    job: "संधी",
    mind: "दृष्टिकोन",
    skill: "कौशल्य पातळी",
    builds: "विकसित करते",
    help: "हा आठवडा उपयुक्त होता का?",
    reply: "उत्तर द्या",
  },
  kn: {
    greet: (n: string, w: number) => `ನಮಸ್ಕಾರ ${n}, ವಾರ ${w} ಗೆ ನಿಮ್ಮ ಗುರಿ:`,
    can: "ಈ ವಾರ ನೀವು ಮಾಡಬಹುದು",
    try: "ಇದನ್ನು ಪ್ರಯತ್ನಿಸಿ",
    res: "ನೋಡಿ / ಓದಿ",
    local: "ಸ್ಥಳೀಯ ಅವಕಾಶ",
    biz: "ವ್ಯಾಪಾರ ಕಲ್ಪನೆ",
    job: "ಅವಕಾಶ",
    mind: "ಮನೋಭಾವ",
    skill: "ಕೌಶಲ ಹಂತ",
    builds: "ಬೆಳೆಸುತ್ತದೆ",
    help: "ಈ ವಾರ ಉಪಯುಕ್ತವಾಗಿತ್ತೆ?",
    reply: "ಉತ್ತರಿಸಿ",
  },
};
