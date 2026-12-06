export default function PageIntro({eyebrow,title,description}:{eyebrow:string;title:string;description?:string}) {
 return <header className="page-intro"><p className="eyebrow">{eyebrow}</p><h1>{title}<span className="accent">.</span></h1>{description&&<p className="intro-copy">{description}</p>}</header>;
}
