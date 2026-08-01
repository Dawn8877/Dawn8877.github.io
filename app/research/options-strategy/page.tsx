import Link from "next/link";

const sourceUrl = "https://www.tastylive.com/shows/tasty-extras/episodes/live-trades-with-tom-preston-07-15-2026";

export default function OptionsStrategyResearch() {
  return <main className="options-research-page">
    <Link href="/" className="research-back">← Reese / Research</Link>
    <p className="research-kicker">OPTIONS STUDY · SOURCE NOTE · JUL 15 2026</p>
    <h1>Live Trades with Tom Preston</h1>
    <p className="options-lead">一条来自 tastylive 的期权交易访谈节目记录，作为《Options as a Strategic Investment》的辅助学习材料。</p>

    <section className="options-meta"><div><span>节目</span><strong>tasty Extras</strong></div><div><span>日期</span><strong>2026-07-15</strong></div><div><span>时长</span><strong>约 24 分钟</strong></div><div><span>类型</span><strong>访谈 / 实盘交易 / 交易机制</strong></div></section>

    <section className="options-block"><p className="research-label">WHAT THIS IS</p><h2>它不是一堂从零开始的期权课。</h2><ul><li>节目形式是 Tom Preston 的交易访谈与 live trades 片段。</li><li>重点更可能在具体交易决策、执行过程和 trade mechanics，而不是完整讲解某一个期权策略。</li><li>适合用来观察“书里的策略如何进入真实交易流程”：标的选择、结构选择、风险边界、调整与退出。</li><li>节目页面没有公开文字 transcript；以下记录只保留网页和视频元数据能确认的内容，不把未知内容写成事实。</li></ul></section>

    <section className="options-block"><p className="research-label">LINK TO OPTIONS AS A STRATEGIC INVESTMENT</p><h2>听节目时重点对照这五层。</h2><div className="options-grid"><article><b>1 / 观点</b><p>交易者对标的、方向、波动率和时间的判断是什么？</p></article><article><b>2 / 结构</b><p>使用股票、买入期权、价差、卖方策略，还是组合结构？</p></article><article><b>3 / 风险</b><p>最大损失、盈亏平衡点、保证金、尾部风险和提前指派如何处理？</p></article><article><b>4 / Greeks</b><p>Delta、Gamma、Theta、Vega 里，哪一个是这笔交易真正暴露的风险？</p></article><article><b>5 / 管理</b><p>什么时候获利、止损、展期、减仓或承认原始假设失效？</p></article></div></section>

    <section className="options-block"><p className="research-label">TRADE EXTRACTION TEMPLATE</p><h2>后续听完一笔就记录一笔。</h2><div className="trade-template"><p>标的：</p><p>方向 / 观点：</p><p>到期日与行权价：</p><p>策略结构：</p><p>权利金 / 最大风险 / 盈亏平衡：</p><p>主要 Greeks 暴露：</p><p>入场理由：</p><p>调整与退出条件：</p><p>我的疑问：</p></div></section>

    <section className="options-source"><p className="research-label">PRIMARY SOURCE</p><a href={sourceUrl} target="_blank" rel="noreferrer">打开 tastylive 原始节目页面 ↗</a><p>节目页面：Live Trades with Tom Preston · tasty Extras。Options involve risk and are not suitable for all investors.</p></section>
  </main>;
}
