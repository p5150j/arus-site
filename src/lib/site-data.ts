// Shared site content. Homepage reads from here; resume page still has its
// own copy for now (prototype scope) and can be pointed here later.

/** Whole years elapsed since a start month (month is 1-12). */
export function yearsSince(year: number, month = 1): number {
  const now = new Date();
  const years = now.getFullYear() - year;
  return now.getMonth() + 1 >= month ? years : years - 1;
}

const ordinals = ['first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'eighth', 'ninth', 'tenth'];

// Start dates the site counts from. Everything below derives from these, so
// counts roll over on their own (pages revalidate daily).
export const yearsShipping = yearsSince(2012); // "14 years" in 2026
export const yearsArus = yearsSince(2010, 2); // arus.io, Feb 2010
export const yearsCodeForAmerica = yearsSince(2016, 6); // Jun 2016
export const yearsYouthHackathons = yearsSince(2016, 9); // Sep 2016
export const techstarsYear = ordinals[yearsSince(2023, 6)] ?? `${yearsSince(2023, 6) + 1}th`; // Jun 2023

/** e.g. "December 2026", for the homepage "Now" block. */
export function nowLabel(): string {
  return new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric', timeZone: 'America/Denver' });
}

export interface Testimonial {
  quote: string;
  name: string;
  title: string;
  /** How this person knows Patrick. Lets both audiences find "their" quotes. */
  relation: 'colleague' | 'founder mentored' | 'founder' ;
}

export const testimonials: Testimonial[] = [
  {
    quote:
      'He will not say what you want to hear, but need to hear. Forging a solution that is fit for the task with as little ego as possible.',
    name: 'Ben Niehaus',
    title: 'CTO at SpexAI',
    relation: 'colleague',
  },
  {
    quote:
      'Patrick was one of our mentors at Techstars and easily the most impactful. He has this rare ability to immediately understand a problem and zero in on smart, scrappy ways to solve it.',
    name: 'Larissa Licha',
    title: 'Product Director, AI Context & Memory at Miro',
    relation: 'founder mentored',
  },
  {
    quote:
      "He can be anything you need him to be. Architect, developer, product shepherd, teacher, organizer, leader... I believe he's the best CTO in Colorado.",
    name: 'Robert Schachte',
    title: 'Co-Founder at HYVV',
    relation: 'founder',
  },
  {
    quote:
      "Patrick didn't just recite technical facts. He translated ML intricacies into choices that fit our product and resource constraints, helping us stay focused and move fast, even during pivots.",
    name: 'Corbin Long',
    title: 'Product at Amplica Labs',
    relation: 'colleague',
  },
];

export interface Stat {
  value: string;
  label: string;
}

export const stats: Stat[] = [
  { value: '3', label: 'Exits' },
  { value: '$50M', label: 'ARR grown from $0' },
  { value: '80+', label: 'Team peak (from 2)' },
  { value: `${yearsShipping}yr`, label: 'Shipping software' },
  { value: '100%', label: 'On-time, 8 quarters' },
  { value: '-85%', label: 'Production incidents' },
  { value: '-70%', label: 'Support cost via LLMs' },
  { value: '-60%', label: 'MTTR' },
];

export interface Role {
  org: string;
  title: string;
  dates: string;
  acquired?: boolean;
  body: string;
}

export const recentRoles: Role[] = [
  {
    org: 'Engage Mobilize / TRACE',
    title: 'Chief Technology Officer',
    dates: 'Nov 2026 – Present',
    body:
      'Leading the move of a legacy oilfield-operations platform onto TRACE, an AI-native one: a new Python API, web console and offline-first driver app, proven against the old system row for row before anything moves. In-app agents that do the customer-success setup work, SCADA tank data driving a rules engine that dispatches and approves loads on its own, and eval-gated AI for ticket review and analytics. Also own the defense fuel-logistics platform for military bases.',
  },
  {
    org: 'myCOI / Illumend',
    title: 'AI Infrastructure & Platform Architect (Consultant)',
    dates: 'Nov 2025 – Oct 2026',
    body:
      'Architected the in-house AI platform for an enterprise insurance-compliance company. LoRA fine-tuning pipelines on open-source foundation models that replicate subject-matter experts across complex policy lines, hybrid GraphRAG over massive corporate repositories, and locally-served models with 100% PII containment — no vendor lock-in, zero external data transmission.',
  },
  {
    org: 'Project Liberty — Frequency Protocol',
    title: 'Technical Product Manager',
    dates: 'Nov 2022 – Nov 2025',
    body:
      'Directed an 11-engineer distributed team across 4 time zones building a Rust-based decentralized social protocol. Shipped on-chain LLM context portability, a B2B consent-based data marketplace, and Rust PII security nodes. Eight consecutive quarters of 100% on-time delivery.',
  },
  {
    org: 'SpexAI',
    title: 'ML Engineer & Product Owner',
    dates: 'Sep 2022 – Mar 2025',
    acquired: true,
    body:
      'Led the full AI/ML portfolio for an enterprise AgTech platform. Shipped the first agentic AI assistant in AgTech a full year ahead of any competitor. Built RAG over 2,000+ academic studies, custom PyTorch + OpenCV CV pipelines, and Langchain agents for NL-to-SQL across greenhouse operations. Cut support costs 70%, production incidents 85%.',
  },
  {
    org: 'Techstars',
    title: 'All Star Mentor',
    dates: 'Jun 2023 – Present',
    body:
      'All Star Mentor three years running. Pro bono lead mentor for early-stage AI companies — model evaluation, RAG architectures, technical hiring, SOC2 prep. Built the automated technical and product due diligence pipelines Techstars uses to grade program applicants.',
  },
];
