"use client";

import { useState } from "react";
import { labContent, type Language } from "../lib/lab-content";

const anchors = ["#now", "#research", "/market-notes", "#build", "#projects", "#brief"];

export default function Home() {
  const [language, setLanguage] = useState<Language>("zh");
  const t = labContent[language];

  return (
    <main>
      <header className="topbar">
        <a className="brand" href="#top" aria-label="Reese Digital Lab home">Reese</a>
        <nav aria-label="Main navigation">
          {t.nav.map((item, index) => <a key={item} href={anchors[index]}>{item}</a>)}
        </nav>
        <div className="nav-actions">
          <a className="studio-link" href="/studio">Studio</a>
          <button className="language" onClick={() => setLanguage(language === "zh" ? "en" : "zh")} aria-label="Switch language">
            <span className={language === "zh" ? "selected" : ""}>中</span><i /><span className={language === "en" ? "selected" : ""}>EN</span>
          </button>
        </div>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="overline">RESEARCH · MARKETS · AGENTS</p>
          <h1>{t.titleA}<em>{t.titleB}</em></h1>
          <p className="intro">{t.intro}</p>
          <div className="hero-actions">
            <a className="button primary" href="#now">{t.explore} <span>→</span></a>
            <a className="button secondary" href="https://github.com/Dawn8877" target="_blank" rel="noreferrer">{t.github} <span>↗</span></a>
          </div>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="art-circle circle-a" /><div className="art-circle circle-b" /><div className="art-circle circle-c" />
          <div className="art-note note-one">observe</div><div className="art-note note-two">build</div><div className="art-note note-three">reflect</div>
          <div className="art-card"><span>{t.heroCardLabel}</span><strong>∞</strong><p>{t.heroCardText}</p></div>
        </div>
      </section>

      <section className="section-grid" aria-label="Digital lab sections">
        {t.sections.map((section) => (
          <article className="lab-card" id={section.id} key={section.id}>
            <div className="card-top"><span>{section.no}</span><span>LAB NOTE</span></div>
            <h2>{section.title}</h2>
            <p className="card-cn">{section.cn}</p>
            <p className="description">{section.description}</p>
            <ul>{section.items.map((item) => <li key={item}>{item}</li>)}</ul>
            <a href={section.id === "market" ? "/market-notes" : "#top"} className="card-arrow" aria-label={`Explore ${section.title}`}>→</a>
          </article>
        ))}
      </section>

      <section className="market-notes" id="market-notes" aria-label="Market Notes review questions and trading discipline">
        <div className="market-notes-head"><p className="overline">MARKET NOTES / REVIEW LOOP</p><h2>{t.marketNoteTitle}</h2><p>{t.marketNoteIntro}</p></div>
        <div className="market-question-grid">{t.marketQuestions.map((note) => <article key={note.label}><span>{note.label}</span><h3>{note.title}</h3><p>{note.text}</p></article>)}</div>
        <div className="discipline"><div><p className="overline">REPEATABLE RULES</p><h3>{t.marketRulesTitle}</h3><a className="text-link" href="/market-notes">打开完整复盘 <span>→</span></a></div><ol>{t.marketRules.map((rule) => <li key={rule}>{rule}</li>)}</ol></div>
      </section>

      <section className="research-preview" aria-label="Latest research">
        <p className="overline">{t.researchPreviewMeta}</p>
        <h2>{t.researchPreviewTitle}</h2>
        <p>{t.researchPreviewText}</p>
        <a className="button primary" href="/research/bond-trading/">{t.researchPreviewCta} <span>→</span></a>
      </section>

      <section className="feature-grid">
        <article className="projects-panel" id="projects">
          <div className="panel-kicker">05 / OPEN SOURCE TRACE</div>
          <h2>{t.projectsTitle}</h2>
          <p>{t.projectsText}</p>
          <div className="repo-window">
            <div className="window-head"><span /><span /><span /><b>github.com/Dawn8877</b></div>
            <div className="repo-row"><code>~/experiments</code><span>{t.repoOne}</span></div>
            <div className="repo-row"><code>~/market-notes</code><span>{t.repoTwo}</span></div>
          </div>
          <a className="text-link" href="https://github.com/Dawn8877" target="_blank" rel="noreferrer">{t.projectsCta} <span>↗</span></a>
        </article>
        <article className="brief-panel" id="brief">
          <div className="panel-kicker">06 / DAILY BRIEF</div>
          <h2>{t.briefTitle}</h2>
          <p>{t.briefText}</p>
          <div className="tags">{t.briefTags.map((tag) => <span key={tag}>{tag}</span>)}</div>
          <div className="brief-footer">{t.briefStatus}</div>
        </article>
      </section>

      <section className="studio-banner">
        <p className="overline">FUTURE READY</p><h2>{t.studioTitle}</h2><p>{t.studioText}</p><a className="text-link" href="/studio">{t.studioCta} <span>→</span></a>
      </section>
      <footer><span>© 2026 Reese</span><p>{t.footer}</p><a href="#top">BACK TO TOP ↑</a></footer>
    </main>
  );
}
