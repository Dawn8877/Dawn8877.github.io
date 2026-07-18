"use client";

import { useEffect, useRef, useState } from "react";

type Language = "zh" | "en";

const content = {
  zh: {
    nav: ["Research", "Market Notes", "Build Log"],
    heroTitle: "把好奇心变成值得验证的信号。",
    heroSub: "一个研究、市场观察与 agent 实验的个人数字实验室。",
    explore: "探索实验室",
    github: "查看 GitHub",
    research: { label: "01 / RESEARCH", title: "把问题留在桌面上。", text: "论文、阅读笔记、模型实验，以及还没有答案的长期问题。" },
    market: { label: "02 / MARKET NOTES", title: "观察变化，记录判断。", text: "围绕 AI infra、机器人、半导体、中国资产、港股与美股的主题追踪和交易复盘。" },
    build: { label: "03 / BUILD LOG", title: "让想法变成可运行的东西。", text: "记录用 agent 做过什么、踩过什么坑，以及下一次如何做得更好。" },
    projects: { label: "04 / GITHUB PROJECTS", title: "代码是思考留下的痕迹。", text: "自动或半自动聚合 GitHub 项目，用更友好的方式解释每个项目解决了什么问题。" },
    brief: { label: "05 / DAILY BRIEF", title: "每天留下一页。", text: "科技、AI、机器人、投资、股票、中国市场与全球市场的信号摘要。" },
    open: "打开研究索引",
    studio: "进入 Studio",
    overlayTitle: "实验室正在展开",
    overlayText: "从一个问题开始，留下可以复盘的证据。",
    close: "返回实验室",
    footer: "© 2025 Reese · Built with curiosity",
  },
  en: {
    nav: ["Research", "Market Notes", "Build Log"],
    heroTitle: "Turn curiosity into signals worth testing.",
    heroSub: "A personal digital lab for research, market observation, and agent experiments.",
    explore: "Explore the lab",
    github: "View GitHub",
    research: { label: "01 / RESEARCH", title: "Keep the questions on the table.", text: "Papers, reading notes, model experiments, and long-horizon questions without easy answers." },
    market: { label: "02 / MARKET NOTES", title: "Observe change. Record judgment.", text: "Theme tracking and trade reviews across AI infrastructure, robotics, semiconductors, China, Hong Kong, and US markets." },
    build: { label: "03 / BUILD LOG", title: "Make ideas runnable.", text: "What agents built, what broke, and what the next iteration should do better." },
    projects: { label: "04 / GITHUB PROJECTS", title: "Code is a trace of thought.", text: "A friendlier layer over GitHub projects: what each one does and why it exists." },
    brief: { label: "05 / DAILY BRIEF", title: "Leave one page every day.", text: "A compact signal brief across technology, AI, robotics, investing, stocks, China, and global markets." },
    open: "Open research index",
    studio: "Enter Studio",
    overlayTitle: "The lab is opening",
    overlayText: "Start with a question. Leave evidence you can revisit.",
    close: "Return to the lab",
    footer: "© 2025 Reese · Built with curiosity",
  },
} as const;

const sections = ["research", "market", "build", "projects", "brief"] as const;

export default function Home() {
  const [language, setLanguage] = useState<Language>("zh");
  const [exploring, setExploring] = useState(false);
  const rootRef = useRef<HTMLElement>(null);
  const t = content[language];

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add("is-visible");
      });
    }, { threshold: 0.12 });
    root.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

    const cards = root.querySelectorAll<HTMLElement>(".spotlight-card");
    const move = (event: MouseEvent) => {
      const card = event.currentTarget as HTMLElement;
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--spot-x", `${event.clientX - rect.left}px`);
      card.style.setProperty("--spot-y", `${event.clientY - rect.top}px`);
    };
    cards.forEach((card) => card.addEventListener("mousemove", move));
    return () => {
      observer.disconnect();
      cards.forEach((card) => card.removeEventListener("mousemove", move));
    };
  }, []);

  useEffect(() => {
    if (!exploring) return;
    const timer = window.setTimeout(() => setExploring(false), 1050);
    return () => window.clearTimeout(timer);
  }, [exploring]);

  return (
    <main ref={rootRef} className={exploring ? "is-exploring" : ""}>
      <header className="topbar">
        <a className="brand" href="#top" aria-label="Reese Digital Lab">Reese</a>
        <nav aria-label="Main navigation">
          {t.nav.map((item, index) => <a key={item} href={`#${sections[index]}`}>{item}</a>)}
        </nav>
        <div className="nav-actions">
          <a className="studio-link" href="/studio">Studio</a>
          <button className="language" onClick={() => setLanguage(language === "zh" ? "en" : "zh")} aria-label="Switch language">{language === "zh" ? "中 / EN" : "中 / EN"}</button>
        </div>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy reveal is-visible">
          <p className="eyebrow">RESEARCH / MARKETS / AGENTS</p>
          <h1 aria-label={t.heroTitle}>{t.heroTitle.split("").map((char, index) => <span key={`${char}-${index}`} style={{ "--char-index": index } as React.CSSProperties}>{char === " " ? "\u00a0" : char}</span>)}</h1>
          <p className="hero-sub">{t.heroSub}</p>
          <div className="hero-actions">
            <button className="button primary" onClick={() => setExploring(true)}>{t.explore}<span>↗</span></button>
            <a className="button secondary" href="https://github.com/Dawn8877" target="_blank" rel="noreferrer">{t.github}<span>↗</span></a>
          </div>
        </div>
      </section>

      <div className="section-stack">
        {sections.map((id) => {
          const item = t[id];
          return <section className="lab-section reveal spotlight-card" id={id} key={id}>
            <div className="section-number">{item.label}</div>
            <div className="section-content"><h2>{item.title}</h2><p>{item.text}</p></div>
            {id === "research" && <a className="section-link" href="/research/bond-trading/">{t.open}<span>↗</span></a>}
            {id === "projects" && <a className="section-link" href="https://github.com/Dawn8877" target="_blank" rel="noreferrer">GitHub<span>↗</span></a>}
            {id === "brief" && <div className="brief-line">AI · ROBOTICS · CHINA · GLOBAL</div>}
          </section>;
        })}
      </div>

      <section className="studio-banner reveal">
        <p className="eyebrow">FUTURE READY</p><h2>{t.studio}</h2><a className="section-link" href="/studio">{t.studio}<span>↗</span></a>
      </section>
      <footer><span>{t.footer}</span><a href="#top">BACK TO TOP ↑</a></footer>

      <div className="transition-layer" aria-hidden={!exploring}><div className="transition-copy"><p className="eyebrow">REESE DIGITAL LAB</p><h2>{t.overlayTitle}</h2><p>{t.overlayText}</p><button className="button secondary" onClick={() => setExploring(false)}>{t.close}</button></div></div>
    </main>
  );
}
