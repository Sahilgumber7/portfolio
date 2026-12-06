import type {Metadata} from "next";
import PageIntro from "@/components/PageIntro";
import ContactForm from "@/components/ContactForm";
import {portfolioConfig as c} from "@/config/portfolio.config";
export const metadata:Metadata={title:"Contact"};
export default function Contact(){return <div className="inner-page"><PageIntro eyebrow="START A CONVERSATION" title="Let's talk"/><div className="contact-grid"><div className="contact-info"><p>Have a role, a project, or a question?<br/>Send it over.</p><a href={`mailto:${c.email}`} className="contact-email">{c.email}</a><div className="contact-networks"><a href={c.socialLinks.github} target="_blank" rel="noopener noreferrer">GitHub +</a><a href={c.socialLinks.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn +</a></div><div className="contact-decoration" aria-hidden="true">@</div></div><div className="form-panel"><ContactForm/></div></div></div>}
