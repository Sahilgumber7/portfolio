import type {Metadata} from "next";
import PageIntro from "@/components/PageIntro";
import {portfolioConfig as c} from "@/config/portfolio.config";
export const metadata:Metadata={title:"Experience"};
export default function Experience(){return <div className="inner-page"><PageIntro eyebrow="WORK HISTORY" title="Where I've worked"/><div className="timeline">{c.experience.map((e,i)=><article className="timeline-row" key={e.company}><div className="timeline-date"><span className="timeline-dot"/>{e.period}{i===0&&<span className="current-tag">CURRENT</span>}</div><div><p className="eyebrow">{e.company}</p><h2>{e.role}</h2><p>{e.description}</p></div></article>)}</div></div>}
