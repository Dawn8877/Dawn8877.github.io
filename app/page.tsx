"use client";

import { useState } from "react";

type Language = "zh" | "en";

const copy = {
  zh: {
    nav: ["现在", "研究", "市场", "构建", "项目", "日报"],
    eyebrow: "PERSONAL DIGITAL LAB / 01",
    titleA: "把好奇心变成",
    titleB: "可验证的信号。",
    intro:
      "Dawn 的个人数字实验室：关于 AI、机器人、市场与 agent 的持续研究、构建和复盘。",
    explore: "探索实验室",
    github: "查看 GitHub",
    signal: "当前信号",
    updated: "持续更新",
    status: "运行中",
    sections: [
      {
        id: "now",
        no: "01",
        title: "Now",
        cn: "我正在追踪的方向",
        description: "把注意力放在会改变未来三到五年的变量上。",
        items: ["AI agents 与研究工作流", "具身智能与机器人", "AI 基础设施与半导体", "中国资产、港股和美股主题"],
      },
      {
        id: "research",
        no: "02",
        title: "Research",
        cn: "问题比答案更重要",
        description: "论文、阅读笔记、模型实验，以及那些值得被长期追问的问题。",
        items: ["Agent 能否形成可靠的长期记忆？", "机器人智能的可扩展边界在哪里？", "如何用更少的噪声理解市场叙事？"],
      },
      {
        id: "market",
        no: "03",
        title: "Market Notes",
        cn: "观察，不荐股",
        description: "围绕产业、估值、风险偏好与交易纪律的市场笔记和复盘。",
        items: ["AI infra / compute cycle", "Robotics / physical intelligence", "Semiconductors / supply chain", "China, HK & US market regimes"],
      },
      {
        id: "build",
        no: "04",
        title: "Build Log",
        cn: "让想法留下可运行的痕迹",
        description: "用 agent 把一个描述变成原型、工具或系统，也记录失败的路径。",
        items: ["从 prompt 到产品的 agent workflow", "个人信息流与每日简报", "研究、写作与决策的协作工具"],
      },
    ],
    projectsTitle: "GitHub Projects",
    projectsText: "代码是实验的证据；这里会逐步把项目翻译成更容易理解的故事。",
    projectsCta: "前往 Dawn8877 / GitHub",
    briefTitle: "Daily Brief",
    briefText: "每天一页，过滤噪声，留下值得继续思考的变量。",
    briefTags: ["科技与 AI", "机器人", "中国市场", "全球市场"],
    briefStatus: "下一步：接入自动化信息流",
    footer: "Built as an evolving system, not a finished page.",
  },
  en: {
    nav: ["Now", "Research", "Markets", "Build", "Projects", "Brief"],
    eyebrow: "PERSONAL DIGITAL LAB / 01",
    titleA: "Turning curiosity into",
    titleB: "signals you can test.",
    intro:
      "Dawn’s personal digital lab — ongoing research, building, and reflection across AI, robotics, markets, and agents.",
    explore: "Explore the lab",
    github: "View GitHub",
    signal: "LIVE SIGNAL",
    updated: "Continuously evolving",
    status: "ACTIVE",
    sections: [
      {
        id: "now",
        no: "01",
        title: "Now",
        cn: "What I am tracking",
        description: "Attention directed at variables that may shape the next three to five years.",
        items: ["AI agents & research workflows", "Embodied intelligence & robotics", "AI infrastructure & semiconductors", "China, Hong Kong & US market themes"],
      },
      {
        id: "research",
        no: "02",
        title: "Research",
        cn: "Questions worth keeping",
        description: "Papers, reading notes, model experiments, and questions with a longer time horizon.",
        items: ["Can agents sustain reliable long-term memory?", "Where are the scaling limits of robot intelligence?", "How can market narratives be read with less noise?"],
      },
      {
        id: "market",
        no: "03",
        title: "Market Notes",
        cn: "Observation, not recommendations",
        description: "Notes on industries, valuation, risk appetite, and the discipline of reviewing decisions.",
        items: ["AI infra / compute cycle", "Robotics / physical intelligence", "Semiconductors / supply chain", "China, HK & US market regimes"],
      },
      {
        id: "build",
        no: "04",
        title: "Build Log",
        cn: "Ideas that leave a running trace",
        description: "Using agents to turn a description into prototypes, tools, and systems — including the failed paths.",
        items: ["Agent workflows from prompt to product", "Personal information flows & daily briefs", "Tools for research, writing & decisions"],
      },
    ],
    projectsTitle: "GitHub Projects",
    projectsText: "Code is evidence of the experiment. Over time, each project will become a clearer human story.",
    projectsCta: "Visit Dawn8877 / GitHub",
    briefTitle: "Daily Brief",
    briefText: "One page a day: filter noise, retain variables worth tracking.",
    briefTags: ["Tech & AI", "Robotics", "China markets", "Global markets"],
    briefStatus: "Next: connect an automated signal flow",
    footer: "Built as an evolving system, not a finished page.",
  },
};

