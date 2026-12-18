import { describe, expect, it } from 'vitest'

import { aboutContent } from '../content/about'
import { choirContent } from '../content/choir'
import { contactContent } from '../content/contact'
import { coursesContent } from '../content/courses'
import { eventAssetUrl, eventsContent, findEvent, getEventsByStatus, getEventStatus } from '../content/events'
import { galleryContent } from '../content/gallery'
import { homeContent } from '../content/home'
import { membershipContent } from '../content/membership'
import { getMembersByCategory, memberContent } from '../content/members'
import { newsContent } from '../content/news'
import { isPublicRouteEnabled, publicRoutePaths, sharedContent, siteImages, temporarilyDisabledPublicRoutes } from '../content/shared'
import { youthContent } from '../content/youth'

const implementedPublicRoutes = new Set([
  '/',
  '/about',
  '/about-details',
  '/first-nations',
  '/events',
  '/events/20240930',
  '/events/20250413',
  '/events/20261016',
  '/events/20261024',
  '/events/20270123',
  '/events-details',
  '/youth',
  '/youth-details',
  '/choir',
  '/choir-details',
  '/choir-children',
  '/news',
  '/news/media-coverage',
  '/news/awards',
  '/news/updates',
  '/news/press-releases',
  '/gallery',
  '/gallery-details',
  '/courses',
  '/membership',
  '/membership-details',
  '/contact',
  '/partnership-details',
])

const pageContent = [
  homeContent,
  aboutContent,
  eventsContent,
  youthContent,
  choirContent,
  newsContent,
  galleryContent,
  membershipContent,
  contactContent,
  coursesContent,
]

