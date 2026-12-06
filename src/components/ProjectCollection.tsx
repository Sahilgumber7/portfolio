"use client";
import { useState } from "react";
import ProjectsCard from "./ProjectsCard";
import { portfolioConfig as c } from "@/config/portfolio.config";
const groups=[{id:"featured",label:"Featured",items:[c.projects[1],c.projects[2],c.projects[0],c.professionalProjects[0]]},{id:"personal",label:"Personal",items:c.projects},{id:"professional",label:"Professional",items:c.professionalProjects},{id:"freelance",label:"Freelance",items:c.clientProjects}];
export default function ProjectCollection(){const [active,setActive]=useState("featured");const group=groups.find(g=>g.id===active)!;return <div><div className="project-filters" aria-label="Filter projects">{groups.map(g=><button key={g.id} type="button" aria-pressed={active===g.id} onClick={()=>setActive(g.id)}>{g.label}<span>{g.items.length}</span></button>)}</div><p className="sr-only" role="status">Showing {group.items.length} {group.label.toLowerCase()} projects</p><div className="showcase-grid">{group.items.map((p,i)=><ProjectsCard key={p.title} value={p} num={i}/>)}</div></div>}
