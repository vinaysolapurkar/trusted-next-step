export interface Bid {
  who: string;
  kind: string;
  ins: string;
  amt: string;
}

export interface Problem {
  id: string;
  org: string;
  city: string;
  kind: "npa" | "co";
  sector: string;
  title: string;
  desc: string;
  budget: string;
  deadline: string;
  bids: Bid[];
}

export const PROBLEMS: Problem[] = [
  {
    id: "p1",
    org: "Cauvery Co-operative Bank",
    city: "Mandya",
    kind: "npa",
    sector: "Banking / Recovery",
    title: "Cut overdue agri-loan NPAs with respectful, local-language outreach",
    desc: "A ₹40-crore agri-loan book with rising overdues. Needs a humane, Kannada-language outreach and restructuring-awareness drive, plus a simple risk-flagging assistant — not a call-centre script.",
    budget: "₹6–9 lakh",
    deadline: "12 weeks",
    bids: [
      {
        who: "Mandya leader pair",
        kind: "Leader pair (Mahesh + Kavya)",
        ins: "Agri-finance judgement + Kannada AI outreach; strong Integration & Impact.",
        amt: "₹7.2 L",
      },
      {
        who: "Suresh Gowda + 3 members",
        kind: "Individual-led team",
        ins: "Farmer-trusted field team; high local Convincing.",
        amt: "₹5.8 L",
      },
      {
        who: "FinReach Solutions",
        kind: "External vendor",
        ins: "Generic call-centre approach; low local fit.",
        amt: "₹9.0 L",
      },
    ],
  },
  {
    id: "p2",
    org: "Bharat Bank (SME)",
    city: "Nagpur",
    kind: "npa",
    sector: "Banking / SME",
    title: "Early-warning system for SME loan stress",
    desc: "Wants a simple dashboard and playbook that flags SME accounts at risk 60 days early, using existing data, so relationship managers can act before default.",
    budget: "₹10–15 lakh",
    deadline: "16 weeks",
    bids: [
      {
        who: "Nagpur leader pair",
        kind: "Leader pair (Prakash + Sneha)",
        ins: "MSME finance + automation; proven on member books.",
        amt: "₹12.5 L",
      },
      {
        who: "Vikram Mehta",
        kind: "Individual (PM)",
        ins: "Can orchestrate delivery; high Collaboration.",
        amt: "₹13.0 L",
      },
    ],
  },
  {
    id: "p3",
    org: "GreenCart Logistics",
    city: "Bengaluru",
    kind: "co",
    sector: "Logistics",
    title: "AI assistant to answer 60% of customer queries",
    desc: "Customer support is overwhelmed. Needs an AI assistant trained on their FAQs and order data to deflect routine queries, with human handover.",
    budget: "₹8–12 lakh",
    deadline: "10 weeks",
    bids: [
      {
        who: "Bengaluru leader pair",
        kind: "Leader pair (Arun + Nisha)",
        ins: "Shipped a similar assistant; strong delivery + commercials.",
        amt: "₹10.5 L",
      },
      {
        who: "Fatima Khan + cohort",
        kind: "Individual-led team",
        ins: "Support domain expertise; knows real query patterns.",
        amt: "₹8.9 L",
      },
    ],
  },
  {
    id: "p4",
    org: "Sahyadri Foods",
    city: "Nagpur",
    kind: "co",
    sector: "FMCG / Manufacturing",
    title: "Automate weekly sales & stock reporting",
    desc: "Owners spend two days a week on manual reports. Needs a simple automated weekly report from their billing data, in plain Marathi/English.",
    budget: "₹3–5 lakh",
    deadline: "6 weeks",
    bids: [
      {
        who: "Nagpur leader pair",
        kind: "Leader pair (Prakash + Sneha)",
        ins: "Done this for MSMEs; fast and affordable.",
        amt: "₹3.8 L",
      },
      {
        who: "Ramesh Patil + 2",
        kind: "Individual-led team",
        ins: "Shopkeeper's-eye view of useful reports.",
        amt: "₹3.2 L",
      },
    ],
  },
  {
    id: "p5",
    org: "Jeevan Clinics",
    city: "Hubballi",
    kind: "co",
    sector: "Healthcare",
    title: "Digitise patient intake and follow-up reminders",
    desc: "A small clinic chain wants simple digital intake and automated follow-up reminders in Kannada to reduce no-shows.",
    budget: "₹4–6 lakh",
    deadline: "8 weeks",
    bids: [
      {
        who: "Mandya leader pair",
        kind: "Leader pair (Mahesh + Kavya)",
        ins: "Kannada tooling + rural reach.",
        amt: "₹4.6 L",
      },
      {
        who: "Deepa Rao + member",
        kind: "Individual-led",
        ins: "Clinical insight into intake flow; high Integrity.",
        amt: "₹4.1 L",
      },
    ],
  },
];
