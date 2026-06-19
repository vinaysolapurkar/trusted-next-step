export interface Leader {
  id: string;
  pairId: "blr" | "ngp" | "mnd";
  name: string;
  city: string;
  role: string;
  head: string;
  bio: string;
  fin: string;
  ai: string;
  wins: string[];
  runs: string;
}

export const LEADERS: Leader[] = [
  {
    id: "l_blr1",
    pairId: "blr",
    name: "Arun Shetty",
    city: "Bengaluru (Tier 1)",
    role: "Finance & business anchor",
    head: "Ex-banker and CA who builds the local member and partner base.",
    bio: "Twenty years in corporate and SME banking, now a community builder. He brings deal sense, credit understanding and employer relationships to the city chapter.",
    fin: "Reads balance sheets and credit risk fluently; structured SME loans and recoveries for a decade; advises members on pricing, unit economics and bids.",
    ai: "Not a coder, but AI-fluent — uses LLMs daily for analysis and teaches members to brief AI like an analyst.",
    wins: [
      "Built a 1,200-member city chapter in 9 months",
      "Closed two employer reskilling deals",
      "Mentored 15 members into jobs or ventures",
    ],
    runs: "Runs partner and employer relationships, member onboarding, and leads finance/business judgement on Outcome Engine bids.",
  },
  {
    id: "l_blr2",
    pairId: "blr",
    name: "Nisha Reddy",
    city: "Bengaluru (Tier 1)",
    role: "AI & delivery anchor",
    head: "Data/AI engineer who turns problems into working solutions.",
    bio: "Former data engineer at two startups. She leads solution design, tooling and the technical quality of what the chapter delivers.",
    fin: "Comfortable with budgets, effort estimates and outcome-based pricing for projects she scopes.",
    ai: "Builds and ships AI workflows — RAG assistants, automation, dashboards; trains members from novice to competent on real tools.",
    wins: [
      "Delivered an NPA-triage assistant pilot for a co-op bank",
      "Ran 4 hackathons",
      "Took 30 members from novice to competent on AI tools",
    ],
    runs: "Leads solution design and delivery, runs hackathons, and is the technical lead on Outcome Engine bids.",
  },
  {
    id: "l_ngp1",
    pairId: "ngp",
    name: "Prakash Joshi",
    city: "Nagpur (Tier 2)",
    role: "Finance & business anchor",
    head: "MSME finance consultant trusted across Vidarbha.",
    bio: "Chartered accountant serving small manufacturers and traders for 15 years. He brings working-capital and compliance know-how to the chapter.",
    fin: "Deep MSME finance: working capital, GST, cash flow and recovery; structures fair commercials for member-led projects.",
    ai: "Learned AI in his forties; now automates client reports and coaches members to use AI without fear.",
    wins: [
      "Helped 40 MSMEs digitise books",
      "Set up a local seller cohort",
      "Brokered a company process-automation pilot",
    ],
    runs: "Owns MSME and bank relationships in Nagpur, commercial structuring, and business judgement on bids.",
  },
  {
    id: "l_ngp2",
    pairId: "ngp",
    name: "Sneha Kulkarni",
    city: "Nagpur (Tier 2)",
    role: "AI & delivery anchor",
    head: "Automation specialist who makes small teams productive.",
    bio: "Ran automation for a regional BPO. She designs practical AI workflows that non-technical members can operate.",
    fin: "Scopes effort and cost for automation projects; tracks delivery against budget.",
    ai: "Builds no-code/low-code AI automations and document workflows; mentors members to proficient on tooling.",
    wins: [
      "Cut a client's report time by half with automation",
      "Trained 25 women returners on AI tools",
      "Led 2 challenge cohorts",
    ],
    runs: "Leads delivery and training in Nagpur and is technical lead on local bids.",
  },
  {
    id: "l_mnd1",
    pairId: "mnd",
    name: "Mahesh Gowda",
    city: "Mandya (Tier 3)",
    role: "Finance & business anchor",
    head: "Cooperative and agri-finance leader who knows rural commerce.",
    bio: "Grew up in a farming family, worked with a district cooperative bank and an FPO. He understands rural credit and market linkages.",
    fin: "Agri-credit, FPO economics, mandi linkages and recovery in a rural context; structures affordable, fair commercials.",
    ai: "Practical AI user for price/weather analysis and local-language content; champions tinkering among farmers.",
    wins: [
      "Linked an FPO to direct buyers",
      "Reduced a cooperative's overdue list",
      "Onboarded 300 rural members",
    ],
    runs: "Owns cooperative, FPO and bank relationships, rural commercials, and finance judgement on bids.",
  },
  {
    id: "l_mnd2",
    pairId: "mnd",
    name: "Kavya Hegde",
    city: "Mandya (Tier 3)",
    role: "AI & delivery anchor",
    head: "AI-for-rural specialist building in Kannada.",
    bio: "An engineer who chose to work on rural problems. She builds simple, local-language AI tools and trains rural youth.",
    fin: "Scopes and prices small rural-tech projects; tracks outcomes for buyers.",
    ai: "Builds Kannada voice/WhatsApp AI tools for farmers and shops; takes rural youth from novice to competent.",
    wins: [
      "Built a Kannada price-alert bot",
      "Ran a rural AI bootcamp for 60 youth",
      "Delivered a recovery-outreach pilot for a co-op bank",
    ],
    runs: "Leads rural solution-building, local-language training, and technical delivery on bids.",
  },
];

export const LEADER_ORDER: [string, string, 1 | 2 | 3][] = [
  ["blr", "Tier 1 · Bengaluru", 1],
  ["ngp", "Tier 2 · Nagpur", 2],
  ["mnd", "Tier 3 · Mandya", 3],
];
