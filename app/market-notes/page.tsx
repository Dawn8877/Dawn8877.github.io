const rules = [
  "先论题，后仓位：不因一条新闻临时改变核心判断。",
  "仓位匹配不确定性：越看不懂，越不重仓；杠杆只会放大错误。",
  "价格与价值分开：上涨不等于变好，下跌也不自动等于便宜。",
  "不追逐错过：错过一笔交易的成本，低于做错一笔交易的成本。",
  "记录过程，不只记录盈亏：复盘决策质量、执行偏差与当时可获得的信息。",
  "每次复盘留下一个可执行改动：缩小仓位、延长观察期，或补一项证据。",
  "亏损后 24 小时内不加仓同类高波动品种，先让情绪与判断分离。",
  "杠杆 ETF / 两倍产品单次投入不超过总资金的 10%-15%。",
  "入场前写清买入价、止损价、目标价、最晚退出时间；缺一项就不交易。",
];

export default function MarketNotesPage() {
  return <main className="market-page"><header className="market-page-top"><a className="brand" href="/">Reese</a><a className="text-link" href="/">返回 Reese <span>↗</span></a></header>
    <section className="market-page-hero"><p className="overline">MARKET NOTES / REVIEW ARCHIVE</p><h1>交易纪律 · 复盘簿</h1><p>把真实交易拆成事实、执行、纪律和下一步动作。这里不追求漂亮结论，只留下能在下一次压力时刻救命的规则。</p></section>
    <section className="market-rule-ledger"><div><p className="overline">REPEATABLE RULES</p><h2>先把规则放在交易前面</h2></div><ol>{rules.map((rule) => <li key={rule}>{rule}</li>)}</ol></section>
    <section className="review-archive"><article className="review-card"><div className="review-meta"><span>2026-07-15</span><span>REVIEW</span></div><h2>年度交易复盘任务：收益、亏损来源与成功时间段</h2><div className="review-dialogue"><div><span>原始提问</span><p>复盘今日交易，提取今年每月收益，找出导致重大损失的交易、正确决策，以及更容易成功的交易时间段。</p></div><div><span>回答摘要</span><p>复盘区间为 2026-01-01 至 2026-07-15，共 92 笔成交，主要从 2026-05-06 开始；采用 FIFO 已实现盈亏，并估算订单费用，不等同于券商官方净值收益率。</p></div></div><p className="review-summary">今日 07709 的 T 交易：买入 600 股，均价 79.46；卖出 600 股，均价 80.50；毛利约 +624 HKD。最重要的动作不是盈利本身，而是最后清仓为 0 股，没有把 T 单拖成隔夜赌注。</p><div className="review-columns"><div><h3>复盘要点</h3><ul><li>按月统计 HKD / USD 费用后的净盈亏，并区分账户净值收益。</li><li>将重大亏损按品种、杠杆、追高、隔夜、亏损后加仓等标签归因。</li><li>结果与过程分开：无计划但盈利不自动代表高质量，止损亏损也可能是正确执行。</li><li>对比开盘、午盘、尾盘、隔夜前的胜率、平均盈亏与回撤。</li><li>07709 的正确行为是清仓；弱点是计划尚未足够硬之前在高位进入 600 股。</li></ul></div><div><h3>下一步跟踪</h3><ul><li>导出 2026 全部订单与成交，生成按月 HKD / USD 净盈亏表。</li><li>建立亏损归因表：品种、方向、杠杆、持仓时长、入场时间、退出原因、规则违规。</li><li>建立时间段成功率表：胜率、盈亏比、平均持仓时间与最大回撤。</li><li>将交易分为计划内执行、计划外冲动、风险清理；只扩大第一类。</li></ul></div></div></article></section>
  </main>;
}
