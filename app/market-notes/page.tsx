import { labContent } from "../../lib/lab-content";

const t = labContent.zh;

export default function MarketNotesPage() {
  return (
    <main className="market-page">
      <header className="market-page-top">
        <a className="brand" href="/" aria-label="Back to Reese Digital Lab">Reese</a>
        <a className="text-link" href="/">{t.marketBack} <span>↑</span></a>
      </header>

      <section className="market-page-hero">
        <p className="overline">MARKET NOTES / REVIEW ARCHIVE</p>
        <h1>{t.marketArchiveTitle}</h1>
        <p>{t.marketArchiveIntro}</p>
      </section>

      <section className="market-rule-ledger" aria-label="Trading discipline rules">
        <div>
          <p className="overline">REPEATABLE RULES</p>
          <h2>先把规则放在交易前面</h2>
        </div>
        <ol>
          {t.marketRules.map((rule) => (
            <li key={rule}>{rule}</li>
          ))}
        </ol>
      </section>

      <section className="review-archive" aria-label="Market review archive">
        {t.marketReviews.map((review) => (
          <article className="review-card" key={`${review.date}-${review.title}`}>
            <div className="review-meta">
              <span>{review.date}</span>
              <span>REVIEW</span>
            </div>
            <h2>{review.title}</h2>
            <div className="review-dialogue">
              <div>
                <span>原始提问</span>
                <p>{review.prompt}</p>
              </div>
              <div>
                <span>回答摘要</span>
                <p>{review.answer}</p>
              </div>
            </div>
            <p className="review-summary">{review.summary}</p>
            <div className="review-columns">
              <div>
                <h3>复盘要点</h3>
                <ul>
                  {review.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h3>下一步跟踪</h3>
                <ul>
                  {review.follow.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}
