'use client';

import { useState } from 'react';
import { Lightbulb, Send, Loader2 } from 'lucide-react';

import { askGemini, type AskGeminiOutput } from '@/ai/flows/ask-gemini';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { DevConnectLogo } from '@/components/icons';

export default function AskPage() {
  const [query, setQuery] = useState('');
  const [result, setResult] = useState<AskGeminiOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setIsLoading(true);
    setResult(null);
    setError(null);

    try {
      const res = await askGemini({ query });
      setResult(res);
    } catch (err) {
      setError('Sorry, something went wrong. Please try again.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="container mx-auto max-w-3xl">
      <header className="mb-8 text-center">
        <h1 className="text-4xl font-bold font-headline text-primary tracking-tight">
          Ask Gemini
        </h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Have a development question? Get an instant answer from Gemini.
        </p>
      </header>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <Textarea
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="e.g., How do I start with Android development?"
          className="min-h-[120px] text-base p-4"
          disabled={isLoading}
        />
        <Button type="submit" disabled={isLoading || !query.trim()} size="lg">
          {isLoading ? (
            <>
              <Loader2 className="mr-2 size-5 animate-spin" />
              Thinking...
            </>
          ) : (
            <>
              <Send className="mr-2 size-5" />
              Ask Question
            </>
          )}
        </Button>
      </form>

      {error && <p className="text-destructive mt-4 text-center">{error}</p>}

      {result && (
        <Card className="mt-8 animate-fade-in">
          <CardContent className="p-6">
            <div className="flex items-center gap-3 mb-4">
              <DevConnectLogo className="size-7 text-primary" />
              <h3 className="text-lg font-semibold font-headline">Gemini's Answer</h3>
            </div>
            <div className="prose prose-sm max-w-none text-foreground">
              {result.answer.split('\n').map((line, index) => (
                <p key={index}>{line}</p>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
      
      {!result && !isLoading && (
        <Card className="mt-8 border-dashed">
            <CardContent className="p-10 text-center text-muted-foreground">
                <Lightbulb className="mx-auto size-12 mb-4 text-primary/50" />
                <p>Your answer will appear here.</p>
            </CardContent>
        </Card>
      )}
    </div>
  );
}
