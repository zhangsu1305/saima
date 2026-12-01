import { createFileRoute, Link } from '@tanstack/react-router'
import { ArrowRight, Construction } from 'lucide-react'

import { useLanguage } from '../components/language-provider'
import { Button } from '../components/ui/button'
import { newsContent } from '../content/news'

export const Route = createFileRoute('/news/')({ component: NewsHub })

function NewsHub() {
  const { language } = useLanguage()
  const content = newsContent[language]
  const { hub } = content

  return (
    <main className="public-page">
      <section className="public-title">
        <span className="eyebrow">{hub.eyebrow}</span>
        <h1>{hub.title}</h1>
        <p>{hub.summary}</p>
      </section>

      <section className="public-section">
        <div className="news-hub-grid">
          {hub.cards.map((card) => (
            <article className="news-hub-card" key={card.href}>
              <div className="news-hub-card-top">
                <span className="eyebrow">{card.eyebrow}</span>
                {card.isUnderConstruction ? (
                  <span className="news-status-pill">
                    <Construction size={13} aria-hidden="true" />
                    {content.labels.underConstruction}
                  </span>
                ) : null}
              </div>
              <h2>{card.title}</h2>
              <p>{card.summary}</p>
              <div className="news-hub-card-footer">
                <Button asChild variant={card.isUnderConstruction ? 'outline' : 'default'}>
                  <Link to={card.href}>
                    {card.actionLabel} <ArrowRight size={16} />
                  </Link>
                </Button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}
