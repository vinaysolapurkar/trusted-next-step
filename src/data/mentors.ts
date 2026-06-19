export interface MentorPair {
  mentor: string;
  teaches: string;
  mentee: string;
  wants: string;
}

export const MENTORS: MentorPair[] = [
  {
    mentor: "Vikram Mehta (Proficient · AI in delivery)",
    teaches: "Using AI in real project work; reframing your value",
    mentee: "Priya Nayak (Novice→Competent)",
    wants: "How AI is actually used inside companies",
  },
  {
    mentor: "Anjali Sharma (Competent · content + AI)",
    teaches: "AI for content and teaching; small-batch tutoring",
    mentee: "Lakshmi Iyer (Novice)",
    wants: "Making and pricing content to sell online",
  },
  {
    mentor: "Fatima Khan (Competent · AI support)",
    teaches: "AI helpers for customer work; coaching juniors",
    mentee: "Deepa Rao (Adv. Beginner)",
    wants: "Interview confidence and workplace AI basics",
  },
  {
    mentor: "Ramesh Patil (Competent · shop digital)",
    teaches: "UPI, WhatsApp catalogue, AI offers for small shops",
    mentee: "Suresh Gowda (Adv. Beginner)",
    wants: "Selling directly to buyers online",
  },
  {
    mentor: "Nisha Reddy (Expert · AI delivery)",
    teaches: "Shipping AI solutions; hackathon coaching",
    mentee: "Vaibhav Deshmukh (Adv. Beginner)",
    wants: "Using AI to quote and learn solar work",
  },
  {
    mentor: "Prakash Joshi (Proficient · MSME finance)",
    teaches: "Working capital, pricing, fair commercials",
    mentee: "Ramesh Patil (Competent)",
    wants: "Turning his side-help into a real micro-business",
  },
];

export interface Cohort {
  title: string;
  desc: string;
  when: string;
  seats: string;
}

export const COHORTS: Cohort[] = [
  {
    title: "Tinkerer's Bootcamp (2 weeks)",
    desc: "For absolute beginners: build the fearless habit of trying AI tools on a real task from your own life or work.",
    when: "Rolling · weekly",
    seats: "Beginner · 30 seats",
  },
  {
    title: "Deep-Generalist Challenge (4 weeks)",
    desc: "Pick an unfamiliar problem near you and solve it end-to-end with AI. Judged on judgement, not jargon.",
    when: "Monthly",
    seats: "All levels · 50 seats",
  },
  {
    title: "Local Problem Hackathon (weekend)",
    desc: "Teams take a real problem statement from the Outcome Engine and prototype a solution with leader mentors.",
    when: "Every 6 weeks",
    seats: "Teams of 3–5",
  },
  {
    title: "Mentor Track (ongoing)",
    desc: "Members who reach Competent are trained and paired to mentor newcomers — teaching is how they cement skills.",
    when: "Ongoing",
    seats: "By invitation",
  },
];
