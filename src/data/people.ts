import type { SixCKey } from "./constants";

export interface Skill {
  s: string;
  b: number;
  a: number;
}

export interface Training {
  l: string;
  u: string;
}

export interface ThreeI {
  Integration: string;
  Integrity: string;
  Impact: string;
}

export interface Person {
  id: string;
  name: string;
  nameLoc: string;
  lang: string;
  langCode: "en" | "hi" | "mr" | "kn";
  city: string;
  tier: 1 | 2 | 3;
  age: number;
  sector: string;
  goalType: string;
  plan: "free" | "plus" | "pro" | "spon";
  head: string;
  headLoc: string;
  sum: string;
  sumLoc: string;
  before: string;
  after: string;
  goal: string;
  skills: Skill[];
  sixC: Record<SixCKey, number>;
  sixCb: Record<SixCKey, number>;
  threeI: ThreeI;
  trainings: Training[];
  log: [string, string][];
  empInsight: string;
}

export const PEOPLE: Person[] = [
  {
    id: "priya",
    name: "Priya Nayak",
    nameLoc: "ಪ್ರಿಯಾ ನಾಯಕ್",
    lang: "Kannada",
    langCode: "kn",
    city: "Bengaluru, Karnataka",
    tier: 1,
    age: 22,
    sector: "IT / Fresher",
    goalType: "Employment",
    plan: "pro",
    head: "Engineering graduate, learning to use AI to land her first job.",
    headLoc: "ಎಂಜಿನಿಯರಿಂಗ್ ಪದವೀಧರೆ · ಎಐ ಬಳಸಿ ಮೊದಲ ಉದ್ಯೋಗ ಪಡೆಯಲು ಕಲಿಯುತ್ತಿದ್ದಾರೆ.",
    sum: "A fresh engineering graduate in Bengaluru. She is bright but unsure how to stand out, and cannot afford a big paid course.",
    sumLoc: "ಬೆಂಗಳೂರಿನ ಹೊಸ ಎಂಜಿನಿಯರಿಂಗ್ ಪದವೀಧರೆ. ಪ್ರತಿಭಾವಂತೆ, ಆದರೆ ಎದ್ದು ಕಾಣುವುದು ಹೇಗೆ ಎಂದು ಗೊಂದಲ; ದುಬಾರಿ ಕೋರ್ಸ್ ಪಡೆಯಲಾಗದು.",
    before: "A degree, no portfolio, no idea what to do next. Applied to a few job portals with no reply. Afraid of coding errors.",
    after: "Ships a small data project, has a shareable profile, uses AI daily to learn, and treats errors as normal. Two interview calls.",
    goal: "A first job as a data/AI associate within six months.",
    skills: [
      { s: "Using AI tools", b: 0, a: 3 },
      { s: "Data analysis", b: 1, a: 2 },
      { s: "Communication", b: 2, a: 3 },
      { s: "Job search", b: 0, a: 2 },
    ],
    sixC: { Cog: 4, Cre: 3, Cur: 4, Col: 3, Com: 4, Con: 3 },
    sixCb: { Cog: 2, Cre: 2, Cur: 2, Col: 2, Com: 2, Con: 1 },
    threeI: {
      Integration: "Joins study groups and helps peers debug.",
      Integrity: "Credits sources, shares her notes openly.",
      Impact: "Turned messy placement data into a chart her college now uses.",
    },
    trainings: [
      { l: "Google AI Essentials", u: "https://grow.google/ai-essentials/" },
      { l: "freeCodeCamp (YouTube)", u: "https://www.youtube.com/c/Freecodecamp" },
      { l: "Kaggle Learn", u: "https://www.kaggle.com/learn" },
    ],
    log: [
      ["Wk 2", "Completed profile, set a 3 hrs/week goal"],
      ["Wk 7", "Published first chart to her profile"],
      ["Wk 15", "Shipped a placement-analysis project"],
      ["Wk 22", "First interview scheduled"],
    ],
    empInsight:
      "Self-started a real project from a messy dataset and shared it publicly — strong curiosity and follow-through for an entry-level analyst.",
  },
  {
    id: "ramesh",
    name: "Ramesh Patil",
    nameLoc: "रमेश पाटील",
    lang: "Marathi",
    langCode: "mr",
    city: "Pune, Maharashtra",
    tier: 1,
    age: 38,
    sector: "Retail / Shop owner",
    goalType: "Entrepreneurship",
    plan: "plus",
    head: "Kirana shop owner turning digital and adding a small services line.",
    headLoc: "किराणा दुकानदार · डिजिटल होऊन छोटी सेवा-व्यवसाय जोडत आहे.",
    sum: "Runs a neighbourhood grocery in Pune. Hard-working but worried that online apps are taking his customers.",
    sumLoc: "पुण्यात किराणा दुकान चालवतो. मेहनती, पण ऑनलाइन अ‍ॅप्स ग्राहक नेत आहेत याची चिंता.",
    before: "Cash-only, no records, losing customers to delivery apps. Felt technology was not for him.",
    after: "Takes UPI, runs a WhatsApp catalogue and festival offers written with AI, tracks stock, and helps two other shopkeepers go digital for a fee.",
    goal: "20% higher monthly sales, plus a small side income helping nearby shops go digital.",
    skills: [
      { s: "Digital payments", b: 0, a: 3 },
      { s: "Using AI for messages", b: 0, a: 2 },
      { s: "Customer relations", b: 3, a: 4 },
      { s: "Simple bookkeeping", b: 1, a: 3 },
    ],
    sixC: { Cog: 3, Cre: 3, Cur: 4, Col: 4, Com: 4, Con: 4 },
    sixCb: { Cog: 1, Cre: 2, Cur: 2, Col: 3, Com: 3, Con: 3 },
    threeI: {
      Integration: "Well-trusted in his market lane; others copy what he tries.",
      Integrity: "Fair prices, never oversells.",
      Impact: "Recovered weekday footfall with targeted WhatsApp offers.",
    },
    trainings: [
      { l: "WhatsApp Business", u: "https://business.whatsapp.com/" },
      { l: "Google Primer / Grow", u: "https://grow.google/intl/en_in/" },
      { l: "ONDC for sellers", u: "https://ondc.org/" },
    ],
    log: [
      ["Wk 3", "Set up UPI and a WhatsApp catalogue"],
      ["Wk 10", "Started stock tracking in a sheet"],
      ["Wk 18", "Ran an AI-written festival offer"],
      ["Wk 26", "Helped a neighbour shop go digital"],
    ],
    empInsight: "Practical tinkerer who tests an idea on his own shop before selling it to peers — high convincing and collaboration.",
  },
  {
    id: "anjali",
    name: "Anjali Sharma",
    nameLoc: "अंजली शर्मा",
    lang: "Hindi",
    langCode: "hi",
    city: "Indore, Madhya Pradesh",
    tier: 2,
    age: 34,
    sector: "Education / Teacher",
    goalType: "Hybrid",
    plan: "spon",
    head: "Government school teacher using AI to teach better and tutor on the side.",
    headLoc: "सरकारी स्कूल शिक्षिका · एआई से बेहतर पढ़ाना और साथ में ट्यूशन.",
    sum: "Teaches at a government school in Indore. Spends long hours on prep and worries some children fall behind.",
    sumLoc: "इंदौर के सरकारी स्कूल में पढ़ाती हैं। तैयारी में बहुत समय जाता है और कुछ बच्चे पीछे रह जाते हैं।",
    before: "Made every worksheet by hand, no easy way to track each child, no extra income.",
    after: "Generates worksheets and lesson plans with AI in minutes, tracks each student in a simple sheet, and runs a small paid evening tutoring batch.",
    goal: "Halve prep time, track every student, and earn a steady tutoring side income.",
    skills: [
      { s: "AI for lesson prep", b: 0, a: 3 },
      { s: "Simple data tracking", b: 1, a: 3 },
      { s: "Content creation", b: 1, a: 3 },
      { s: "Small-business basics", b: 0, a: 2 },
    ],
    sixC: { Cog: 4, Cre: 4, Cur: 4, Col: 4, Com: 5, Con: 3 },
    sixCb: { Cog: 2, Cre: 2, Cur: 2, Col: 3, Com: 4, Con: 2 },
    threeI: {
      Integration: "Shares her methods with the staff room.",
      Integrity: "Won't take a student she can't help.",
      Impact: "Lifted weak readers with AI-made levelled worksheets.",
    },
    trainings: [
      { l: "DIKSHA (teachers)", u: "https://diksha.gov.in/" },
      { l: "Canva for Education", u: "https://www.canva.com/education/" },
      { l: "Google AI Essentials", u: "https://grow.google/ai-essentials/" },
    ],
    log: [
      ["Wk 2", "Made her first AI worksheet"],
      ["Wk 9", "Built a class progress tracker"],
      ["Wk 17", "Started an evening tutoring batch"],
      ["Wk 24", "Shared her method with colleagues"],
    ],
    empInsight: "Translates a new tool into classroom results within days and teaches others — outstanding communication and impact.",
  },
  {
    id: "suresh",
    name: "Suresh Gowda",
    nameLoc: "ಸುರೇಶ್ ಗೌಡ",
    lang: "Kannada",
    langCode: "kn",
    city: "Mandya, Karnataka",
    tier: 3,
    age: 45,
    sector: "Agriculture / Farmer",
    goalType: "Self-employment",
    plan: "plus",
    head: "Farmer using weather, price data and AI to sell smarter.",
    headLoc: "ರೈತ · ಹವಾಮಾನ, ಬೆಲೆ ಮಾಹಿತಿ ಮತ್ತು ಎಐ ಬಳಸಿ ಜಾಣ್ಮೆಯಿಂದ ಮಾರಾಟ.",
    sum: "A farmer in Mandya who sold through middlemen and guessed at timing.",
    sumLoc: "ಮಂಡ್ಯದ ರೈತ; ಮಧ್ಯವರ್ತಿಗಳ ಮೂಲಕ ಮಾರಾಟ, ಸಮಯ ಊಹೆಯ ಮೇಲೆ.",
    before: "No price visibility, sold at whatever the trader offered, no record of costs.",
    after: "Checks mandi prices and weather before selling, keeps simple cost records, and started a small WhatsApp group selling directly to nearby buyers.",
    goal: "Better selling price and a direct-to-buyer side channel.",
    skills: [
      { s: "Using AI/price apps", b: 0, a: 2 },
      { s: "Smartphone basics", b: 1, a: 3 },
      { s: "Record keeping", b: 0, a: 2 },
      { s: "Direct selling", b: 1, a: 3 },
    ],
    sixC: { Cog: 3, Cre: 3, Cur: 3, Col: 4, Com: 3, Con: 4 },
    sixCb: { Cog: 1, Cre: 1, Cur: 2, Col: 3, Com: 2, Con: 3 },
    threeI: {
      Integration: "Respected farmer others ask for advice.",
      Integrity: "Honest weights, keeps his word to buyers.",
      Impact: "Got a better rate by timing one crop sale with price data.",
    },
    trainings: [
      { l: "e-NAM (online mandi)", u: "https://www.enam.gov.in/" },
      { l: "Kisan Suvidha", u: "https://kisansuvidha.gov.in/" },
      { l: "Farming videos (YouTube)", u: "https://www.youtube.com/results?search_query=krishi+kannada+marketing" },
    ],
    log: [
      ["Wk 4", "Started a weather + price alert"],
      ["Wk 12", "Compared two mandi prices before selling"],
      ["Wk 20", "Began a direct-sale WhatsApp group"],
    ],
    empInsight: "Adopts only what pays back and proves it on his own field first — grounded, trusted, results-driven.",
  },
  {
    id: "fatima",
    name: "Fatima Khan",
    nameLoc: "फ़ातिमा ख़ान",
    lang: "Hindi / English",
    langCode: "hi",
    city: "Hyderabad, Telangana",
    tier: 1,
    age: 27,
    sector: "BPO / Customer support",
    goalType: "Employment",
    plan: "plus",
    head: "Support associate using AI to move into a quality / team-lead role.",
    headLoc: "ग्राहक सहायता सहयोगी · एआई से क्वालिटी / टीम-लीड भूमिका की ओर.",
    sum: "Works in a Hyderabad BPO. Reliable but stuck at the same level for three years.",
    sumLoc: "हैदराबाद के बीपीओ में काम करती हैं। भरोसेमंद, पर तीन साल से एक ही स्तर पर.",
    before: "Handled tickets manually, no visible way to grow, unsure what skills mattered now.",
    after: "Built an AI reply-helper for common questions, cut her handle time, mentors two juniors, and is shortlisted for a quality role.",
    goal: "Promotion to quality analyst or team lead within a year.",
    skills: [
      { s: "AI for support", b: 0, a: 3 },
      { s: "Spreadsheets", b: 1, a: 3 },
      { s: "Coaching others", b: 1, a: 3 },
      { s: "Process thinking", b: 1, a: 2 },
    ],
    sixC: { Cog: 3, Cre: 3, Cur: 4, Col: 4, Com: 4, Con: 3 },
    sixCb: { Cog: 2, Cre: 2, Cur: 2, Col: 3, Com: 3, Con: 2 },
    threeI: {
      Integration: "The person juniors go to for help.",
      Integrity: "Owns mistakes, fixes root causes.",
      Impact: "Lowered repeat-call rate on her queue.",
    },
    trainings: [
      { l: "Google AI Essentials", u: "https://grow.google/ai-essentials/" },
      { l: "Excel basics (YouTube)", u: "https://www.youtube.com/results?search_query=excel+basics+hindi" },
      { l: "Microsoft Learn", u: "https://learn.microsoft.com/training/" },
    ],
    log: [
      ["Wk 5", "Built an AI reply-helper"],
      ["Wk 14", "Cut average handle time"],
      ["Wk 23", "Started mentoring two juniors"],
    ],
    empInsight: "Improves the work around her without being asked and lifts teammates — ready for a first leadership step.",
  },
  {
    id: "vaibhav",
    name: "Vaibhav Deshmukh",
    nameLoc: "वैभव देशमुख",
    lang: "Marathi",
    langCode: "mr",
    city: "Nagpur, Maharashtra",
    tier: 2,
    age: 24,
    sector: "Skilled trade / ITI",
    goalType: "Employment",
    plan: "spon",
    head: "ITI electrician adding solar and AI skills for a better job — or his own service.",
    headLoc: "आयटीआय विद्युत तंत्रज्ञ · सोलर आणि एआय कौशल्याने चांगली नोकरी किंवा स्वतःची सेवा.",
    sum: "An ITI-qualified electrician in Nagpur doing odd jobs, wanting steady, better-paid work.",
    sumLoc: "नागपूरचा आयटीआय पास विद्युत तंत्रज्ञ; सध्या किरकोळ कामे, स्थिर व चांगल्या पगाराची इच्छा.",
    before: "Local wiring jobs, irregular income, no proof of skills beyond word of mouth.",
    after: "Has a skills profile with photos, finished a free solar module, uses AI to quote jobs and explain safety, and is shortlisted by a solar firm.",
    goal: "A solar-technician job, with the option of his own small service later.",
    skills: [
      { s: "Wiring & safety", b: 3, a: 4 },
      { s: "Solar basics", b: 0, a: 2 },
      { s: "Using AI to quote/learn", b: 0, a: 2 },
      { s: "Customer trust", b: 2, a: 3 },
    ],
    sixC: { Cog: 3, Cre: 2, Cur: 4, Col: 3, Com: 3, Con: 3 },
    sixCb: { Cog: 2, Cre: 1, Cur: 2, Col: 2, Com: 2, Con: 2 },
    threeI: {
      Integration: "Reliable on a team site.",
      Integrity: "Does safe work, no shortcuts.",
      Impact: "Completed a rooftop solar install cleanly on first try.",
    },
    trainings: [
      { l: "Skill India Digital", u: "https://www.skillindiadigital.gov.in/" },
      { l: "Solar basics (YouTube)", u: "https://www.youtube.com/results?search_query=solar+installation+training+hindi" },
      { l: "NISE (solar)", u: "https://nise.res.in/" },
    ],
    log: [
      ["Wk 3", "Built a photo skills profile"],
      ["Wk 11", "Finished a free solar module"],
      ["Wk 19", "Applied to two solar firms"],
    ],
    empInsight: "Picks up a new trade skill fast and documents his work — dependable hire for solar/field roles.",
  },
  {
    id: "lakshmi",
    name: "Lakshmi Iyer",
    nameLoc: "ಲಕ್ಷ್ಮಿ ಅಯ್ಯರ್",
    lang: "Kannada / English",
    langCode: "kn",
    city: "Mysuru, Karnataka",
    tier: 2,
    age: 36,
    sector: "Home enterprise",
    goalType: "Self-employment",
    plan: "free",
    head: "Tailor from home, learning to sell online with AI help.",
    headLoc: "ಮನೆಯಿಂದ ಟೈಲರಿಂಗ್ · ಎಐ ನೆರವಿನಿಂದ ಆನ್‌ಲೈನ್ ಮಾರಾಟ ಕಲಿಕೆ.",
    sum: "Stitches from home in Mysuru and is re-entering paid work after a break.",
    sumLoc: "ಮೈಸೂರಿನಲ್ಲಿ ಮನೆಯಿಂದ ಹೊಲಿಗೆ; ವಿರಾಮದ ನಂತರ ಮತ್ತೆ ಕೆಲಸಕ್ಕೆ ಮರಳುತ್ತಿದ್ದಾರೆ.",
    before: "Skilled with the needle but no online presence, no pricing confidence, only neighbourhood orders.",
    after: "Photographs and prices her work with AI help, posts on Instagram and a sellers' app, and gets regular online orders.",
    goal: "A small but steady online tailoring income.",
    skills: [
      { s: "Photographing products", b: 0, a: 2 },
      { s: "Pricing with AI", b: 0, a: 2 },
      { s: "Online selling", b: 0, a: 2 },
      { s: "Customer messaging", b: 1, a: 3 },
    ],
    sixC: { Cog: 3, Cre: 4, Cur: 3, Col: 3, Com: 3, Con: 3 },
    sixCb: { Cog: 1, Cre: 3, Cur: 2, Col: 2, Com: 2, Con: 2 },
    threeI: {
      Integration: "Helps other home tailors in her circle.",
      Integrity: "Delivers on time, fair prices.",
      Impact: "Turned a hobby into paid online orders.",
    },
    trainings: [
      { l: "Meesho Supplier", u: "https://supplier.meesho.com/" },
      { l: "Canva", u: "https://www.canva.com/" },
      { l: "Instagram for business (YouTube)", u: "https://www.youtube.com/results?search_query=instagram+small+business+kannada" },
    ],
    log: [
      ["Wk 4", "Set up a photo + price list"],
      ["Wk 13", "Got her first three online orders"],
      ["Wk 21", "Reached repeat customers"],
    ],
    empInsight: "Creative maker who learned to market and price herself — a self-starter for any home-enterprise or craft network.",
  },
  {
    id: "vikram",
    name: "Vikram Mehta",
    nameLoc: "Vikram Mehta",
    lang: "English",
    langCode: "en",
    city: "Mumbai, Maharashtra",
    tier: 1,
    age: 41,
    sector: "IT / Mid-career",
    goalType: "Employment",
    plan: "pro",
    head: "Project manager future-proofing his career against restructuring.",
    headLoc: "Project manager future-proofing his career against restructuring.",
    sum: "A mid-career IT project manager in Mumbai facing a possible restructuring.",
    sumLoc: "A mid-career IT project manager in Mumbai facing a possible restructuring.",
    before: "Strong delivery record but anxious that AI was making parts of his role redundant; hadn't learned anything new in years.",
    after: "Runs an AI-assisted workstream, mentors his team on tools, reframed his value around judgement and orchestration, and is seen as the AI champion on his account.",
    goal: "Lead AI-enabled delivery and protect and grow his role.",
    skills: [
      { s: "AI in delivery", b: 1, a: 3 },
      { s: "Prompting & tools", b: 0, a: 3 },
      { s: "Coaching teams", b: 3, a: 4 },
      { s: "Reframing his value", b: 1, a: 3 },
    ],
    sixC: { Cog: 4, Cre: 3, Cur: 4, Col: 5, Com: 4, Con: 4 },
    sixCb: { Cog: 3, Cre: 2, Cur: 2, Col: 4, Com: 4, Con: 3 },
    threeI: {
      Integration: "Trusted across stakeholders; brings teams along.",
      Integrity: "Straight with clients about what AI can and can't do.",
      Impact: "Cut a reporting cycle using an AI workflow.",
    },
    trainings: [
      { l: "Microsoft Learn AI", u: "https://learn.microsoft.com/training/" },
      { l: "Elements of AI", u: "https://www.elementsofai.com/" },
      { l: "Prompting (YouTube)", u: "https://www.youtube.com/results?search_query=prompt+engineering+basics" },
    ],
    log: [
      ["Wk 2", "Mapped where AI fits his projects"],
      ["Wk 16", "Ran a pilot AI workstream"],
      ["Wk 27", "Recognised as account AI champion"],
    ],
    empInsight: "Senior orchestrator who turned AI anxiety into leadership — high collaboration and convincing, low ego.",
  },
  {
    id: "deepa",
    name: "Deepa Rao",
    nameLoc: "ದೀಪಾ ರಾವ್",
    lang: "Kannada / English",
    langCode: "kn",
    city: "Hubballi, Karnataka",
    tier: 3,
    age: 21,
    sector: "Healthcare / Student",
    goalType: "Employment",
    plan: "plus",
    head: "Nursing student pairing care skills with AI and digital-health literacy.",
    headLoc: "ನರ್ಸಿಂಗ್ ವಿದ್ಯಾರ್ಥಿನಿ · ಆರೈಕೆ ಜೊತೆ ಎಐ ಮತ್ತು ಡಿಜಿಟಲ್-ಆರೋಗ್ಯ ಸಾಕ್ಷರತೆ.",
    sum: "A final-year nursing student in Hubballi who wants to stand out for hospital and clinic roles.",
    sumLoc: "ಹುಬ್ಬಳ್ಳಿಯ ಅಂತಿಮ ವರ್ಷದ ನರ್ಸಿಂಗ್ ವಿದ್ಯಾರ್ಥಿನಿ; ಆಸ್ಪತ್ರೆ/ಕ್ಲಿನಿಕ್ ಉದ್ಯೋಗಗಳಿಗೆ ಎದ್ದು ಕಾಣಬೇಕು.",
    before: "Solid clinical training but only a basic CV, no digital-health exposure, nervous in interviews.",
    after: "Added digital-health and AI-literacy modules, documents her clinical postings in a profile, and uses AI to prep for interviews with confidence.",
    goal: "A hospital role with digital-health responsibilities.",
    skills: [
      { s: "Patient care", b: 3, a: 4 },
      { s: "Digital health basics", b: 0, a: 2 },
      { s: "Using AI to learn", b: 0, a: 2 },
      { s: "Interview readiness", b: 1, a: 3 },
    ],
    sixC: { Cog: 4, Cre: 2, Cur: 4, Col: 4, Com: 4, Con: 3 },
    sixCb: { Cog: 2, Cre: 2, Cur: 3, Col: 3, Com: 3, Con: 2 },
    threeI: {
      Integration: "Calm, kind presence on the ward.",
      Integrity: "Careful with patient detail and privacy.",
      Impact: "Improved a ward's handover notes during her posting.",
    },
    trainings: [
      { l: "SWAYAM", u: "https://swayam.gov.in/" },
      { l: "NPTEL", u: "https://nptel.ac.in/" },
      { l: "Digital health (YouTube)", u: "https://www.youtube.com/results?search_query=digital+health+basics" },
    ],
    log: [
      ["Wk 3", "Profile completed with clinical postings"],
      ["Wk 12", "Finished a digital-health module"],
      ["Wk 25", "Interview-ready with AI practice"],
    ],
    empInsight: "Caring and conscientious, now digitally literate — a strong early hire for modern clinics and hospitals.",
  },
];
