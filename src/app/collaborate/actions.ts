'use server';

import { z } from 'zod';
import type { Project } from '@/lib/data';

const GithubRepoSchema = z.object({
  id: z.number(),
  name: z.string(),
  full_name: z.string(),
  owner: z.object({
    login: z.string(),
    avatar_url: z.string(),
  }),
  description: z.string().nullable(),
  topics: z.array(z.string()),
});

export async function fetchProjectFromGithub(url: string): Promise<Project | { error: string }> {
  const urlRegex = /github\.com\/([^\/]+)\/([^\/]+)(?:\.git)?\/?$/;
  const match = url.match(urlRegex);

  if (!match) {
    return { error: 'Invalid GitHub repository URL.' };
  }

  const [, owner, repo] = match;

  try {
    const response = await fetch(`https://api.github.com/repos/${owner}/${repo}`, {
      headers: {
        Accept: 'application/vnd.github.v3+json',
        'User-Agent': 'DevConnect-App',
      },
    });

    if (!response.ok) {
      if (response.status === 404) {
        return { error: 'Repository not found. Please check the URL.' };
      }
      const errorData = await response.json();
      console.error('GitHub API Error:', errorData.message);
      return { error: `Failed to fetch repository data. Status: ${response.status}` };
    }

    const data = await response.json();
    const parsedData = GithubRepoSchema.safeParse(data);

    if (!parsedData.success) {
      console.error('Zod Parsing Error:', parsedData.error);
      return { error: 'Failed to parse repository data.' };
    }
    
    const repoData = parsedData.data;

    const skills = repoData.topics.length > 0 ? repoData.topics : ['no-topics-specified'];
    
    const project: Project = {
      id: `proj_gh_${repoData.id}`,
      title: repoData.name,
      description: repoData.description || 'No description provided.',
      skills: skills,
      author: repoData.owner.login,
      avatar: repoData.owner.avatar_url,
    };

    return project;
  } catch (error) {
    console.error(error);
    return { error: 'An unexpected error occurred while fetching the project.' };
  }
}
