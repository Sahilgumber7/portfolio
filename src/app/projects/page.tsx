import type {Metadata} from "next";
import PageIntro from "@/components/PageIntro";
import ProjectCards from "@/components/ProjectsCard";
import {portfolioConfig as c} from "@/config/portfolio.config";
export const metadata:Metadata={title:"Projects"};
const sections=[{id:"personal",title:"Personal projects",description:"My own products and experiments.",projects:c.projects},{id:"professional",title:"Professional work",description:"Built with teams at PsyTech, KaptickVenture, and PYOP.",projects:c.professionalProjects},{id:"freelance",title:"Freelance work",description:"Websites for clients and their businesses.",projects:c.clientProjects}];
export default function Projects(){return <div className="inner-page"><PageIntro eyebrow="THE WORK" title="Things I've built"/><nav className="category-nav" aria-label="Project categories">{sections.map(s=><a key={s.id} href={`#${s.id}`}>{s.title}<span>{s.projects.length.toString().padStart(2,"0")}</span></a>)}</nav>{sections.map(s=><section className="project-section" id={s.id} key={s.id}><div className="section-heading"><div><h2>{s.title}</h2><p>{s.description}</p></div></div><div className="work-grid">{s.projects.map((p,i)=><ProjectCards key={p.title} value={p} num={i}/>)}</div></section>)}</div>}
