import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Code2, Mail, Store } from "lucide-react";
import { portfolioConfig as c } from "@/config/portfolio.config";
import ShopifySection from "./ShopifySection";
import "./designs.css";

export const metadata: Metadata = {
  title: { absolute: "UI Portfolio | Sahil Gumber" },
  description: "Screenshots and live links for web and mobile interfaces built by Sahil Gumber.",
  alternates: { canonical: "/designs" },
  openGraph: {
    title: "UI Portfolio | Sahil Gumber",
    description: "Screenshots and live links for selected interfaces.",
    url: `${c.seo.url}/designs`,
    images: [`${c.seo.url}/designs-card.png`],
  },
  twitter: {
    card: "summary_large_image",
    title: "UI Portfolio | Sahil Gumber",
    description: "Screenshots and live links for selected interfaces.",
    images: [`${c.seo.url}/designs-card.png`],
  },
};

const work = [
  {
    name: "Proximate",
    type: "Maps and local discovery",
    description: "A map-based interface for finding nearby places, events and plans.",
    image: "/projects/proximate.png",
    alt: "Proximate homepage with maps and mobile planning screens",
    tags: ["Web", "Mobile UI", "Maps"],
    url: "https://proximate.app/",
  },
  {
    name: "TruckSarthi",
    type: "Fleet management",
    description: "Trip, account, document and driver screens built with the KaptickVenture team.",
    image: "/projects/trucksarthi.png",
    alt: "TruckSarthi homepage with transport management app screens",
    tags: ["Mobile UI", "Dashboard", "Team project"],
    url: "https://trucksarthi.in/",
  },
  {
    name: "DailyHoroscope.ai",
    type: "Daily readings",
    description: "A sign picker and a clear route to each daily horoscope.",
    image: "/projects/dailyhoroscope.png",
    alt: "DailyHoroscope.ai homepage with zodiac sign cards",
    tags: ["Web", "Visual design", "Responsive"],
    url: "https://dailyhoroscope.ai/",
  },
  {
    name: "Procrastinate",
    type: "Productivity tool",
    description: "A task input and first-step suggestion on one focused screen.",
    image: "/projects/procrastinate.png",
    alt: "Procrastinate homepage with a task prompt and first-step suggestion",
    tags: ["Web", "Product UI", "Interaction"],
    url: "https://procrastinate.app/",
  },
  {
    name: "Resume.io",
    type: "Resume builder",
    description: "A simple start and template path for making an ATS-ready resume.",
    image: "/projects/resume.png",
    alt: "Resume builder homepage with start and template actions",
    tags: ["Web", "Product UI", "Forms"],
    url: "https://resume-io-xi.vercel.app/",
  },
  {
    name: "IndianSkyImages",
    type: "Photo community",
    description: "A gallery with search controls for browsing sky photos by place and date.",
    image: "/projects/sky-gallery.png",
    alt: "IndianSkyImages gallery with search controls and photo grid",
    tags: ["Web", "Gallery", "Search"],
    url: "https://indianskyimages.vercel.app/",
  },
];

export default function Designs() {
  return <div className="variant-page variant-b designs-page">
    <div className="b-shell">
      <header className="b-topbar"><Link href="/">← ENGINEERING</Link><span>SAHIL GUMBER / UI PORTFOLIO</span><a href="#design-contact">CONTACT ↗</a></header>
      <section className="design-intro"><p>UI PORTFOLIO / DELHI, INDIA</p><h1>Selected interfaces<span>.</span></h1><p>Web and mobile screens I&apos;ve worked on. Screenshots and live links are below.</p><a href="#selected-work">See the work ↓</a></section>
      <section className="b-section design-work" id="selected-work"><div className="b-section-title"><span>01 / PRODUCT WORK</span><h2>Web and mobile</h2></div><div className="design-work-list">{work.map((item, index) => <article className="design-work-card" key={item.name}><div className="design-work-image"><Image src={item.image} alt={item.alt} width={1200} height={900} sizes="(max-width: 830px) 100vw, 830px" priority={index === 0} unoptimized/></div><div className="design-work-info"><span>{String(index + 1).padStart(2,"0")} / {item.type}</span><div><h3>{item.name}</h3><p>{item.description}</p><ul>{item.tags.map(tag => <li key={tag}>{tag}</li>)}</ul></div><a href={item.url} target="_blank" rel="noopener noreferrer" aria-label={`Visit ${item.name}`}><ArrowUpRight size={20}/></a></div></article>)}</div></section>
      <ShopifySection />
      <section className="b-section design-contact" id="design-contact"><div className="b-section-title"><span>03 / CONTACT</span><h2>Need a UI built?</h2></div><p>Send me the project details.</p><a href={`mailto:${c.email}`}>{c.email} <ArrowUpRight size={18}/></a></section>
      <footer className="b-footer"><span>© {new Date().getFullYear()} {c.name}</span><Link href="/">Engineering portfolio ↗</Link></footer>
    </div>
    <nav className="b-rail" aria-label="UI portfolio sections"><Link href="/" aria-label="Engineering portfolio">SG</Link><a href="#selected-work" aria-label="Product work"><Code2 size={17}/></a><a href="#shopify-management" aria-label="Shopify management"><Store size={17}/></a><a href="#design-contact" aria-label="Contact"><Mail size={17}/></a></nav>
  </div>;
}
