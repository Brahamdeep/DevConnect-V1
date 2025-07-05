import type { Timestamp } from "firebase/firestore";

export type Project = {
  id: string;
  title: string;
  description: string;
  skills: string[];
  author: string;
  avatar: string;
  repoFullName: string;
  gh_id: number;
  createdAt: Timestamp;
};

export const events = [
  {
    id: 'evt_1',
    title: 'Intro to Web Development Workshop',
    date: '2024-10-15',
    description: 'Learn the fundamentals of HTML, CSS, and JavaScript. No prior experience needed!',
    category: 'Workshop',
    tags: ['Web Dev', 'Beginner', 'JavaScript'],
  },
  {
    id: 'evt_2',
    title: 'Campus Hackathon 2024',
    date: '2024-11-01',
    description: 'Join us for a 24-hour hackathon. Build something amazing and win prizes!',
    category: 'Hackathon',
    tags: ['Competition', 'All Levels', 'Innovation'],
  },
  {
    id: 'evt_3',
    title: 'Tech Talk: The Future of AI',
    date: '2024-10-22',
    description: 'A talk by industry expert Dr. Evelyn Reed on the latest advancements in AI.',
    category: 'Speaker Session',
    tags: ['AI', 'Machine Learning', 'Tech Talk'],
  },
  {
    id: 'evt_4',
    title: 'Flutter App Development Bootcamp',
    date: '2024-11-10',
    description: 'A week-long intensive bootcamp to build and deploy your first Flutter app.',
    category: 'Bootcamp',
    tags: ['Mobile Dev', 'Flutter', 'Intermediate'],
  },
];
