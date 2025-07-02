import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { events, projects } from '@/lib/data';
import { AtSign, Bookmark, Calendar, Edit, Users } from 'lucide-react';
import Link from 'next/link';

const user = {
  name: 'Alex Doe',
  email: 'alex.doe@university.edu',
  avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026704d',
  bio: 'Computer Science student passionate about open source, AI, and building cool things. Looking to collaborate on exciting projects.',
  skills: ['React', 'Next.js', 'Python', 'Firebase', 'Machine Learning', 'UI/UX'],
};

const savedEvents = [events[1], events[2]];
const savedResources = [
  'freeCodeCamp',
  'The Odin Project',
  'Coursera: Machine Learning by Andrew Ng',
];

export default function ProfilePage() {
  return (
    <div className="container mx-auto max-w-5xl">
      <Card className="mb-8">
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row items-start gap-6">
            <Avatar className="h-28 w-28 border-4 border-primary/20">
              <AvatarImage src={user.avatar} alt={user.name} />
              <AvatarFallback className="text-4xl">
                {user.name.charAt(0)}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <div className="flex justify-between items-start">
                  <div>
                    <h1 className="text-3xl font-bold font-headline">{user.name}</h1>
                    <div className="flex items-center gap-2 text-muted-foreground mt-1">
                        <AtSign className="size-4" />
                        <a href={`mailto:${user.email}`} className="hover:underline">{user.email}</a>
                    </div>
                  </div>
                  <Button variant="outline">
                    <Edit className="mr-2 size-4" /> Edit Profile
                  </Button>
              </div>
              <p className="mt-4 text-foreground/80">{user.bio}</p>
              <div className="mt-4">
                <h3 className="font-semibold mb-2">Skills</h3>
                <div className="flex flex-wrap gap-2">
                  {user.skills.map((skill) => (
                    <Badge key={skill} variant="default" className="text-sm">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 font-headline">
              <Bookmark className="size-6 text-primary" />
              Saved Events
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-4">
              {savedEvents.map((event) => (
                <li key={event.id} className="flex items-center gap-4">
                  <div className="bg-primary/10 p-2 rounded-md">
                     <Calendar className="size-5 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold">{event.title}</h4>
                    <p className="text-sm text-muted-foreground">{event.date}</p>
                  </div>
                  <Button variant="ghost" size="sm" asChild>
                    <Link href="/events">View</Link>
                  </Button>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 font-headline">
              <Bookmark className="size-6 text-primary" />
              Saved Resources
            </CardTitle>
          </CardHeader>
          <CardContent>
             <ul className="space-y-4">
              {savedResources.map((resource) => (
                <li key={resource} className="flex items-center gap-4">
                    <div className="bg-primary/10 p-2 rounded-md">
                        <Users className="size-5 text-primary" />
                    </div>
                  <div className="flex-1">
                    <h4 className="font-semibold">{resource}</h4>
                  </div>
                  <Button variant="ghost" size="sm" asChild>
                    <Link href="/resources">Find</Link>
                  </Button>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
