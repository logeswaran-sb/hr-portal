export type ReviewTopic = {
  id: string;
  topic: string;
  status: "Not Met" | "Met" | "Exceeded";
  managerRemarks?: string;
};

export type Review = {
  id: string;
  period: string;
  reviewer: string;
  topics: ReviewTopic[];
  overall: { rating: "Not Met" | "Met" | "Exceeded"; score: number; outOf: number; summary?: string };
  progress: number;
};

export type Goal = {
  id: string;
  title: string;
  description?: string;
  owner?: string;
  due: string;
  progress: number;
};

export const SAMPLE_TOPICS: string[] = [
  "Complete tasks ahead of schedule",
  "Increase output",
  "Reduce errors",
  "Enhance written communication",
  "Practice active listening",
  "Provide proactive updates",
  "Lead a cross-functional project",
  "Increase team engagement",
];

export const CURRENT_REVIEW: Review = {
  id: "rev-h2-2025",
  period: "H2 2025",
  reviewer: "Alex Morgan",
  topics: [
    { id: "t1", topic: "Complete tasks ahead of schedule", status: "Met", managerRemarks: "Consistent on-time delivery." },
    { id: "t2", topic: "Increase output", status: "Exceeded", managerRemarks: "Output increased ~18% QoQ." },
    { id: "t3", topic: "Reduce errors", status: "Met", managerRemarks: "Error rate trending down." },
    { id: "t4", topic: "Enhance written communication", status: "Met", managerRemarks: "Release notes and specs are clearer." },
    { id: "t5", topic: "Practice active listening", status: "Met" },
    { id: "t6", topic: "Provide proactive updates", status: "Exceeded", managerRemarks: "Weekly updates unblocked dependencies." },
    { id: "t7", topic: "Lead a cross-functional project", status: "Met", managerRemarks: "Led UI refresh with design + QA." },
    { id: "t8", topic: "Increase team engagement", status: "Met" },
  ],
  overall: { rating: "Met", score: 8, outOf: 10, summary: "Strong half; continue scaling impact." },
  progress: 62,
};

export const PAST_REVIEWS: Review[] = [
  {
    id: "rev-h1-2025",
    period: "H1 2025",
    reviewer: "Alex Morgan",
    topics: SAMPLE_TOPICS.map((t, i) => ({ id: "p1-"+i, topic: t, status: i%3===0? "Exceeded" : (i%2===0? "Met":"Not Met") })),
    overall: { rating: "Met", score: 7, outOf: 10 },
    progress: 74,
  },
  {
    id: "rev-2024",
    period: "2024",
    reviewer: "Alex Morgan",
    topics: SAMPLE_TOPICS.map((t, i) => ({ id: "p2-"+i, topic: t, status: i%2===0? "Met" : "Exceeded" })),
    overall: { rating: "Exceeded", score: 9, outOf: 10 },
    progress: 86,
  }
];

export const GOALS: Goal[] = [
  { id: "g1", title: "Ship Timesheets Phase 1", description: "Deliver core CRUD & approvals", due: "2025-09-30", progress: 85 },
  { id: "g2", title: "Improve API latency by 20%", description: "Profile endpoints & add caching", due: "2025-10-31", progress: 40 },
  { id: "g3", title: "Mentor 2 junior engineers", description: "Weekly 1:1s, pair programming", due: "2025-12-15", progress: 50 },
];
