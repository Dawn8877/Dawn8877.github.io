# 高 IV 不是免费午餐：NBIS Bullish Iron Condor 复核

日期：2026-07-30  
分类：期权  
用途：策略复盘，不构成投资建议

## 客观结论

Bullish Iron Condor 的结构有逻辑：用 Bull Put Spread 收取较贵的下跌保险，再卖出更远的 Call Spread 增加 credit，并通过两侧买入期权锁定最大亏损。

但它不是低风险收租。当前不能只凭“NBIS 基本面好、IV 极高、Put 拥挤”执行。是否值得做，取决于具体四条腿、净权利金、价差宽度、最大亏损、组合流动性和事件日历。

## 富途数据复核

快照时间：2026-07-30 15:15 HKT。美股处于 overnight；期权成交和持仓统计主要对应最近一个完整交易日，持仓量有 T-1 延迟。

- NBIS 隔夜价：$148.22，文章使用约 $170，价格条件已经改变。
- 标的 IV：153.53%；IV Rank 78.61；IV Percentile 96.83。
- 30 日 HV：143.57%。IV 很高，但实际波动同样极高。
- Put/Call 成交量比：1.30（7 月 29 日）。
- Put/Call 持仓量比：1.22（7 月 28 日）。
- Call OI 约 67.12 万张，Put OI 约 81.82 万张，总持仓约 148.94 万张。

文章关于“期权较贵、Put 更拥挤、期权链成熟”的方向大体成立，但文中的 1.77/1.74 比率没有在当前富途口径中复现，且多个数字似乎混用了不同日期。

## 策略成立的部分

1. Bull Put Spread 比裸卖 Put 更适合 NBIS 这种高波动标的，Long Put 能锁定崩跌时的最大损失。
2. 额外的远虚值 Call Spread 可以增加净 credit，并小幅减少下侧最大亏损。
3. 周度到期日和较大持仓量说明期权链已有一定深度，适合限价组合交易。
4. 选择 0.05-0.08 Delta 的短 Put，并在约 50% 盈利时离场，体现了尾部和临近到期 Gamma 风险意识。

## 被忽略的风险

1. 高 IV 不等于高胜率。当前 IV 与 30 日 HV 的差距并不大，说明高权利金很大程度是在补偿真实的剧烈波动。
2. 7-14 DTE 的 Gamma 很高。跳空可能直接穿过短 Put，止损未必能按计划成交。
3. Call Spread 不是免费的下行保护。它只增加少量 credit，同时引入暴力反弹时的上侧亏损。
4. 基本面合同支持长期逻辑，但不能阻止一到两周内受融资、交付、客户集中和市场情绪影响的跳空。
5. “大跌确认止稳”缺少机械定义，容易成为下跌途中主观接刀的理由。
6. 没有具体行权价、价差宽度和净 credit，就无法计算最大盈亏、盈亏平衡点和真实资金效率。

## 执行前检查表

1. 核对到期日前是否跨财报、融资、解禁或重大客户事件。
2. 将“止稳”定义为可复现条件，而不是凭感觉判断。
3. 列出四条腿、组合 bid/ask、净 credit、两侧最大亏损、盈亏平衡点和保证金。
4. 仓位按最大亏损计算，不按收到多少权利金计算。
5. 预先写明 50% 止盈、亏损或短腿 Delta 扩张后的退出规则。
6. 组合报价必须使用组合级 bid/ask，不以单腿报价手工相加。

## 与 SPY Put 的区别

买入 Put 是支付权利金换取凸性，靠标的下跌或 IV 上升让期权升值；卖出平仓可以兑现价差，但这不叫“收权利金”。Bullish Iron Condor 才是净收权利金，同时承担价格跑出区间后的有限亏损。两者的收益来源和 Theta 方向相反。

## 核验来源

- [NVIDIA and Nebius partner to scale full-stack AI cloud](https://nebius.com/newsroom/nvidia-and-nebius-partner-to-scale-full-stack-ai-cloud)
- [Nebius announces multi-billion dollar agreement with Microsoft](https://nebius.com/newsroom/nebius-announces-multi-billion-dollar-agreement-with-microsoft-for-ai-infrastructure)
- [Nebius signs new AI infrastructure agreement with Meta](https://nebius.com/newsroom/nebius-signs-new-ai-infrastructure-agreement-with-meta)
