import type {Metadata} from "next";
import PageIntro from "@/components/PageIntro";
import {portfolioConfig as c} from "@/config/portfolio.config";
export const metadata:Metadata={title:"Education"};
export default function Education(){return <div className="inner-page"><PageIntro eyebrow="THE FOUNDATION" title="Education"/><div className="education-grid">{c.education.map((e,i)=><article className="education-card" key={e.institution}><div className="education-mark">{i===0?"8.0":"88"}<span>{i===0?"CGPA":"%"}</span></div><p className="eyebrow">{e.period}</p><h2>{e.degree}</h2><h3>{e.institution}</h3><p>{e.description}</p></article>)}</div></div>}
