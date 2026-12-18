import { createFileRoute, Link } from '@tanstack/react-router'
import { ArrowLeft, ArrowRight } from 'lucide-react'

import { useLanguage } from '../components/language-provider'
import { Button } from '../components/ui/button'
import { aboutContent } from '../content/about'
import { getMembersByCategory, memberContent } from '../content/members'

export const Route = createFileRoute('/first-nations')({
  component: FirstNationsPage,
})

function FirstNationsPage() {
  const { language } = useLanguage()
  const content = aboutContent[language]
  const membersContent = memberContent[language]
  const firstNationsMembers = getMembersByCategory(language, 'first-nations')
  const page = content.firstNationsPage

  return (
    <main className="public-page">
      <section className="public-title about-page-title">
        <span className="eyebrow">{page.eyebrow}</span>
        <h1>{page.title}</h1>
        <p className="about-page-intro">{content.organizationSections.firstNations.description}</p>
        <div className="actions centered-actions">
          <Button asChild variant="outline">
            <Link to="/about">
              <ArrowLeft size={16} /> {page.backToAbout}
            </Link>
          </Button>
        </div>
      </section>

      <section className="public-section">
        <div className="first-nations-intro-box">
          <span className="eyebrow">{page.introTitle}</span>
          <p>{page.introBody}</p>
        </div>
      </section>

      <section className="public-section gallery-strip">
        <div className="member-grid">
          {firstNationsMembers.map((member) => (
            <article className="member-card" key={member.slug}>
              <a href={member.href}>
                <img src={member.image} alt={member.name} />
                <span>{member.role}</span>
                <h3>{member.name}</h3>
                <p>{member.summary}</p>
                <strong>
                  {membersContent.labels.viewProfile} <ArrowRight size={16} />
                </strong>
              </a>
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}
