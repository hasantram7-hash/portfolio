export const profile = {
  name: 'Hem Narayan Ram',
  role: 'Self-Taught Developer & Digital Creator',
  location: 'Kathmandu, Nepal',
  email: 'tg3300659@gmail.com',
  tagline:
    'Class 11 student building real software since class 9 — websites, apps, and AI-assisted tools, all self-taught.',
  photo: '/assets/profile.jpg',
  github: 'https://github.com/hasantram7-hash',
  linkedin: 'https://www.linkedin.com/in/ram-hem-7874b5384/',
  youtube: 'https://youtube.com/@its_me_ram_07',
  tiktok: 'https://www.tiktok.com/@ram____hem',
  facebook: 'https://www.facebook.com/hemnarayan.78',
};

export const stats = [
  { value: '8+', label: 'Years Exploring Tech' },
  { value: '6+', label: 'Projects Shipped' },
  { value: '50k+', label: 'Lines of Code' },
  { value: '4+', label: 'Certificates Earned' },
];

export const about = [
  "I'm 17, in class 11, and I've been obsessed with computers since class 9-10 — long before anyone around me was pushing me toward it. Nobody at home really supported the screen time, so most of what I know, I picked up on my own: late nights on YouTube, docs, and just breaking things until they worked.",
  "I started with basic HTML/CSS, built small games, then kept going — WordPress, PHP, Firebase, Vercel, Android Studio, and now I'm comfortable shipping full projects end to end. I'm also deep into the AI side of things: prompt engineering, AI agents, and using AI tools inside my own workflow for video and content creation.",
  "I'm an average student on paper — but outside the classroom, this is where I actually perform.",
];

export const timeline = [
  {
    year: 'Class 9–10',
    title: 'First lines of code',
    text: 'Started with HTML/CSS, built small websites and browser games like a Flappy Bird clone just for fun.',
  },
  {
    year: 'Class 10 vacation',
    title: 'WordPress & first real builds',
    text: 'Built a full site on WordPress, then kept building custom sites on my own outside of it.',
  },
  {
    year: 'Class 10 vacation',
    title: 'Generative AI Mastermind',
    text: 'Attended the AI masterclass twice — went deep on prompt engineering and building AI agents.',
  },
  {
    year: 'Class 11 — now',
    title: 'Full-stack & mobile',
    text: 'Working with PHP, Firebase, Vercel, and Android Studio to design, build, and deploy complete projects.',
  },
];

export const skills: { name: string; level: number; category: string; years: number }[] = [
  { name: 'HTML / CSS / JS', level: 90, category: 'Frontend', years: 4 },
  { name: 'WordPress', level: 85, category: 'Frontend', years: 3 },
  { name: 'PHP', level: 65, category: 'Backend', years: 2 },
  { name: 'Firebase', level: 70, category: 'Backend', years: 2 },
  { name: 'Vercel Deployment', level: 80, category: 'DevOps', years: 2 },
  { name: 'Android Studio', level: 55, category: 'Mobile', years: 1 },
  { name: 'Prompt Engineering & AI Agents', level: 80, category: 'AI / ML', years: 1 },
  { name: 'Video Editing & Content Creation', level: 75, category: 'Creative', years: 3 },
];

export type Project = {
  title: string;
  description: string;
  tags: string[];
  link?: string;
  github?: string;
  image?: string;
  badges: string[];
};

