import type {Metadata} from "next";
import {Cpu,Code2,Database,Workflow} from "lucide-react";
import PageIntro from "@/components/PageIntro";
import {portfolioConfig as c} from "@/config/portfolio.config";
export const metadata:Metadata={title:"Skills"};
const groups=[{title:"AI & integrations",icon:Cpu,items:c.skills.aiIntegrations},{title:"Languages",icon:Code2,items:c.skills.programmingLanguages},{title:"Frameworks",icon:Workflow,items:c.skills.frameworks},{title:"Cloud & tools",icon:Database,items:c.skills.tools}];
export default function Skills(){return <div className="inner-page"><PageIntro eyebrow="MY TOOLKIT" title="What I work with"/><div className="skills-grid">{groups.map(g=><section className="skill-panel" key={g.title}><g.icon size={34} strokeWidth={1}/><h2>{g.title}</h2><ul>{g.items.map(i=><li key={i.name}>{i.name}</li>)}</ul></section>)}</div></div>}
