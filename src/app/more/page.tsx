import type {Metadata} from "next";
import PageIntro from "@/components/PageIntro";
import ProjectVisual from "@/components/ProjectVisual";
import {portfolioConfig as c} from "@/config/portfolio.config";
export const metadata:Metadata={title:"Community"};
export default function Community(){return <div className="inner-page"><PageIntro eyebrow="SIDE PROJECT / COMMUNITY" title="IndianSkyImages" description="A place to share the sky. Over 1,500 images, mapped by location."/><ProjectVisual title="IndianSkyImages"/><div className="community-links"><a href="https://indian-sky-images.vercel.app" target="_blank" rel="noopener noreferrer">Explore the project +</a>{c.moreLinks.map(l=><a key={l.title} href={l.link} target="_blank" rel="noopener noreferrer">{l.title} +</a>)}</div></div>}
