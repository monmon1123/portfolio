export type Link = { label: string; href: string };

export type Project = {
  title: string;
  tagline: string;
  description: string;
  stack: string[];
  links?: Link[];
  featured: boolean;
  status?: string;
};

export const profile = {
  name: "Samawit Theerakunchaikit",
  nickname: "Mon",
  role: "Computer Science student (CSI track)",
  location: "Bangkok, Thailand",
  headline: "I build web apps, data pipelines and AI-powered tools.",
  summary:
    "Computer Science student with hands-on experience in full-stack web development and databases. I like shipping things people actually use — from a daily word game with a live leaderboard to RAG chatbots, ML price models and a Discord bot running 24/7.",
  focus: ["Web Development", "Databases", "AI / Data"],
  email: "samawit07@gmail.com",
  github: "https://github.com/monmon1123",
  linkedin: "https://www.linkedin.com/in/samawit-theerakunchaikit-472421416/",
};

export const projects: Project[] = [
  {
    title: "Thai Wordle",
    tagline: "Daily Thai word-guessing game, live in production",
    description:
      "A Wordle-style daily game built for the Thai language. Includes Google sign-in, a leaderboard, a word-type hint system, support pages and content articles, served on a custom domain with a submitted sitemap.",
    stack: ["Next.js 15", "React 19", "TypeScript", "Auth.js v5", "Neon Postgres", "Vercel"],
    links: [{ label: "Live site", href: "https://thaiwordle.xyz" }],
    featured: true,
    status: "Live",
  },
  {
    title: "Solar Q&A RAG Chatbot",
    tagline: "Retrieval-augmented chatbot for solar energy questions",
    description:
      "A question-answering chatbot that grounds its answers in a solar-energy knowledge base. Users register and log in so each person keeps their own chat history.",
    stack: ["FastAPI", "React", "Vite", "Groq LLM", "RAG", "Auth"],
    featured: true,
  },
  {
    title: "Used-Car Price AI",
    tagline: "Price prediction and market dashboards for used cars",
    description:
      "Trained a Linear Regression model to predict used-car prices from Kaggle datasets, scraped Thai listings (Honda, Toyota) from Carsome, and built descriptive dashboards by car type and fuel across Thai, Indian and US data.",
    stack: ["Python", "scikit-learn", "Pandas", "Web scraping", "Dashboards"],
    featured: true,
  },
  {
    title: "Blockchain Accounting Evidence",
    tagline: "Tamper-proof records for accounting documents",
    description:
      "Stores fingerprints of accounting documents on an Ethereum smart contract so any later change can be detected. Users sign in with their MetaMask wallet through a Next.js web app.",
    stack: ["Solidity", "Hardhat", "Ethereum", "Next.js", "MetaMask"],
    featured: true,
  },
  {
    title: "Anime Recommendation Discord Bot",
    tagline: "Recommends anime in Thai, online 24/7",
    description:
      "A Discord bot that recommends anime to Thai users using the official MyAnimeList API v2, with a FastAPI webhook service alongside the gateway bot. Deployed on Railway.",
    stack: ["Python", "discord.py", "FastAPI", "MyAnimeList API", "Railway"],
    links: [{ label: "GitHub", href: "https://github.com/monmon1123/ai-anime-discord-bot" }],
    featured: true,
    status: "Live",
  },
  {
    title: "Forex & Gold Trading Bot",
    tagline: "Rule-based trading with backtesting and a live dashboard",
    description:
      "A short-term trading bot for currency pairs and gold. One shared strategy runs both in backtests and live on a MetaTrader 5 demo account, with a web dashboard and Discord notifications to mobile.",
    stack: ["Python", "MetaTrader 5", "FastAPI", "React", "Discord Webhooks"],
    featured: true,
  },
  {
    title: "Car Damage Detection",
    tagline: "Detects scratches and dents from images",
    description:
      "Building an object-detection model on a custom Roboflow dataset made from video frames, with the goal of estimating repair cost per damage.",
    stack: ["Computer Vision", "Roboflow"],
    featured: false,
    status: "In progress",
  },
  {
    title: "LINE Meeting Summary Bot",
    tagline: "Turns voice messages into meeting summaries",
    description: "A LINE bot that transcribes voice messages and replies with a concise meeting summary.",
    stack: ["LINE Messaging API", "Speech-to-Text", "LLM"],
    featured: false,
  },
  {
    title: "BetterDiscord Translator",
    tagline: "Thai ↔ English translation inside Discord",
    description:
      "A BetterDiscord plugin (v2) for translating messages between Thai and English with the DeepL API, migrated from an earlier userscript.",
    stack: ["JavaScript", "DeepL API", "BetterDiscord"],
    featured: false,
  },
  {
    title: "E-commerce Backend",
    tagline: "Payments, products and image hosting",
    description: "A Node/Express API with Prisma, Stripe payments and Cloudinary image storage.",
    stack: ["Node.js", "Express", "Prisma", "Stripe", "Cloudinary"],
    featured: false,
  },
];

export const skills: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["TypeScript", "JavaScript", "Python", "SQL", "Solidity"] },
  { group: "Frontend", items: ["React", "Next.js", "Tailwind CSS", "Vite"] },
  { group: "Backend", items: ["FastAPI", "Node.js", "Express", "Auth.js", "REST APIs"] },
  { group: "Data & Databases", items: ["PostgreSQL (Neon)", "Prisma", "Pandas", "Data visualization"] },
  { group: "AI / ML", items: ["RAG", "LLM APIs (Groq)", "Linear Regression", "Computer Vision"] },
  { group: "Tools & Deploy", items: ["Git & GitHub", "Vercel", "Railway", "Hardhat", "Linux"] },
];

export const experience = [
  {
    role: "Data Analysis Intern (Co-op)",
    company: "Comets Intertrade Co., Ltd.",
    period: "Jan – May 2027 (upcoming)",
    summary: "Cosmetics and skincare OEM manufacturer. Planned scope for the Paperless project:",
    points: [
      "OCR pipeline to read company documents and link related documents by rule-based matching",
      "Data profiling and data cleansing",
      "Automated notifications via email and LINE",
    ],
  },
];
