import Link from "next/link";
import { ArrowRight, Calendar, Code, Lightbulb, Users } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const features = [
  {
    title: "Event Feed",
    description: "Discover workshops, hackathons, and speaker sessions.",
    href: "/events",
    icon: <Calendar className="size-8 text-primary" />,
    cta: "Explore Events",
  },
  {
    title: "Collaboration Board",
    description: "Find teammates and join exciting new projects.",
    href: "/collaborate",
    icon: <Users className="size-8 text-primary" />,
    cta: "Find Collaborators",
  },
  {
    title: "Ask Gemini",
    description: "Get instant answers to your development questions.",
    href: "/ask",
    icon: <Lightbulb className="size-8 text-primary" />,
    cta: "Ask a Question",
  },
  {
    title: "Resource Navigation",
    description: "AI-powered resource suggestions tailored to your interests.",
    href: "/resources",
    icon: <Code className="size-8 text-primary" />,
    cta: "Discover Resources",
  },
];

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-full p-4 md:p-8">
      <div className="text-center max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-6xl font-bold font-headline text-primary tracking-tighter animate-fade-in [animation-delay:200ms]">
          Welcome to DevConnect
        </h1>
        <p className="mt-4 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto animate-fade-in [animation-delay:400ms]">
          Your central platform to connect with tech-interested students,
          discover events, collaborate on projects, and grow your skills.
        </p>
        <div className="mt-8 flex justify-center gap-4 animate-fade-in [animation-delay:600ms]">
          <Button asChild size="lg">
            <Link href="/events">
              Get Started <ArrowRight className="ml-2 size-5" />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="/collaborate">Find Projects</Link>
          </Button>
        </div>
      </div>

      <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 w-full max-w-6xl">
        {features.map((feature, i) => (
          <Card
            key={feature.title}
            className="group transform transition-all duration-300 ease-in-out hover:-translate-y-2 hover:shadow-xl animate-fade-in"
            style={{ animationDelay: `${800 + i * 150}ms` }}
          >
            <CardHeader className="flex flex-row items-center gap-4">
              <div className="bg-primary/10 p-3 rounded-lg">{feature.icon}</div>
              <div>
                <CardTitle className="font-headline text-2xl">
                  {feature.title}
                </CardTitle>
                <CardDescription>{feature.description}</CardDescription>
              </div>
            </CardHeader>
            <CardContent>
              <Button asChild variant="outline" className="w-full">
                <Link href={feature.href}>
                  {feature.cta}
                  <ArrowRight className="ml-2 size-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
