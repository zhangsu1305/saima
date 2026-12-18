import { createFileRoute, Link } from '@tanstack/react-router'
import { ArrowRight, Users } from 'lucide-react'

import { useLanguage } from '../components/language-provider'
import { Button } from '../components/ui/button'
import { aboutContent } from '../content/about'
import { getMembersByCategory, memberContent, type MemberProfile } from '../content/members'

export const Route = createFileRoute('/about')({ component: About })

function About() {
  const { language } = useLanguage()
  const content = aboutContent[language]
  const membersContent = memberContent[language]
  const executiveCommittee = getMembersByCategory(language, 'executive-committee')
  const founder = executiveCommittee[0]
  const advisoryPanel = getMembersByCategory(language, 'advisory-panel')
  const memberMusicians = getMembersByCategory(language, 'member-musician')
  const projectOperationsTeam = getMembersByCategory(language, 'project-operations-team')
  const org = content.organizationSections

  const sectionAnchors = [
    org.executiveCommittee,
    org.advisoryPanel,
    org.memberMusicians,
    org.firstNations,
    org.projectOperationsTeam,
  ]

  return (
    <main className="public-page">
      <section className="public-title about-page-title">
        <span className="eyebrow">{content.hero.eyebrow}</span>
        <h1>{content.hero.title}</h1>
        <p className="about-page-intro">{content.hero.paragraphs[0]}</p>
        <div className="actions centered-actions">
          <Button asChild variant="outline">
            <a href="/about-details">
              {content.detailAction} <ArrowRight size={16} />
            </a>
          </Button>
        </div>
      </section>

      <section className="public-section editorial-split">
        <div className="portrait-stack">
          <img src={founder?.image} alt={founder?.name ?? ''} />
          <p>{founder?.role}</p>
        </div>
        <div className="section-copy">
          <span className="eyebrow">{content.labels.artisticVision}</span>
          <h2>{founder?.name}</h2>
          <p className="lead dark">{founder?.specialty}</p>
          <p>{founder?.summary}</p>
          <Button asChild variant="outline">
            <a href={founder?.href}>
              {membersContent.labels.viewProfile} <ArrowRight size={16} />
            </a>
          </Button>
        </div>
      </section>

      <nav className="about-org-subnav" aria-label={org.eyebrow}>
        <div className="about-org-subnav-inner">
          <span className="eyebrow">{org.eyebrow}</span>
          <div className="about-org-subnav-links">
            {sectionAnchors.map((section) => (
              <a key={section.id} href={`#${section.id}`} className="about-org-pill">
                {section.title}
              </a>
            ))}
          </div>
        </div>
      </nav>

      <OrgMemberSection
        id={org.executiveCommittee.id}
        eyebrow={org.eyebrow}
        title={org.executiveCommittee.title}
        description={org.executiveCommittee.description}
        members={executiveCommittee}
        viewProfileLabel={membersContent.labels.viewProfile}
        emptyStatus={org.toBeAnnounced}
      />

      <OrgMemberSection
        id={org.advisoryPanel.id}
        eyebrow={org.eyebrow}
        title={org.advisoryPanel.title}
        description={org.advisoryPanel.description}
        members={advisoryPanel}
        viewProfileLabel={membersContent.labels.viewProfile}
        emptyStatus={org.toBeAnnounced}
      />

      <OrgMemberSection
        id={org.memberMusicians.id}
        eyebrow={org.eyebrow}
        title={org.memberMusicians.title}
        description={org.memberMusicians.description}
        members={memberMusicians}
        viewProfileLabel={membersContent.labels.viewProfile}
        emptyStatus={org.toBeAnnounced}
      />

      <section className="public-section" id={org.firstNations.id}>
        <div className="first-nations-callout-card">
          <div>
            <span className="eyebrow">{org.eyebrow}</span>
            <h2>{org.firstNations.title}</h2>
            <p>{org.firstNations.description}</p>
          </div>
          <Button asChild>
            <Link to="/first-nations">
              {org.firstNations.actionLabel} <ArrowRight size={16} />
            </Link>
          </Button>
        </div>
      </section>

      <OrgMemberSection
        id={org.projectOperationsTeam.id}
        eyebrow={org.eyebrow}
        title={org.projectOperationsTeam.title}
        description={org.projectOperationsTeam.description}
        members={projectOperationsTeam}
        viewProfileLabel={membersContent.labels.viewProfile}
        emptyStatus={org.toBeAnnounced}
      />

      <section className="public-section cta-row">
        <h2>{content.cta.title}</h2>
        <div className="actions">
          <Button asChild>
            <a href="/membership">
              {content.cta.primaryAction} <ArrowRight size={16} />
            </a>
          </Button>
          <Button asChild variant="outline">
            <a href="/contact">{content.cta.secondaryAction}</a>
          </Button>
        </div>
      </section>
    </main>
  )
}

function OrgMemberSection({
  id,
  eyebrow,
  title,
  description,
  members,
  viewProfileLabel,
  emptyStatus,
}: {
  id: string
  eyebrow: string
  title: string
  description: string
  members: MemberProfile[]
  viewProfileLabel: string
  emptyStatus: string
}) {
  if (members.length === 0) {
    return (
      <section className="public-section about-org-empty-section" id={id}>
        <div className="section-heading">
          <span className="eyebrow">{eyebrow}</span>
          <h2>{title}</h2>
          <p>{description}</p>
        </div>
        <div className="about-org-placeholder">
          <Users size={20} aria-hidden="true" />
          <span>{emptyStatus}</span>
        </div>
      </section>
    )
  }

  return (
    <section className="public-section gallery-strip" id={id}>
      <div className="section-heading">
        <span className="eyebrow">{eyebrow}</span>
        <h2>{title}</h2>
        <p>{description}</p>
      </div>
      <MemberGrid members={members} viewProfileLabel={viewProfileLabel} />
    </section>
  )
}

function MemberGrid({
  members,
  viewProfileLabel,
}: {
  members: MemberProfile[]
  viewProfileLabel: string
}) {
  return (
    <div className="member-grid">
      {members.map((member) => (
        <article className="member-card" key={member.slug}>
          <a href={member.href}>
            <img src={member.image} alt={member.name} />
            <span>{member.role}</span>
            <h3>{member.name}</h3>
            <p>{member.summary}</p>
            <strong>
              {viewProfileLabel} <ArrowRight size={16} />
            </strong>
          </a>
        </article>
      ))}
    </div>
  )
}
