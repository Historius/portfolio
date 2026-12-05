export interface Project {
  status: string;
  title: string;
  description: string;
  tech: "React" | "Next.js" | "JavaScript";
  url?: string;
  repo?: string;
  id: string;
}

let projects: Project[] = [
  {
    title: "Obelisk AI",
    description:
      "ChatGPT-like chat with several AI models. A server route keeps the API key private, answers stream in real time, chats are stored in Supabase. Auth and public deploy are next.",
    tech: "Next.js",
    status: "In progress",
    id: "1",
  },
  {
    title: "Currency Converter",
    description: "Displays current exchange rates.",
    tech: "JavaScript",
    status: "Completed",
    url: "https://historius.github.io/currency-converter/",
    repo: "https://github.com/Historius/currency-converter",
    id: "2",
  },
  {
    title: "Elf Game",
    description: "Clicker game in plain JavaScript.",
    tech: "JavaScript",
    status: "Completed",
    url: "https://historius.github.io/Game/",
    repo: "https://github.com/Historius/Game",
    id: "3",
  },
];

export async function getProjects(): Promise<Project[]> {
  return projects;
}

export async function deleteProject(id: string): Promise<boolean> {
  const project = projects.find((p) => p.id === id);
  if (!project) return false;
  projects = projects.filter((p) => p.id !== id);
  return true;
}

export async function updateProjectStatus(
  id: string,
  status: string,
): Promise<Project | undefined> {
  const project = projects.find((p) => p.id === id);
  if (!project) return undefined;
  project.status = status;
  return project;
}
