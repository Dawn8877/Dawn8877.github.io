export type Language = "zh" | "en";

type LabSection = { id: string; no: string; title: string; cn: string; description: string; items: string[] };
type LabCopy = {
  nav: string[]; titleA: string; titleB: string; intro: string; explore: string; github: string;
  heroCardLabel: string; heroCardText: string; sections: LabSection[]; projectsTitle: string; projectsText: string;
  projectsCta: string; repoOne: string; repoTwo: string; briefTitle: string; briefText: string; briefTags: string[];
  briefStatus: string; studioTitle: string; studioText: string; studioCta: string; footer: string;
  researchPreviewTitle: string; researchPreviewText: string; researchPreviewMeta: string; researchPreviewCta: string;
};

export const labContent: Record<Language, LabCopy> = {
  zh: {
    nav: ["现在", "研究", "市场", "构建", "项目", "日报"], titleA: "把好奇心变成", titleB: "值得验证的信号。",
    intro: "Reese 的个人数字实验室：关于 AI、机器人、市场与 agent 的持续研究、构建和复盘。",
    explore: "探索实验室", github: "查看 GitHub", heroCardLabel: "RESEARCH LOOP", heroCardText: "长期主义，持续迭代。",
    sections: [
      { id:"now", no:"01", title:"Now", cn:"我正在追踪的方向", description:"把注意力放在会改变未来三到五年的变量上。", items:["AI agents 与研究工作流", "具身智能与机器人", "AI 基础设施与半导体", "中国资产、港股和美股主题"] },
      { id:"research", no:"02", title:"Research", cn:"问题比答案更重要", description:"论文、阅读笔记、模型实验，以及值得被长期追问的问题。", items:["Agent 能否形成可靠的长期记忆？", "机器人智能的可扩展边界在哪里？", "如何用更少的噪声理解市场叙事？"] },
      { id:"market", no:"03", title:"Market Notes", cn:"观察，不荐股", description:"围绕产业、估值、风险偏好与交易纪律的市场笔记和复盘。", items:["AI infra / compute cycle", "Robotics / physical intelligence", "Semiconductors / supply chain", "China, HK & US market regimes"] },
      { id:"build", no:"04", title:"Build Log", cn:"让想法留下可运行的痕迹", description:"用 agent 把一个描述变成原型、工具或系统，也记录失败的路径。", items:["从 prompt 到产品的 agent workflow", "个人信息流与每日简报", "研究、写作与决策的协作工具"] },
    ],
    projectsTitle:"GitHub Projects", projectsText:"代码是实验的证据；这里会逐步把项目翻译成更容易理解的故事。", projectsCta:"前往 Reese 的 GitHub", repoOne:"准备中", repoTwo:"持续迭代", briefTitle:"Daily Brief", briefText:"每天一页，过滤噪声，留下值得继续思考的变量。", briefTags:["科技与 AI","机器人","中国市场","全球市场"], briefStatus:"下一步：接入自动化信息流", studioTitle:"为持续更新预留的空间。", studioText:"内容已经从页面中抽离；未来将在这里连接安全登录、内容增删改、数据源和私有 API。", studioCta:"查看 Studio 规划", footer:"Built as an evolving system, not a finished page。", researchPreviewTitle:"从“固定回报”到“可交易风险”", researchPreviewText:"《30天成为债券研究员》阅读工作簿：把利率、净价、回购杠杆与久期连成一条研究线。", researchPreviewMeta:"READING NOTE · FIXED INCOME · JUL 2026", researchPreviewCta:"阅读研究笔记",
  },
  en: {
    nav:["Now","Research","Markets","Build","Projects","Brief"], titleA:"Turning curiosity into", titleB:"signals worth testing.", intro:"Reese’s personal digital lab — ongoing research, building, and reflection across AI, robotics, markets, and agents.", explore:"Explore the lab", github:"View GitHub", heroCardLabel:"RESEARCH LOOP", heroCardText:"Long horizon. Continuous iteration.",
    sections:[
      { id:"now", no:"01", title:"Now", cn:"What I am tracking", description:"Attention directed at variables that may shape the next three to five years.", items:["AI agents & research workflows", "Embodied intelligence & robotics", "AI infrastructure & semiconductors", "China, Hong Kong & US market themes"] },
      { id:"research", no:"02", title:"Research", cn:"Questions worth keeping", description:"Papers, reading notes, model experiments, and questions with a longer time horizon.", items:["Can agents sustain reliable long-term memory?", "Where are the scaling limits of robot intelligence?", "How can market narratives be read with less noise?"] },
      { id:"market", no:"03", title:"Market Notes", cn:"Observation, not recommendations", description:"Notes on industries, valuation, risk appetite, and the discipline of reviewing decisions.", items:["AI infra / compute cycle", "Robotics / physical intelligence", "Semiconductors / supply chain", "China, HK & US market regimes"] },
      { id:"build", no:"04", title:"Build Log", cn:"Ideas that leave a running trace", description:"Using agents to turn a description into prototypes, tools, and systems — including the failed paths.", items:["Agent workflows from prompt to product", "Personal information flows & daily briefs", "Tools for research, writing & decisions"] },
    ],
    projectsTitle:"GitHub Projects", projectsText:"Code is evidence of the experiment. Over time, each project will become a clearer human story.", projectsCta:"Visit Reese’s GitHub", repoOne:"coming online", repoTwo:"in progress", briefTitle:"Daily Brief", briefText:"One page a day: filter noise, retain variables worth tracking.", briefTags:["Tech & AI","Robotics","China markets","Global markets"], briefStatus:"Next: connect an automated signal flow", studioTitle:"A space reserved for continuous updates.", studioText:"Content is already separated from the interface. This is where secure sign-in, editing, data sources, and private APIs will connect later.", studioCta:"View Studio plan", footer:"Built as an evolving system, not a finished page.", researchPreviewTitle:"From fixed cash flows to tradeable risk", researchPreviewText:"A reading workbook for 30 Days to Become a Bond Researcher — connecting rates, clean price, repo leverage, and duration.", researchPreviewMeta:"READING NOTE · FIXED INCOME · JUL 2026", researchPreviewCta:"Read the research note",
  },
};
