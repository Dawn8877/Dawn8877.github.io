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

const optionSnapshot = [
  ["NBIS 隔夜价", "$148.22", "文中约 $170，价格条件已变化"],
  ["标的 IV", "153.53%", "IV Rank 78.61，IV Percentile 96.83"],
  ["30 日 HV", "143.57%", "IV 高，但实际波动同样极高"],
  ["Put / Call 成交量比", "1.30", "7 月 29 日；文中 1.77 未复现"],
  ["Put / Call 持仓量比", "1.22", "7 月 28 日；持仓数据 T-1"],
  ["期权总持仓", "148.94 万张", "流动性主张大体成立"],
];

export default function MarketNotesPage() {
  return (
    <main className="market-page">
      <header className="market-page-top">
        <a className="brand" href="/">Reese</a>
        <a className="text-link" href="/">返回 Reese <span>↗</span></a>
      </header>

      <section className="market-page-hero">
        <p className="overline">MARKET NOTES / REVIEW ARCHIVE</p>
        <h1>交易纪律 · 复盘簿</h1>
        <p>把真实交易拆成事实、执行、纪律和下一步动作。这里不追求漂亮结论，只留下能在下一次压力时刻救命的规则。</p>
        <nav className="market-section-nav" aria-label="Market Notes 分类">
          <a href="#reviews">交易复盘</a>
          <a href="#options">期权</a>
        </nav>
      </section>

      <section className="market-rule-ledger">
        <div><p className="overline">REPEATABLE RULES</p><h2>先把规则放在交易前面</h2></div>
        <ol>{rules.map((rule) => <li key={rule}>{rule}</li>)}</ol>
      </section>

      <section className="review-archive" id="reviews">
        <div className="archive-heading"><p className="overline">TRADE REVIEWS</p><h2>交易复盘</h2></div>

        <article className="review-card">
          <div className="review-meta"><span>2026-07-15</span><span>REVIEW</span></div>
          <h2>年度交易复盘任务：收益、亏损来源与成功时间段</h2>
          <div className="review-dialogue">
            <div><span>原始提问</span><p>复盘今日交易，提取今年每月收益，找出导致重大损失的交易、正确决策，以及更容易成功的交易时间段。</p></div>
            <div><span>回答摘要</span><p>复盘区间为 2026-01-01 至 2026-07-15，共 92 笔成交，主要从 2026-05-06 开始；采用 FIFO 已实现盈亏，并估算订单费用，不等同于券商官方净值收益率。</p></div>
          </div>
          <p className="review-summary">今日 07709 的 T 交易：买入 600 股，均价 79.46；卖出 600 股，均价 80.50；毛利约 +624 HKD。最重要的动作不是盈利本身，而是最后清仓为 0 股，没有把 T 单拖成隔夜赌注。</p>
          <div className="review-columns">
            <div><h3>复盘要点</h3><ul><li>按月统计 HKD / USD 费用后的净盈亏，并区分账户净值收益。</li><li>将重大亏损按品种、杠杆、追高、隔夜、亏损后加仓等标签归因。</li><li>结果与过程分开：无计划但盈利不自动代表高质量，止损亏损也可能是正确执行。</li><li>对比开盘、午盘、尾盘、隔夜前的胜率、平均盈亏与回撤。</li><li>07709 的正确行为是清仓；弱点是计划尚未足够硬之前在高位进入 600 股。</li></ul></div>
            <div><h3>下一步跟踪</h3><ul><li>导出 2026 全部订单与成交，生成按月 HKD / USD 净盈亏表。</li><li>建立亏损归因表：品种、方向、杠杆、持仓时长、入场时间、退出原因、规则违规。</li><li>建立时间段成功率表：胜率、盈亏比、平均持仓时间与最大回撤。</li><li>将交易分为计划内执行、计划外冲动、风险清理；只扩大第一类。</li></ul></div>
          </div>
        </article>

        <article className="review-card">
          <div className="review-meta"><span>260717-0729</span><span>TRADE REVIEW</span></div>
          <h2>杠杆 ETF 与 0DTE：方向不差，执行失控</h2>
          <div className="review-dialogue">
            <div><span>复盘区间</span><p>2026-07-17 至 2026-07-21，真实账户成交，重点覆盖 SOXL、SOXS、SOXL 126P、MU、MUD 与 07709。</p></div>
            <div><span>一句话结论</span><p>方向敏感度和部分止盈能力存在，但高频切换多空、追赶亏损和使用不适合作息的末日期权，放大了交易损失。</p></div>
          </div>
          <p className="review-summary">胜点：MU 两轮交易、SOXL 反弹止盈、07709 当日清仓。败点：SOXL/SOXS 双向反复、126P 从 $2.40 跌至 $0.24，以及把“权利金便宜”当成低风险。</p>
          <div className="review-columns">
            <div><h3>执行问题</h3><ul><li>同一段行情内反复多空切换，典型 SOXL 亏损交易包括 129.70→123.02、130.76→119.50、135.80→129.15。</li><li>杠杆 ETF 同时承担方向判断和短线择时，价差、滑点和错误时点叠加。</li><li>无法持续盯盘时仍使用 0DTE put，时间价值损耗与执行条件不匹配。</li><li>亏损后缺少交易次数上限，容易用新仓位追赶前一笔亏损。</li></ul></div>
            <div><h3>下一步规则</h3><ul><li>SOXL / SOXS 同时只做一个方向。</li><li>单笔达到预设亏损后，当天停止同一标的交易。</li><li>无法盯盘时不做 0DTE，不买深度虚值末日期权。</li><li>入场前写清价格、止损、目标和最晚退出时间。</li></ul></div>
          </div>
        </article>
      </section>

      <section className="option-archive" id="options">
        <div className="archive-heading"><p className="overline">OPTIONS</p><h2>期权</h2><p>把权利金、波动率与最大亏损放在同一张桌上。高 IV 是风险定价，不是免费收益。</p></div>

        <article className="review-card option-review-card">
          <div className="review-meta"><span>2026-07-30</span><span>NBIS / BULLISH IRON CONDOR</span></div>
          <h2>高 IV 不是免费午餐：NBIS 卖方策略复核</h2>
          <div className="option-verdict"><span>客观结论</span><p>结构有逻辑，但当前不能只凭“基本面好 + IV 极高”执行。它是有限风险、偏多的短波动交易，不是低风险收租；是否值得做，最终取决于具体行权价、价差宽度、净权利金、最大亏损和事件日历。</p></div>

          <div className="option-snapshot" aria-label="NBIS 期权数据快照">
            {optionSnapshot.map(([label, value, note]) => <div key={label}><span>{label}</span><strong>{value}</strong><p>{note}</p></div>)}
          </div>
          <p className="data-caption">富途 OpenD 快照：2026-07-30 15:15 HKT。美股处于 overnight，期权成交与持仓统计主要对应最近一个完整交易日，持仓量有 T-1 延迟。</p>

          <div className="review-columns option-columns">
            <div><h3>策略成立的部分</h3><ul><li>Bull Put Spread 比裸卖 Put 更适合高波动标的，Long Put 把崩跌时的最大损失锁定。</li><li>额外卖出远虚值 Call Spread 能增加净权利金，并小幅降低下侧最大亏损。</li><li>NBIS 周度到期日与约 149 万张总持仓，说明期权链已具备一定深度。</li><li>短 Put 选择 0.05-0.08 Delta、盈利约 50% 主动离场，体现了尾部和临近到期 Gamma 风险意识。</li></ul></div>
            <div><h3>文章忽略的风险</h3><ul><li>IV 约 153.5%，但 30 日 HV 同样达到 143.6%；保险贵，近期事故率也很高，波动率溢价并不宽。</li><li>7-14 DTE 的 Gamma 很高。一次跳空就可能迅速穿过短 Put，止损未必能按计划成交。</li><li>Call Spread 不是免费的下行保护：它只增加少量 credit，同时引入暴力反弹时的上侧亏损。</li><li>基本面合同支持长期逻辑，却不能阻止一到两周内受融资、交付、客户集中或情绪影响的跳空。</li><li>“确认止稳”没有量化定义，容易在下跌途中被主观解释成入场信号。</li></ul></div>
          </div>

          <div className="option-checklist">
            <h3>执行前必须补齐</h3>
            <ol><li>先核对到期日前是否跨财报、融资、解禁或重大客户事件；跨事件就按跳空交易处理。</li><li>把“止稳”写成可复现条件，例如收回关键价位、波动收窄并出现连续确认，而不是凭感觉抄底。</li><li>列出四条腿、组合 bid/ask、净 credit、两侧最大亏损、盈亏平衡点和保证金；缺一项不下单。</li><li>仓位按最大亏损计算，不按收到多少权利金计算；高股价对小账户首先意味着组合颗粒度更粗。</li><li>预先写明 50% 止盈、亏损或短腿 Delta 扩张后的退出规则，并避免把 7-14 DTE 拖到最后一天。</li></ol>
          </div>

          <div className="option-personal-note"><span>与 SPY Put 的区别</span><p>买入 Put 是支付权利金换取凸性，靠标的下跌或 IV 上升让期权升值；卖出平仓可以兑现价差，但这不叫“收权利金”。Bullish Iron Condor 才是净收权利金，同时承担区间外的有限亏损。两者的收益来源和时间价值方向相反。</p></div>

          <div className="source-row"><span>核验来源</span><a href="https://nebius.com/newsroom/nvidia-and-nebius-partner-to-scale-full-stack-ai-cloud">NVIDIA × Nebius</a><a href="https://nebius.com/newsroom/nebius-announces-multi-billion-dollar-agreement-with-microsoft-for-ai-infrastructure">Microsoft 合同</a><a href="https://nebius.com/newsroom/nebius-signs-new-ai-infrastructure-agreement-with-meta">Meta 合同</a></div>
        </article>
      </section>
    </main>
  );
}
