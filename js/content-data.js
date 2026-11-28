/* Default content. The admin panel overwrites these values in Firestore
   (collection "portfolio", document "site"). If Firebase isn't configured
   yet, or a field is missing, the site falls back to what's written here —
   so it's always safe to edit this file directly too. */

const DEFAULT_CONTENT = {
  theme: "light",
  lastUpdated: "",
  status: {
    text: "Currently building: Hand Frame Portal",
    updatedAt: ""
  },

  profile: {
    name: "Hem Narayan Ram",
    role: "Self-Taught Developer & Digital Creator",
    location: "Kathmandu, Nepal",
    tagline: "Class 11 student building real software since class 9 — websites, apps, and AI-assisted tools, all self-taught.",
    photo: "./assets/profile.jpg",
    email: "tg3300659@gmail.com",
    resumeUrl: ""
  },

  about: {
    paragraphs: [
      "I'm 17, in class 11, and I've been obsessed with computers since class 9-10 — long before anyone around me was pushing me toward it. Nobody at home really supported the screen time, so most of what I know, I picked up on my own: late nights on YouTube, docs, and just breaking things until they worked.",
      "I started with basic HTML/CSS, built small games, then kept going — WordPress, PHP, Firebase, Vercel, Android Studio, and now I'm comfortable shipping full projects end to end. I'm also deep into the AI side of things: prompt engineering, AI agents, and using AI tools inside my own workflow for video and content creation.",
      "I'm an average student on paper — but outside the classroom, this is where I actually perform."
    ]
  },

  stats: [
    { value: "17", label: "years old" },
    { value: "8+", label: "years exploring tech" },
    { value: "6+", label: "projects shipped" }
  ],

  timeline: [
    { year: "Class 9-10", title: "First lines of code", text: "Started with HTML/CSS, built small websites and browser games like a Flappy Bird clone just for fun." },
    { year: "Class 10 vacation", title: "WordPress & first real builds", text: "Built a full site on WordPress, then kept building custom sites on my own outside of it." },
    { year: "Class 10 vacation", title: "Generative AI Mastermind (Outskill)", text: "Attended the AI masterclass twice — went deep on prompt engineering and building AI agents." },
    { year: "Class 11 - now", title: "Full-stack & mobile", text: "Working with PHP, Firebase, Vercel, and Android Studio to design, build, and deploy complete projects." }
  ],

  skills: [
    { name: "HTML / CSS / JS", level: 90, category: "Frontend", years: 4 },
    { name: "WordPress", level: 85, category: "Frontend", years: 3 },
    { name: "PHP", level: 65, category: "Backend", years: 2 },
    { name: "Firebase", level: 70, category: "Backend", years: 2 },
    { name: "Vercel Deployment", level: 80, category: "DevOps", years: 2 },
    { name: "Android Studio", level: 55, category: "Mobile", years: 1 },
    { name: "Prompt Engineering & AI Agents", level: 80, category: "AI/ML", years: 1 },
    { name: "Video Editing & Content Creation", level: 75, category: "Creative", years: 3 }
  ],

  projects: [
    {
      title: "Hand Frame Portal",
      description: "A camera-based web app that tracks both hands in real time — make a rectangle frame with your hands and pinch thumb-to-pinky to cycle through visual portal effects, then record and download the result.",
      tags: ["Computer Vision", "Hand Tracking", "JavaScript", "Vercel"],
      link: "https://camera-vi.vercel.app/",
      github: "",
      gallery: [
        { url: "https://picsum.photos/seed/hand-frame-1/1200/800", caption: "Hand tracking view" },
        { url: "https://picsum.photos/seed/hand-frame-2/1200/800", caption: "Portal effect in action" },
        { url: "https://picsum.photos/seed/hand-frame-3/1200/800", caption: "Recording mode" }
      ],
      problem: "I wanted a camera experience that made hand tracking feel playful and immediate, without requiring a separate app.",
      solution: "I combined browser camera access with real-time hand landmark detection, gesture checks, and portal effects that respond to the user's hands.",
      techDetails: "JavaScript, camera APIs, hand tracking, canvas effects, and Vercel deployment.",
      learnings: "I learned how much interaction quality depends on smoothing noisy landmarks and giving every gesture a clear visual response."
    }
  ],

  certificates: [
    { title: "Foundational C# with Microsoft", issuer: "freeCodeCamp × Microsoft", url: "https://www.freecodecamp.org/certification/ramhem7/foundational-c-sharp-with-microsoft" },
    { title: "Generative AI Mastermind", issuer: "Outskill", url: "" },
    { title: "Build a Free Website with WordPress", issuer: "Coursera", url: "https://coursera.org/verify/OIXEZVXALPL4" },
    { title: "Business Analysis & Process Management", issuer: "Coursera", url: "https://coursera.org/verify/ZDXBGE37RGPF" },
    { title: "Use Canva to Design Digital Course Collateral", issuer: "Coursera", url: "https://coursera.org/verify/D1ZJC1N6Q1GL" },
    { title: "Introduction to CRM with HubSpot", issuer: "Coursera", url: "https://coursera.org/verify/JD8LJ7UXRL4X" },
    { title: "Getting Started with Microsoft Excel", issuer: "Coursera", url: "https://coursera.org/verify/KH18PL20NMXG" },
    { title: "Google Ads for Beginners", issuer: "Coursera", url: "https://coursera.org/verify/H3EKA66I7C6X" }
  ],

  socials: [
    { platform: "GitHub", url: "https://github.com/hem-narayan", icon: "gh" },
    { platform: "LinkedIn", url: "https://www.linkedin.com/in/ram-hem-7874b5384/", icon: "li" },
    { platform: "YouTube", url: "https://www.youtube.com/@subrcribe_get", icon: "yt" },
    { platform: "TikTok", url: "https://www.tiktok.com/@ram____hem", icon: "tk" },
    { platform: "Facebook", url: "https://www.facebook.com/hemnarayan.78", icon: "fb" }
  ],

  writing: [
    {
      title: "Building Hand Frame Portal: Real-time Hand Tracking in the Browser",
      platform: "Dev.to / Personal Blog",
      date: "2024-11",
      url: "#",
      description: "How I built a camera-based web app with hand landmark detection, gesture recognition, and visual portal effects — all in vanilla JavaScript.",
      tags: ["Computer Vision", "JavaScript", "Web APIs"]
    },
    {
      title: "AI-Assisted Development: How I Use Claude Code in My Workflow",
      platform: "LinkedIn Article",
      date: "2024-10",
      url: "#",
      description: "Practical tips for integrating AI agents into daily development — from code review to architecture decisions.",
      tags: ["AI", "Productivity", "Claude"]
    },
    {
      title: "From WordPress to Full-Stack: My Self-Taught Journey",
      platform: "YouTube",
      date: "2024-09",
      url: "https://www.youtube.com/@subrcribe_get",
      description: "Video essay on learning web development from scratch — the resources, mistakes, and projects that shaped my path.",
      tags: ["Career", "Self-Taught", "Web Dev"]
    },
    {
      title: "Prompt Engineering Patterns That Actually Work",
      platform: "TikTok Series",
      date: "2024-08",
      url: "https://www.tiktok.com/@ram____hem",
      description: "Short-form content breaking down effective prompting techniques for LLMs — tested across 50+ real projects.",
      tags: ["AI", "Prompt Engineering", "Short-form"]
    }
  ]
};