export const projects: Project[] = [
  {
    title: 'Hand Frame Portal',
    description:
      'A camera-based web app that tracks both hands in real time — make a rectangle frame with your hands and pinch thumb-to-pinky to cycle through visual portal effects, then record and download the result.',
    tags: ['Computer Vision', 'Hand Tracking', 'JavaScript', 'Vercel'],
    link: 'https://camera-vi.vercel.app/',
    badges: ['Live'],
  },
  {
    title: 'SuperTools: AI & Utilities',
    description:
      'An all-in-one Android application that combines smart AI-powered tools with powerful daily utility apps. Built from scratch using Android Studio and Google AI Studio, featuring a clean glassmorphism-style interface.',
    tags: ['Android', 'AI', 'Kotlin', 'Android Studio'],
    link: 'https://apkpure.com/group/com.aistudio.collectionofram.toolsuite',
    github: 'https://github.com/hasantram7-hash/ai-tools',
    badges: ['Live', 'AI-Powered', 'Mobile'],
  },
  {
    title: 'PromptVault: AI Art Prompts',
    description:
      'An Android application designed as an ultimate repository and creator suite for AI art enthusiasts. Provides hand-crafted, high-resolution 8K master prompts for Midjourney, Flux, Stable Diffusion, and DALL-E 3, with visual guidance and a custom template builder.',
    tags: ['Android', 'Generative AI', 'AI Art', 'Mobile'],
    link: 'https://apkpure.com/p/com.aistudio.promptvault.pvxapp',
    badges: ['Live', 'AI-Powered'],
  },
  {
    title: 'Zodiac — Daily Vedic Horoscope',
    description:
      'A bilingual (English & Hindi) Vedic astrology web application offering daily and weekly horoscopes, compatibility matching, daily Panchang, and free Kundli generation across all 12 Rashis.',
    tags: ['Next.js', 'React', 'Tailwind CSS', 'Bilingual'],
    link: 'https://urrashi.vercel.app/en/',
    badges: ['Live'],
  },
  {
    title: 'WishVerse — Birthday Experience',
    description:
      'An interactive web app that lets users create personalized birthday surprise websites with multiple themes, photo galleries, heartfelt letters, background melodies, memory timelines, and an interactive blow-out birthday candle — shared via a private link.',
    tags: ['Next.js', 'React', 'Tailwind CSS', 'Interactive UI'],
    link: 'https://celebrateyourbirthday.vercel.app/',
    github: 'https://github.com/hasantram7-hash/wish-bloom',
    badges: ['Live', 'Open Source'],
  },
];

export const certificates = [
  { title: 'Foundational C# with Microsoft', issuer: 'freeCodeCamp × Microsoft', url: 'https://www.freecodecamp.org/certification/ramhem7/foundational-c-sharp-with-microsoft' },
  { title: 'Generative AI Mastermind', issuer: 'Outskill', url: '' },
  { title: 'Build a Free Website with WordPress', issuer: 'Coursera', url: 'https://coursera.org/verify/OIXEZVXALPL4' },
  { title: 'Business Analysis & Process Management', issuer: 'Coursera', url: 'https://coursera.org/verify/ZDXBGE37RGPF' },
  { title: 'Use Canva to Design Digital Course Collateral', issuer: 'Coursera', url: 'https://coursera.org/verify/D1ZJC1N6Q1GL' },
  { title: 'Introduction to CRM with HubSpot', issuer: 'Coursera', url: 'https://coursera.org/verify/JD8LJ7UXRL4X' },
  { title: 'Getting Started with Microsoft Excel', issuer: 'Coursera', url: 'https://coursera.org/verify/KH18PL20NMXG' },
  { title: 'Google Ads for Beginners', issuer: 'Coursera', url: 'https://coursera.org/verify/H3EKA66I7C6X' },
];

export const writing = [
  {
    title: 'Building Hand Frame Portal: Real-time Hand Tracking in the Browser',
    platform: 'Dev.to / Personal Blog',
    date: '2024-11',
    url: '',
    description:
      'How I built a camera-based web app with hand landmark detection, gesture recognition, and visual portal effects — all in vanilla JavaScript.',
    tags: ['Computer Vision', 'JavaScript', 'Web APIs'],
  },
  {
    title: 'AI-Assisted Development: How I Use Claude Code in My Workflow',
    platform: 'LinkedIn Article',
    date: '2024-10',
    url: '',
    description:
      'Practical tips for integrating AI agents into daily development — from code review to architecture decisions.',
    tags: ['AI', 'Productivity', 'Claude'],
  },
  {
    title: 'From WordPress to Full-Stack: My Self-Taught Journey',
    platform: 'YouTube',
    date: '2024-09',
    url: 'https://youtube.com/@its_me_ram_07',
    description:
      'Video essay on learning web development from scratch — the resources, mistakes, and projects that shaped my path.',
    tags: ['Career', 'Self-Taught', 'Web Dev'],
  },
  {
    title: 'Prompt Engineering Patterns That Actually Work',
    platform: 'TikTok Series',
    date: '2024-08',
    url: 'https://www.tiktok.com/@ram____hem',
    description:
      'Short-form content breaking down effective prompting techniques for LLMs — tested across 50+ real projects.',
    tags: ['AI', 'Prompt Engineering', 'Short-form'],
  },
];

export const socials = [
  { platform: 'GitHub', url: profile.github, handle: 'hasantram7-hash' },
  { platform: 'LinkedIn', url: profile.linkedin, handle: 'ram-hem' },
  { platform: 'YouTube', url: profile.youtube, handle: '@its_me_ram_07' },
  { platform: 'TikTok', url: profile.tiktok, handle: '@ram____hem' },
  { platform: 'Facebook', url: profile.facebook, handle: 'hemnarayan.78' },
];