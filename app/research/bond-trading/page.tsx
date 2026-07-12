import Link from "next/link";
import "./research.css";

const questions = [
  "不违约、持有到期时回报看似确定，为什么价格仍然变化？",
  "市场利率上升时，为什么新发固定利率债的票息更高？",
  "全价、净价、应计利息如何避免把时间流逝误读成交易收益？",
  "质押式回购为何能放大收益，也会放大什么风险？",
  "久期为什么同时是平均回本时间与利率敏感度？",
];

export default function BondTradingResearch() {
  return <main className="research-page"><Link href="/" className="research-back">← Reese / Research</Link><p className="research-kicker">READING WORKBOOK · FIXED INCOME · JUL 2026</p><h1>从“固定回报”到<br />“可交易风险”</h1><p className="research-lead">《30天成为债券研究员》与个人 Gemini 学习对话的第一篇阅读工作簿。目标不是记术语，而是建立一条能继续推演的定价逻辑。</p><section className="research-section"><p className="research-label">QUESTION PATH</p><ol>{questions.map((question, index) => <li key={question}><span>0{index + 1}</span>{question}</li>)}</ol></section><section className="research-section"><p className="research-label">WORKING MODEL</p><div className="model-grid"><article><h2>价格与收益率</h2><p>固定现金流的现值取决于市场要求的收益率。要求收益率上升，价格下降；反之亦然。</p></article><article><h2>净价与全价</h2><p>全价 = 净价 + 应计利息。看行情以净价、收益率为主；交收支付的是全价。</p></article><article><h2>回购与杠杆</h2><p>收益率高于融资成本时可放大息差；资金利率、券价与融资可得性会同时决定风险。</p></article><article><h2>久期与凸性</h2><p>久期越长，利率敏感度越高。久期是近似的一阶工具，真实曲线还要看凸性。</p></article></div></section><section className="research-section caution"><p className="research-label">KEEP OPEN</p><h2>三条不能跳过的校验</h2><ul><li>课程里的市场规则与产品案例有历史时间点，需要用当前资料复核。</li><li>“收益率变动 × 久期”只适用于小幅变动的近似，不能替代完整定价。</li><li>短久期降低利率风险，不等于消除信用风险和流动性风险。</li></ul></section><section className="research-section"><p className="research-label">NEXT EXERCISES</p><ol className="exercise-list"><li>手算一笔 41 天计息的应计利息、净价与全价。</li><li>画出一只债券的价格—到期收益率曲线。</li><li>拆解一份债券基金季报：券种、杠杆、现金与久期线索。</li></ol></section><footer className="research-footer">Source: private reading materials and personal learning dialogue. This page is educational research, not investment advice.</footer></main>;
}
