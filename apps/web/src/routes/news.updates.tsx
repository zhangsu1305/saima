import { createFileRoute, Link } from '@tanstack/react-router'
import { ArrowLeft, Newspaper } from 'lucide-react'

import { useLanguage } from '../components/language-provider'
import { Button } from '../components/ui/button'
import { newsContent } from '../content/news'

export const Route = createFileRoute('/news/updates')({
  component: NewsUpdatesPage,
})

function NewsUpdatesPage() {
  const { language } = useLanguage()
  const content = newsContent[language]
  const { updates } = content

  return (
    <main className="public-page">
      <section className="public-title">
        <span className="eyebrow">{updates.eyebrow}</span>
        <h1>{updates.title}</h1>
        <p>{updates.summary}</p>
        <div className="actions centered-actions">
          <Button asChild variant="outline">
            <Link to="/news">
              <ArrowLeft size={16} /> {content.labels.backToNews}
            </Link>
          </Button>
        </div>
      </section>

      <section className="public-section">
        <div className="news-updates-list">
          {updates.items.map((item, index) => (
            <article className="news-update-card" key={item.id}>
              <div className="news-update-index" aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </div>
              <div className="news-update-body">
                <span className="news-update-category">
                  <Newspaper size={14} aria-hidden="true" />
                  {item.category}
                </span>
                <h2>{item.title}</h2>
                {item.subtitle ? <p>{item.subtitle}</p> : null}
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}
