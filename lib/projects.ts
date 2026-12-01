export interface RelatedProject {
  slug: string
  title: string
  category: string
}

export interface Project {
  id: number
  slug: string
  title: string
  category: string
  shortDescription: string
  description: string[]
  features: string[]
  technologies: string[]
  year: string
  relatedProjects?: RelatedProject[]
}

const projects: Project[] = [
  {
    id: 1,
    slug: "fincore",
    title: "FinCore",
    category: "Digital Banking Platform",
    shortDescription:
      "A microservices-based banking platform for account management, fund transfers, and investment tracking.",
    description: [
      "FinCore is a digital banking platform built to support account management, fund transfers, and investment tracking.",
      "Independent services expose secure REST APIs with Spring Boot, JWT authentication, and role-based access control.",
      "Payment workflows use PostgreSQL ACID transactions, idempotency keys, and concurrency control to prevent double-spends. Kafka supports event-driven processing and automated transaction monitoring for consistent, auditable transfers."
    ],
    features: [
      "Account management, fund transfers, and investment tracking",
      "Secure Spring Boot REST APIs with JWT authentication and role-based access control",
      "Reliable payment workflows using ACID transactions, idempotency keys, and concurrency control",
      "Kafka event processing and automated transaction monitoring"
    ],
    technologies: ["Java", "Spring Boot", "React", "PostgreSQL", "Kafka"],
    year: "2026",
    relatedProjects: [
      { slug: "quicky", title: "Quicky", category: "Intent-First Quick-Commerce" },
      { slug: "vyana-health", title: "Vyana Health", category: "Wellness Companion App" }
    ]
  },
  {
    id: 2,
    slug: "quicky",
    title: "Quicky",
    category: "Intent-First Quick-Commerce",
    shortDescription:
      "A full-stack agentic shopping app that turns natural-language requests into budget-aware carts.",
    description: [
      "Quicky is a full-stack AI shopping application that uses a LangGraph workflow to parse natural-language requests, retrieve products, apply budgets, and build carts in under two minutes.",
      "MCP tool calling and SerpAPI provide a middleware layer for real-time product catalog and price validation.",
      "The responsive shopping experience is built with Next.js, React, TypeScript, and Tailwind CSS."
    ],
    features: [
      "Natural-language shopping requests interpreted by a LangGraph workflow",
      "Product retrieval and budget-aware cart creation",
      "MCP tool calling and SerpAPI for live catalog and price validation",
      "Responsive interface built with Next.js, React, and Tailwind CSS"
    ],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "LangGraph", "MCP"],
    year: "2026",
    relatedProjects: [
      { slug: "fincore", title: "FinCore", category: "Digital Banking Platform" },
      { slug: "vyana-health", title: "Vyana Health", category: "Wellness Companion App" }
    ]
  },
  {
    id: 3,
    slug: "vyana-health",
    title: "Vyana Health",
    category: "Wellness Companion App",
    shortDescription:
      "An offline-first cross-platform wellness app for daily planning, health tracking, and personalized AI recommendations.",
    description: [
      "Vyana Health is an offline-first wellness app for fitness, nutrition, meditation, yoga, workouts, and daily planning.",
      "SQLite integrates with Google Health Connect for health syncing and personalized progress tracking.",
      "A context-aware AI assistant powered by Llama 3 provides personalized diet and fitness recommendations. The cross-platform app is built with React Native and Expo."
    ],
    features: [
      "Offline-first wellness tools for fitness, nutrition, meditation, yoga, workouts, and daily planning",
      "SQLite integration with Google Health Connect for syncing and progress tracking",
      "Context-aware Llama 3 assistant for personalized diet and fitness recommendations",
      "Cross-platform mobile app built with React Native and Expo"
    ],
    technologies: ["React Native", "Expo", "SQLite", "Llama 3"],
    year: "2026",
    relatedProjects: [
      { slug: "fincore", title: "FinCore", category: "Digital Banking Platform" },
      { slug: "quicky", title: "Quicky", category: "Intent-First Quick-Commerce" }
    ]
  }
]

export { projects }

export function getAllProjects(): Project[] {
  return projects
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug)
}

export function getRelatedProjects(currentSlug: string, limit = 2): RelatedProject[] {
  const currentProject = getProjectBySlug(currentSlug)
  if (!currentProject || !currentProject.relatedProjects) {
    return projects
      .filter((project) => project.slug !== currentSlug)
      .slice(0, limit)
      .map((project) => ({
        slug: project.slug,
        title: project.title,
        category: project.category,
      }))
  }
  return currentProject.relatedProjects.slice(0, limit)
}
