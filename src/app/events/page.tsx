
'use client';
import { useState, useEffect } from 'react';
import { Bookmark, Calendar } from 'lucide-react';
import { doc, getDoc, updateDoc, arrayUnion, arrayRemove } from 'firebase/firestore';

import { events } from '@/lib/data';
import { cn } from '@/lib/utils';
import { useAuth } from '@/hooks/use-auth';
import { db } from '@/lib/firebase';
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
import { useToast } from '@/hooks/use-toast';

export default function EventsPage() {
  const { user, isFirebaseEnabled } = useAuth();
  const [savedEvents, setSavedEvents] = useState<Set<string>>(new Set());
  const { toast } = useToast();

  useEffect(() => {
    async function fetchSavedEvents() {
      if (user && isFirebaseEnabled && db) {
        const userDocRef = doc(db, 'users', user.uid);
        const userDoc = await getDoc(userDocRef);
        if (userDoc.exists() && userDoc.data().savedEvents) {
          setSavedEvents(new Set(userDoc.data().savedEvents));
        }
      }
    }
    fetchSavedEvents();
  }, [user, isFirebaseEnabled]);

  const toggleSave = async (eventId: string, eventTitle: string) => {
    if (!user) {
      toast({
        title: 'Authentication Required',
        description: 'Please log in to save events.',
        variant: 'destructive',
      });
      return;
    }

    if (!isFirebaseEnabled || !db) {
        toast({ title: 'Error', description: 'Database not configured.', variant: 'destructive' });
        return;
    }

    const userDocRef = doc(db, 'users', user.uid);
    const isSaved = savedEvents.has(eventId);

    try {
      if (isSaved) {
        await updateDoc(userDocRef, { savedEvents: arrayRemove(eventId) });
        setSavedEvents((prev) => {
          const newSet = new Set(prev);
          newSet.delete(eventId);
          return newSet;
        });
        toast({
          title: 'Event Unsaved',
          description: `"${eventTitle}" has been removed from your saved events.`,
        });
      } else {
        await updateDoc(userDocRef, { savedEvents: arrayUnion(eventId) });
        setSavedEvents((prev) => new Set(prev).add(eventId));
        toast({
          title: 'Event Saved!',
          description: `"${eventTitle}" has been added to your saved events.`,
        });
      }
    } catch (error) {
        console.error("Error updating saved events: ", error);
        toast({ title: 'Error', description: 'Could not update your saved events.', variant: 'destructive' });
    }
  };

  return (
    <div className="container mx-auto">
      <header className="mb-8">
        <h1 className="text-4xl font-bold font-headline text-primary tracking-tight">
          Event Feed
        </h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Discover upcoming workshops, hackathons, and tech talks.
        </p>
      </header>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {events.map((event) => (
          <Card key={event.id} className="flex flex-col">
            <CardHeader>
              <div className="flex justify-between items-start">
                <Badge variant="secondary" className="mb-2">{event.category}</Badge>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => toggleSave(event.id, event.title)}
                  aria-label={savedEvents.has(event.id) ? 'Unsave event' : 'Save event'}
                  disabled={!user || !isFirebaseEnabled}
                >
                  <Bookmark
                    className={cn(
                      'size-5 transition-colors',
                      user && isFirebaseEnabled && savedEvents.has(event.id)
                        ? 'fill-accent text-accent'
                        : 'text-muted-foreground'
                    )}
                  />
                </Button>
              </div>
              <CardTitle className="font-headline text-xl">{event.title}</CardTitle>
              <CardDescription className="flex items-center gap-2 text-sm">
                <Calendar className="size-4" />
                {new Date(event.date).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </CardDescription>
            </CardHeader>
            <CardContent className="flex-grow">
              <p className="text-sm text-muted-foreground">{event.description}</p>
            </CardContent>
            <CardFooter>
              <div className="flex flex-wrap gap-2">
                {event.tags.map((tag) => (
                  <Badge key={tag} variant="outline">
                     {tag}
                  </Badge>
                ))}
              </div>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
