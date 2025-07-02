export type Project = {
  id: string;
  title: string;
  description: string;
  skills: string[];
  author: string;
  avatar: string;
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

export const projects: Project[] = [
  {
    id: 'proj_1',
    title: 'Campus Eats - Food Discovery App',
    description: 'An app to help students find the best food deals on and around campus. Looking for a UI/UX designer and a backend developer.',
    skills: ['React Native', 'Firebase', 'UI/UX Design'],
    author: 'Alice Johnson',
    avatar: 'https://i.pravatar.cc/150?u=alice'
  },
  {
    id: 'proj_2',
    title: 'AI Study Buddy',
    description: 'A project to create an AI-powered chatbot that helps students with their coursework. We need Python developers familiar with NLP.',
    skills: ['Python', 'TensorFlow', 'NLP'],
    author: 'Bob Williams',
    avatar: 'https://i.pravatar.cc/150?u=bob'
  },
  {
    id: 'proj_3',
    title: 'Open Source College Website',
    description: 'Let\'s rebuild the official college website to be faster, more modern, and open source. Web developers of all levels are welcome.',
    skills: ['Next.js', 'Tailwind CSS', 'Vercel'],
    author: 'Charlie Brown',
    avatar: 'https://i.pravatar.cc/150?u=charlie'
  },
  {
    id: 'proj_4',
    title: '3D Campus Tour in WebGL',
    description: 'Create an interactive 3D tour of our campus using Three.js and WebGL. Seeking developers with a passion for graphics programming.',
    skills: ['Three.js', 'WebGL', 'Blender'],
    author: 'Diana Prince',
    avatar: 'https://i.pravatar.cc/150?u=diana'
  },
];
