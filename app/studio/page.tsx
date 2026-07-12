import Link from "next/link";
import "./studio.css";

export default function StudioPage() {
  return <main className="studio-page"><Link href="/" className="studio-back">← Reese</Link><p className="studio-eyebrow">STUDIO / PLANNED</p><h1>Content, data, and APIs — ready for the next layer.</h1><p className="studio-lead">This page is the reserved entry point for Reese’s future editor. The public site remains fast and simple; the editing layer will be protected by sign-in.</p><div className="studio-grid"><section><span>01</span><h2>Content editor</h2><p>Create, update, reorder, and remove notes without touching code.</p></section><section><span>02</span><h2>Daily Brief API</h2><p>Connect trusted news, market, AI, and robotics sources through private server-side keys.</p></section><section><span>03</span><h2>Publishing flow</h2><p>Save drafts, review changes, then publish to the site in one step.</p></section></div><p className="studio-note">Implementation target: Vercel + authentication + database. API keys never belong in the browser or a public GitHub repository.</p></main>;
}