export default function Home() {
  const [language, setLanguage] = useState<Language>("zh");
  const t = copy[language];

  return (
    <main>
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <header className="topbar">
        <a className="brand" href="#top" aria-label="Dawn Digital Lab home">
          <span className="brand-mark">D</span>
          <span>DAWN / LAB</span>
        </a>
        <nav aria-label="Main navigation">
          {t.nav.map((item, index) => (
            <a key={item} href={["#now", "#research", "#market", "#build", "#projects", "#brief"][index]}>
              {item}
            </a>
          ))}
        </nav>
        <button className="language" onClick={() => setLanguage(language === "zh" ? "en" : "zh")} aria-label="Switch language">
          <span className={language === "zh" ? "selected" : ""}>中</span><i />
          <span className={language === "en" ? "selected" : ""}>EN</span>
        </button>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow"><span className="pulse" /> {t.eyebrow}</p>
          <h1>{t.titleA}<em>{t.titleB}</em></h1>
          <p className="intro">{t.intro}</p>
          <div className="hero-actions">
            <a className="button primary" href="#now">{t.explore} <span>↘</span></a>
            <a className="button quiet" href="https://github.com/Dawn8877" target="_blank" rel="noreferrer">{t.github} <span>↗</span></a>
          </div>
        </div>
        <div className="signal-map" aria-label="A decorative data signal map">
          <div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="orbit orbit-three" />
          <div className="signal-line line-one" /><div className="signal-line line-two" /><div className="signal-line line-three" />
          <div className="signal-node node-one" /><div className="signal-node node-two" /><div className="signal-node node-three" />
          <div className="map-label label-one">RESEARCH</div><div className="map-label label-two">MARKETS</div><div className="map-label label-three">BUILD</div>
          <div className="signal-card"><span>{t.signal}</span><strong>04</strong><p>{t.updated}</p><b>{t.status}</b></div>
        </div>
      </section>

      <section className="section-grid" aria-label="Digital lab sections">
        {t.sections.map((section, index) => (
          <article className={`lab-card card-${index + 1}`} id={section.id} key={section.id}>
            <div className="card-top"><span>{section.no}</span><span className="card-index">0{index + 1}</span></div>
            <h2>{section.title}</h2>
            <p className="card-cn">{section.cn}</p>
            <p className="description">{section.description}</p>
            <ul>{section.items.map((item) => <li key={item}><i />{item}</li>)}</ul>
            <a href="#top" className="card-arrow" aria-label={`Explore ${section.title}`}>↗</a>
          </article>
        ))}
      </section>

      <section className="feature-grid">
        <article className="projects-panel" id="projects">
          <div className="panel-kicker"><span>05</span> / OPEN SOURCE TRACE</div>
          <h2>{t.projectsTitle}</h2>
          <p>{t.projectsText}</p>
          <div className="repo-window">
            <div className="window-head"><span /><span /><span /><b>github.com/Dawn8877</b></div>
            <div className="repo-row"><code>~/experiments</code><span>coming online</span></div>
            <div className="repo-row"><code>~/market-notes</code><span>in progress</span></div>
          </div>
          <a className="text-link" href="https://github.com/Dawn8877" target="_blank" rel="noreferrer">{t.projectsCta} <span>↗</span></a>
        </article>
        <article className="brief-panel" id="brief">
          <div className="panel-kicker"><span>06</span> / SIGNAL COMPRESSION</div>
          <div className="brief-orbit" />
          <h2>{t.briefTitle}</h2>
          <p>{t.briefText}</p>
          <div className="tags">{t.briefTags.map((tag) => <span key={tag}>{tag}</span>)}</div>
          <div className="brief-footer"><i className="pulse" /> {t.briefStatus}</div>
        </article>
      </section>

      <footer><span>© 2026 DAWN</span><p>{t.footer}</p><a href="#top">BACK TO TOP ↑</a></footer>
    </main>
  );
}
