/** Course catalogue metadata. Content lives in ./courses/<slug>.ts */

export type Level = "Foundation" | "Intermediate" | "Advanced";

export type Track = {
  id: string;
  title: string;
  blurb: string;
  icon: string; // lucide icon name
};

export type CourseMeta = {
  slug: string;
  title: string;
  subtitle: string;
  track: string;
  level: Level;
  hours: number; // approximate learning time
  featured?: boolean;
};

export const tracks: Track[] = [
  { id: "business", title: "How the Business Works", blurb: "Understand how your organisation creates value, makes money and measures success.", icon: "Building2" },
  { id: "strategy", title: "Strategic Thinking", blurb: "Think like an owner: weigh trade-offs, set priorities and decide well under uncertainty.", icon: "Compass" },
  { id: "communication", title: "Communication & Influence", blurb: "Speak the language of business and get your ideas approved.", icon: "Megaphone" },
  { id: "people", title: "Working with People", blurb: "Negotiate, collaborate and handle conflict across the organisation.", icon: "Users" },
  { id: "execution", title: "Execution & Ownership", blurb: "Solve problems, deliver results and keep the customer at the centre.", icon: "Target" },
  { id: "leadership", title: "Growth & Leadership", blurb: "Build the judgement, adaptability and integrity to lead.", icon: "TrendingUp" },
];

export const courses: CourseMeta[] = [
  // How the Business Works
  { slug: "business-model-fundamentals", title: "Business Model Fundamentals", subtitle: "How companies create, deliver and capture value", track: "business", level: "Foundation", hours: 2, featured: true },
  { slug: "reading-the-numbers", title: "Reading the Numbers", subtitle: "Income statement, balance sheet and cash flow for non-finance professionals", track: "business", level: "Foundation", hours: 3, featured: true },
  { slug: "unit-economics-and-margins", title: "Unit Economics & Margins", subtitle: "What each sale really costs, earns and contributes", track: "business", level: "Intermediate", hours: 2 },
  { slug: "customers-and-markets", title: "Customers & Markets", subtitle: "Segments, competitors and where your company wins", track: "business", level: "Foundation", hours: 2 },
  { slug: "how-decisions-ripple", title: "How Decisions Ripple", subtitle: "Seeing the knock-on effects across sales, operations, finance and the customer", track: "business", level: "Intermediate", hours: 2 },
  // Strategic Thinking
  { slug: "thinking-like-an-owner", title: "Thinking Like an Owner", subtitle: "Trade-offs, return on investment and opportunity cost", track: "strategy", level: "Foundation", hours: 2, featured: true },
  { slug: "strategy-basics", title: "Strategy Basics", subtitle: "Competitive advantage, positioning and long-term priorities", track: "strategy", level: "Intermediate", hours: 3 },
  { slug: "decisions-with-incomplete-data", title: "Decisions with Incomplete Data", subtitle: "Frameworks, judgement and managing risk", track: "strategy", level: "Advanced", hours: 2 },
  { slug: "prioritisation-and-trade-offs", title: "Prioritisation & Trade-offs", subtitle: "Choosing what not to do", track: "strategy", level: "Intermediate", hours: 2 },
  // Communication & Influence
  { slug: "speaking-the-language-of-business", title: "Speaking the Language of Business", subtitle: "Translate your work into outcomes, cost and value", track: "communication", level: "Foundation", hours: 2, featured: true },
  { slug: "building-a-business-case", title: "Building a Business Case", subtitle: "Structure a proposal that decision-makers approve", track: "communication", level: "Intermediate", hours: 3, featured: true },
  { slug: "executive-presence", title: "Executive Presence & Concise Communication", subtitle: "Bottom line first, then the detail", track: "communication", level: "Intermediate", hours: 2 },
  { slug: "storytelling-with-data", title: "Storytelling with Data", subtitle: "Use numbers to make a point clearly", track: "communication", level: "Intermediate", hours: 2 },
  { slug: "influencing-without-authority", title: "Influencing Without Authority", subtitle: "Stakeholder mapping, alignment and persuasion", track: "communication", level: "Advanced", hours: 2 },
  // Working with People
  { slug: "negotiation-essentials", title: "Negotiation Essentials", subtitle: "Interests, alternatives and creating value", track: "people", level: "Foundation", hours: 3, featured: true },
  { slug: "stakeholder-management", title: "Stakeholder Management", subtitle: "Understand what each person cares about and why", track: "people", level: "Intermediate", hours: 2 },
  { slug: "cross-functional-collaboration", title: "Cross-functional Collaboration", subtitle: "Work across teams with different goals", track: "people", level: "Foundation", hours: 2 },
  { slug: "constructive-conflict", title: "Constructive Conflict", subtitle: "Disagree in a way that produces better decisions", track: "people", level: "Intermediate", hours: 2 },
  { slug: "emotional-intelligence-at-work", title: "Emotional Intelligence at Work", subtitle: "Self-awareness, empathy and composure under pressure", track: "people", level: "Foundation", hours: 2 },
  // Execution & Ownership
  { slug: "problem-solving-and-root-cause", title: "Problem Solving & Root-Cause Thinking", subtitle: "Structured analysis that leads to action", track: "execution", level: "Intermediate", hours: 2 },
  { slug: "managing-projects-for-results", title: "Managing Projects for Results", subtitle: "Scope, time and cost, with the business goal in sight", track: "execution", level: "Intermediate", hours: 3 },
  { slug: "accountability-and-follow-through", title: "Accountability & Follow-through", subtitle: "Make clear commitments and see them through", track: "execution", level: "Foundation", hours: 2 },
  { slug: "customer-centric-thinking", title: "Customer-centric Thinking", subtitle: "Put the customer's needs at the centre of every decision", track: "execution", level: "Foundation", hours: 2 },
  // Growth & Leadership
  { slug: "commercial-curiosity", title: "Commercial Curiosity", subtitle: "Ask good questions and learn how the business really works", track: "leadership", level: "Foundation", hours: 2 },
  { slug: "adaptability-and-change", title: "Adaptability & Change", subtitle: "Handle ambiguity and organisational change", track: "leadership", level: "Intermediate", hours: 2 },
  { slug: "ethics-and-judgement", title: "Ethics & Judgement in Business", subtitle: "Integrity under commercial pressure", track: "leadership", level: "Intermediate", hours: 2 },
  { slug: "leading-with-business-acumen", title: "Leading with Business Acumen", subtitle: "Help your team connect their work to results", track: "leadership", level: "Advanced", hours: 3 },
];

export const starterPath = [
  "business-model-fundamentals",
  "reading-the-numbers",
  "speaking-the-language-of-business",
  "thinking-like-an-owner",
  "building-a-business-case",
  "negotiation-essentials",
];
