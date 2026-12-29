export type Project = {
  slug: string;
  title: string;
  description: string;
  category: string;
  year: string;
  role: string;
  tools: string[];
  preview: string;
  images: string[]; // path in /public, e.g. "/projects/hostel-ballot.png"
  challenge: string;
  feature: {
    name: string;
    note: string;
  };
  liveUrl?: string;
  codeUrl?: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    slug: "codebase-assistant",
    title: "Codebase Assistant",
    description:
      "Ask questions about any public GitHub repository and get answers that point to the exact files and lines.",
    category: "AI / Full Stack",
    year: "2026",
    role: "Full-Stack Developer",
    tools: ["Next.js", "Node.js", "PostgreSQL", "pgvector", "Gemini"],
    preview: "/projects/codebase-assistant/preview.png",
    images: [
      "/projects/codebase-assistant/image-1.png",
      "/projects/codebase-assistant/image-2.png",
      "/projects/codebase-assistant/image-3.png",
      "/projects/codebase-assistant/image-4.png",
    ],
    challenge:
      "Understanding an unfamiliar codebase takes time, and AI models can invent file and function names. I built an assistant that answers from the repository's own code and withholds an answer if a file or function it names isn't in what it retrieved.",
    feature: {
      name: "Add your own repository",
      note: "Paste a public GitHub link and it's indexed in the background. It stays private to your browser and is deleted after 24 hours.",
    },
    liveUrl: "https://codebase-assistant-frontend-pied.vercel.app/",
    codeUrl: "https://github.com/MubarakAfolabi/codebase-assistant",
    featured: true,
  },
  {
    slug: "policy-assistant",
    title: "Policy Assistant",
    description:
      "Ask questions about a nonprofit's written policies and get answers with citations.",
    category: "AI / Full Stack",
    year: "2026",
    role: "Full-Stack Developer",
    tools: ["Next.js", "Express", "PostgreSQL", "pgvector", "Gemini"],
    preview: "/projects/policy-assistant/preview.png",
    images: [
      "/projects/policy-assistant/image-1.png",
      "/projects/policy-assistant/image-2.png",
      "/projects/policy-assistant/image-3.png",
      "/projects/policy-assistant/image-4.png",
    ],
    challenge:
      'Staff and volunteers need quick answers they can trust, not guesses. I built an assistant that shows the passage behind each answer, checks numbers against the source and says "not sure" when the documents don\'t cover a question.',
    feature: {
      name: "Upload your own documents",
      note: "Add a PDF, text or Markdown file and ask questions about it. It's private to your browser and deleted after 24 hours.",
    },
    liveUrl: "", // paste your live link
    codeUrl: "", // paste your backend repo link
    featured: true,
  },
];
