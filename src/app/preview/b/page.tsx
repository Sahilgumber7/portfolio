import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowUpRight, Briefcase, Github, Linkedin, Mail, MapPin, FileText, Code2 } from "lucide-react";
import { portfolioConfig as c } from "@/config/portfolio.config";

export const metadata: Metadata = { title: "Portfolio B — Editorial", robots: { index: false, follow: false } };

const projects = [c.projects[0], c.projects[1], c.projects[2], c.professionalProjects[0], c.professionalProjects[2]];

export default function PreviewB() {
  return <div className="variant-page variant-b">
    <div className="b-shell"><header className="b-topbar"><Link href="/preview">← ALL VERSIONS</Link><span>SAHIL GUMBER / PORTFOLIO</span><Link href="/preview/a">VERSION A ↗</Link></header>
      <div className="b-greeting"><div className="b-greeting-image"><Image src="/hero.png" alt="Sahil Gumber" fill sizes="220px" priority/></div><span>hey there<span className="b-wave"> ✳</span></span></div>
      <main><section className="b-profile" id="b-about"><div className="b-profile-head"><div className="b-avatar"><span>SG</span></div><div><h1>{c.name}</h1><p>AI Engineer & Full-Stack Developer</p></div><span className="b-available"><i/> Open to work</span></div><div className="b-meta"><p><MapPin size={15}/> {c.location}</p><nav aria-label="Social links"><a href={c.socialLinks.github} target="_blank" rel="noopener noreferrer"><Github size={15}/> GitHub</a><a href={c.socialLinks.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin size={15}/> LinkedIn</a><a href={`mailto:${c.email}`}><Mail size={15}/> Email</a><a href="/sahilresume.pdf" target="_blank" rel="noopener noreferrer"><FileText size={15}/> Resume</a></nav></div><p className="b-bio">{c.about.bio}</p></section>
      <section className="b-section" id="b-projects"><div className="b-section-title"><span>01 / SELECTED PROJECTS</span><h2>Projects</h2></div><div className="b-projects">{projects.map((project,index)=><article key={project.title} className="b-project"><div className="b-project-number">0{index+1}</div><div><div className="b-project-heading"><h3>{project.title}</h3>{project.link&&<a href={project.link} target="_blank" rel="noopener noreferrer" aria-label={`Open ${project.title}`}><ArrowUpRight size={18}/></a>}</div><p>{project.description}</p><div className="b-tags">{project.tags.slice(0,4).map(tag=><span key={tag}>{tag}</span>)}</div></div></article>)}</div><Link className="b-more" href="/projects">View all work <ArrowUpRight size={16}/></Link></section>
      <section className="b-section" id="b-experience"><div className="b-section-title"><span>02 / THE JOURNEY</span><h2>Experience</h2></div><div>{c.experience.slice(0,4).map(job=><article className="b-job" key={job.company}><div className="b-job-icon"><Briefcase size={17}/></div><div><h3>{job.role}</h3><p>{job.company} · {job.location}</p></div><time>{job.period}</time></article>)}</div></section>
      <section className="b-section" id="b-skills"><div className="b-section-title"><span>03 / THE TOOLKIT</span><h2>Skills & tools</h2></div><div className="b-skill-grid"><Code2 size={18}/><div>{["Python","TypeScript","FastAPI","React Native","Next.js","LLMs & RAG","AWS","PostgreSQL","Docker","MongoDB"].map(skill=><span key={skill}>{skill}</span>)}</div></div></section>
      <section className="b-section b-contact" id="b-contact"><div className="b-section-title"><span>04 / SAY HELLO</span><h2>Let&apos;s build something.</h2></div><p>Have a role, project, or interesting problem in mind?</p><a href={`mailto:${c.email}`} className="b-email">{c.email} <ArrowUpRight size={19}/></a></section></main><footer className="b-footer"><span>© {new Date().getFullYear()} {c.name}</span><Link href="/preview">Choose another version ↗</Link></footer>
    </div><nav className="b-rail" aria-label="Version B sections"><a href="#b-about" aria-label="About">SG</a><a href="#b-projects" aria-label="Projects"><Code2 size={17}/></a><a href="#b-experience" aria-label="Experience"><Briefcase size={17}/></a><a href="#b-contact" aria-label="Contact"><Mail size={17}/></a></nav>
  </div>;
}
