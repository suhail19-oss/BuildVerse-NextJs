import type { Product } from "@/types/product";

export const products: Product[] = [
  {
    id: 1,
    name: "DevFlow",
    description:
      "Organize tasks, manage projects, and collaborate with your development team in one place.",
    tags: ["Developer Tools", "SaaS"],
    votes: 128,
    isFeatured: true,
    launchedAt: "2026-11-24T09:00:00+05:30",
  },
  {
    id: 2,
    name: "Promptly AI",
    description:
      "Discover, organize, and optimize AI prompts in one powerful workspace.",
    tags: ["AI", "Productivity"],
    votes: 96,
    isFeatured: true,
    launchedAt: "2026-11-26T09:00:00+05:30",
  },
  {
    id: 3,
    name: "FocusSpace",
    description:
      "A distraction-free productivity workspace for creators and professionals.",
    tags: ["Productivity", "Web App"],
    votes: 84,
    isFeatured: false,
    launchedAt: "2026-11-28T09:00:00+05:30",
  },
  {
    id: 4,
    name: "DesignKit",
    description:
      "A curated collection of reusable components and resources for modern designers.",
    tags: ["Design", "UI/UX"],
    votes: 72,
    isFeatured: true,
    launchedAt: "2026-11-30T09:00:00+05:30",
  },
  {
    id: 7,
    name: "StackPilot",
    description:
      "Deploy and manage your applications effortlessly from a unified dashboard.",
    tags: ["DevOps", "SaaS"],
    votes: 42,
    isFeatured: true,
    launchedAt: "2026-12-12T09:00:00+05:30",
  },
  {
    id: 8,
    name: "NoteCraft AI",
    description:
      "Turn your ideas into organized notes and actionable insights with AI.",
    tags: ["AI", "Productivity"],
    votes: 36,
    isFeatured: false,
    launchedAt: "2026-12-10T09:00:00+05:30",
  },
  {
    id: 9,
    name: "PixelForge",
    description: "Create stunning visual assets for your next creative project.",
    tags: ["Design", "AI"],
    votes: 28,
    isFeatured: false,
    launchedAt: "2026-12-08T09:00:00+05:30",
  },
  {
    id: 10,
    name: "API Studio",
    description:
      "Build, test, and document REST APIs with a modern developer workspace.",
    tags: ["Developer Tools", "API"],
    votes: 19,
    isFeatured: true,
    launchedAt: "2026-12-06T09:00:00+05:30",
  },
  {
    id: 11,
    name: "TaskHive",
    description:
      "Manage your team's tasks and collaborate on projects in real time.",
    tags: ["Productivity", "SaaS"],
    votes: 65,
    isFeatured: false,
    launchedAt: "2026-12-01T09:00:00+05:30",
  },
];
