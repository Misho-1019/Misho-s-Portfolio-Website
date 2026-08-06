import type { Project } from "@/components/Projects";
import type { Testimonial } from "@/components/Testimonials";

export const EMAIL = "mikailtorres99@gmail.com";
export const GITHUB_URL = "https://github.com/Misho-1019";
export const UPWORK_URL = "https://www.upwork.com/freelancers/~01ec6e1010f8440369";
export const AVAILABILITY = "Available for new projects";

export const heroRoles = [
  "Full-Stack Web Developer",
  "AI Automation Specialist",
  "Product Builder",
];

export interface Stat {
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
}

export const stats: Stat[] = [
  { value: 5, suffix: "+", label: "Projects shipped" },
  { value: 4, suffix: "+", label: "Happy clients" },
  { value: 3, suffix: "+", label: "AI automations built" },
  { value: 14, suffix: "+", label: "Technologies mastered" },
];

export const projects: Project[] = [
  {
    title: "Pawsome Shelter",
    description:
      "Full-stack dog shelter platform managing listings, adoption inquiries, donations, volunteer applications and newsletters — with Stripe + PayPal payments and email automation.",
    category: "Full-Stack / Nonprofit",
    year: "2026",
    image: "/pawsome.webp",
    href: "https://pawsome-shelter.vercel.app/",
    tags: ["Full-Stack", "AI"],
    featured: true,
  },
  {
    title: "TripWise",
    description:
      "AI-powered mobile travel app with itinerary generation, real-time trip collaboration, budget tracking and interactive maps.",
    category: "Mobile / AI",
    year: "2026",
    image: "/tripwise.webp",
    href: "https://github.com/Misho-1019/Tripwise-App",
    tags: ["Mobile", "AI"],
  },
  {
    title: "Roast & Ritual",
    description:
      "Coffee e-commerce with AI Q&A, RAG semantic search, real-time inventory, Stripe payments and scheduled background jobs.",
    category: "E-Commerce / AI",
    year: "2026",
    image: "/roast-ritual.webp",
    href: "https://roast-ritual-client.vercel.app",
    tags: ["E-Commerce", "AI"],
  },
  {
    title: "Stamford Bridge Tour Booking",
    description:
      "Stadium tour booking system with ticket selection, Stripe Checkout, PDF ticket generation and analytics dashboards.",
    category: "Full-Stack / Booking",
    year: "2026",
    image: "/stamford-bridge.webp",
    href: "https://stamford-bridge-tour.vercel.app",
    tags: ["Full-Stack"],
  },
  {
    title: "Cadastral Document Automation",
    description:
      "AI application that extracts data from Bulgarian cadastral PDFs and generates professional legal property descriptions.",
    category: "AI / Document Processing",
    year: "2026",
    image: "/cadastral.webp",
    href: "https://cadastral-doc-automation.vercel.app",
    tags: ["AI"],
  },
];

export const testimonials: Testimonial[] = [
  {
    quote:
      "Misho has been absolutely vital to our business when it comes to web development and AI automation. He helped us streamline our systems and eliminate time-consuming day-to-day tasks. He's reliable, sharp, and consistently delivers high-quality results.",
    name: "Hristo Z.",
    role: "Agency owner",
    date: "Apr 2026 · Verified",
    href: UPWORK_URL,
  },
  {
    quote:
      "Misho helped me automate part of my workflow and it honestly saved me a lot of time. He was easy to work with, quick to reply, and understood what I needed without me having to explain everything in detail.",
    name: "Emil M.",
    role: "AUBG Alumnus",
    date: "Mar 2026 · Verified",
    href: UPWORK_URL,
  },
  {
    quote:
      "I have worked with Misho and can say that he is young and very talented and motivated. Always online for new abilities and opportunities. It is a pleasure to be part of the same team as him.",
    name: "Victor P.",
    role: "A1 Group Business Services Engineer",
    date: "Mar 2026 · Verified",
    href: UPWORK_URL,
  },
  {
    quote:
      "I reached out to Misho when I was stuck trying to deploy my app on Vercel and Render. He quickly found what was wrong and got everything connected and running properly. The whole process felt much less stressful once he was involved.",
    name: "Filip A.",
    role: "Solo Founder",
    date: "Mar 2026 · Verified",
    href: UPWORK_URL,
  },
];
