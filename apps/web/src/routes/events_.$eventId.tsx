import { createFileRoute } from '@tanstack/react-router'
import { ArrowLeft, ExternalLink, FileText, MapPin, Music, Sparkles, Video } from 'lucide-react'
import { useEffect } from 'react'

import { useLanguage } from '../components/language-provider'
import Masonry from '../components/Masonry'
import { TicketSaleModule } from '../components/ticket-sale-module'
import { Button } from '../components/ui/button'
import { eventsContent, findEvent, getEventStatus } from '../content/events'
import type { EventArticle, Language } from '../content/types'
import { getTicketSaleConfig } from '../lib/ticket-sales-config'

export const Route = createFileRoute('/events_/$eventId')({
  head: ({ params }) => {
    const event = findEvent('en', params.eventId)
    const title =
      event?.seoTitle ??
      (event ? `${event.title} | SAIMA` : 'SAIMA | South Australian International Musicians Association')
    const description =
      event?.seoDescription ??
      'SAIMA supports international musicians in South Australia through events, membership, courses, and community connection.'

    return {
      meta: [
        {
          title,
        },
        {
          name: 'description',
          content: description,
        },
        {
          property: 'og:title',
          content: title,
        },
        {
          property: 'og:description',
          content: description,
        },
        {
          name: 'twitter:title',
          content: title,
        },
        {
          name: 'twitter:description',
          content: description,
        },
      ],
    }
  },
  component: EventPage,
})

type EventContent = (typeof eventsContent)[Language]
type EventLabels = EventContent['labels']

