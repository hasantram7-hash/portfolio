'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

const iconPaths: Record<string, string> = {
  github:
    'M12 .5C5.73.5.5 5.73.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.54-3.88-1.54-.53-1.34-1.3-1.7-1.3-1.7-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.12 3.05.74.81 1.18 1.84 1.18 3.1 0 4.43-2.69 5.41-5.25 5.69.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.73 18.27.5 12 .5Z',
};

function Icon({ name }: { name: string }) {
  const d = iconPaths[name];
  if (!d) return null;
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 shrink-0" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

export default function AdminDashboard() {
  const [auth, setAuth] = useState(() => {
  if (typeof window !== 'undefined') return localStorage.getItem('admin_auth');
  return null;
});

  // ==================== Profile state ====================
  const [profile, setProfile] = useState({
    name: 'Hem Narayan Ram',
    role: 'Self-Taught Developer & Digital Creator',
    location: 'Kathmandu, Nepal',
    email: 'tg3300659@gmail.com',
    photo: '/assets/profile.jpg',
    resumeUrl: '',
    tagline: 'Class 11 student building real software since class 9 — websites, apps, and AI-assisted tools, all self-taught.',
    status: 'Currently building: android app and webapp',
  });

  // ==================== About state ====================
  const [about, setAbout] = useState([
    "I'm 17, in class 11, and I've been obsessed with computers since class 9-10 — long before anyone around me was pushing me toward it. Nobody at home really supported the screen time, so most of what I know, I picked up on my own: late nights on YouTube, docs, and just breaking things until they worked.",
    "I started with basic HTML/CSS, built small games, then kept going — WordPress, PHP, Firebase, Vercel, Android Studio, and now I'm comfortable shipping full projects end to end. I'm also deep into the AI side of things: prompt engineering, AI agents, and using AI tools inside my own workflow for video and content creation.",
    "I'm an average student on paper — but outside the classroom, this is where I actually perform.",
  ]);

  // ==================== Stats state ====================
  const [stats, setStats] = useState([
    { value: '8+', label: 'Years Exploring Tech' },
    { value: '6+', label: 'Projects Shipped' },
    { value: '50k+', label: 'Lines of Code' },
    { value: '4+', label: 'Certificates Earned' },
  ]);

  // ==================== Timeline state ====================
  const [timeline, setTimeline] = useState([
    { year: 'Class 9–10', title: 'First lines of code', text: 'Started with HTML/CSS, built small websites and browser games like a Flappy Bird clone just for fun.' },
    { year: 'Class 10 vacation', title: 'WordPress & first real builds', text: 'Built a full site on WordPress, then kept building custom sites on my own outside of it.' },
    { year: 'Class 10 vacation', title: 'Generative AI Mastermind (Outskill)', text: 'Attended the AI masterclass twice — went deep on prompt engineering and building AI agents.' },
    { year: 'Class 11 — now', title: 'Full-stack & mobile', text: 'Working with PHP, Firebase, Vercel, and Android Studio to design, build, and deploy complete projects.' },
  ]);

  // ==================== Skills state ====================
  const [skills, setSkills] = useState([
    { name: 'HTML / CSS / JS', level: 90, category: 'Frontend' },
    { name: 'WordPress', level: 85, category: 'Frontend' },
    { name: 'PHP', level: 65, category: 'Backend' },
    { name: 'Firebase', level: 70, category: 'Backend' },
    { name: 'Vercel Deployment', level: 80, category: 'DevOps' },
    { name: 'Android Studio', level: 55, category: 'Mobile' },
    { name: 'Prompt Engineering & AI Agents', level: 80, category: 'AI / ML' },
    { name: 'Video Editing & Content Creation', level: 75, category: 'Creative' },
  ]);

  // ==================== Projects state ====================
  const [projects, setProjects] = useState([
    {
      title: 'Hand Frame Portal',
      description: 'A camera-based web app that tracks both hands in real time — make a rectangle frame with your hands and pinch thumb-to-pinky to cycle through visual portal effects, then record and download the result.',
      tags: 'Computer Vision, Hand Tracking, JavaScript, Vercel',
      link: 'https://camera-vi.vercel.app/',
      github: '',
      problem: 'I wanted a camera experience that made hand tracking feel playful and immediate, without requiring a separate app.',
      solution: 'I combined browser camera access with real-time hand landmark detection, gesture checks, and portal effects that respond to the user\'s hands.',
      techDetails: 'JavaScript, camera APIs, hand tracking, canvas effects, and Vercel deployment.',
      learnings: 'I learned how much interaction quality depends on smoothing noisy landmarks and giving every gesture a clear visual response.',
      gallery: [{ url: 'https://picsum.photos/seed/hand-frame-1/1200/800', caption: 'Hand tracking view' }, { url: 'https://picsum.photos/seed/hand-frame-2/1200/800', caption: 'Portal effect in action' }, { url: 'https://picsum.photos/seed/hand-frame-3/1200/800', caption: 'Recording mode' }],
    },
    {
      title: 'SuperTools: AI & Utilities',
      description: 'An all-in-one Android application that combines smart AI-powered tools with powerful daily utility apps. Built from scratch using Android Studio and Google AI Studio, featuring a clean glassmorphism-style interface.',
      tags: 'Android, AI, Kotlin, Android Studio',
      link: 'https://apkpure.com/group/com.aistudio.collectionofram.toolsuite',
      github: 'https://github.com/hasantram7-hash/ai-tools',
      problem: '',
      solution: '',
      techDetails: '',
      learnings: '',
      gallery: [],
    },
    {
      title: 'PromptVault: AI Art Prompts',
      description: 'An Android application designed as an ultimate repository and creator suite for AI art enthusiasts.',
      tags: 'Android, Generative AI, AI Art, Mobile',
      link: 'https://apkpure.com/p/com.aistudio.promptvault.pvxapp',
      github: '',
      problem: '',
      solution: '',
      techDetails: '',
      learnings: '',
      gallery: [],
    },
    {
      title: 'Zodiac — Daily Vedic Horoscope',
      description: 'A bilingual (English & Hindi) Vedic astrology web application offering daily and weekly horoscopes.',
      tags: 'Next.js, React, Tailwind CSS, Bilingual',
      link: 'https://urrashi.vercel.app/en/',
      github: '',
      problem: '',
      solution: '',
      techDetails: '',
      learnings: '',
      gallery: [],
    },
    {
      title: 'WishVerse — Personalized Birthday Experience',
      description: 'An interactive web app that lets users create personalized birthday surprise websites.',
      tags: 'Next.js, React, Tailwind CSS, Interactive UI',
      link: 'https://celebrateyourbirthday.vercel.app/',
      github: 'https://github.com/hasantram7-hash/wish-bloom',
      problem: '',
      solution: '',
      techDetails: '',
      learnings: '',
      gallery: [],
    },
  ]);

  // ==================== Certificates state ====================
  const [certificates, setCertificates] = useState([
    { title: 'Foundational C# with Microsoft', issuer: 'freeCodeCamp × Microsoft', url: 'https://www.freecodecamp.org/certification/ramhem7/foundational-c-sharp-with-microsoft' },
    { title: 'Generative AI Mastermind', issuer: 'Outskill', url: '' },
    { title: 'Build a Free Website with WordPress', issuer: 'Coursera', url: 'https://coursera.org/verify/OIXEZVXALPL4' },
    { title: 'Business Analysis & Process Management', issuer: 'Coursera', url: 'https://coursera.org/verify/ZDXBGE37RGPF' },
    { title: 'Use Canva to Design Digital Course Collateral', issuer: 'Coursera', url: 'https://coursera.org/verify/D1ZJC1N6Q1GL' },
    { title: 'Introduction to CRM with HubSpot', issuer: 'Coursera', url: 'https://coursera.org/verify/JD8LJ7UXRL4X' },
    { title: 'Getting Started with Microsoft Excel', issuer: 'Coursera', url: 'https://coursera.org/verify/KH18PL20NMXG' },
    { title: 'Google Ads for Beginners', issuer: 'Coursera', url: 'https://coursera.org/verify/H3EKA66I7C6X' },
  ]);

  // ==================== Writing state ====================
  const [writing, setWriting] = useState([
    { title: 'Building Hand Frame Portal: Real-time Hand Tracking in the Browser', platform: 'Dev.to / Personal Blog', date: '2024-11', url: '', description: 'How I built a camera-based web app with hand landmark detection.', tags: 'Computer Vision, JavaScript, Web APIs' },
    { title: 'AI-Assisted Development: How I Use Claude Code in My Workflow', platform: 'LinkedIn Article', date: '2024-10', url: '', description: 'Practical tips for integrating AI agents.', tags: 'AI, Productivity, Claude' },
    { title: 'From WordPress to Full-Stack: My Self-Taught Journey', platform: 'YouTube', date: '2024-09', url: 'https://youtube.com/@its_me_ram_07', description: 'Video essay on learning web development from scratch.', tags: 'Career, Self-Taught, Web Dev' },
    { title: 'Prompt Engineering Patterns That Actually Work', platform: 'TikTok Series', date: '2024-08', url: 'https://www.tiktok.com/@ram____hem', description: 'Short-form content breaking down effective prompting techniques.', tags: 'AI, Prompt Engineering, Short-form' },
  ]);

  // ==================== Socials state ====================
  const [socials, setSocials] = useState([
    { platform: 'GitHub', url: 'https://github.com/hasantram7-hash', icon: 'gh' },
    { platform: 'LinkedIn', url: 'https://www.linkedin.com/in/ram-hem-7874b5384/', icon: 'li' },
    { platform: 'YouTube', url: 'https://youtube.com/@its_me_ram_07', icon: 'yt' },
    { platform: 'TikTok', url: 'https://www.tiktok.com/@ram____hem', icon: 'tk' },
    { platform: 'Facebook', url: 'https://www.facebook.com/hemnarayan.78', icon: 'fb' },
  ]);

  // ==================== UI state ====================
  const [activeSection, setActiveSection] = useState('profile');
  const [theme, setTheme] = useState(() => {
  if (typeof window !== 'undefined') return localStorage.getItem('theme') || 'dark';
  return 'dark';
});

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    if (!auth) window.location.href = '/admin/login';
  }, [auth]);

  // ==================== Generic array helpers ====================
  const addItem = (setFn: any, item: any) => setFn((prev: any) => [...prev, item]);
  const removeItem = (setFn: any, index: number) => setFn((prev: any) => prev.filter((_i: any, i: number) => i !== index));
  const moveItem = (setFn: any, index: number, dir: number) =>
    setFn((prev: any) => {
      const next = [...prev];
      const target = index + dir;
      if (target < 0 || target >= next.length) return prev;
      [next[index], next[target]] = [next[target], next[index]];
      return next;
    });
  const updateItem = (setFn: any, index: number, patch: any) =>
    setFn((prev: any) => prev.map((item: any, i: number) => (i === index ? { ...item, ...patch } : item)));

  // ==================== Save ====================
  const handleSave = () => {
    const payload = { profile, about, stats, timeline, skills, projects, certificates, writing, socials };
    localStorage.setItem('portfolio_content', JSON.stringify(payload));
    localStorage.setItem('theme', theme);
    document.dispatchEvent(new CustomEvent('portfolio-updated'));
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100">
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-slate-800 bg-slate-900/90 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-blue-400">admin</span>
            <span className="text-slate-400 text-sm">// dashboard</span>
          </div>
          <button onClick={() => { localStorage.removeItem('admin_auth'); window.location.href = '/admin/login'; }} className="px-4 py-2 rounded-lg bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 transition-colors text-sm font-medium">
            Log out
          </button>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Mobile section selector */}
        <div className="md:hidden mb-8">
          <select
            value={activeSection}
            onChange={(e) => setActiveSection(e.target.value)}
            className="w-full px-4 py-3 rounded-xl bg-slate-800 border border-slate-700 text-slate-100 focus:outline-none focus:border-blue-400"
          >
            <option value="profile">Profile</option>
            <option value="about">About</option>
            <option value="stats">Stats</option>
            <option value="timeline">Timeline</option>
            <option value="skills">Skills</option>
            <option value="projects">Projects</option>
            <option value="certificates">Certificates</option>
            <option value="writing">Writing</option>
            <option value="socials">Socials</option>
          </select>
        </div>

        {/* Section header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-10">
          <div>
            <span className="text-blue-400 text-xs font-mono uppercase tracking-wider mb-1 block">admin // {activeSection}</span>
            <h1 className="text-3xl font-bold text-slate-50">{activeSection.charAt(0).toUpperCase() + activeSection.slice(1)}</h1>
          </div>
          <button
            onClick={handleSave}
            className="px-6 py-3 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all flex items-center gap-2"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2 2 4 4 4h4m-2 4l.458.13A2 2 0 0011.458 15H15m-2 4l.458-.13M9 8l.458-.13M14 4l-.458-.13M14 4h.458c.645 0 1.253.207 1.747.586l.748.748c.265.265.389.622.389 1.055v4.458m-9 6h.458c.645 0 1.253-.207 1.747-.586l.748-.748c.265-.265.389-.622.389-1.055V6.458m-9 6h.458c.645 0 1.253-.207 1.747-.586l.748-.748c.265-.265.389-.622.389-1.055V6.458m9 6h.458c.645 0 1.253-.207 1.747-.586l.748-.748c.265-.265.389-.622.389-1.055V6.458m-9 6h.458c.645 0 1.253-.207 1.747-.586l.748-.748c.265-.265.389-.622.389-1.055V6.458z" /></svg>
            Save all changes
          </button>
        </div>

        {/* ================= PROFILE ================= */}
        {activeSection === 'profile' && (
          <section className="glass rounded-2xl p-8 mb-12 border border-slate-700">
            <div className="flex flex-col lg:flex-row gap-8 items-start lg:items-center">
              <div className="flex-1 max-w-lg">
                <h3 className="text-xl font-bold text-slate-100 mb-6">Profile</h3>
                <div className="space-y-5">
                  <div>
                    <label className="block text-xs font-mono text-slate-400 uppercase mb-1">Full name</label>
                    <input value={profile.name} onChange={(e) => setProfile({ ...profile, name: e.target.value })} className="w-full px-4 py-3 rounded-xl bg-slate-800 border border-slate-600 text-slate-100 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-900/30" />
                  </div>
                  <div>
                    <label className="block text-xs font-mono text-slate-400 uppercase mb-1">Role / title</label>
                    <input value={profile.role} onChange={(e) => setProfile({ ...profile, role: e.target.value })} className="w-full px-4 py-3 rounded-xl bg-slate-800 border border-slate-600 text-slate-100 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-900/30" />
                  </div>
                  <div className="grid grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-mono text-slate-400 uppercase mb-1">Location</label>
                      <input value={profile.location} onChange={(e) => setProfile({ ...profile, location: e.target.value })} className="w-full px-4 py-3 rounded-xl bg-slate-800 border border-slate-600 text-slate-100 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-900/30" />
                    </div>
                    <div>
                      <label className="block text-xs font-mono text-slate-400 uppercase mb-1">Email</label>
                      <input value={profile.email} onChange={(e) => setProfile({ ...profile, email: e.target.value })} className="w-full px-4 py-3 rounded-xl bg-slate-800 border border-slate-600 text-slate-100 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-900/30" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-mono text-slate-400 uppercase mb-1">Photo URL</label>
                    <input value={profile.photo} onChange={(e) => setProfile({ ...profile, photo: e.target.value })} className="w-full px-4 py-3 rounded-xl bg-slate-800 border border-slate-600 text-slate-100 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-900/30" />
                  </div>
                  <div>
                    <label className="block text-xs font-mono text-slate-400 uppercase mb-1">Resume URL (optional)</label>
                    <input value={profile.resumeUrl} onChange={(e) => setProfile({ ...profile, resumeUrl: e.target.value })} className="w-full px-4 py-3 rounded-xl bg-slate-800 border border-slate-600 text-slate-100 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-900/30" />
                  </div>
                  <div>
                    <label className="block text-xs font-mono text-slate-400 uppercase mb-1">Tagline (shown under your name)</label>
                    <textarea value={profile.tagline} rows={3} onChange={(e) => setProfile({ ...profile, tagline: e.target.value })} className="w-full px-4 py-3 rounded-xl bg-slate-800 border border-slate-600 text-slate-100 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-900/30" />
                  </div>
                  <div>
                    <label className="block text-xs font-mono text-slate-400 uppercase mb-1">Current status</label>
                    <input value={profile.status} onChange={(e) => setProfile({ ...profile, status: e.target.value })} className="w-full px-4 py-3 rounded-xl bg-slate-800 border border-slate-600 text-slate-100 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-900/30" />
                  </div>
                </div>
              </div>
              <div className="hidden lg:block flex-1 max-w-lg flex justify-center">
                <div className="relative">
                  <img src={profile.photo || '/assets/profile-fallback.svg'} alt="Profile" className="w-48 h-48 rounded-full object-cover border border-slate-600 shadow-2xl" onError={(e) => { (e.target as HTMLImageElement).src = '/assets/profile-fallback.svg'; }} />
                </div>
                <p className="mt-4 text-sm text-slate-400 text-center">Profile preview</p>
              </div>
            </div>
          </section>
        )}

        {/* ================= ABOUT ================= */}
        {activeSection === 'about' && (
          <section className="glass rounded-2xl p-8 mb-12 border border-slate-700">
            <h3 className="text-xl font-bold text-slate-100 mb-6">About</h3>
            <div className="space-y-5">
              {about.map((p, i) => (
                <div key={i} className="glass p-4 rounded-xl border border-slate-700/50 relative group">
                  <textarea
                    value={p}
                    onChange={(e) => {
                      const next = [...about];
                      next[i] = e.target.value;
                      setAbout(next);
                    }}
                    rows={4}
                    className="w-full bg-transparent border-none text-slate-100 resize-none focus:ring-0"
                    placeholder="Paragraph text..."
                  />
                  <button
                    onClick={() => removeItem(setAbout, i)}
                    className="absolute top-2 right-2 text-slate-400 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity text-sm"
                  >
                    remove ✕
                  </button>
                </div>
              ))}
              <button
                onClick={() => setAbout([...about, ''])}
                className="flex items-center gap-2 text-sm text-blue-400 hover:text-blue-300 mt-2"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" /></svg>
                Add paragraph
              </button>
            </div>
          </section>
        )}

        {/* ================= STATS ================= */}
        {activeSection === 'stats' && (
          <section className="glass rounded-2xl p-8 mb-12 border border-slate-700">
            <h3 className="text-xl font-bold text-slate-100 mb-6">Stats</h3>
            <div className="space-y-5">
              {stats.map((s, i) => (
                <div key={i} className="grid grid-cols-2 gap-4 glass p-4 rounded-xl border border-slate-700/50 relative group">
                  <div>
                    <label className="block text-xs font-mono text-slate-400 uppercase mb-1">Value (e.g. 17)</label>
                    <input value={s.value} onChange={(e) => updateItem(setStats, i, { value: e.target.value })} className="w-full px-4 py-3 rounded-lg bg-slate-800 border border-slate-600 text-slate-100 focus:outline-none focus:border-blue-400" />
                  </div>
                  <div>
                    <label className="block text-xs font-mono text-slate-400 uppercase mb-1">Label (e.g. years old)</label>
                    <input value={s.label} onChange={(e) => updateItem(setStats, i, { label: e.target.value })} className="w-full px-4 py-3 rounded-lg bg-slate-800 border border-slate-600 text-slate-100 focus:outline-none focus:border-blue-400" />
                  </div>
                  <button onClick={() => removeItem(setStats, i)} className="absolute top-4 right-4 text-slate-400 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity text-sm">
                    remove ✕
                  </button>
                </div>
              ))}
              <button
                onClick={() => setStats([...stats, { value: '', label: '' }])}
                className="flex items-center gap-2 text-sm text-blue-400 hover:text-blue-300"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" /></svg>
                + Add stat (e.g. "17" / "years old")
              </button>
            </div>
          </section>
        )}

        {/* ================= TIMELINE ================= */}
        {activeSection === 'timeline' && (
          <section className="glass rounded-2xl p-8 mb-12 border border-slate-700">
            <h3 className="text-xl font-bold text-slate-100 mb-6">Timeline</h3>
            <div className="space-y-5">
              {timeline.map((t, i) => (
                <div key={i} className="glass p-4 rounded-xl border border-slate-700/50 relative group">
                  <div className="grid grid-cols-2 gap-4 mb-3">
                    <div>
                      <label className="block text-xs font-mono text-slate-400 uppercase mb-1">Year / period</label>
                      <input value={t.year} onChange={(e) => updateItem(setTimeline, i, { year: e.target.value })} className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-600 text-slate-100 focus:outline-none focus:border-blue-400" />
                    </div>
                    <div>
                      <label className="block text-xs font-mono text-slate-400 uppercase mb-1">Title</label>
                      <input value={t.title} onChange={(e) => updateItem(setTimeline, i, { title: e.target.value })} className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-600 text-slate-100 focus:outline-none focus:border-blue-400" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-mono text-slate-400 uppercase mb-1">Description</label>
                    <textarea value={t.text} rows={3} onChange={(e) => updateItem(setTimeline, i, { text: e.target.value })} className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-600 text-slate-100 focus:outline-none focus:border-blue-400" />
                  </div>
                  <button onClick={() => removeItem(setTimeline, i)} className="absolute top-2 right-2 text-slate-400 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity text-sm">
                    remove ✕
                  </button>
                </div>
              ))}
              <button
                onClick={() => setTimeline([...timeline, { year: '', title: '', text: '' }])}
                className="flex items-center gap-2 text-sm text-blue-400 hover:text-blue-300"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" /></svg>
                + Add timeline entry
              </button>
            </div>
          </section>
        )}

        {/* ================= SKILLS ================= */}
        {activeSection === 'skills' && (
          <section className="glass rounded-2xl p-8 mb-12 border border-slate-700">
            <h3 className="text-xl font-bold text-slate-100 mb-6">Skills</h3>
            <div className="space-y-5">
              {skills.map((s, i) => (
                <div key={i} className="glass p-4 rounded-xl border border-slate-700/50 relative group">
                  <div className="grid grid-cols-2 gap-4 mb-3">
                    <div>
                      <label className="block text-xs font-mono text-slate-400 uppercase mb-1">Skill name</label>
                      <input value={s.name} onChange={(e) => updateItem(setSkills, i, { name: e.target.value })} className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-600 text-slate-100 focus:outline-none focus:border-blue-400" />
                    </div>
                    <div className="flex items-end gap-2">
                      <div className="w-full">
                        <label className="block text-xs font-mono text-slate-400 uppercase mb-1">Level (0-100)</label>
                        <input type="number" min="0" max="100" value={s.level} onChange={(e) => updateItem(setSkills, i, { level: Math.max(0, Math.min(100, parseInt(e.target.value) || 0)) })} className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-600 text-slate-100 focus:outline-none focus:border-blue-400" />
                      </div>
                      <div className="flex-1">
                        <label className="block text-xs font-mono text-slate-400 uppercase mb-1">Category</label>
                        <input value={s.category} onChange={(e) => updateItem(setSkills, i, { category: e.target.value })} className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-600 text-slate-100 focus:outline-none focus:border-blue-400" />
                      </div>
                    </div>
                  </div>
                  <button onClick={() => removeItem(setSkills, i)} className="absolute top-2 right-2 text-slate-400 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity text-sm">
                    remove ✕
                  </button>
                </div>
              ))}
              <button
                onClick={() => setSkills([...skills, { name: '', level: 50, category: '' }])}
                className="flex items-center gap-2 text-sm text-blue-400 hover:text-blue-300"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" /></svg>
                + Add skill
              </button>
            </div>
          </section>
        )}

        {/* ================= PROJECTS ================= */}
        {activeSection === 'projects' && (
          <section className="glass rounded-2xl p-8 mb-12 border border-slate-700">
            <h3 className="text-xl font-bold text-slate-100 mb-6">Projects</h3>
            <div className="space-y-6">
              {projects.map((p, i) => (
                <div key={i} className="glass p-6 rounded-xl border border-slate-700/50 relative group animate-in fade-in slide-in-from-bottom-4 duration-300">
                  <button
                    onClick={() => removeItem(setProjects, i)}
                    className="absolute top-2 right-2 text-slate-400 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity text-sm"
                  >
                    remove ✕
                  </button>
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-mono text-slate-400 uppercase mb-1">Title</label>
                        <input value={p.title} onChange={(e) => updateItem(setProjects, i, { title: e.target.value })} className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-600 text-slate-100 focus:outline-none focus:border-blue-400" />
                      </div>
                      <div>
                        <label className="block text-xs font-mono text-slate-400 uppercase mb-1">Tags (comma-separated)</label>
                        <input value={p.tags} onChange={(e) => updateItem(setProjects, i, { tags: e.target.value })} className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-600 text-slate-100 focus:outline-none focus:border-blue-400" />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-mono text-slate-400 uppercase mb-1">Description</label>
                      <textarea value={p.description} rows={3} onChange={(e) => updateItem(setProjects, i, { description: e.target.value })} className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-600 text-slate-100 focus:outline-none focus:border-blue-400" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-mono text-slate-400 uppercase mb-1">Live demo URL</label>
                        <input value={p.link} onChange={(e) => updateItem(setProjects, i, { link: e.target.value })} className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-600 text-slate-100 focus:outline-none focus:border-blue-400" />
                      </div>
                      <div>
                        <label className="block text-xs font-mono text-slate-400 uppercase mb-1">GitHub URL (optional)</label>
                        <input value={p.github} onChange={(e) => updateItem(setProjects, i, { github: e.target.value })} className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-600 text-slate-100 focus:outline-none focus:border-blue-400" />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4 mt-4">
                      <div>
                        <label className="block text-xs font-mono text-slate-400 uppercase mb-1">Problem (optional)</label>
                        <textarea value={p.problem} rows={2} onChange={(e) => updateItem(setProjects, i, { problem: e.target.value })} className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-600 text-slate-100 focus:outline-none focus:border-blue-400" />
                      </div>
                      <div>
                        <label className="block text-xs font-mono text-slate-400 uppercase mb-1">Solution (optional)</label>
                        <textarea value={p.solution} rows={2} onChange={(e) => updateItem(setProjects, i, { solution: e.target.value })} className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-600 text-slate-100 focus:outline-none focus:border-blue-400" />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4 mt-4">
                      <div>
                        <label className="block text-xs font-mono text-slate-400 uppercase mb-1">Tech details (optional)</label>
                        <textarea value={p.techDetails} rows={2} onChange={(e) => updateItem(setProjects, i, { techDetails: e.target.value })} className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-600 text-slate-100 focus:outline-none focus:border-blue-400" />
                      </div>
                      <div>
                        <label className="block text-xs font-mono text-slate-400 uppercase mb-1">What I learned (optional)</label>
                        <textarea value={p.learnings} rows={2} onChange={(e) => updateItem(setProjects, i, { learnings: e.target.value })} className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-600 text-slate-100 focus:outline-none focus:border-blue-400" />
                      </div>
                    </div>
                    <div className="mt-4 pt-4 border-t border-slate-700/50">
                      <label className="block text-xs font-mono text-slate-400 uppercase mb-2">Gallery photos</label>
                      <div className="space-y-3">
                        {p.gallery.map((g, gi) => (
                          <div key={gi} className="flex items-center gap-3">
                            <input value={g.url} onChange={(e) => { const ng = [...p.gallery]; ng[gi] = { ...ng[gi], url: e.target.value }; updateItem(setProjects, i, { gallery: ng }); }} className="flex-1 px-3 py-2 rounded-lg bg-slate-800 border border-slate-600 text-sm text-slate-100 focus:outline-none focus:border-blue-400" />
                            <input value={g.caption} onChange={(e) => { const ng = [...p.gallery]; ng[gi] = { ...ng[gi], caption: e.target.value }; updateItem(setProjects, i, { gallery: ng }); }} className="px-3 py-2 rounded-lg bg-slate-800 border border-slate-600 text-sm text-slate-100 focus:outline-none focus:border-blue-400" placeholder="Caption" />
                            <button onClick={() => { const ng = [...p.gallery]; ng.splice(gi, 1); updateItem(setProjects, i, { gallery: ng }); }} className="text-slate-400 hover:text-red-400 text-sm">remove ✕</button>
                          </div>
                        ))}
                        <button
                          onClick={() => { const ng = [...p.gallery, { url: '', caption: '' }]; updateItem(setProjects, i, { gallery: ng }); }}
                          className="text-xs text-blue-400 hover:text-blue-300 flex items-center gap-1"
                        >
                          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" /></svg>
                          + Add photo
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
              <button
                onClick={() => setProjects([...projects, { title: '', description: '', tags: '', link: '', github: '', problem: '', solution: '', techDetails: '', learnings: '', gallery: [] }])}
                className="flex items-center gap-2 text-sm text-blue-400 hover:text-blue-300 mt-4"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" /></svg>
                + Add project
              </button>
            </div>
          </section>
        )}

        {/* ================= CERTIFICATES ================= */}
        {activeSection === 'certificates' && (
          <section className="glass rounded-2xl p-8 mb-12 border border-slate-700">
            <h3 className="text-xl font-bold text-slate-100 mb-6">Certificates</h3>
            <div className="space-y-5">
              {certificates.map((c, i) => (
                <div key={i} className="glass p-4 rounded-xl border border-slate-700/50 relative group">
                  <div className="grid grid-cols-2 gap-4 mb-3">
                    <div>
                      <label className="block text-xs font-mono text-slate-400 uppercase mb-1">Certificate title</label>
                      <input value={c.title} onChange={(e) => updateItem(setCertificates, i, { title: e.target.value })} className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-600 text-slate-100 focus:outline-none focus:border-blue-400" />
                    </div>
                    <div>
                      <label className="block text-xs font-mono text-slate-400 uppercase mb-1">Issuer</label>
                      <input value={c.issuer} onChange={(e) => updateItem(setCertificates, i, { issuer: e.target.value })} className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-600 text-slate-100 focus:outline-none focus:border-blue-400" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-mono text-slate-400 uppercase mb-1">Verify URL (optional)</label>
                    <input value={c.url} onChange={(e) => updateItem(setCertificates, i, { url: e.target.value })} className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-600 text-slate-100 focus:outline-none focus:border-blue-400" />
                  </div>
                  <button onClick={() => removeItem(setCertificates, i)} className="absolute top-2 right-2 text-slate-400 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity text-sm">
                    remove ✕
                  </button>
                </div>
              ))}
              <button
                onClick={() => setCertificates([...certificates, { title: '', issuer: '', url: '' }])}
                className="flex items-center gap-2 text-sm text-blue-400 hover:text-blue-300"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" /></svg>
                + Add certificate
              </button>
            </div>
          </section>
        )}

        {/* ================= WRITING ================= */}
        {activeSection === 'writing' && (
          <section className="glass rounded-2xl p-8 mb-12 border border-slate-700">
            <h3 className="text-xl font-bold text-slate-100 mb-6">Writing</h3>
            <div className="space-y-5">
              {writing.map((w, i) => (
                <div key={i} className="glass p-4 rounded-xl border border-slate-700/50 relative group">
                  <div className="grid grid-cols-2 gap-4 mb-3">
                    <div>
                      <label className="block text-xs font-mono text-slate-400 uppercase mb-1">Title</label>
                      <input value={w.title} onChange={(e) => updateItem(setWriting, i, { title: e.target.value })} className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-600 text-slate-100 focus:outline-none focus:border-blue-400" />
                    </div>
                    <div>
                      <label className="block text-xs font-mono text-slate-400 uppercase mb-1">Platform</label>
                      <input value={w.platform} onChange={(e) => updateItem(setWriting, i, { platform: e.target.value })} className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-600 text-slate-100 focus:outline-none focus:border-blue-400" />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4 mb-3">
                    <div>
                      <label className="block text-xs font-mono text-slate-400 uppercase mb-1">Date</label>
                      <input value={w.date} onChange={(e) => updateItem(setWriting, i, { date: e.target.value })} className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-600 text-slate-100 focus:outline-none focus:border-blue-400" />
                    </div>
                    <div>
                      <label className="block text-xs font-mono text-slate-400 uppercase mb-1">URL</label>
                      <input value={w.url} onChange={(e) => updateItem(setWriting, i, { url: e.target.value })} className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-600 text-slate-100 focus:outline-none focus:border-blue-400" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-mono text-slate-400 uppercase mb-1">Description</label>
                    <textarea value={w.description} rows={3} onChange={(e) => updateItem(setWriting, i, { description: e.target.value })} className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-600 text-slate-100 focus:outline-none focus:border-blue-400" />
                  </div>
                  <div className="mt-3">
                    <label className="block text-xs font-mono text-slate-400 uppercase mb-1">Tags (comma-separated)</label>
                    <input value={w.tags} onChange={(e) => updateItem(setWriting, i, { tags: e.target.value })} className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-600 text-slate-100 focus:outline-none focus:border-blue-400" />
                  </div>
                  <button onClick={() => removeItem(setWriting, i)} className="absolute top-2 right-2 text-slate-400 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity text-sm">
                    remove ✕
                  </button>
                </div>
              ))}
              <button
                onClick={() => setWriting([...writing, { title: '', platform: '', date: '', url: '', description: '', tags: '' }])}
                className="flex items-center gap-2 text-sm text-blue-400 hover:text-blue-300"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" /></svg>
                Add entry
              </button>
            </div>
          </section>
        )}

        {/* ================= SOCIALS ================= */}
        {activeSection === 'socials' && (
          <section className="glass rounded-2xl p-8 mb-12 border border-slate-700">
            <h3 className="text-xl font-bold text-slate-100 mb-6">Social links</h3>
            <div className="space-y-5">
              {socials.map((s, i) => (
                <div key={i} className="glass p-4 rounded-xl border border-slate-700/50 relative group">
                  <div className="grid grid-cols-2 gap-4 mb-3">
                    <div>
                      <label className="block text-xs font-mono text-slate-400 uppercase mb-1">Platform name</label>
                      <input value={s.platform} onChange={(e) => updateItem(setSocials, i, { platform: e.target.value })} className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-600 text-slate-100 focus:outline-none focus:border-blue-400" />
                    </div>
                    <div>
                      <label className="block text-xs font-mono text-slate-400 uppercase mb-1">URL</label>
                      <input value={s.url} onChange={(e) => updateItem(setSocials, i, { url: e.target.value })} className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-600 text-slate-100 focus:outline-none focus:border-blue-400" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-mono text-slate-400 uppercase mb-1">Icon code (gh / li / yt / tk / fb)</label>
                    <input value={s.icon} onChange={(e) => updateItem(setSocials, i, { icon: e.target.value })} className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-600 text-slate-100 focus:outline-none focus:border-blue-400" />
                  </div>
                  <button onClick={() => removeItem(setSocials, i)} className="absolute top-2 right-2 text-slate-400 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity text-sm">
                    remove ✕
                  </button>
                </div>
              ))}
              <button
                onClick={() => setSocials([...socials, { platform: '', url: '', icon: '' }])}
                className="flex items-center gap-2 text-sm text-blue-400 hover:text-blue-300"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" /></svg>
                + Add social link
              </button>
            </div>
          </section>
        )}
      </div>
    </div>
  );
}