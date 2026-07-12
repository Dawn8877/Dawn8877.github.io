import Link from "next/link";
import "./research.css";

const days = [
  { day: "DAY 01", title: "债券常识", items: ["债权 vs 股权", "利率债 / 信用债 / 可转债", "票息 / 资本利得 / 杠杆收益"] },
  { day: "DAY 02", title: "价格、利息与收益率", items: ["全价 = 净价 + 应计利息", "应计利息：面值 × 票面利率 × 计息天数 / 365", "到期收益率 YTM：现金流贴现率"] },
  { day: "DAY 03", title: "直接买债与买债基", items: ["银行间 / 交易所 / 柜台市场", "个人投资者的门槛与交易约束", "债基：组合分散、专业管理、流动性"] },
  { day: "DAY 04", title: "纯债基金家族", items: ["纯债：不投股票与新股申购", "中长期纯债 vs 短久期纯债", "短融 / 超短融 / 一年以内债券"] },
  { day: "DAY 05", title: "久期与杠杆", items: ["久期：现金流加权平均时间", "久期越长，利率敏感度越高", "质押式回购 / 融资成本 / 息差", "骑乘策略与滚动回购"] },
  { day: "DAY 06", title: "债券风险", items: ["利率风险", "信用风险", "流动性风险", "回购融资与资金链风险"] },
  { day: "DAY 07", title: "利率债：基本面", items: ["国债收益率曲线", "水平、斜率、期限利差", "GDP / CPI / 经济增长与通胀预期"] },
  { day: "DAY 08", title: "利率债：政策面", items: ["货币政策", "财政政策", "M2 / GDP / CPI", "政策 → 资金面 → 利率"] },
  { day: "DAY 09", title: "利率债：资金面", items: ["回购利率与资金松紧", "银行间资金利率", "流动性投放与资金季节性", "资金面 → 债券收益率"] },
  { day: "DAY 10", title: "信用债：宏观与行业", items: ["信用分析四只脚", "宏观 / 行业 / 发行人 / 流动性", "行业景气、政策环境、信用利差"] },
  { day: "DAY 11", title: "信用债：发行人", items: ["现金流与偿债来源", "盈利、负债、偿债能力", "城投债 vs 产业债", "城投：发行人 + 地方政府资质"] },
  { day: "DAY 12", title: "信用利差", items: ["利差 = 风险补偿", "城投：区域分化", "产业：行业分化", "信用风险变化 → 利差变化"] },
  { day: "DAY 13", title: "数据与信息源", items: ["国债收益率与收益率曲线", "基本面 / 政策面 / 资金面数据", "发行人信用资料与债券指数", "机构研究：观点与证据分开"] },
];

export default function BondTradingResearch() {
  return <main className="research-page"><Link href="/" className="research-back">← Reese / Research</Link><p className="research-kicker">READING INDEX · FIXED INCOME · DAY 01–13</p><h1>债券研究员<br />知识索引</h1><p className="research-lead">《30天成为债券研究员》Day 1–13 · 只保留复习触发词。</p><section className="research-section"><p className="research-label">MEMORY MAP</p><div className="day-grid">{days.map((entry) => <article key={entry.day} className="day-card"><p>{entry.day}</p><h2>{entry.title}</h2><ul>{entry.items.map((item) => <li key={item}>{item}</li>)}</ul></article>)}</div></section><section className="research-section"><p className="research-label">REVIEW ORDER</p><div className="review-tags"><span>债券是什么</span><span>怎么定价</span><span>怎么买与怎么配</span><span>利率债三面</span><span>信用债四脚</span><span>去哪找数据</span></div></section><footer className="research-footer">Source: private reading materials and personal learning dialogue. Educational research only, not investment advice.</footer></main>;
}
