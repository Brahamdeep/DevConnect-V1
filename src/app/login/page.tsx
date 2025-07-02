
// src/app/login/page.tsx
'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { signInWithPopup, type AuthProvider as FirebaseAuthProvider } from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { auth, db, googleProvider, githubProvider, isFirebaseEnabled } from '@/lib/firebase';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { DevConnectLogo } from '@/components/icons';
import { Loader2 } from 'lucide-react';
import { useAuth } from '@/hooks/use-auth';

const GoogleIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" {...props}>
      <path d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-5.173 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12.027s5.56 12.027 12.173 12.027c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.133Z"/>
    </svg>
);

const GithubIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" {...props}>
        <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22v3.29c0 .319.19.694.824.577C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
    </svg>
);

export default function LoginPage() {
  const [isLoading, setIsLoading] = useState<null | 'google' | 'github'>(null);
  const router = useRouter();
  const { toast } = useToast();
  const { user, isLoading: isAuthLoading } = useAuth();

  useEffect(() => {
    if (user) {
      router.push('/');
    }
  }, [user, router]);

  const handleSocialLogin = async (provider: FirebaseAuthProvider | null, providerName: 'google' | 'github') => {
    if (!isFirebaseEnabled || !auth || !db || !provider) {
      toast({ title: 'Login Failed', description: 'Firebase is not configured correctly.', variant: 'destructive' });
      return;
    }
    setIsLoading(providerName);
    try {
      const result = await signInWithPopup(auth, provider);
      const user = result.user;

      const userDocRef = doc(db, 'users', user.uid);
      const userDocSnap = await getDoc(userDocRef);

      if (!userDocSnap.exists()) {
        await setDoc(userDocRef, {
          uid: user.uid,
          displayName: user.displayName,
          email: user.email,
          bio: `Hi, I'm ${user.displayName || 'a new user'}. I'm new here!`,
          skills: [],
          savedEvents: [],
          savedResources: [],
        });
      }

      toast({ title: 'Login Successful', description: 'Welcome back!' });
      router.push('/');
    } catch (error: any) {
      console.error(error);
      toast({
        title: 'Login Failed',
        description: error.code === 'auth/popup-closed-by-user' 
            ? 'Login was cancelled.' 
            : 'An unexpected error occurred. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(null);
    }
  };
  
  if (isAuthLoading || user) {
    return (
        <div className="flex items-center justify-center min-h-screen">
            <Loader2 className="size-12 animate-spin text-primary" />
        </div>
    );
  }

  return (
    <div className="flex items-center justify-center min-h-full">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <Link href="/" className="mx-auto mb-4">
            <DevConnectLogo className="size-12 text-primary" />
          </Link>
          <CardTitle className="text-2xl font-headline">Welcome to DevConnect</CardTitle>
          <CardDescription>
            Sign in with your favorite provider to continue.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Button
            variant="outline"
            className="w-full"
            onClick={() => handleSocialLogin(googleProvider, 'google')}
            disabled={!isFirebaseEnabled || !!isLoading}
          >
            {isLoading === 'google' ? (
              <Loader2 className="animate-spin" />
            ) : (
                <>
                    <GoogleIcon className="mr-2 size-4" />
                    Sign in with Google
                </>
            )}
          </Button>
          <Button
            variant="outline"
            className="w-full"
            onClick={() => handleSocialLogin(githubProvider, 'github')}
            disabled={!isFirebaseEnabled || !!isLoading}
          >
            {isLoading === 'github' ? (
              <Loader2 className="animate-spin" />
            ) : (
                <>
                    <GithubIcon className="mr-2 size-4 fill-current" />
                    Sign in with GitHub
                </>
            )}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
