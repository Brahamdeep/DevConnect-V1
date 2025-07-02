import { Users, Code } from 'lucide-react';

import { projects } from '@/lib/data';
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
import Link from 'next/link';

export default function CollaboratePage() {
  return (
    <div className="container mx-auto">
      <header className="mb-8">
        <h1 className="text-4xl font-bold font-headline text-primary tracking-tight">
          Collaboration Board
        </h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Find your next project or the perfect teammate.
        </p>
      </header>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project) => (
          <Card key={project.id} className="flex flex-col">
            <CardHeader>
              <CardTitle className="font-headline text-xl">{project.title}</CardTitle>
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
