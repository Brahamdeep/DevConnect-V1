'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { doc, getDoc } from 'firebase/firestore';

import { useAuth } from '@/hooks/use-auth';
import { db } from '@/lib/firebase';
import { events } from '@/lib/data';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { AtSign, Bookmark, Calendar, Edit, Users, Loader2, AlertTriangle } from 'lucide-react';
import { GithubIcon } from '@/components/icons';

type UserProfile = {
  displayName: string;
  email: string;
  bio: string;
  skills: string[];
  savedEvents: string[];
  savedResources: string[];
  githubUsername?: string;
};

export default function ProfilePage() {
  const { user, isLoading: isAuthLoading, isFirebaseEnabled } = useAuth();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchProfile() {
      if (user && isFirebaseEnabled && db) {
        const docRef = doc(db, 'users', user.uid);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setProfile(docSnap.data() as UserProfile);
        } else {
          console.log("No such document!");
        }
        setIsLoading(false);
      } else {
          setIsLoading(false);
      }
    }
    if (user) {
      fetchProfile();
    }
  }, [user, isFirebaseEnabled]);

  if (isAuthLoading || isLoading) {
    return (
        <div className="container mx-auto max-w-5xl flex items-center justify-center min-h-[60vh]">
            <Loader2 className="size-12 animate-spin text-primary" />
        </div>
    );
  }

  if (!isFirebaseEnabled) {
    return (
        <div className="container mx-auto max-w-5xl">
            <Alert variant="destructive">
                <AlertTriangle className="h-4 w-4" />
                <AlertTitle>Feature Disabled</AlertTitle>
                <AlertDescription>
                    Firebase is not configured. Please add your credentials to the <code>.env</code> file to use user profiles.
                </AlertDescription>
            </Alert>
        </div>
    )
  }

  if (!user || !profile) {
    return (
        <div className="container mx-auto max-w-5xl flex items-center justify-center min-h-[60vh]">
            <p>Could not load profile.</p>
        </div>
    );
  }

  const userSavedEvents = events.filter(event => profile.savedEvents.includes(event.id));

  return (
    <div className="container mx-auto max-w-5xl">
      <Card className="mb-8">
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row items-start gap-6">
            <Avatar className="h-28 w-28 border-4 border-primary/20">
              <AvatarImage src={user.photoURL || ''} alt={profile.displayName} />
              <AvatarFallback className="text-4xl">
                {profile.displayName.charAt(0)}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <div className="flex justify-between items-start">
                  <div>
                    <h1 className="text-3xl font-bold font-headline">{profile.displayName}</h1>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-muted-foreground mt-1">
                        <div className="flex items-center gap-2">
                            <AtSign className="size-4" />
                            <a href={`mailto:${profile.email}`} className="hover:underline">{profile.email}</a>
                        </div>
                        {profile.githubUsername && (
                            <div className="flex items-center gap-2">
                                <GithubIcon className="size-4 fill-current" />
                                <a href={`https://github.com/${profile.githubUsername}`} target="_blank" rel="noopener noreferrer" className="hover:underline">{profile.githubUsername}</a>
                            </div>
                        )}
                    </div>
                  </div>
                  <Button variant="outline">
                    <Edit className="mr-2 size-4" /> Edit Profile
                  </Button>
              </div>
              <p className="mt-4 text-foreground/80">{profile.bio}</p>
              <div className="mt-4">
                <h3 className="font-semibold mb-2">Skills</h3>
                <div className="flex flex-wrap gap-2">
                  {profile.skills.length > 0 ? profile.skills.map((skill) => (
                    <Badge key={skill} variant="default" className="text-sm">
                      {skill}
                    </Badge>
                  )) : <p className="text-sm text-muted-foreground">No skills added yet.</p>}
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
            {userSavedEvents.length > 0 ? (
                <ul className="space-y-4">
                {userSavedEvents.map((event) => (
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
            ) : (
                <p className="text-sm text-muted-foreground">No saved events yet. Browse the <Link href="/events" className="underline">event feed</Link> to find some!</p>
            )}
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
            {profile.savedResources.length > 0 ? (
                 <ul className="space-y-4">
                    {profile.savedResources.map((resource) => (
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
            ) : (
                <p className="text-sm text-muted-foreground">No saved resources yet. Discover some in the <Link href="/resources" className="underline">resources</Link> page.</p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
