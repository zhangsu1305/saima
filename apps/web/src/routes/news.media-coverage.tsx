import { createFileRoute, Link } from '@tanstack/react-router'
import { ArrowLeft, BookOpen, ExternalLink, Sparkles } from 'lucide-react'

import { useLanguage } from '../components/language-provider'
import { Button } from '../components/ui/button'
import { newsContent } from '../content/news'

export const Route = createFileRoute('/news/media-coverage')({
  component: MediaCoveragePage,
})

function MediaCoveragePage() {
  const { language } = useLanguage()
  const content = newsContent[language]
  const { mediaCoverage } = content

  return (
    <main className="public-page">
      <section className="public-title">
        <span className="eyebrow">{mediaCoverage.eyebrow}</span>
        <h1>{mediaCoverage.title}</h1>
        <p>{mediaCoverage.summary}</p>
        <div className="actions centered-actions">
          <Button asChild variant="outline">
            <Link to="/news">
              <ArrowLeft size={16} /> {content.labels.backToNews}
            </Link>
          </Button>
        </div>
      </section>

      <section className="public-section">
        <div className="media-coverage-list">
          {mediaCoverage.items.map((item) => (
            <article className="media-feature-card" key={item.id}>
              <div className="media-feature-meta">
                <span className="media-issue-badge">
                  <BookOpen size={15} aria-hidden="true" />
                  {item.issue}
                </span>
                <span className="media-highlight-pill">
                  <Sparkles size={14} aria-hidden="true" />
                  {item.highlight}
                </span>
              </div>
              <h2>{item.title}</h2>
              <p className="media-feature-summary">{item.summary}</p>
              <div className="actions">
                <Button asChild>
                  <a href={item.url} target="_blank" rel="noopener noreferrer">
                    {item.actionLabel} <ExternalLink size={16} />
                  </a>
                </Button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}
