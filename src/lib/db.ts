import Database from "better-sqlite3";
import path from "path";
import bcrypt from "bcryptjs";

const DB_PATH = process.env.DB_PATH || "/tmp/trusted-next-step.db";

let _db: Database.Database | null = null;

export function getDb(): Database.Database {
  if (!_db) {
    _db = new Database(DB_PATH);
    _db.pragma("journal_mode = WAL");
    _db.pragma("foreign_keys = ON");
    initDb(_db);
  }
  return _db;
}

function initDb(db: Database.Database) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      language TEXT DEFAULT 'en',
      education TEXT,
      job_status TEXT,
      domain TEXT,
      interests TEXT,
      tech_comfort INTEGER DEFAULT 2,
      confidence INTEGER DEFAULT 2,
      goal_path TEXT DEFAULT 'employment' CHECK(goal_path IN ('employment','self-employment','entrepreneurship')),
      geography TEXT,
      city TEXT,
      tier INTEGER DEFAULT 2,
      plan TEXT DEFAULT 'free' CHECK(plan IN ('free','plus','pro','sponsored')),
      created_at TEXT DEFAULT (datetime('now')),
      updated_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS profiles (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      headline TEXT,
      summary TEXT,
      before_text TEXT,
      after_text TEXT,
      sector TEXT,
      age INTEGER,
      skills TEXT DEFAULT '[]',
      sixC TEXT DEFAULT '{}',
      sixCb TEXT DEFAULT '{}',
      threeI TEXT DEFAULT '{}',
      trainings TEXT DEFAULT '[]',
      activity_log TEXT DEFAULT '[]',
      employer_insight TEXT,
      avatar_color TEXT,
      UNIQUE(user_id)
    );

    CREATE TABLE IF NOT EXISTS pathfinder_weeks (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      week_number INTEGER NOT NULL,
      title TEXT,
      learning_step TEXT,
      practice_step TEXT,
      reflection_question TEXT,
      opportunity_step TEXT,
      capability_tag TEXT,
      dreyfus_stage TEXT,
      status TEXT DEFAULT 'sent' CHECK(status IN ('sent','read','completed','skipped')),
      feedback TEXT CHECK(feedback IN ('helpful','hard','off-topic') OR feedback IS NULL),
      completed_steps TEXT DEFAULT '[]',
      sent_at TEXT DEFAULT (datetime('now')),
      UNIQUE(user_id, week_number)
    );

    CREATE TABLE IF NOT EXISTS cohorts (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      description TEXT,
      category TEXT,
      language TEXT DEFAULT 'en',
      city TEXT,
      level TEXT,
      mentor_id TEXT REFERENCES users(id),
      max_members INTEGER DEFAULT 20,
      start_date TEXT,
      status TEXT DEFAULT 'upcoming' CHECK(status IN ('active','completed','upcoming'))
    );

    CREATE TABLE IF NOT EXISTS cohort_members (
      id TEXT PRIMARY KEY,
      cohort_id TEXT NOT NULL REFERENCES cohorts(id) ON DELETE CASCADE,
      user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      role TEXT DEFAULT 'member' CHECK(role IN ('member','mentor')),
      joined_at TEXT DEFAULT (datetime('now')),
      progress INTEGER DEFAULT 0,
      UNIQUE(cohort_id, user_id)
    );

    CREATE TABLE IF NOT EXISTS opportunities (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      description TEXT,
      org_name TEXT,
      city TEXT,
      sector TEXT,
      type TEXT DEFAULT 'job' CHECK(type IN ('job','gig','project','turnaround')),
      budget TEXT,
      deadline TEXT,
      posted_by TEXT REFERENCES users(id),
      status TEXT DEFAULT 'open' CHECK(status IN ('open','in_progress','completed','closed')),
      created_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS bids (
      id TEXT PRIMARY KEY,
      opportunity_id TEXT NOT NULL REFERENCES opportunities(id) ON DELETE CASCADE,
      user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      proposal TEXT,
      amount TEXT,
      status TEXT DEFAULT 'pending' CHECK(status IN ('pending','accepted','rejected')),
      created_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS leaders (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      city TEXT,
      tier INTEGER,
      role TEXT,
      bio TEXT,
      finance_acumen INTEGER DEFAULT 2,
      ai_acumen INTEGER DEFAULT 2,
      wins TEXT DEFAULT '[]',
      runs_locally INTEGER DEFAULT 0,
      partner_id TEXT
    );

    CREATE TABLE IF NOT EXISTS feedback (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      week_id TEXT REFERENCES pathfinder_weeks(id),
      rating INTEGER,
      comment TEXT,
      created_at TEXT DEFAULT (datetime('now'))
    );
  `);

  // Seed demo data if users table is empty
  const count = (db.prepare("SELECT COUNT(*) as c FROM users").get() as { c: number }).c;
  if (count === 0) {
    seedDemoData(db);
  }
}

function nanoid(): string {
  return Math.random().toString(36).slice(2, 11) + Date.now().toString(36);
}

function seedDemoData(db: Database.Database) {
  // Import is done inline to avoid circular deps at module load time
  // We inline the seed data here based on people.ts personas
  const personas = [
    {
      id: "priya",
      name: "Priya Nayak",
      email: "priya@demo.tns",
      language: "kn",
      city: "Bengaluru, Karnataka",
      tier: 1,
      age: 22,
      sector: "IT / Fresher",
      goal_path: "employment" as const,
      plan: "pro" as const,
      headline: "Engineering graduate, learning to use AI to land her first job.",
      summary: "A fresh engineering graduate in Bengaluru. She is bright but unsure how to stand out, and cannot afford a big paid course.",
      before_text: "A degree, no portfolio, no idea what to do next. Applied to a few job portals with no reply. Afraid of coding errors.",
      after_text: "Ships a small data project, has a shareable profile, uses AI daily to learn, and treats errors as normal. Two interview calls.",
      skills: [{ s: "Using AI tools", b: 0, a: 3 }, { s: "Data analysis", b: 1, a: 2 }, { s: "Communication", b: 2, a: 3 }, { s: "Job search", b: 0, a: 2 }],
      sixC: { Cog: 4, Cre: 3, Cur: 4, Col: 3, Com: 4, Con: 3 },
      sixCb: { Cog: 2, Cre: 2, Cur: 2, Col: 2, Com: 2, Con: 1 },
      threeI: { Integration: "Joins study groups and helps peers debug.", Integrity: "Credits sources, shares her notes openly.", Impact: "Turned messy placement data into a chart her college now uses." },
      trainings: [{ l: "Google AI Essentials", u: "https://grow.google/ai-essentials/" }, { l: "freeCodeCamp (YouTube)", u: "https://www.youtube.com/c/Freecodecamp" }, { l: "Kaggle Learn", u: "https://www.kaggle.com/learn" }],
      activity_log: [["Wk 2", "Completed profile"], ["Wk 7", "Published first chart"], ["Wk 15", "Shipped project"], ["Wk 22", "First interview"]],
      employer_insight: "Self-started a real project from a messy dataset and shared it publicly — strong curiosity and follow-through for an entry-level analyst.",
      avatar_color: "#1F6E8C",
    },
    {
      id: "ramesh",
      name: "Ramesh Patil",
      email: "ramesh@demo.tns",
      language: "mr",
      city: "Pune, Maharashtra",
      tier: 1,
      age: 38,
      sector: "Retail / Shop owner",
      goal_path: "entrepreneurship" as const,
      plan: "plus" as const,
      headline: "Kirana shop owner turning digital and adding a small services line.",
      summary: "Runs a neighbourhood grocery in Pune. Hard-working but worried that online apps are taking his customers.",
      before_text: "Cash-only, no records, losing customers to delivery apps. Felt technology was not for him.",
      after_text: "Takes UPI, runs a WhatsApp catalogue and festival offers written with AI, tracks stock, and helps two other shopkeepers go digital for a fee.",
      skills: [{ s: "Digital payments", b: 0, a: 3 }, { s: "Using AI for messages", b: 0, a: 2 }, { s: "Customer relations", b: 3, a: 4 }, { s: "Simple bookkeeping", b: 1, a: 3 }],
      sixC: { Cog: 3, Cre: 3, Cur: 4, Col: 4, Com: 4, Con: 4 },
      sixCb: { Cog: 1, Cre: 2, Cur: 2, Col: 3, Com: 3, Con: 3 },
      threeI: { Integration: "Well-trusted in his market lane; others copy what he tries.", Integrity: "Fair prices, never oversells.", Impact: "Recovered weekday footfall with targeted WhatsApp offers." },
      trainings: [{ l: "WhatsApp Business", u: "https://business.whatsapp.com/" }, { l: "Google Primer / Grow", u: "https://grow.google/intl/en_in/" }, { l: "ONDC for sellers", u: "https://ondc.org/" }],
      activity_log: [["Wk 3", "Set up UPI and WhatsApp catalogue"], ["Wk 10", "Started stock tracking"], ["Wk 18", "Ran an AI-written festival offer"], ["Wk 26", "Helped a neighbour shop go digital"]],
      employer_insight: "Practical tinkerer who tests an idea on his own shop before selling it to peers — high convincing and collaboration.",
      avatar_color: "#157A8C",
    },
    {
      id: "anjali",
      name: "Anjali Sharma",
      email: "anjali@demo.tns",
      language: "hi",
      city: "Indore, Madhya Pradesh",
      tier: 2,
      age: 34,
      sector: "Education / Teacher",
      goal_path: "self-employment" as const,
      plan: "sponsored" as const,
      headline: "Government school teacher using AI to teach better and tutor on the side.",
      summary: "Teaches at a government school in Indore. Spends long hours on prep and worries some children fall behind.",
      before_text: "Made every worksheet by hand, no easy way to track each child, no extra income.",
      after_text: "Generates worksheets and lesson plans with AI in minutes, tracks each student in a simple sheet, and runs a small paid evening tutoring batch.",
      skills: [{ s: "AI for lesson prep", b: 0, a: 3 }, { s: "Simple data tracking", b: 1, a: 3 }, { s: "Content creation", b: 1, a: 3 }, { s: "Small-business basics", b: 0, a: 2 }],
      sixC: { Cog: 4, Cre: 4, Cur: 4, Col: 4, Com: 5, Con: 3 },
      sixCb: { Cog: 2, Cre: 2, Cur: 2, Col: 3, Com: 4, Con: 2 },
      threeI: { Integration: "Shares her methods with the staff room.", Integrity: "Won't take a student she can't help.", Impact: "Lifted weak readers with AI-made levelled worksheets." },
      trainings: [{ l: "DIKSHA (teachers)", u: "https://diksha.gov.in/" }, { l: "Canva for Education", u: "https://www.canva.com/education/" }, { l: "Google AI Essentials", u: "https://grow.google/ai-essentials/" }],
      activity_log: [["Wk 2", "Made her first AI worksheet"], ["Wk 9", "Built a class progress tracker"], ["Wk 17", "Started an evening tutoring batch"], ["Wk 24", "Shared her method with colleagues"]],
      employer_insight: "Translates a new tool into classroom results within days and teaches others — outstanding communication and impact.",
      avatar_color: "#0B6E4F",
    },
    {
      id: "suresh",
      name: "Suresh Gowda",
      email: "suresh@demo.tns",
      language: "kn",
      city: "Mandya, Karnataka",
      tier: 3,
      age: 45,
      sector: "Agriculture / Farmer",
      goal_path: "self-employment" as const,
      plan: "plus" as const,
      headline: "Farmer using weather, price data and AI to sell smarter.",
      summary: "A farmer in Mandya who sold through middlemen and guessed at timing.",
      before_text: "No price visibility, sold at whatever the trader offered, no record of costs.",
      after_text: "Checks mandi prices and weather before selling, keeps simple cost records, and started a small WhatsApp group selling directly to nearby buyers.",
      skills: [{ s: "Using AI/price apps", b: 0, a: 2 }, { s: "Smartphone basics", b: 1, a: 3 }, { s: "Record keeping", b: 0, a: 2 }, { s: "Direct selling", b: 1, a: 3 }],
      sixC: { Cog: 3, Cre: 3, Cur: 3, Col: 4, Com: 3, Con: 4 },
      sixCb: { Cog: 1, Cre: 1, Cur: 2, Col: 3, Com: 2, Con: 3 },
      threeI: { Integration: "Respected farmer others ask for advice.", Integrity: "Honest weights, keeps his word to buyers.", Impact: "Got a better rate by timing one crop sale with price data." },
      trainings: [{ l: "e-NAM (online mandi)", u: "https://www.enam.gov.in/" }, { l: "Kisan Suvidha", u: "https://kisansuvidha.gov.in/" }, { l: "Farming videos (YouTube)", u: "https://www.youtube.com/results?search_query=krishi+kannada+marketing" }],
      activity_log: [["Wk 4", "Started a weather + price alert"], ["Wk 12", "Compared two mandi prices"], ["Wk 20", "Began a direct-sale WhatsApp group"]],
      employer_insight: "Adopts only what pays back and proves it on his own field first — grounded, trusted, results-driven.",
      avatar_color: "#7A4F1F",
    },
    {
      id: "fatima",
      name: "Fatima Khan",
      email: "fatima@demo.tns",
      language: "hi",
      city: "Hyderabad, Telangana",
      tier: 1,
      age: 27,
      sector: "BPO / Customer support",
      goal_path: "employment" as const,
      plan: "plus" as const,
      headline: "Support associate using AI to move into a quality / team-lead role.",
      summary: "Works in a Hyderabad BPO. Reliable but stuck at the same level for three years.",
      before_text: "Handled tickets manually, no visible way to grow, unsure what skills mattered now.",
      after_text: "Built an AI reply-helper for common questions, cut her handle time, mentors two juniors, and is shortlisted for a quality role.",
      skills: [{ s: "AI for support", b: 0, a: 3 }, { s: "Spreadsheets", b: 1, a: 3 }, { s: "Coaching others", b: 1, a: 3 }, { s: "Process thinking", b: 1, a: 2 }],
      sixC: { Cog: 3, Cre: 3, Cur: 4, Col: 4, Com: 4, Con: 3 },
      sixCb: { Cog: 2, Cre: 2, Cur: 2, Col: 3, Com: 3, Con: 2 },
      threeI: { Integration: "The person juniors go to for help.", Integrity: "Owns mistakes, fixes root causes.", Impact: "Lowered repeat-call rate on her queue." },
      trainings: [{ l: "Google AI Essentials", u: "https://grow.google/ai-essentials/" }, { l: "Excel basics (YouTube)", u: "https://www.youtube.com/results?search_query=excel+basics+hindi" }, { l: "Microsoft Learn", u: "https://learn.microsoft.com/training/" }],
      activity_log: [["Wk 5", "Built an AI reply-helper"], ["Wk 14", "Cut average handle time"], ["Wk 23", "Started mentoring two juniors"]],
      employer_insight: "Improves the work around her without being asked and lifts teammates — ready for a first leadership step.",
      avatar_color: "#5B2E8C",
    },
    {
      id: "vaibhav",
      name: "Vaibhav Deshmukh",
      email: "vaibhav@demo.tns",
      language: "mr",
      city: "Nagpur, Maharashtra",
      tier: 2,
      age: 24,
      sector: "Skilled trade / ITI",
      goal_path: "employment" as const,
      plan: "sponsored" as const,
      headline: "ITI electrician adding solar and AI skills for a better job — or his own service.",
      summary: "An ITI-qualified electrician in Nagpur doing odd jobs, wanting steady, better-paid work.",
      before_text: "Local wiring jobs, irregular income, no proof of skills beyond word of mouth.",
      after_text: "Has a skills profile with photos, finished a free solar module, uses AI to quote jobs and explain safety, and is shortlisted by a solar firm.",
      skills: [{ s: "Wiring & safety", b: 3, a: 4 }, { s: "Solar basics", b: 0, a: 2 }, { s: "Using AI to quote/learn", b: 0, a: 2 }, { s: "Customer trust", b: 2, a: 3 }],
      sixC: { Cog: 3, Cre: 2, Cur: 4, Col: 3, Com: 3, Con: 3 },
      sixCb: { Cog: 2, Cre: 1, Cur: 2, Col: 2, Com: 2, Con: 2 },
      threeI: { Integration: "Reliable on a team site.", Integrity: "Does safe work, no shortcuts.", Impact: "Completed a rooftop solar install cleanly on first try." },
      trainings: [{ l: "Skill India Digital", u: "https://www.skillindiadigital.gov.in/" }, { l: "Solar basics (YouTube)", u: "https://www.youtube.com/results?search_query=solar+installation+training+hindi" }, { l: "NISE (solar)", u: "https://nise.res.in/" }],
      activity_log: [["Wk 3", "Built a photo skills profile"], ["Wk 11", "Finished a free solar module"], ["Wk 19", "Applied to two solar firms"]],
      employer_insight: "Picks up a new trade skill fast and documents his work — dependable hire for solar/field roles.",
      avatar_color: "#8C1F4F",
    },
    {
      id: "lakshmi",
      name: "Lakshmi Iyer",
      email: "lakshmi@demo.tns",
      language: "kn",
      city: "Mysuru, Karnataka",
      tier: 2,
      age: 36,
      sector: "Home enterprise",
      goal_path: "self-employment" as const,
      plan: "free" as const,
      headline: "Tailor from home, learning to sell online with AI help.",
      summary: "Stitches from home in Mysuru and is re-entering paid work after a break.",
      before_text: "Skilled with the needle but no online presence, no pricing confidence, only neighbourhood orders.",
      after_text: "Photographs and prices her work with AI help, posts on Instagram and a sellers' app, and gets regular online orders.",
      skills: [{ s: "Photographing products", b: 0, a: 2 }, { s: "Pricing with AI", b: 0, a: 2 }, { s: "Online selling", b: 0, a: 2 }, { s: "Customer messaging", b: 1, a: 3 }],
      sixC: { Cog: 3, Cre: 4, Cur: 3, Col: 3, Com: 3, Con: 3 },
      sixCb: { Cog: 1, Cre: 3, Cur: 2, Col: 2, Com: 2, Con: 2 },
      threeI: { Integration: "Helps other home tailors in her circle.", Integrity: "Delivers on time, fair prices.", Impact: "Turned a hobby into paid online orders." },
      trainings: [{ l: "Meesho Supplier", u: "https://supplier.meesho.com/" }, { l: "Canva", u: "https://www.canva.com/" }, { l: "Instagram for business (YouTube)", u: "https://www.youtube.com/results?search_query=instagram+small+business+kannada" }],
      activity_log: [["Wk 4", "Set up a photo + price list"], ["Wk 13", "Got her first three online orders"], ["Wk 21", "Reached repeat customers"]],
      employer_insight: "Creative maker who learned to market and price herself — a self-starter for any home-enterprise or craft network.",
      avatar_color: "#2E6E8C",
    },
    {
      id: "vikram",
      name: "Vikram Mehta",
      email: "vikram@demo.tns",
      language: "en",
      city: "Mumbai, Maharashtra",
      tier: 1,
      age: 41,
      sector: "IT / Mid-career",
      goal_path: "employment" as const,
      plan: "pro" as const,
      headline: "Project manager future-proofing his career against restructuring.",
      summary: "A mid-career IT project manager in Mumbai facing a possible restructuring.",
      before_text: "Strong delivery record but anxious that AI was making parts of his role redundant; hadn't learned anything new in years.",
      after_text: "Runs an AI-assisted workstream, mentors his team on tools, reframed his value around judgement and orchestration.",
      skills: [{ s: "AI in delivery", b: 1, a: 3 }, { s: "Prompting & tools", b: 0, a: 3 }, { s: "Coaching teams", b: 3, a: 4 }, { s: "Reframing his value", b: 1, a: 3 }],
      sixC: { Cog: 4, Cre: 3, Cur: 4, Col: 5, Com: 4, Con: 4 },
      sixCb: { Cog: 3, Cre: 2, Cur: 2, Col: 4, Com: 4, Con: 3 },
      threeI: { Integration: "Trusted across stakeholders; brings teams along.", Integrity: "Straight with clients about what AI can and can't do.", Impact: "Cut a reporting cycle using an AI workflow." },
      trainings: [{ l: "Microsoft Learn AI", u: "https://learn.microsoft.com/training/" }, { l: "Elements of AI", u: "https://www.elementsofai.com/" }, { l: "Prompting (YouTube)", u: "https://www.youtube.com/results?search_query=prompt+engineering+basics" }],
      activity_log: [["Wk 2", "Mapped where AI fits his projects"], ["Wk 16", "Ran a pilot AI workstream"], ["Wk 27", "Recognised as account AI champion"]],
      employer_insight: "Senior orchestrator who turned AI anxiety into leadership — high collaboration and convincing, low ego.",
      avatar_color: "#8C6A1F",
    },
    {
      id: "deepa",
      name: "Deepa Rao",
      email: "deepa@demo.tns",
      language: "kn",
      city: "Hubballi, Karnataka",
      tier: 3,
      age: 21,
      sector: "Healthcare / Student",
      goal_path: "employment" as const,
      plan: "plus" as const,
      headline: "Nursing student pairing care skills with AI and digital-health literacy.",
      summary: "A final-year nursing student in Hubballi who wants to stand out for hospital and clinic roles.",
      before_text: "Solid clinical training but only a basic CV, no digital-health exposure, nervous in interviews.",
      after_text: "Added digital-health and AI-literacy modules, documents her clinical postings in a profile, and uses AI to prep for interviews with confidence.",
      skills: [{ s: "Patient care", b: 3, a: 4 }, { s: "Digital health basics", b: 0, a: 2 }, { s: "Using AI to learn", b: 0, a: 2 }, { s: "Interview readiness", b: 1, a: 3 }],
      sixC: { Cog: 4, Cre: 2, Cur: 4, Col: 4, Com: 4, Con: 3 },
      sixCb: { Cog: 2, Cre: 2, Cur: 3, Col: 3, Com: 3, Con: 2 },
      threeI: { Integration: "Calm, kind presence on the ward.", Integrity: "Careful with patient detail and privacy.", Impact: "Improved a ward's handover notes during her posting." },
      trainings: [{ l: "SWAYAM", u: "https://swayam.gov.in/" }, { l: "NPTEL", u: "https://nptel.ac.in/" }, { l: "Digital health (YouTube)", u: "https://www.youtube.com/results?search_query=digital+health+basics" }],
      activity_log: [["Wk 3", "Profile completed with clinical postings"], ["Wk 12", "Finished a digital-health module"], ["Wk 25", "Interview-ready with AI practice"]],
      employer_insight: "Caring and conscientious, now digitally literate — a strong early hire for modern clinics and hospitals.",
      avatar_color: "#1F8C7A",
    },
  ];

  const demoPassword = bcrypt.hashSync("demo1234", 10);

  const insertUser = db.prepare(`
    INSERT OR IGNORE INTO users (id, name, email, password_hash, language, city, tier, goal_path, plan, domain)
    VALUES (@id, @name, @email, @password_hash, @language, @city, @tier, @goal_path, @plan, @domain)
  `);

  const insertProfile = db.prepare(`
    INSERT OR IGNORE INTO profiles (id, user_id, headline, summary, before_text, after_text, sector, age, skills, sixC, sixCb, threeI, trainings, activity_log, employer_insight, avatar_color)
    VALUES (@id, @user_id, @headline, @summary, @before_text, @after_text, @sector, @age, @skills, @sixC, @sixCb, @threeI, @trainings, @activity_log, @employer_insight, @avatar_color)
  `);

  const insertAll = db.transaction(() => {
    for (const p of personas) {
      insertUser.run({
        id: p.id,
        name: p.name,
        email: p.email,
        password_hash: demoPassword,
        language: p.language,
        city: p.city,
        tier: p.tier,
        goal_path: p.goal_path,
        plan: p.plan,
        domain: p.sector,
      });
      insertProfile.run({
        id: "prof_" + p.id,
        user_id: p.id,
        headline: p.headline,
        summary: p.summary,
        before_text: p.before_text,
        after_text: p.after_text,
        sector: p.sector,
        age: p.age,
        skills: JSON.stringify(p.skills),
        sixC: JSON.stringify(p.sixC),
        sixCb: JSON.stringify(p.sixCb),
        threeI: JSON.stringify(p.threeI),
        trainings: JSON.stringify(p.trainings),
        activity_log: JSON.stringify(p.activity_log),
        employer_insight: p.employer_insight,
        avatar_color: p.avatar_color,
      });
    }
  });

  insertAll();
}

// ─── Helper types ────────────────────────────────────────────────────────────

export interface UserRow {
  id: string;
  name: string;
  email: string;
  password_hash: string;
  language: string;
  education: string | null;
  job_status: string | null;
  domain: string | null;
  interests: string | null;
  tech_comfort: number;
  confidence: number;
  goal_path: string;
  geography: string | null;
  city: string | null;
  tier: number;
  plan: string;
  created_at: string;
  updated_at: string;
}

export interface ProfileRow {
  id: string;
  user_id: string;
  headline: string | null;
  summary: string | null;
  before_text: string | null;
  after_text: string | null;
  sector: string | null;
  age: number | null;
  skills: string;
  sixC: string;
  sixCb: string;
  threeI: string;
  trainings: string;
  activity_log: string;
  employer_insight: string | null;
  avatar_color: string | null;
}

export interface PathfinderWeekRow {
  id: string;
  user_id: string;
  week_number: number;
  title: string | null;
  learning_step: string | null;
  practice_step: string | null;
  reflection_question: string | null;
  opportunity_step: string | null;
  capability_tag: string | null;
  dreyfus_stage: string | null;
  status: string;
  feedback: string | null;
  completed_steps: string;
  sent_at: string;
}

// ─── User helpers ─────────────────────────────────────────────────────────────

export function getUser(idOrEmail: string): UserRow | null {
  const db = getDb();
  const byEmail = db.prepare("SELECT * FROM users WHERE email = ?").get(idOrEmail) as UserRow | undefined;
  if (byEmail) return byEmail;
  return db.prepare("SELECT * FROM users WHERE id = ?").get(idOrEmail) as UserRow | null;
}

export function createUser(data: {
  name: string;
  email: string;
  password_hash: string;
  language?: string;
  city?: string;
  goal_path?: string;
  plan?: string;
}): UserRow {
  const db = getDb();
  const id = nanoid();
  db.prepare(`
    INSERT INTO users (id, name, email, password_hash, language, city, goal_path, plan)
    VALUES (@id, @name, @email, @password_hash, @language, @city, @goal_path, @plan)
  `).run({
    id,
    name: data.name,
    email: data.email,
    password_hash: data.password_hash,
    language: data.language ?? "en",
    city: data.city ?? null,
    goal_path: data.goal_path ?? "employment",
    plan: data.plan ?? "free",
  });
  return getUser(id)!;
}

export function updateUser(id: string, fields: Partial<Omit<UserRow, "id" | "password_hash" | "created_at">>): UserRow | null {
  const db = getDb();
  const allowed = ["name", "language", "education", "job_status", "domain", "interests", "tech_comfort", "confidence", "goal_path", "geography", "city", "tier", "plan"];
  const sets = Object.keys(fields).filter((k) => allowed.includes(k)).map((k) => `${k} = @${k}`);
  if (sets.length === 0) return getUser(id);
  sets.push("updated_at = datetime('now')");
  db.prepare(`UPDATE users SET ${sets.join(", ")} WHERE id = @id`).run({ ...fields, id });
  return getUser(id);
}

// ─── Profile helpers ──────────────────────────────────────────────────────────

export function getProfile(userId: string): ProfileRow | null {
  const db = getDb();
  return db.prepare("SELECT * FROM profiles WHERE user_id = ?").get(userId) as ProfileRow | null;
}

export function updateProfile(userId: string, fields: Partial<Omit<ProfileRow, "id" | "user_id">>): ProfileRow | null {
  const db = getDb();
  const existing = getProfile(userId);

  // JSON-encode any object/array fields
  const jsonFields = ["skills", "sixC", "sixCb", "threeI", "trainings", "activity_log"];
  const processed: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(fields)) {
    if (jsonFields.includes(k) && typeof v !== "string") {
      processed[k] = JSON.stringify(v);
    } else {
      processed[k] = v;
    }
  }

  if (!existing) {
    const id = "prof_" + nanoid();
    const defaults = { id, user_id: userId, skills: "[]", sixC: "{}", sixCb: "{}", threeI: "{}", trainings: "[]", activity_log: "[]" };
    const merged = { ...defaults, ...processed };
    const cols = Object.keys(merged).join(", ");
    const vals = Object.keys(merged).map((k) => "@" + k).join(", ");
    db.prepare(`INSERT INTO profiles (${cols}) VALUES (${vals})`).run(merged);
  } else {
    const sets = Object.keys(processed).map((k) => `${k} = @${k}`).join(", ");
    if (sets) {
      db.prepare(`UPDATE profiles SET ${sets} WHERE user_id = @user_id`).run({ ...processed, user_id: userId });
    }
  }
  return getProfile(userId);
}

// ─── Pathfinder helpers ───────────────────────────────────────────────────────

export function getPathfinderWeeks(userId: string): PathfinderWeekRow[] {
  const db = getDb();
  return db.prepare("SELECT * FROM pathfinder_weeks WHERE user_id = ? ORDER BY week_number ASC").all(userId) as PathfinderWeekRow[];
}

export function getPathfinderWeek(userId: string, weekNumber: number): PathfinderWeekRow | null {
  const db = getDb();
  return db.prepare("SELECT * FROM pathfinder_weeks WHERE user_id = ? AND week_number = ?").get(userId, weekNumber) as PathfinderWeekRow | null;
}

export function createPathfinderWeek(data: {
  user_id: string;
  week_number: number;
  title?: string;
  learning_step?: string;
  practice_step?: string;
  reflection_question?: string;
  opportunity_step?: string;
  capability_tag?: string;
  dreyfus_stage?: string;
}): PathfinderWeekRow {
  const db = getDb();
  const id = "pw_" + nanoid();
  db.prepare(`
    INSERT OR REPLACE INTO pathfinder_weeks (id, user_id, week_number, title, learning_step, practice_step, reflection_question, opportunity_step, capability_tag, dreyfus_stage)
    VALUES (@id, @user_id, @week_number, @title, @learning_step, @practice_step, @reflection_question, @opportunity_step, @capability_tag, @dreyfus_stage)
  `).run({ id, ...data, title: data.title ?? null, learning_step: data.learning_step ?? null, practice_step: data.practice_step ?? null, reflection_question: data.reflection_question ?? null, opportunity_step: data.opportunity_step ?? null, capability_tag: data.capability_tag ?? null, dreyfus_stage: data.dreyfus_stage ?? null });
  return db.prepare("SELECT * FROM pathfinder_weeks WHERE id = ?").get(id) as PathfinderWeekRow;
}

export function updatePathfinderWeekStatus(id: string, status: string, feedback?: string): void {
  const db = getDb();
  if (feedback !== undefined) {
    db.prepare("UPDATE pathfinder_weeks SET status = ?, feedback = ? WHERE id = ?").run(status, feedback, id);
  } else {
    db.prepare("UPDATE pathfinder_weeks SET status = ? WHERE id = ?").run(status, id);
  }
}

// ─── Opportunity helpers ──────────────────────────────────────────────────────

export function listOpportunities(filters?: { status?: string; type?: string; sector?: string; city?: string }): unknown[] {
  const db = getDb();
  let sql = "SELECT * FROM opportunities WHERE 1=1";
  const params: unknown[] = [];
  if (filters?.status) { sql += " AND status = ?"; params.push(filters.status); }
  if (filters?.type) { sql += " AND type = ?"; params.push(filters.type); }
  if (filters?.sector) { sql += " AND sector = ?"; params.push(filters.sector); }
  if (filters?.city) { sql += " AND city LIKE ?"; params.push("%" + filters.city + "%"); }
  sql += " ORDER BY created_at DESC";
  return db.prepare(sql).all(...params);
}

export function createOpportunity(data: {
  title: string;
  description?: string;
  org_name?: string;
  city?: string;
  sector?: string;
  type?: string;
  budget?: string;
  deadline?: string;
  posted_by?: string;
}): unknown {
  const db = getDb();
  const id = "opp_" + nanoid();
  db.prepare(`
    INSERT INTO opportunities (id, title, description, org_name, city, sector, type, budget, deadline, posted_by)
    VALUES (@id, @title, @description, @org_name, @city, @sector, @type, @budget, @deadline, @posted_by)
  `).run({ id, title: data.title, description: data.description ?? null, org_name: data.org_name ?? null, city: data.city ?? null, sector: data.sector ?? null, type: data.type ?? "job", budget: data.budget ?? null, deadline: data.deadline ?? null, posted_by: data.posted_by ?? null });
  return db.prepare("SELECT * FROM opportunities WHERE id = ?").get(id);
}

export function createBid(data: {
  opportunity_id: string;
  user_id: string;
  proposal?: string;
  amount?: string;
}): unknown {
  const db = getDb();
  const id = "bid_" + nanoid();
  db.prepare(`
    INSERT INTO bids (id, opportunity_id, user_id, proposal, amount)
    VALUES (@id, @opportunity_id, @user_id, @proposal, @amount)
  `).run({ id, opportunity_id: data.opportunity_id, user_id: data.user_id, proposal: data.proposal ?? null, amount: data.amount ?? null });
  return db.prepare("SELECT * FROM bids WHERE id = ?").get(id);
}

// ─── Cohort helpers ───────────────────────────────────────────────────────────

export function listCohorts(filters?: { status?: string; language?: string; city?: string }): unknown[] {
  const db = getDb();
  let sql = "SELECT * FROM cohorts WHERE 1=1";
  const params: unknown[] = [];
  if (filters?.status) { sql += " AND status = ?"; params.push(filters.status); }
  if (filters?.language) { sql += " AND language = ?"; params.push(filters.language); }
  if (filters?.city) { sql += " AND city LIKE ?"; params.push("%" + filters.city + "%"); }
  sql += " ORDER BY start_date ASC";
  return db.prepare(sql).all(...params);
}

export function createCohort(data: {
  name: string;
  description?: string;
  category?: string;
  language?: string;
  city?: string;
  level?: string;
  mentor_id?: string;
  max_members?: number;
  start_date?: string;
}): unknown {
  const db = getDb();
  const id = "coh_" + nanoid();
  db.prepare(`
    INSERT INTO cohorts (id, name, description, category, language, city, level, mentor_id, max_members, start_date)
    VALUES (@id, @name, @description, @category, @language, @city, @level, @mentor_id, @max_members, @start_date)
  `).run({ id, name: data.name, description: data.description ?? null, category: data.category ?? null, language: data.language ?? "en", city: data.city ?? null, level: data.level ?? null, mentor_id: data.mentor_id ?? null, max_members: data.max_members ?? 20, start_date: data.start_date ?? null });
  return db.prepare("SELECT * FROM cohorts WHERE id = ?").get(id);
}

// ─── Feedback helpers ─────────────────────────────────────────────────────────

export function createFeedback(data: {
  user_id: string;
  week_id?: string;
  rating?: number;
  comment?: string;
}): unknown {
  const db = getDb();
  const id = "fb_" + nanoid();
  db.prepare(`
    INSERT INTO feedback (id, user_id, week_id, rating, comment)
    VALUES (@id, @user_id, @week_id, @rating, @comment)
  `).run({ id, user_id: data.user_id, week_id: data.week_id ?? null, rating: data.rating ?? null, comment: data.comment ?? null });
  return db.prepare("SELECT * FROM feedback WHERE id = ?").get(id);
}

// ─── Admin stats ──────────────────────────────────────────────────────────────

export function getAdminStats() {
  const db = getDb();
  const totalUsers = (db.prepare("SELECT COUNT(*) as c FROM users").get() as { c: number }).c;
  const activePathfinders = (db.prepare("SELECT COUNT(DISTINCT user_id) as c FROM pathfinder_weeks WHERE status != 'skipped'").get() as { c: number }).c;
  const totalCohorts = (db.prepare("SELECT COUNT(*) as c FROM cohorts").get() as { c: number }).c;
  const activeCohorts = (db.prepare("SELECT COUNT(*) as c FROM cohorts WHERE status = 'active'").get() as { c: number }).c;
  const totalOpportunities = (db.prepare("SELECT COUNT(*) as c FROM opportunities").get() as { c: number }).c;
  const openOpportunities = (db.prepare("SELECT COUNT(*) as c FROM opportunities WHERE status = 'open'").get() as { c: number }).c;
  const totalBids = (db.prepare("SELECT COUNT(*) as c FROM bids").get() as { c: number }).c;
  const proUsers = (db.prepare("SELECT COUNT(*) as c FROM users WHERE plan = 'pro'").get() as { c: number }).c;
  const plusUsers = (db.prepare("SELECT COUNT(*) as c FROM users WHERE plan = 'plus'").get() as { c: number }).c;
  const sponsoredUsers = (db.prepare("SELECT COUNT(*) as c FROM users WHERE plan = 'sponsored'").get() as { c: number }).c;
  const weeklyFeedback = db.prepare("SELECT feedback, COUNT(*) as c FROM pathfinder_weeks WHERE feedback IS NOT NULL GROUP BY feedback").all();

  return {
    users: { total: totalUsers, pro: proUsers, plus: plusUsers, sponsored: sponsoredUsers, free: totalUsers - proUsers - plusUsers - sponsoredUsers },
    pathfinder: { activeUsers: activePathfinders },
    cohorts: { total: totalCohorts, active: activeCohorts },
    marketplace: { opportunities: totalOpportunities, open: openOpportunities, bids: totalBids },
    feedback: weeklyFeedback,
  };
}
