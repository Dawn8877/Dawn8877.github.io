"use client";

import { useEffect, useRef, useState } from "react";

export default function Home() {
  const [exploring, setExploring] = useState(false);
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add("is-visible")), { threshold: 0.12 });
    root.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
    const cards = root.querySelectorAll<HTMLElement>(".spotlight-card");
    const move = (event: MouseEvent) => {
      const card = event.currentTarget as HTMLElement;
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--spot-x", `${event.clientX - rect.left}px`);
      card.style.setProperty("--spot-y", `${event.clientY - rect.top}px`);
    };
    cards.forEach((card) => card.addEventListener("mousemove", move));
    return () => { observer.disconnect(); cards.forEach((card) => card.removeEventListener("mousemove", move)); };
  }, []);

  return <main ref={rootRef} className={exploring ? "is-exploring" : ""}>
    <header className="topbar">
      <a className="brand" href="#top">Reese</a>
      <nav aria-label="Main navigation"><a href="#research">Research</a><a href="#market">Market Notes</a><a href="#build">Build Log</a></nav>
      <div className="nav-actions"><a className="studio-link" href="/studio">Studio</a><span className="language">中 / EN</span></div>
    </header>

    <section className="hero" id="top"><div className="hero-copy reveal is-visible">
      <p className="eyebrow">RESEARCH / MARKETS / AGENTS</p>
      <p className="hero-sub hero-sub-large">一个研究、市场观察与 agent 实验的个人数字实验室</p>
      <div className="hero-actions"><button className="button primary" onClick={() => setExploring(true)}>探索实验室 <span>↗</span></button><a className="button secondary" href="https://github.com/Dawn8877" target="_blank" rel="noreferrer">查看 GitHub <span>↗</span></a></div>
    </div></section>

    <div className="section-stack">
      <section className="lab-section reveal spotlight-card" id="research"><div className="section-number">01 / RESEARCH</div><div className="section-content"><h2>把问题留在桌面上。</h2><p>论文、阅读笔记、模型实验，以及还没有答案的长期问题。</p></div><div className="section-links"><a className="section-link" href="/research/bond-trading/">债券研究索引 <span>↗</span></a><a className="section-link" href="/research/options-strategy/">期权交易节目记录 <span>↗</span></a></div></section>
      <section className="lab-section reveal spotlight-card" id="market"><div className="section-number">02 / MARKET NOTES</div><div className="section-content"><h2>观察变化，记录判断。</h2><p>围绕 AI infra、机器人、半导体、中国资产、港股与美股的主题追踪和交易复盘。</p></div><a className="section-link" href="/market-notes">打开完整复盘 <span>↗</span></a></section>
      <section className="lab-section reveal spotlight-card" id="build"><div className="section-number">03 / BUILD LOG</div><div className="section-content"><h2>让想法变成可运行的东西。</h2><p>记录用 agent 做过什么、踩过什么坑，以及下一次如何做得更好。</p></div></section>
      <section className="lab-section reveal spotlight-card" id="projects"><div className="section-number">04 / GITHUB PROJECTS</div><div className="section-content"><h2>代码是思考留下的痕迹。</h2><p>自动或半自动聚合 GitHub 项目，用更友好的方式解释每个项目解决了什么问题。</p></div><a className="section-link" href="https://github.com/Dawn8877" target="_blank" rel="noreferrer">GitHub <span>↗</span></a></section>
      <section className="lab-section reveal spotlight-card" id="brief"><div className="section-number">05 / DAILY BRIEF</div><div className="section-content"><h2>每天留下一页。</h2><p>科技、AI、机器人、投资、股票、中国市场与全球市场的信号摘要。</p></div><div className="brief-line">AI · ROBOTICS · CHINA · GLOBAL</div></section>
    </div>
    <section className="studio-banner reveal"><p className="eyebrow">FUTURE READY</p><h2>进入 Studio</h2><a className="section-link" href="/studio">管理内容与 API 预留 <span>↗</span></a></section>
    <footer><span>© 2025 Reese · Built with curiosity</span><a href="#top">BACK TO TOP ↑</a></footer>
    <div className="transition-layer" aria-hidden={!exploring}><div className="transition-copy"><p className="eyebrow">REESE DIGITAL LAB</p><h2>实验室正在展开</h2><p>从一个问题开始，留下可以复盘的证据。</p><button className="button secondary" onClick={() => setExploring(false)}>返回实验室</button></div></div>
  </main>;
}
