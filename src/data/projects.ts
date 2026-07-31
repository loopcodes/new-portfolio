import looplyt from "@/assets/images/projects/looplyt.webp";
import laundry from "@/assets/images/projects/laundry.webp";
import tracker from "@/assets/images/projects/tracker.webp";
import news from "@/assets/images/projects/news.webp";
import market from "@/assets/images/projects/marketplace.webp";
import weather from "@/assets/images/projects/weather.webp";
import todo from "@/assets/images/projects/todo.webp";

import type { Project } from "@/types/project";

export const projects: readonly Project[] = [
  {
    id: 1,

    title: "Looplyt",

    description:
      "An AI-powered website auditing platform that analyzes performance, accessibility, SEO and user experience with actionable recommendations.",

    image: looplyt,

    tags: [
      "React",
      "TypeScript",
      "Tailwind",
      "Node.js",
      "Express",
      "Lighthouse",
      "Puppeteer",
      "Gemini API",
    ],

    liveUrl: "https://looplyt.netlify.app/",
    githubUrl: "#",

    featured: true,
  },

  {
    id: 2,

    title: "S&B Cleaners",

    description:
      "A premium laundry website focused on elegant design, fast performance and a seamless customer experience.",

    image: laundry,

    tags: [
      "React",
      "TypeScript",
      "Tailwind",
      "Framer Motion",
    ],

    liveUrl: "https://sbcleaners.ng/",

    featured: true,
  },

  {
    id: 3,

    title: "LoopTracker",

    description:
      "A modern expense tracker that helps users manage income, expenses, savings and budgets through intuitive visualizations.",

    image: tracker,

    tags: [
      "React",
      "TypeScript",
      "Tailwind",
      "Zustand",
      "Recharts",
    ],

    liveUrl: "https://loop-tracker.netlify.app/",

    githubUrl: "#",
  },

    {
    id: 4,

    title: "LoopNews",

    description:
      "A sleek news application designed to deliver the latest headlines across multiple categories through a fast, responsive, and intuitive reading experience.",

    image: news,

    tags: [
      "React",
      "TypeScript",
      "Tailwind",
      "NewsAPI",
      "Netlify Functions",
    ],

    liveUrl: "https://loopnews.netlify.app/",

    githubUrl: "#",
  },
      {
    id: 5,

    title: "LoopMarket",

    description:
      "A responsive e-commerce platform that enables users to discover, browse, and purchase products with ease.",

    image: market,

    tags: [
      "Angular",
      "TypeScript",
      "Bootstrap",
      "Chart.js",
      "Json",
    ],

    liveUrl: "https://loopmarket.netlify.app/",

    githubUrl: "#",
  },
      {
    id: 6,

    title: "LoopWeather",

    description:
      "A real-time weather application that provides accurate forecasts and current conditions for locations worldwide.",

    image: weather,

    tags: [
      "Angular",
      "TypeScript",
      "Bootstrap",
      "OpenweatherAPI",
    ],

    liveUrl: "https://loopweather.netlify.app/",

    githubUrl: "#",
  },
      {
    id: 7,

    title: "LoopTodo",

    description:
      "A simple yet powerful to-do application that helps users organize tasks, manage priorities, and stay on top of their daily workflow.",

    image: todo,

    tags: [
      "Angular",
      "TypeScript",
      "Bootstrap",
      "Firebase",
    ],

    liveUrl: "https://looptodo.netlify.app/",

    githubUrl: "#",
  },
];