function EventPage() {
  const { eventId } = Route.useParams()
  const { language } = useLanguage()
  const content = eventsContent[language]
  const event = findEvent(language, eventId)

  useEffect(() => {
    if (!event) return
    const title = event.seoTitle ?? `${event.title} | SAIMA`
    const description = event.seoDescription
    document.title = title

    if (description) {
      const metaDescription = document.querySelector('meta[name="description"]')
      if (metaDescription) {
        metaDescription.setAttribute('content', description)
      }
      const ogTitle = document.querySelector('meta[property="og:title"]')
      if (ogTitle) {
        ogTitle.setAttribute('content', title)
      }
      const ogDescription = document.querySelector('meta[property="og:description"]')
      if (ogDescription) {
        ogDescription.setAttribute('content', description)
      }
    }
  }, [event])

  if (!event) {
    return <EventNotFound content={content} />
  }

  const isPast = getEventStatus(event) === 'past'
  const ticketSale = isPast ? undefined : getTicketSaleConfig(event.id)
  const statusLabel = content.labels[getEventStatus(event)]
  const isGalleryPrimary = Boolean(isPast && event.galleryImages?.length)

  if (event.id === '20261016') {
    return (
      <main className="public-page">
        <EventHeader
          event={event}
          labels={content.labels}
          statusLabel={statusLabel}
          hasGallery={Boolean(event.galleryImages?.length)}
          hasVideos={Boolean(event.videos?.length)}
          hasArticle={Boolean(event.paragraphs?.length || event.overviewSections?.length)}
          hasPoster={Boolean(event.posterImage)}
          hasProgram={Boolean(event.programImage || event.programSchedule)}
          hasPerformers={Boolean(event.performers)}
          language={language}
        />

        {/* 1. Concert Poster */}
        {event.posterImage && (
          <EventPosterSection
            posterImage={event.posterImage}
            eyebrow={language === 'zh' ? '音乐会海报' : 'Concert Poster'}
          />
        )}

        {/* 2. Concert Program */}
        {(event.programImage || event.programSchedule) && (
          <EventProgramSection
            programImage={event.programImage}
            programSchedule={event.programSchedule}
            language={language}
          />
        )}

        {/* 3. Concert Details (Money raised, location, time) */}
        {event.details && (
          <EventDetailsSection details={event.details} labels={content.labels} />
        )}

        {/* 4. Photo Gallery (with 7 photos removed) */}
        {event.galleryImages && (
          <EventGallerySection
            galleryImages={event.galleryImages}
            labels={content.labels}
            isPrimary
          />
        )}

        {/* 5. Videos (both placed here) */}
        {event.videos && (
          <EventVideosSection labels={content.labels} videos={event.videos} />
        )}

        {/* 6. Long article (stylised visually) */}
        <EventArticleSection event={event} language={language} />

        {/* 7. Performers grid list view */}
        {event.performers && (
          <EventPerformersSection performers={event.performers} />
        )}

        {/* 8. Anything else (e.g. Resources / Authority to Fundraise) */}
        {event.resources && (
          <EventResourcesSection labels={content.labels} resources={event.resources} />
        )}
      </main>
    )
  }

  return (
    <main className="public-page">
      <EventHeader
        event={event}
        labels={content.labels}
        statusLabel={statusLabel}
        hasGallery={Boolean(event.galleryImages?.length)}
        hasVideos={Boolean(event.videos?.length)}
        hasOverview={Boolean(event.paragraphs?.length || event.overviewSections?.length || event.posterImage)}
        language={language}
      />

      {isGalleryPrimary ? (
        <>
          <EventGallerySection
            galleryImages={event.galleryImages!}
            labels={content.labels}
            isPrimary
          />
          <EventOverview event={event} labels={content.labels} posterImage={event.posterImage} />
        </>
      ) : (
        <>
          <EventOverview event={event} labels={content.labels} posterImage={event.posterImage} />
          {ticketSale?.isActive ? <TicketSaleModule eventPublicId={event.id} /> : null}
        </>
      )}

      {event.featuredArtists ? <EventFeaturedArtistsSection featuredArtists={event.featuredArtists} /> : null}
      {event.performers ? <EventPerformersSection performers={event.performers} /> : null}
      {event.programImage || event.programSchedule ? (
        <EventProgramSection
          programImage={event.programImage}
          programSchedule={event.programSchedule}
          language={language}
        />
      ) : null}
      {event.details ? <EventDetailsSection details={event.details} labels={content.labels} /> : null}
      {event.resources ? <EventResourcesSection labels={content.labels} resources={event.resources} /> : null}
      {event.videos ? <EventVideosSection labels={content.labels} videos={event.videos} /> : null}
      {!isGalleryPrimary && event.galleryImages ? (
        <EventGallerySection galleryImages={event.galleryImages} labels={content.labels} />
      ) : null}
    </main>
  )
}

function EventNotFound({ content }: { content: EventContent }) {
  return (
    <main className="public-page">
      <section className="public-title">
        <span className="eyebrow">{content.hero.eyebrow}</span>
        <h1>{content.labels.notFoundTitle}</h1>
        <p>{content.labels.notFoundSummary}</p>
        <BackToEventsButton label={content.labels.backToEvents} />
      </section>
    </main>
  )
}

