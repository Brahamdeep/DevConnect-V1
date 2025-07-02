'use server';

import { z } from 'zod';
import type { Project } from '@/lib/data';
import { inferProjectDetails } from '@/ai/flows/infer-project-details';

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
  language: z.string().nullable(),
});

const ReadmeSchema = z.object({
  content: z.string(),
});

export async function fetchProjectFromGithub(url: string): Promise<Project | { error: string }> {
  const urlRegex = /github\.com\/([^\/]+)\/([^\/]+)(?:\.git)?\/?$/;
  const match = url.match(urlRegex);

  if (!match) {
    return { error: 'Invalid GitHub repository URL.' };
  }

  const [, owner, repo] = match;

  try {
    // Fetch repository details
    const repoResponse = await fetch(`https://api.github.com/repos/${owner}/${repo}`, {
      headers: {
        Accept: 'application/vnd.github.v3+json',
        'User-Agent': 'DevConnect-App',
      },
    });

    if (!repoResponse.ok) {
        if (repoResponse.status === 404) {
            return { error: 'Repository not found. Please check the URL.' };
        }
        const errorData = await repoResponse.json();
        console.error('GitHub API Error:', errorData.message);
        return { error: `Failed to fetch repository data. Status: ${repoResponse.status}` };
    }
    
    const repoData = await repoResponse.json();
    const parsedRepoData = GithubRepoSchema.safeParse(repoData);

    if (!parsedRepoData.success) {
      console.error('Zod Parsing Error (Repo):', parsedRepoData.error);
      return { error: 'Failed to parse repository data.' };
    }
    
    const { id, name, owner: repoOwner, topics, language, description: repoDescription } = parsedRepoData.data;

    // Fetch README content
    let readmeContent = '';
    const readmeResponse = await fetch(`https://api.github.com/repos/${owner}/${repo}/readme`, {
        headers: {
            Accept: 'application/vnd.github.v3+json',
            'User-Agent': 'DevConnect-App',
        },
    });

    if (readmeResponse.ok) {
        const readmeData = await readmeResponse.json();
        const parsedReadme = ReadmeSchema.safeParse(readmeData);
        if (parsedReadme.success) {
            readmeContent = Buffer.from(parsedReadme.data.content, 'base64').toString('utf-8');
        }
    }

    if (!readmeContent && repoDescription) {
        readmeContent = repoDescription;
    } else if (!readmeContent && !repoDescription) {
        readmeContent = 'No README or description found for this project.';
    }

    // Use AI to infer skills and get a summarized description
    const aiDetails = await inferProjectDetails({
      readmeContent: readmeContent,
      topics: topics,
      language: language,
    });

    const project: Project = {
      id: `proj_gh_${id}`,
      title: name,
      description: aiDetails.description,
      skills: aiDetails.skills.length > 0 ? aiDetails.skills : ['no-skills-inferred'],
      author: repoOwner.login,
      avatar: repoOwner.avatar_url,
    };

    return project;

  } catch (error) {
    console.error(error);
    if (error instanceof Error && error.message.includes('BLOCKED')) {
        return { error: 'Could not analyze project due to content policy.' };
    }
    return { error: 'An unexpected error occurred while fetching and analyzing the project.' };
  }
}