describe('public site content', () => {
  it('keeps each page content file bilingual', () => {
    for (const content of pageContent) {
      expect(content.en).toBeTruthy()
      expect(content.zh).toBeTruthy()
    }
  })

  it('keeps primary navigation localized and pointed at implemented public routes', () => {
    expect(sharedContent.en.navItems.map((item) => item.label)).toEqual([
      'Home',
      'About Us',
      'Events',
      'Youth',
      'Choir',
      'News & Media',
      'Join',
      'Contact',
    ])

    expect(sharedContent.zh.navItems.map((item) => item.label)).toEqual([
      '首页',
      '关于我们',
      '活动',
      '青少年',
      '亲子合唱团',
      '新闻与媒体',
      '加入我们',
      '联系我们',
    ])

    for (const language of ['en', 'zh'] as const) {
      for (const item of sharedContent[language].navItems) {
        expect(implementedPublicRoutes.has(item.to)).toBe(true)
        if ('children' in item && item.children) {
          for (const child of item.children) {
            expect(implementedPublicRoutes.has(child.to)).toBe(true)
          }
        }
      }
    }
  })

  it('keeps shared public route paths unique', () => {
    expect(new Set(publicRoutePaths).size).toBe(publicRoutePaths.length)
  })

  it('keeps temporarily disabled public routes out of navigation', () => {
    for (const route of ['/gallery', '/courses'] as const) {
      expect(temporarilyDisabledPublicRoutes).toContain(route)
      expect(isPublicRouteEnabled(route)).toBe(false)
      expect(publicRoutePaths).not.toContain(route)
      expect(sharedContent.en.navItems.some((item) => item.to === route)).toBe(false)
      expect(sharedContent.zh.navItems.some((item) => item.to === route)).toBe(false)
    }
  })

  it('uses local image assets for public pages', () => {
    for (const path of Object.values(siteImages)) {
      expect(path).toMatch(/^\/images\/saima\/.+\.(jpe?g|png|webp)$/)
    }

    expect(siteImages.instrumentalPerformance).toBe('/images/saima/instrumental_performance.jpeg')
    expect(siteImages.choirHero).toBe('/images/saima/choir-hero.jpg')

    for (const group of galleryContent.en.groups) {
      expect(Object.values(siteImages)).toContain(group.image)
    }
  })

  it('keeps critical supplied page copy in the corresponding content files', () => {
    expect(homeContent.en.hero.title).toContain('South Australian International Musicians Association')
    expect(homeContent.zh.hero.title).toBe('南澳国际音乐协会')
    expect(aboutContent.en.sections[0]?.title).toBe('Founder & Artistic Director')
    expect(eventsContent.en.events[0]?.title).toBe('WHERE THE WATERS MEET')
    expect(eventsContent.zh.events.find((e) => e.id === '20240930')?.title).toContain('中国印象')
    expect(membershipContent.en.expression.title).toContain('Expression of Interest')
    expect(contactContent.zh.partner.title).toBe('为什么与我们合作')
  })

  it('keeps public events matching configured event articles', () => {
    expect(eventsContent.en.events.map((event) => event.id)).toEqual([
      '20270123',
      '20261016',
      '20261024',
      '20250413',
      '20240930',
    ])
    expect(eventsContent.zh.events.map((event) => event.id)).toEqual([
      '20270123',
      '20261016',
      '20261024',
      '20250413',
      '20240930',
    ])

    for (const event of eventsContent.en.events) {
      expect(event.href).toBe(`/events/${event.id}`)
      expect(implementedPublicRoutes.has(event.href)).toBe(true)
    }
  })

  it('keeps event appendix media wired from the supplied READMD files', () => {
    const charityConcert = findEvent('en', '20261016')
    const culturalConcert = findEvent('en', '20240930')

    expect(charityConcert?.title).toBe('Harmony of Hope – Every Child Has a Dream')
    expect(charityConcert?.posterImage).toEqual({
      label: 'Concert Poster',
      url: eventAssetUrl('20261016', 'poster-v2.jpg', '20260906'),
    })
    expect(charityConcert?.programImage).toEqual({
      label: 'Concert Program',
      url: eventAssetUrl('20261016', 'program-v2.jpg', '20260906'),
    })
    expect(charityConcert?.seoTitle).toBe(
      'Harmony of Hope – Every Child Has a Dream | Adelaide Charity Concert',
    )
    expect(charityConcert?.seoDescription).toContain('Harmony of Hope – Every Child Has a Dream')
    expect(charityConcert?.resources).toEqual([
      {
        label: 'Authority to Fundraise',
        type: 'pdf',
        url: eventAssetUrl('20261016', 'Authority.pdf'),
      },
    ])
    expect(charityConcert?.galleryImages).toHaveLength(17)
    expect(charityConcert?.galleryImages?.[0]?.url).toBe('/events/20261016/gallery/gallery-01.jpg')
    expect(charityConcert?.galleryImages?.[16]?.url).toBe('/events/20261016/gallery/gallery-24.jpg')
    for (const file of [
      'gallery-02.jpg',
      'gallery-04.jpg',
      'gallery-06.jpg',
      'gallery-09.jpg',
      'gallery-14.jpg',
      'gallery-20.jpg',
      'gallery-23.jpg',
    ]) {
      expect(
        charityConcert?.galleryImages?.some((img) => img.url.endsWith(file)),
      ).toBe(false)
    }
    expect(charityConcert?.videos).toEqual([
      {
        title: 'Full Recorded Concert Performance',
        embedId: 'dPypqQAAWNs',
      },
      {
        title: 'Concert Highlights & Summary Video',
        src: '/events/20261016/summary.mp4',
        type: 'video/mp4',
      },
    ])
    expect(charityConcert?.details?.find((d) => d.label === 'Funds Raised')?.value).toBe('AUD $2,114.39')

    expect(culturalConcert?.galleryImages).toHaveLength(12)
    expect(culturalConcert?.galleryImages?.map((item) => item.img)).toEqual([
      eventAssetUrl('20240930', 'web_1.jpg'),
      eventAssetUrl('20240930', 'web_2.jpg'),
      eventAssetUrl('20240930', 'web_Audiens.jpg'),
      eventAssetUrl('20240930', 'web_Dance.jpg'),
      eventAssetUrl('20240930', 'web_Elsa.jpg'),
      eventAssetUrl('20240930', 'web_flute_solo.jpg'),
      eventAssetUrl('20240930', 'web_Guzheng.jpg'),
      eventAssetUrl('20240930', 'web_Hosts.jpg'),
      eventAssetUrl('20240930', 'web_Irene.jpg'),
      eventAssetUrl('20240930', 'web_poster.jpg'),
      eventAssetUrl('20240930', 'web_Program.jpg'),
      eventAssetUrl('20240930', 'web_view_1.jpg'),
    ])
  })

  it('derives event status from today instead of fixed content buckets', () => {
    const beforeCharityConcert = new Date(2026, 7, 1)
    const afterCharityConcert = new Date(2026, 10, 1)
    const culturalConcert = findEvent('en', '20240930')
    const charityConcert = findEvent('en', '20261016')

    expect(culturalConcert).toBeTruthy()
    expect(charityConcert).toBeTruthy()
    expect(getEventStatus(culturalConcert!, beforeCharityConcert)).toBe('past')
    expect(getEventStatus(charityConcert!, beforeCharityConcert)).toBe('upcoming')
    expect(getEventStatus(charityConcert!, afterCharityConcert)).toBe('past')

    expect(getEventsByStatus('en', beforeCharityConcert).upcoming.map((event) => event.id)).toEqual([
      '20261016',
      '20261024',
      '20270123',
    ])
    expect(getEventsByStatus('en', beforeCharityConcert).past.map((event) => event.id)).toEqual([
      '20250413',
      '20240930',
    ])
  })

  it('keeps long-form supplied content reachable through detail page actions', () => {
    const detailPaths = [
      '/about-details',
      '/events-details',
      '/youth-details',
      '/choir-details',
      '/gallery-details',
      '/membership-details',
      '/partnership-details',
    ]

    for (const path of detailPaths) {
      expect(implementedPublicRoutes.has(path)).toBe(true)
    }

    expect(aboutContent.en.detailAction).toContain('detailed')
    expect(eventsContent.en.labels.details).toContain('details')
    expect(membershipContent.zh.detailsAction).toContain('详情')
    expect(contactContent.zh.detailsAction).toContain('详情')
  })

  it('keeps member profiles connected to local images and personal pages', () => {
    expect(memberContent.en.members).toHaveLength(26)
    expect(memberContent.zh.members).toHaveLength(26)

    for (const language of ['en', 'zh'] as const) {
      for (const member of memberContent[language].members) {
        expect(member.order).toBeGreaterThan(0)
        expect(member.slug).toMatch(/^[a-z0-9-]+$/)
        expect(member.href).toBe(`/members/${member.slug}`)
        expect(member.image).toMatch(/^\/images\/saima\/members\/.+\.jpg$/)
        expect(member.name).toBeTruthy()
        expect(member.role).toBeTruthy()
        expect(member.summary).toBeTruthy()
        expect(member.bio.length).toBeGreaterThan(0)
      }
    }

    const orderedMemberSlugs = [...memberContent.en.members]
      .sort((left, right) => left.order - right.order)
      .map((member) => member.slug)

    expect(orderedMemberSlugs).toEqual([
      'elsa-yiyin-tian',
      'callum-mcging',
      'sonya-chong',
      'tina-zhao',
      'yifei-chong',
      'allbe-yuan',
      'grayson-rotumah',
      'catherine-grant',
      'yueqi-queenie-li',
      'suraj-landge',
      'baoshan-wu',
      'alexandra-shepherd',
      'xiaoke-yang',
      'paulo-santos',
      'yishan-teresa-chen',
      'truc-nguyen',
      'bowen-huang',
      'sarah-straschko',
      'harper-ou',
      'lorenzo-anderson',
      'kate-wang',
      'naomi-hicks',
      'maureen-humes',
      'demo-hall',
      'catherine-jiang',
      'jennifer-chen',
    ])
    expect([...memberContent.en.members].sort((left, right) => left.order - right.order).map((member) => member.order)).toEqual([
      1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26,
    ])
    expect(aboutContent.en.sections[2]?.title).toBe('Our Artists, Educators and Community Members')
    expect(JSON.stringify(aboutContent.en)).not.toContain('Meet the people behind the music')
  })

  it('wires 20261024 Voices Beyond Borders intro text, poster, and featured artists with local images', () => {
    const concertEn = findEvent('en', '20261024')
    const concertZh = findEvent('zh', '20261024')

    expect(concertEn?.title).toBe('Voices Beyond Borders')
    expect(concertEn?.subtitle).toBe('An International Concert of Peace, Memory and Humanity')
    expect(concertEn?.posterImage).toEqual({
      label: 'Concert Poster',
      url: '/events/20261024/concert-poster.png',
    })
    expect(concertZh?.posterImage).toEqual({
      label: '音乐会海报',
      url: '/events/20261024/concert-poster.png',
    })

    const enOverviewText = JSON.stringify({
      leadQuote: concertEn?.leadQuote,
      paragraphs: concertEn?.paragraphs,
      overviewSections: concertEn?.overviewSections,
    })
    expect(enOverviewText).toContain('When music transcends borders and history finds its voice through melody')
    expect(enOverviewText).toContain('A Musical Journey Across Cultures and History')
    expect(enOverviewText).toContain('Remembering History. Celebrating Humanity. Connecting the World.')
    expect(enOverviewText).toContain('We remember not the glory of war, but the value of human life.')
    expect(enOverviewText).toContain('We seek not victory over others, but understanding between people.')
    expect(enOverviewText).toContain('We believe that while borders may divide nations, music has the power to unite humanity.')
    expect(enOverviewText).toContain('Presented by South Australian International Musicians Association (SAIMA)')

    expect(concertEn?.featuredArtists?.list.map((artist) => artist.name)).toEqual([
      'Phillip Yufu Cheng',
      'Alexandra Shepherd',
      'Yueqi Li (Queenie)',
    ])
    expect(concertEn?.featuredArtists?.list.map((artist) => artist.image)).toEqual([
      '/events/20261024/phillip.jpg',
      '/events/20261024/alexandra.jpeg',
      '/events/20261024/yueqi.jpeg',
    ])
    expect(concertEn?.featuredArtists?.list[0]?.bio.join(' ')).toContain('youngest performer and winner in the history of YVA')
    expect(concertEn?.featuredArtists?.list[1]?.bio.join(' ')).toContain('Homage to Black Sabbath')
    expect(concertEn?.featuredArtists?.list[2]?.bio.join(' ')).toContain('ERA (Exceptional Rising Artists)')

    expect(concertEn?.galleryImages).toBeUndefined()
    expect(concertZh?.galleryImages).toBeUndefined()
  })

  it('clearly presents Parent-Child Choir and SAIMA Children’s Choir programs with dedicated performance integration', () => {
    for (const language of ['en', 'zh'] as const) {
      const choir = choirContent[language]
      expect(choir.programsOverview.parentChild).toBeTruthy()
      expect(choir.programsOverview.childrensChoir).toBeTruthy()
      expect(choir.programsOverview.childrensChoir.actionHref).toBe('/choir-children')

      // Preserves existing parent-child choir information & participation details
      expect(choir.program.title).toBeTruthy()
      expect(choir.program.paragraphs.length).toBeGreaterThanOrEqual(4)
      expect(choir.participation.text).toBeTruthy()

      // Children's choir details & educational pillars
      const childrenPage = choir.childrensChoirPage
      expect(childrenPage.title).toContain(language === 'en' ? "Children’s Choir" : '儿童合唱团')
      expect(childrenPage.pillars).toHaveLength(4)
      const pillarTitles = childrenPage.pillars.map((p) => p.title).join(' ')
      if (language === 'en') {
        expect(pillarTitles).toContain('Musical Development')
        expect(pillarTitles).toContain('Vocal Training')
        expect(pillarTitles).toContain('Performance')
        expect(pillarTitles).toContain('Cultural Diversity')
      } else {
        expect(pillarTitles).toContain('音乐')
        expect(pillarTitles).toContain('声乐')
        expect(pillarTitles).toContain('舞台')
        expect(pillarTitles).toContain('多元文化')
      }

      // Integrated actual performances
      expect(childrenPage.performances.length).toBeGreaterThanOrEqual(2)
      const nationalDayPerf = childrenPage.performances.find((p) => p.id === 'national-day-20260929')
      expect(nationalDayPerf).toBeTruthy()
      expect(nationalDayPerf?.date).toContain('2026')
      expect(nationalDayPerf?.repertoire).toContain(language === 'en' ? '盛世星河' : '盛世星河')
      expect(nationalDayPerf?.photos.length).toBeGreaterThanOrEqual(3)
      expect(nationalDayPerf?.photos.map((p) => p.url)).toEqual(
        expect.arrayContaining([
          '/images/saima/choir1.jpg',
          '/images/saima/choir.jpg',
          '/images/saima/choir2.jpeg',
        ]),
      )

      expect(choir.topGallery).toBeTruthy()
      expect(choir.topGallery.photos.length).toBeGreaterThanOrEqual(7)
      expect(choir.topGallery.photos.map((p) => p.url)).toEqual(
        expect.arrayContaining([
          '/images/saima/choir-hall.jpg',
          '/images/saima/choir-performances/20261016-stage.jpg',
          '/images/saima/choir1.jpg',
          '/images/saima/choir-performances/20261016-singing.jpg',
          '/images/saima/choir.jpg',
          '/images/saima/choir-performances/20261016-dignitaries.jpg',
          '/images/saima/choir2.jpeg',
        ]),
      )

      const galaPerf = childrenPage.performances.find((p) => p.id === 'gala-concert-20261016')
      expect(galaPerf).toBeTruthy()
      expect(galaPerf?.photos.length).toBeGreaterThanOrEqual(3)
      expect(galaPerf?.photos.map((p) => p.url)).toEqual(
        expect.arrayContaining([
          '/images/saima/choir-performances/20261016-stage.jpg',
          '/images/saima/choir-performances/20261016-singing.jpg',
          '/images/saima/choir-performances/20261016-choir-group.jpg',
        ]),
      )
    }
  })

  it('provides News & Media content including Media Coverage, News & Updates, and under-construction pages', () => {
    for (const language of ['en', 'zh'] as const) {
      const news = newsContent[language]
      expect(news.hub.cards.map((card) => card.href)).toEqual([
        '/news/media-coverage',
        '/news/updates',
        '/news/awards',
        '/news/press-releases',
      ])

      const mccsa = news.mediaCoverage.items.find((item) => item.id === 'mccsa-spring-2026')
      expect(mccsa).toBeTruthy()
      expect(mccsa?.url).toBe('https://mccsa.org.au/resource/community-voices-magazine/')
      expect(mccsa?.title).toContain('Beyond Borders')

      expect(news.updates.items).toHaveLength(6)
      expect(news.updates.items.map((item) => item.id)).toEqual([
        'catherine-grant-advisor',
        'sa-gov-celebrate-together-4985',
        'city-of-unley-5000',
        'gov-grant-15000',
        'casm-collaboration',
        'grayson-rotumah-advisor',
      ])
      const updateTitles = news.updates.items.map((item) => item.title).join(' ')
      expect(updateTitles).toContain('Catherine Grant')
      expect(updateTitles).toContain('4,985')
      expect(updateTitles).toContain('5,000')
      expect(updateTitles).toContain('15,000')
      expect(updateTitles).toContain('CASM')
      expect(updateTitles).toContain('Grayson Rotumah')

      expect(news.awards.statusBadge).toBeTruthy()
      expect(news.pressReleases.statusBadge).toBeTruthy()
    }
  })

  it('splits About Us into 5 organizational sections and categorizes Executive Committee and Member Musicians', () => {
    expect(aboutContent.en.organizationSections.honoraryPresident.title).toBe('Honorary President')
    expect(aboutContent.zh.organizationSections.honoraryPresident.title).toBe('名誉主席')
    expect(aboutContent.en.organizationSections.executiveCommittee.title).toBe('Executive Committee')
    expect(aboutContent.zh.organizationSections.executiveCommittee.title).toBe('理事会成员')
    expect(aboutContent.en.organizationSections.advisoryPanel.title).toBe('Advisory Panel')
    expect(aboutContent.zh.organizationSections.advisoryPanel.title).toBe('专业顾问团')
    expect(aboutContent.en.organizationSections.memberMusicians.title).toBe('Member Musicians')
    expect(aboutContent.zh.organizationSections.memberMusicians.title).toBe('音乐家会员')
    expect(aboutContent.en.organizationSections.projectOperationsTeam.title).toBe('Project & Operations Team')
    expect(aboutContent.zh.organizationSections.projectOperationsTeam.title).toBe('项目及运营团队')

    for (const language of ['en', 'zh'] as const) {
      const exec = getMembersByCategory(language, 'executive-committee')
      const advisory = getMembersByCategory(language, 'advisory-panel')
      const musicians = getMembersByCategory(language, 'member-musician')
      const firstNations = getMembersByCategory(language, 'first-nations')
      const projectOps = getMembersByCategory(language, 'project-operations-team')

      expect(exec.map((member) => member.slug)).toEqual([
        'elsa-yiyin-tian',
        'callum-mcging',
        'sonya-chong',
        'tina-zhao',
        'yifei-chong',
        'allbe-yuan',
      ])
      expect(advisory.map((member) => member.slug)).toEqual([
        'grayson-rotumah',
        'catherine-grant',
      ])
      expect(musicians.map((member) => member.slug)).toEqual([
        'yueqi-queenie-li',
        'suraj-landge',
        'baoshan-wu',
        'alexandra-shepherd',
        'xiaoke-yang',
        'paulo-santos',
        'yishan-teresa-chen',
        'truc-nguyen',
        'bowen-huang',
        'sarah-straschko',
        'harper-ou',
        'lorenzo-anderson',
        'kate-wang',
        'naomi-hicks',
        'maureen-humes',
        'demo-hall',
      ])
      expect(firstNations.map((member) => member.slug)).toEqual([
        'grayson-rotumah',
        'lorenzo-anderson',
        'naomi-hicks',
        'maureen-humes',
        'demo-hall',
      ])
      expect(projectOps.map((member) => member.slug)).toEqual([
        'catherine-jiang',
        'jennifer-chen',
      ])
    }
  })
})