function EventHeader({
  event,
  labels,
  statusLabel,
  hasGallery,
  hasVideos,
  hasOverview,
  hasArticle,
  hasPoster,
  hasProgram,
  hasPerformers,
  language,
}: {
  event: EventArticle
  labels: EventLabels
  statusLabel: string
  hasGallery?: boolean
  hasVideos?: boolean
  hasOverview?: boolean
  hasArticle?: boolean
  hasPoster?: boolean
  hasProgram?: boolean
  hasPerformers?: boolean
  language?: Language
}) {
  const isZh = language === 'zh'

  return (
    <section className="public-title">
      <span className="eyebrow">{statusLabel}</span>
      <h1>{event.title}</h1>
      {event.subtitle ? <p className="event-header-subtitle">{event.subtitle}</p> : null}
      <p className="muted inline-meta event-header-location">
        <MapPin size={16} aria-hidden="true" /> {event.location}
      </p>
      <div className="actions centered-actions">
        <Button asChild variant="outline">
          <a href="/events">
            <ArrowLeft size={16} /> {labels.backToEvents}
          </a>
        </Button>
        {hasPoster && (
          <Button asChild variant="outline">
            <a href="#poster">
              <FileText size={16} /> {isZh ? '海报' : 'Poster'}
            </a>
          </Button>
        )}
        {hasProgram && (
          <Button asChild variant="outline">
            <a href="#program">
              <Music size={16} /> {isZh ? '节目单' : 'Programme'}
            </a>
          </Button>
        )}
        {event.details && (
          <Button asChild variant="outline">
            <a href="#details">
              <FileText size={16} /> {labels.eventDetails}
            </a>
          </Button>
        )}
        {hasGallery && (
          <Button asChild variant="outline">
            <a href="#gallery">
              <Sparkles size={16} /> {labels.gallery}
            </a>
          </Button>
        )}
        {hasVideos && (
          <Button asChild variant="outline">
            <a href="#videos">
              <Video size={16} /> {labels.videos}
            </a>
          </Button>
        )}
        {hasOverview && (
          <Button asChild variant="outline">
            <a href="#overview">
              <Music size={16} /> {isZh ? '活动介绍' : 'Overview'}
            </a>
          </Button>
        )}
        {hasArticle && (
          <Button asChild variant="outline">
            <a href="#article">
              <FileText size={16} /> {isZh ? '回顾纪实' : 'Retrospective'}
            </a>
          </Button>
        )}
        {hasPerformers && (
          <Button asChild variant="outline">
            <a href="#performers">
              <Sparkles size={16} /> {isZh ? '小演员' : 'Performers'}
            </a>
          </Button>
        )}
      </div>
    </section>
  )
}

function BackToEventsButton({ label }: { label: string }) {
  return (
    <div className="actions centered-actions">
      <Button asChild variant="outline">
        <a href="/events">
          <ArrowLeft size={16} /> {label}
        </a>
      </Button>
    </div>
  )
}

function EventPosterSection({
  posterImage,
  eyebrow = 'Concert Poster',
}: {
  posterImage: NonNullable<EventArticle['posterImage']>
  eyebrow?: string
}) {
  return (
    <section className="public-section" id="poster">
      <SectionHeading eyebrow={eyebrow} title={posterImage.label || eyebrow} />
      <div className="event-poster">
        <img src={posterImage.url} alt={posterImage.label} />
      </div>
    </section>
  )
}

