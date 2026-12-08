import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import { portfolioConfig as c } from "@/config/portfolio.config";
import "./designs.css";

export const metadata: Metadata = {
  title: { absolute: "UI Portfolio | Sahil Gumber" },
  description: "Selected web and mobile interfaces built by Sahil Gumber, from community products to practical tools.",
  alternates: { canonical: "/designs" },
  openGraph: {
    title: "UI Portfolio | Sahil Gumber",
    description: "Selected web and mobile interfaces by Sahil Gumber.",
    url: `${c.seo.url}/designs`,
    images: [`${c.seo.url}/designs-card.png`],
  },
  twitter: {
    card: "summary_large_image",
    title: "UI Portfolio | Sahil Gumber",
    description: "Selected web and mobile interfaces by Sahil Gumber.",
    images: [`${c.seo.url}/designs-card.png`],
  },
};

const work = [
  {
    number: "01",
    name: "IndianSkyImages",
    type: "Community platform / Web",
    summary: "A visual archive for exploring sky photographs by place, contributor, and date. Search and browsing stay central to the experience.",
    image: "/projects/sky-gallery.png",
    imageAlt: "IndianSkyImages gallery interface with search filters and image grid",
    tags: ["Discovery", "Search UI", "Responsive web"],
    href: "https://indianskyimages.vercel.app/",
    tone: "sky",
  },
  {
    number: "02",
    name: "Resume.io",
    type: "Productivity tool / Web",
    summary: "A resume building flow that puts the next action in view: start a document, choose a template, and get to a polished PDF quickly.",
    image: "/projects/resume.png",
    imageAlt: "Resume builder landing interface with a clear headline and calls to action",
    tags: ["Product UI", "Information hierarchy", "Conversion"],
    href: "https://resume-io-xi.vercel.app/",
    tone: "resume",
  },
];

export default function Designs() {
  return <div className="variant-page design-portfolio">
    <header className="design-header"><Link href="/" className="design-logo">SG<span>.</span></Link><nav aria-label="Design portfolio navigation"><a href="#selected-work">Work</a><a href="#approach">Approach</a><a href="#design-contact">Contact</a></nav><Link href="/" className="design-back">Engineering portfolio <ArrowUpRight size={16}/></Link></header>
    <div className="design-wrap">
      <section className="design-hero"><div className="design-hero-meta"><span>SAHIL GUMBER / UI PORTFOLIO</span><span>DELHI, INDIA · AVAILABLE WORLDWIDE</span></div><h1>Interfaces that make<br/><em>complex things</em><br/>feel simple<span>.</span></h1><div className="design-hero-bottom"><p>I design and build web and mobile experiences with clear structure, useful details, and a reason behind every screen.</p><a href="#selected-work" aria-label="Explore selected UI work">Explore work <span>↓</span></a></div><div className="design-hero-stamp" aria-hidden="true">DESIGN<br/>× CODE</div></section>
      <section className="design-work" id="selected-work"><div className="design-section-head"><div><p>01 / SELECTED WORK</p><h2>What I&apos;ve made.</h2></div><span>Websites, tools, and product interfaces</span></div><div className="design-case-list">{work.map(item=><article className={`design-case design-case-${item.tone}`} key={item.name}><div className="design-case-image"><Image src={item.image} alt={item.imageAlt} width={1440} height={1000} sizes="(max-width: 700px) 100vw, 80vw"/></div><div className="design-case-info"><div className="design-case-number">{item.number} / {item.type}</div><div><h3>{item.name}</h3><p>{item.summary}</p><ul>{item.tags.map(tag=><li key={tag}>{tag}</li>)}</ul></div><a href={item.href} target="_blank" rel="noopener noreferrer" aria-label={`Visit ${item.name}`}><ArrowUpRight size={25}/></a></div></article>)}</div>
      <article className="design-mobile-case"><div className="design-mobile-art" aria-label="Illustration of a fleet management interface"><div className="design-art-bar"><span>TRUCKSARTHI</span><span>FLEET OVERVIEW</span></div><div className="design-art-main"><div><small>ACTIVE FLEET</small><strong>100+</strong><span>logistics companies</span></div><div className="design-art-phone"><span>DRIVER APP</span><div className="design-art-route"><i/><i/><i/></div><b>Ready for the road.</b><small>Tasks · Trips · Updates</small></div></div><div className="design-art-bottom">WEB APP ↔ DRIVER APP <span>REACT NATIVE / NODE.JS / AWS</span></div></div><div className="design-case-info"><div className="design-case-number">03 / Fleet tools · Mobile & web</div><div><h3>TruckSarthi</h3><p>Truck and driver workflows built for daily logistics work. I developed the mobile apps and management interfaces with the KaptickVenture team.</p><ul><li>Mobile UI</li><li>Operational workflows</li><li>Team project</li></ul></div><a href={c.professionalProjects[0].link} target="_blank" rel="noopener noreferrer" aria-label="See TruckSarthi on Google Play"><ArrowUpRight size={25}/></a></div></article></section>
      <section className="design-approach" id="approach"><div><p>02 / HOW I WORK</p><h2>Clarity is a<br/>design decision.</h2></div><div className="design-principles"><article><span>01</span><h3>Start with the task</h3><p>Understand what people need to do, then make the next step easy to find.</p></article><article><span>02</span><h3>Make the details count</h3><p>Type, spacing, contrast, and feedback make an interface easier to trust and use.</p></article><article><span>03</span><h3>Build the real thing</h3><p>I bring design and engineering together, so the experience holds up beyond a mockup.</p></article></div></section>
      <section className="design-contact" id="design-contact"><p>03 / LET&apos;S COLLABORATE</p><h2>Have a screen<br/>in mind<span>?</span></h2><a href={`mailto:${c.email}`}>{c.email} <ArrowUpRight size={27}/></a><div><a href={c.socialLinks.github} target="_blank" rel="noopener noreferrer"><Github size={17}/> GitHub</a><a href={c.socialLinks.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin size={17}/> LinkedIn</a><a href={`mailto:${c.email}`}><Mail size={17}/> Email</a><Link href="/">Engineering portfolio ↗</Link></div></section>
    </div><footer className="design-footer"><span>© {new Date().getFullYear()} SAHIL GUMBER</span><span>DESIGNED & BUILT IN DELHI</span></footer>
  </div>;
}
