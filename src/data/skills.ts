import { SkillCategory } from '../types';

export const skillCategories: SkillCategory[] = [
  {
    title: "AI & Machine Learning",
    tag: "Intelligence Systems",
    description: "Core algorithms, neural networks, foundation model orchestration, and prompt pipelines.",
    skills: [
      {
        name: "Artificial Intelligence",
        experience: "Theoretical & Applied",
        level: "Core",
        notes: "Search algorithms, problem formalization, and intelligent agents."
      },
      {
        name: "Machine Learning",
        experience: "Academic & Project-based",
        level: "Core",
        notes: "Supervised/unsupervised techniques, feature engineering, and evaluation."
      },
      {
        name: "Generative AI",
        experience: "Active Exploration",
        level: "Advanced",
        notes: "LLM integration, context window structuring, and embeddings."
      },
      {
        name: "Prompt Engineering",
        experience: "Production Workflows",
        level: "Advanced",
        notes: "Few-shot templates, structured JSON outputs, and chain-of-thought orchestration."
      }
    ]
  },
  {
    title: "Programming",
    tag: "Core Languages",
    description: "Core programming languages used for algorithmic implementation and scripting.",
    skills: [
      {
        name: "Python",
        experience: "Primary Language",
        level: "Core",
        notes: "Data processing, machine learning prototypes, automation, and backend APIs."
      },
      {
        name: "JavaScript",
        experience: "Web Standard",
        level: "Core",
        notes: "Modern ES6+, asynchronous promises, DOM manipulation, and dynamic state."
      },
      {
        name: "HTML5",
        experience: "Foundational",
        level: "Core",
        notes: "Semantic structure, web accessibility (a11y), and clean DOM hierarchies."
      },
      {
        name: "CSS3",
        experience: "Foundational",
        level: "Core",
        notes: "Flexbox, CSS Grid, media queries, animations, and custom properties."
      }
    ]
  },
  {
    title: "Development & Frameworks",
    tag: "Application Engineering",
    description: "Modern component-driven web architectures and responsive interface engineering.",
    skills: [
      {
        name: "React",
        experience: "UI Library",
        level: "Core",
        notes: "Custom hooks, component lifecycle, virtual DOM, and modular architecture."
      },
      {
        name: "Next.js",
        experience: "Full-Stack Framework",
        level: "Advanced",
        notes: "Server/client components, API routes, SSR, and optimized asset handling."
      },
      {
        name: "Node.js",
        experience: "Runtime Environment",
        level: "Practicing",
        notes: "RESTful server endpoints, asynchronous I/O, and npm module orchestration."
      },
      {
        name: "Tailwind CSS",
        experience: "Utility Styling",
        level: "Core",
        notes: "Design systems, responsive utilities, and bespoke editorial dark themes."
      }
    ]
  },
  {
    title: "Tools & Ecosystem",
    tag: "Workflow & Automation",
    description: "Version control, developer environments, CI/CD, and automated workflow orchestrators.",
    skills: [
      {
        name: "Git",
        experience: "Version Control",
        level: "Core",
        notes: "Branch management, atomic commits, rebasing, and collaborative workflows."
      },
      {
        name: "GitHub",
        experience: "Code Collaboration",
        level: "Core",
        notes: "Repositories, documentation, issue tracking, and GitHub Actions."
      },
      {
        name: "VS Code",
        experience: "Primary Editor",
        level: "Core",
        notes: "Configured developer environment, debugging tools, and linting."
      },
      {
        name: "Vercel",
        experience: "Cloud Deployment",
        level: "Practicing",
        notes: "Continuous deployments, preview environments, and edge delivery."
      },
      {
        name: "n8n",
        experience: "Workflow Automation",
        level: "Practicing",
        notes: "Low-code workflow automation, API chaining, and autonomous task pipelines."
      }
    ]
  }
];