function EventArticleSection({
  event,
  language,
}: {
  event: EventArticle
  language: Language
}) {
  const isZh = language === 'zh'
  const seriesBrand = isZh
    ? 'SAIMA 音乐会系列 | Elsa 和她的小童星'
    : 'SAIMA Concert Series | Elsa and her Young Stars'

  const credits = isZh
    ? [
        { label: '日期', value: '2026年10月16日' },
        { label: '场地', value: 'Royalty Theatre, Adelaide' },
        { label: '主办单位', value: '南澳国际音乐家协会（SAIMA）' },
        { label: '系列品牌', value: 'Elsa 和她的小童星（Elsa and her Young Stars）' },
        { label: '总监、制作人与声乐指导', value: '田依因（Yiyin Elsa Tian）' },
        { label: '副总监与舞台监督', value: 'Callum McGing' },
      ]
    : [
        { label: 'Date', value: '16 October 2026' },
        { label: 'Venue', value: 'Royalty Theatre, Adelaide' },
        { label: 'Presented by', value: 'South Australian International Musicians Association (SAIMA)' },
        { label: 'Performance Brand', value: 'Elsa and her Young Stars' },
        { label: 'Director, Producer and Vocal Coach', value: 'Yiyin Elsa Tian' },
        { label: 'Assistant Director and Stage Manager', value: 'Callum McGing' },
      ]

  return (
    <section className="public-section" id="article">
      <div className="event-stylised-article">
        <header className="article-masthead">
          <span className="article-series-tag">{seriesBrand}</span>
          <h2 className="article-main-title">{event.title}</h2>
          {event.subtitle && <p className="article-subtitle">{event.subtitle}</p>}

          <div className="article-credits-box">
            <dl className="article-credits-grid">
              {credits.map((item) => (
                <div key={item.label} className="article-credit-item">
                  <dt>{item.label}</dt>
                  <dd>{item.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="article-divider" aria-hidden="true">
            <span className="article-divider-line" />
            <span className="article-divider-diamond">✦</span>
            <span className="article-divider-line" />
          </div>
        </header>

        <div className="article-body-content">
          {event.paragraphs?.map((p, idx) => (
            <p key={idx} className={idx === 0 ? 'article-lead-p' : undefined}>
              {p}
            </p>
          ))}

          {event.overviewSections?.map((section, idx) => (
            <div key={section.heading ?? idx} className="article-section-block">
              {section.heading && <h3 className="article-section-heading">{section.heading}</h3>}
              {section.paragraphs?.map((p, pIdx) => (
                <p key={pIdx}>{p}</p>
              ))}
              {section.callouts?.map((callout, cIdx) => (
                <aside key={cIdx} className="article-highlight-callout">
                  <div className="callout-badge">
                    <Sparkles size={16} />
                    <span>{isZh ? '善款募集亮点' : 'Fundraising Highlight'}</span>
                  </div>
                  <p className="callout-quote">{callout}</p>
                </aside>
              ))}
              {section.closingParagraphs?.map((p, pIdx) => (
                <p key={pIdx}>{p}</p>
              ))}
              {section.footer && (
                <div className="article-closing-quote">
                  <p className="closing-quote-text">“{section.footer}”</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function EventOverview({ event, labels, posterImage }: { event: EventArticle; labels: EventLabels; posterImage: EventArticle['posterImage'] | undefined }) {
  return (
    <section className="public-section" id="overview">
      {posterImage && event.secondaryPosterImage ? (
        <div className="event-poster-duo">
          <div className="event-poster">
            <img src={posterImage.url} alt={posterImage.label} />
          </div>
          <div className="event-poster">
            <img src={event.secondaryPosterImage.url} alt={event.secondaryPosterImage.label} />
          </div>
        </div>
      ) : posterImage ? (
        <div className="event-poster">
          <img src={posterImage.url} alt={posterImage.label} />
        </div>
      ) : null}
      <article className="event-row rich-event-row">
        <time>{event.date}</time>
        <div className="event-overview-body">
          {event.leadQuote ? <p className="event-lead-quote">{event.leadQuote}</p> : null}
          {event.paragraphs?.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          {event.overviewSections?.map((section, index) => (
            <div className="event-overview-subsection" key={section.heading ?? index}>
              {section.heading ? <h3>{section.heading}</h3> : null}
              {section.paragraphs?.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              {section.callouts ? (
                <div className="event-overview-callouts">
                  {section.callouts.map((callout) => (
                    <p className="event-overview-callout" key={callout}>
                      <strong>{callout}</strong>
                    </p>
                  ))}
                </div>
              ) : null}
              {section.closingParagraphs?.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              {section.footer ? (
                <p className="event-overview-footer">
                  <strong>{section.footer}</strong>
                </p>
              ) : null}
            </div>
          ))}
          {event.highlights ? <EventHighlights highlights={event.highlights} label={labels.highlights} /> : null}
        </div>
      </article>
    </section>
  )
}

function EventFeaturedArtistsSection({
  featuredArtists,
}: {
  featuredArtists: NonNullable<EventArticle['featuredArtists']>
}) {
  return (
    <section className="public-section" id="artists">
      <div className="section-heading">
        <span className="eyebrow">{featuredArtists.eyebrow}</span>
        <h2>{featuredArtists.title}</h2>
        {featuredArtists.subtitle ? <p className="performer-section-subtitle">{featuredArtists.subtitle}</p> : null}
      </div>

      <div className="featured-artists-list">
        {featuredArtists.list.map((artist) => (
          <article className="featured-artist-card" key={artist.name}>
            <div className="featured-artist-photo">
              <img src={artist.image} alt={artist.name} loading="lazy" />
            </div>
            <div className="featured-artist-content">
              <div className="featured-artist-header">
                {artist.role ? <span className="eyebrow">{artist.role}</span> : null}
                <h3>{artist.name}</h3>
              </div>
              <div className="featured-artist-bio">
                {artist.bio.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

function EventHighlights({ highlights, label }: { highlights: string[]; label: string }) {
  return (
    <div className="event-highlights">
      <strong>{label}</strong>
      <ul>
        {highlights.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  )
}

function EventDetailsSection({ details, labels }: { details: NonNullable<EventArticle['details']>; labels: EventLabels }) {
  return (
    <section className="public-section" id="details">
      <SectionHeading eyebrow={labels.eventDetails} title={labels.eventDetails} />
      <dl className="event-detail-list">
        {details.map((detail) => {
          const isHighlight =
            detail.label.toLowerCase().includes('funds') ||
            detail.label.includes('筹集善款') ||
            detail.label.includes('善款')

          return (
            <div key={detail.label} className={isHighlight ? 'event-detail-highlight' : undefined}>
              <dt>{detail.label}</dt>
              <dd>{detail.value}</dd>
            </div>
          )
        })}
      </dl>
    </section>
  )
}

function EventPerformersSection({
  performers,
}: {
  performers: NonNullable<EventArticle['performers']>
}) {
  return (
    <section className="public-section" id="performers">
      <div className="section-heading">
        <span className="eyebrow">{performers.eyebrow}</span>
        <h2>{performers.title}</h2>
        <p className="performer-section-subtitle">{performers.subtitle}</p>
        {performers.note ? <p className="performer-note">{performers.note}</p> : null}
      </div>

      <div className="performer-grid">
        {performers.list.map((performer) => (
          <article className="performer-card" key={performer.name}>
            <div className="performer-header">
              <div className="performer-avatar-placeholder" aria-hidden="true">
                <Sparkles size={18} />
              </div>
              <h3 className="performer-name">{performer.name}</h3>
            </div>

            <div className="performer-achievements">
              <span className="performer-badge-label">Honours & Experience</span>
              <ul>
                {performer.achievements.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="performer-songs">
              <span className="performer-badge-label">On Stage</span>
              <div className="performer-song-tags">
                {performer.songs.map((song) => (
                  <span className="performer-song-tag" key={song}>
                    <Music size={13} aria-hidden="true" />
                    {song}
                  </span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>

      {performers.quote ? (
        <div className="performer-quote-banner">
          <h4>{performers.quote.heading}</h4>
          <p className="performer-quote-highlight">“{performers.quote.subheading}”</p>
          <p className="performer-quote-footer">{performers.quote.footer}</p>
        </div>
      ) : null}
    </section>
  )
}

function EventProgramSection({
  programImage,
  programSchedule,
  language,
}: {
  programImage?: EventArticle['programImage']
  programSchedule?: EventArticle['programSchedule']
  language: Language
}) {
  const openFullImageLabel = language === 'zh' ? '查看原图（高清大图）' : 'View Full Resolution'
  const sectionTitle = programSchedule?.title ?? programImage?.label ?? 'Concert Programme'
  const eyebrow = programSchedule?.eyebrow ?? programImage?.label ?? 'Programme'

  return (
    <section className="public-section" id="program">
      <SectionHeading eyebrow={eyebrow} title={sectionTitle} />
      {programSchedule?.subtitle ? (
        <p className="program-director-subtitle">{programSchedule.subtitle}</p>
      ) : null}

      <div className="program-showcase-layout">
        {programImage ? (
          <div className="program-image-column">
            <div className="program-image-frame">
              <a
                href={programImage.url}
                target="_blank"
                rel="noopener noreferrer"
                title={openFullImageLabel}
                className="program-image-link"
              >
                <img src={programImage.url} alt={programImage.label} className="program-flyer-img" />
                <span className="program-image-zoom-hint">
                  <ExternalLink size={14} aria-hidden="true" /> {openFullImageLabel}
                </span>
              </a>
            </div>
            <div className="program-image-actions">
              <Button asChild variant="outline" size="sm">
                <a href={programImage.url} target="_blank" rel="noopener noreferrer">
                  <ExternalLink size={14} /> {openFullImageLabel}
                </a>
              </Button>
            </div>
          </div>
        ) : null}

        {programSchedule ? (
          <div className="program-schedule-column">
            {programSchedule.sections.map((section) => (
              <div className="program-schedule-part" key={section.part}>
                <div className="program-part-header">
                  <span className="program-part-tag">{section.part}</span>
                  {section.theme ? <h3 className="program-part-theme">{section.theme}</h3> : null}
                </div>

                <div className="program-items-list">
                  {section.items.map((item, index) => (
                    <div className="program-item-row" key={`${item.work}-${item.song}-${index}`}>
                      <div className="program-item-number">
                        {item.number ? String(item.number).padStart(2, '0') : '—'}
                      </div>
                      <div className="program-item-content">
                        {item.notes ? <span className="program-item-note">{item.notes}</span> : null}
                        <div className="program-item-main">
                          <strong className="program-item-work">{item.work}</strong>
                          <span className="program-item-song">“{item.song}”</span>
                        </div>
                        <div className="program-item-performer">
                          <span className="program-performer-name">{item.performer}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  )
}

function EventResourcesSection({ labels, resources }: { labels: EventLabels; resources: NonNullable<EventArticle['resources']> }) {
  return (
    <section className="public-section" id="resources">
      <SectionHeading eyebrow={labels.resources} title={labels.resources} />
      <div className="event-resource-grid">
        {resources.map((resource) => (
          <article className="event-resource" key={resource.url}>
            <div className="event-resource-file">
              <FileText size={44} aria-hidden="true" />
            </div>
            <div>
              <h3>{resource.label}</h3>
              <Button asChild variant="outline">
                <a href={resource.url} rel="noreferrer" target="_blank">
                  {labels.openResource} <ExternalLink size={16} />
                </a>
              </Button>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

function EventVideosSection({ labels, videos }: { labels: EventLabels; videos: NonNullable<EventArticle['videos']> }) {
  return (
    <section className="public-section" id="videos">
      <SectionHeading eyebrow={labels.videos} title={labels.videos} />
      <div className="event-video-grid">
        {videos.map((video, idx) => (
          <div className="event-video-card" key={video.embedId || video.src || idx}>
            {video.title && <h3 className="event-video-title">{video.title}</h3>}
            <div className="video-container">
              {video.embedId ? (
                <iframe
                  src={`https://www.youtube.com/embed/${video.embedId}`}
                  title={video.title || 'YouTube video player'}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              ) : video.src ? (
                <video
                  controls
                  playsInline
                  preload="metadata"
                  src={video.src}
                  aria-label={video.title}
                >
                  Your browser does not support the video tag.
                </video>
              ) : null}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

function EventGallerySection({
  galleryImages,
  labels,
  isPrimary = false,
}: {
  galleryImages: NonNullable<EventArticle['galleryImages']>
  labels: EventLabels
  isPrimary?: boolean
}) {
  return (
    <section className={`public-section ${isPrimary ? 'event-gallery-primary' : ''}`} id="gallery">
      <SectionHeading eyebrow={labels.gallery} title={labels.gallery} />
      <div className="event-masonry">
        <Masonry
          items={galleryImages}
          ease="power3.out"
          duration={0.6}
          stagger={0.04}
          animateFrom="bottom"
          scaleOnHover
          hoverScale={0.96}
          blurToFocus
          colorShiftOnHover={false}
        />
      </div>
    </section>
  )
}

function SectionHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="section-heading">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
    </div>
  )
}
