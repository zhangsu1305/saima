import { Link } from '@tanstack/react-router'
import { ArrowLeft, ArrowRight, Construction } from 'lucide-react'

import { useLanguage } from './language-provider'
import { Button } from './ui/button'
import { newsContent } from '../content/news'

export function NewsUnderConstruction({
  section,
}: {
  section: 'awards' | 'pressReleases'
}) {
  const { language } = useLanguage()
  const content = newsContent[language]
  const data = content[section]

  return (
    <main className="public-page">
      <section className="public-title">
        <span className="eyebrow">{data.eyebrow}</span>
        <h1>{data.title}</h1>
        <div className="actions centered-actions">
          <Button asChild variant="outline">
            <Link to="/news">
              <ArrowLeft size={16} /> {content.labels.backToNews}
            </Link>
          </Button>
        </div>
      </section>

      <section className="public-section">
        <article className="news-construction-card">
          <div className="news-construction-badge">
            <Construction size={18} aria-hidden="true" />
            <span>{data.statusBadge}</span>
          </div>
          <h2>{data.title}</h2>
          <p className="news-construction-desc">{data.description}</p>
          <p className="news-construction-note">{data.note}</p>
          <div className="actions centered-actions">
            <Button asChild>
              <Link to={data.actionHref}>
                {data.actionLabel} <ArrowRight size={16} />
              </Link>
            </Button>
          </div>
        </article>
      </section>
    </main>
  )
}
