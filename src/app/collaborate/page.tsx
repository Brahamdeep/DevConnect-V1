'use client';

import { useState } from 'react';
import { Users, Code, Plus, Loader2 } from 'lucide-react';

import { projects as initialProjects, type Project } from '@/lib/data';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { fetchProjectFromGithub } from './actions';
import { useToast } from '@/hooks/use-toast';

export default function CollaboratePage() {
  const [projects, setProjects] = useState<Project[]>(initialProjects);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [githubUrl, setGithubUrl] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();

  const handleAddProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!githubUrl.trim()) return;

    setIsLoading(true);
    setError(null);

    const result = await fetchProjectFromGithub(githubUrl);

    if ('error' in result) {
      setError(result.error);
    } else {
      if (projects.some((p) => p.id === result.id)) {
        toast({
          title: 'Project Already Exists',
          description: `"${result.title}" is already on the board.`,
          variant: 'destructive',
        });
      } else {
        setProjects((prev) => [result, ...prev]);
        toast({
          title: 'Project Added!',
          description: `"${result.title}" has been added to the board.`,
        });
      }
      setGithubUrl('');
      setDialogOpen(false);
    }

    setIsLoading(false);
  };

  return (
    <div className="container mx-auto">
      <header className="mb-8 flex flex-wrap gap-4 justify-between items-center">
        <div>
          <h1 className="text-4xl font-bold font-headline text-primary tracking-tight">
            Collaboration Board
          </h1>
          <p className="mt-2 text-lg text-muted-foreground">
            Find your next project or the perfect teammate.
          </p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 size-4" />
              Add Project
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Add Project from GitHub</DialogTitle>
              <DialogDescription>
                Enter a public repository URL. We'll fetch the details for you.
              </DialogDescription>
            </DialogHeader>
            <form
              onSubmit={handleAddProject}
            >
              <div className="grid gap-4 py-4">
                <Input
                  id="github-url"
                  placeholder="https://github.com/owner/repo"
                  value={githubUrl}
                  onChange={(e) => setGithubUrl(e.target.value)}
                  disabled={isLoading}
                />
                {error && <p className="text-sm text-destructive">{error}</p>}
              </div>
              <DialogFooter>
                 <Button type="submit" disabled={isLoading || !githubUrl.trim()}>
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 size-4 animate-spin" />
                      Fetching...
                    </>
                  ) : (
                    'Add Project'
                  )}
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </header>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project) => (
          <Card key={project.id} className="flex flex-col">
            <CardHeader>
              <CardTitle className="font-headline text-xl">
                {project.title}
              </CardTitle>
              <CardDescription>{project.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow">
              <h4 className="font-semibold mb-2 text-sm flex items-center gap-2">
                <Code className="size-4 text-primary" />
                Required Skills
              </h4>
              <div className="flex flex-wrap gap-2">
                {project.skills.map((skill) => (
                  <Badge key={skill} variant="secondary">
                    {skill}
                  </Badge>
                ))}
              </div>
            </CardContent>
            <CardFooter className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                <Avatar className="h-8 w-8">
                  <AvatarImage src={project.avatar} alt={project.author} />
                  <AvatarFallback>{project.author.charAt(0)}</AvatarFallback>
                </Avatar>
                <span className="text-sm font-medium">{project.author}</span>
              </div>
              <Button>
                <Users className="mr-2 size-4" /> Join Project
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
