export interface Project {
  id: number;
  title: string;
  description: string;
  image: string;

  tags: string[];

  liveUrl: string;
  githubUrl?: string;

  featured?: boolean;
}