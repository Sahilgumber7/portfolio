import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Choose a portfolio direction", robots: { index: false, follow: false } };

export default function PreviewIndex() {
  return <div className="variant-page variant-chooser">
    <div className="chooser-top"><span>SAHIL GUMBER / PORTFOLIO STUDY</span><Link href="/">Current site ↗</Link></div>
    <div className="chooser-intro"><p>Two directions. One portfolio.</p><h1>Choose the version that feels like you.</h1><span>Each preview includes your work, experience, resume, and contact links. Your current homepage stays available while you decide.</span></div>
    <div className="chooser-grid">
      <Link href="/preview/a" className="chooser-card chooser-a"><span>VERSION A / CINEMATIC</span><strong>Bold type.<br/>Electric blue.<br/>Big first impression.</strong><em>Explore A ↗</em></Link>
      <Link href="/preview/b" className="chooser-card chooser-b"><span>VERSION B / EDITORIAL</span><strong>Focused layout.<br/>Fine detail.<br/>Your work first.</strong><em>Explore B ↗</em></Link>
    </div>
  </div>;
}
