import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowDownRight, ArrowUpRight, Github, Linkedin } from "lucide-react";
import { portfolioConfig as c } from "@/config/portfolio.config";

export const metadata: Metadata = { title: "Portfolio A — Cinematic", robots: { index: false, follow: false } };

const featured = [c.projects[0], c.projects[1], c.projects[2], c.professionalProjects[0]];

export default function PreviewA() {
  return <div className="variant-page variant-a">
    <header className="a-header"><Link href="/preview" className="a-mark" aria-label="Back to portfolio versions">SG<span>.</span></Link><nav aria-label="Version A navigation"><a href="#a-about">About</a><a href="#a-work">Work</a><a href="#a-experience">Experience</a><a href="#a-contact">Contact</a></nav><Link className="a-version" href="/preview/b">See version B <ArrowUpRight size={15}/></Link></header>
    <main>
      <section className="a-hero" aria-labelledby="a-title"><div className="a-hero-grid"/><div className="a-hero-copy"><p className="a-kicker"><span/> AVAILABLE FOR OPPORTUNITIES / DELHI, INDIA</p><h1 id="a-title">SAHIL<br/><i>GUMBER</i><b>.</b></h1><div className="a-hero-bottom"><p>AI engineer building useful systems, expressive products, and the bridges between them.</p><a href="#a-work" className="a-circle-link" aria-label="Explore work"><ArrowDownRight size={30}/></a></div></div><div className="a-hero-image"><Image src="/hero.png" alt="Portrait of Sahil Gumber" fill sizes="(max-width: 760px) 100vw, 40vw" priority/><span>AI ENGINEER <b>/</b> FULL-STACK DEVELOPER</span></div><div className="a-hero-index">01 — 04 <span>SCROLL TO EXPLORE ↓</span></div></section>
      <section className="a-about" id="a-about"><p className="a-section-label">01 / INTRODUCTION</p><div><h2>I build from the <em>idea</em><br/>to the interface.</h2><p>{c.about.bio}</p><div className="a-socials"><a href={c.socialLinks.github} target="_blank" rel="noopener noreferrer"><Github size={17}/> GitHub ↗</a><a href={c.socialLinks.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin size={17}/> LinkedIn ↗</a><a href="/sahilresume.pdf" target="_blank" rel="noopener noreferrer">View résumé ↗</a></div></div></section>
      <section className="a-work" id="a-work"><div className="a-section-head"><p className="a-section-label">02 / SELECTED WORK</p><h2>Proof in the <em>projects.</em></h2><Link href="/projects">All projects <ArrowUpRight size={17}/></Link></div><div className="a-project-list">{featured.map((project, index)=><article key={project.title} className="a-project"><span className="a-project-index">0{index + 1}</span><div><h3>{project.title}</h3><p>{project.description}</p><div className="a-tags">{project.tags.slice(0,4).map(tag=><span key={tag}>{tag}</span>)}</div></div>{project.link ? <a href={project.link} target="_blank" rel="noopener noreferrer" aria-label={`Open ${project.title}`}><ArrowUpRight size={27}/></a> : <span className="a-project-arrow" aria-hidden="true"><ArrowUpRight size={27}/></span>}</article>)}</div></section>
      <section className="a-experience" id="a-experience"><div><p className="a-section-label">03 / EXPERIENCE</p><h2>Where I&apos;ve made an <em>impact.</em></h2></div><div>{c.experience.slice(0,4).map(job=><article key={job.company}><span>{job.period}</span><div><h3>{job.role}</h3><p>{job.company} / {job.location}</p></div></article>)}</div></section>
      <section className="a-contact" id="a-contact"><p className="a-section-label">04 / NEXT UP</p><h2>Have something<br/><em>worth building?</em></h2><a href={`mailto:${c.email}`}>LET&apos;S TALK <ArrowUpRight size={35}/></a><div><span>© {new Date().getFullYear()} SAHIL GUMBER</span><span>DELHI, INDIA / AVAILABLE WORLDWIDE</span><Link href="/preview">CHOOSE ANOTHER VERSION ↗</Link></div></section>
    </main>
  </div>;
}
