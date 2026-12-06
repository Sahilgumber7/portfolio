import ProjectVisual from "./ProjectVisual";
interface Props {value:{title:string;description:string;tags:string[];link?:string};num:number}
const summaries:Record<string,string>={
 "Customer Support Engine":"An LLM support engine with retrieval, deterministic policy checks, and automated evaluations.",
 "TruckSarthi":"Fleet and driver management apps used by over 100 logistics companies. Built at KaptickVenture.",
 "TruckSarthi Driver":"The companion driver app for the TruckSarthi fleet-management platform.",
 "Resume.io":"Resume editing, PDF generation, and ML-based parsing for 25+ structured fields.",
 "IndianSkyImages":"A location-based photo community with interactive maps and ML-driven image tagging."
};
export default function ProjectsCard({value}:Props){
 const unavailable=value.title==="Couture by Sanginee"||value.title.startsWith("QuickITR");
 const label=value.link?.includes("github.com")?"View source":value.link?.includes("play.google.com")?"Google Play":"Visit website";
 return <article className="showcase-card"><ProjectVisual title={value.title}/><div className="showcase-body"><div className="showcase-title"><h3>{value.title}</h3>{value.link&&!unavailable&&<a href={value.link} target="_blank" rel="noopener noreferrer" aria-label={`${label}: ${value.title}`} className="project-open">{label}<span aria-hidden="true">+</span></a>}</div><p>{summaries[value.title]||value.description}</p><ul className="showcase-tags" aria-label="Technologies">{value.tags.map(tag=><li key={tag}>{tag}</li>)}</ul>{summaries[value.title]&&<details className="project-details"><summary>Project details</summary><p>{value.description}</p></details>}{unavailable&&<span className="demo-unavailable">Live demo currently unavailable</span>}{!value.link&&<span className="demo-unavailable">Professional contribution</span>}</div></article>;
}
