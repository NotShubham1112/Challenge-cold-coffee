const TECH_SLUGS: Record<string, string> = {
  typescript: "typescript",
  javascript: "javascript",
  python: "python",
  go: "go",
  rust: "rust",
  java: "openjdk",
  cplusplus: "cplusplus",
  csharp: "dotnet",
  c: "c",
  ruby: "ruby",
  php: "php",
  kotlin: "kotlin",
  swift: "swift",
  dart: "dart",
  scala: "scala",
  elixir: "elixir",
  haskell: "haskell",
  lua: "lua",
  html: "html5",
  html5: "html5",
  css: "css",
  shell: "shell",
  react: "react",
  nextjs: "nextdotjs",
  nodedotjs: "nodedotjs",
  docker: "docker",
  postgresql: "postgresql",
  tailwindcss: "tailwindcss",
  django: "django",
  flask: "flask",
  fastapi: "fastapi",
  graphql: "graphql",
  mongodb: "mongodb",
  redis: "redis",
  mysql: "mysql",
  git: "git",
  supabase: "supabase",
  vercel: "vercel",
  figma: "figma",
  angular: "angular",
  svelte: "svelte",
};

const ALIASES: Record<string, string> = {
  "c++": "cplusplus",
  "c#": "csharp",
  ".net": "csharp",
  "java": "java",
  "node": "nodedotjs",
  "node.js": "nodedotjs",
  "next.js": "nextjs",
  "postgres": "postgresql",
  "tailwind": "tailwindcss",
  "tailwind css": "tailwindcss",
  "bash": "shell",
  "zsh": "shell",
  "html5": "html5",
  "css3": "css",
  "scss": "css",
};

export function techSlug(name: string): string | null {
  const key = name.trim().toLowerCase();
  const normalized = ALIASES[key] ?? key.replace(/[\s.]+/g, "");
  return TECH_SLUGS[normalized] ?? null;
}

/**
 * Renders the official brand mark for a language, framework or tool when one
 * is bundled in /public/tech. Decorative by default: every call site already
 * prints the name next to it.
 */
export function TechLogo({
  name,
  size = 16,
  className = "",
}: {
  name: string;
  size?: number;
  className?: string;
}) {
  const slug = techSlug(name);
  if (!slug) return null;
  return (
    // eslint-disable-next-line @next/next/no-img-element -- static bundled svg marks
    <img
      src={`/tech/${slug}.svg`}
      alt=""
      width={size}
      height={size}
      loading="lazy"
      decoding="async"
      className={`tech-logo ${className}`.trim()}
    />
  );
}

/** Languages and tools shown in the landing stack strip. */
export const STACK_STRIP = [
  "TypeScript",
  "JavaScript",
  "Python",
  "Go",
  "Rust",
  "Java",
  "C++",
  "C#",
  "React",
  "Next.js",
  "Node.js",
  "Docker",
  "PostgreSQL",
  "Kotlin",
  "Swift",
  "Ruby",
];
