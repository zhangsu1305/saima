import type { Localized } from './types'

export type MediaCoverageItem = {
  id: string
  publication: string
  issue: string
  title: string
  summary: string
  highlight: string
  actionLabel: string
  url: string
}

export type NewsUpdateItem = {
  id: string
  category: string
  title: string
  subtitle?: string
}

type UnderConstructionSection = {
  eyebrow: string
  title: string
  statusBadge: string
  description: string
  note: string
  actionLabel: string
  actionHref: string
}

type NewsContent = {
  hub: {
    eyebrow: string
    title: string
    summary: string
    cards: Array<{
      eyebrow: string
      title: string
      summary: string
      href: string
      actionLabel: string
      isUnderConstruction?: boolean
    }>
  }
  mediaCoverage: {
    eyebrow: string
    title: string
    summary: string
    items: MediaCoverageItem[]
  }
  updates: {
    eyebrow: string
    title: string
    summary: string
    items: NewsUpdateItem[]
  }
  awards: UnderConstructionSection
  pressReleases: UnderConstructionSection
  labels: {
    backToNews: string
    underConstruction: string
  }
}

export const newsContent: Localized<NewsContent> = {
  en: {
    labels: {
      backToNews: 'Back to News & Media',
      underConstruction: 'Under Construction',
    },
    hub: {
      eyebrow: 'News & Media',
      title: 'Stories, recognition, and association milestones.',
      summary:
        'Explore SAIMA’s media features, major announcements, community partnerships, and upcoming archives.',
      cards: [
        {
          eyebrow: 'Featured Press',
          title: 'Media Coverage',
          summary:
            'Publications and community spotlights featuring SAIMA’s multicultural concerts and outreach.',
          href: '/news/media-coverage',
          actionLabel: 'View Media Coverage',
        },
        {
          eyebrow: 'Milestones',
          title: 'News & Updates',
          summary:
            'Recent grants, institutional collaborations, and leadership appointments.',
          href: '/news/updates',
          actionLabel: 'Read News & Updates',
        },
        {
          eyebrow: 'Honours',
          title: 'Awards & Recognition',
          summary:
            'A dedicated archive of awards, commendations, and community recognition.',
          href: '/news/awards',
          actionLabel: 'View Page',
          isUnderConstruction: true,
        },
        {
          eyebrow: 'Media Kit',
          title: 'Press Releases',
          summary:
            'Official statements, concert announcements, and media resources.',
          href: '/news/press-releases',
          actionLabel: 'View Page',
          isUnderConstruction: true,
        },
      ],
    },
    mediaCoverage: {
      eyebrow: 'Media Coverage',
      title: 'SAIMA in the Media',
      summary:
        'Selected articles, interviews, and community publications highlighting our work across South Australia.',
      items: [
        {
          id: 'mccsa-spring-2026',
          publication: 'MCCSA',
          issue: 'MCCSA • Spring 2026',
          title: 'Beyond Borders: How SAIMA Connects Cultures and Communities Through Music',
          summary:
            "SAIMA is featured in MCCSA's Community Voices magazine, highlighting our commitment to cultural exchange, community engagement and social cohesion through music.",
          highlight: "Featured in this issue's Highlights • Page 35",
          actionLabel: 'View Publication',
          url: 'https://mccsa.org.au/resource/community-voices-magazine/',
        },
      ],
    },
    updates: {
      eyebrow: 'News & Updates',
      title: 'News & Updates',
      summary:
        'Key milestones, grants, and partnerships shaping SAIMA’s artistic and community programs.',
      items: [
        {
          id: 'catherine-grant-advisor',
          category: 'Advisory Appointment',
          title:
            'SAIMA Welcomes Associate Professor Catherine Grant of Griffith University as Academic and Cultural Sustainability Advisor',
        },
        {
          id: 'sa-gov-celebrate-together-4985',
          category: 'Grant & Funding',
          title:
            'SAIMA Secures $4,985 in Funding from the South Australian Government through the Celebrate Together Grants Program',
        },
        {
          id: 'city-of-unley-5000',
          category: 'Grant & Funding',
          title:
            'SAIMA Receives $5,000 from the City of Unley through its 2026–27 Community Grants Program',
        },
        {
          id: 'gov-grant-15000',
          category: 'Grant & Funding',
          title: 'SAIMA Secures $15,000 Australian Government Grant',
        },
        {
          id: 'casm-collaboration',
          category: 'Collaboration',
          title:
            'SAIMA Announces Collaboration with Adelaide University’s Centre for Aboriginal Studies in Music (CASM)',
        },
        {
          id: 'grayson-rotumah-advisor',
          category: 'Advisory Appointment',
          title:
            'SAIMA Welcomes Grayson Rotumah, Co-Director of Adelaide University’s Centre for Aboriginal Studies in Music, as First Nations Music Advisor',
        },
      ],
    },
    awards: {
      eyebrow: 'Awards & Recognition',
      title: 'Awards & Recognition',
      statusBadge: 'Under Construction',
      description:
        'We are currently curating our archive of awards, community honours, and official recognitions.',
      note: 'This section is actively being built. Please check back soon for updates.',
      actionLabel: 'Explore News & Updates',
      actionHref: '/news/updates',
    },
    pressReleases: {
      eyebrow: 'Press Releases',
      title: 'Press Releases',
      statusBadge: 'Under Construction',
      description:
        'Official press releases, concert media kits, and public statements will be published here shortly.',
      note: 'For immediate media enquiries or interview requests, please reach out via our Contact page.',
      actionLabel: 'Contact SAIMA',
      actionHref: '/contact',
    },
  },
  zh: {
    labels: {
      backToNews: '返回新闻与媒体',
      underConstruction: '建设中',
    },
    hub: {
      eyebrow: '新闻与媒体',
      title: '协会动态、媒体报道与重要里程碑。',
      summary: '了解南澳国际音乐家协会（SAIMA）的媒体专访、最新进展、合作项目及即将上线的资料档案。',
      cards: [
        {
          eyebrow: '媒体聚焦',
          title: '媒体报道',
          summary: '刊登 SAIMA 多元文化音乐会与社区贡献的杂志专访与新闻报道。',
          href: '/news/media-coverage',
          actionLabel: '查看媒体报道',
        },
        {
          eyebrow: '最新动态',
          title: '协会新闻与重大进展',
          summary: '政府资助获批、学术机构合作与顾问任命等重要进展。',
          href: '/news/updates',
          actionLabel: '查看新闻进展',
        },
        {
          eyebrow: '荣誉档案',
          title: '荣誉与奖项',
          summary: '记录协会及成员获得的社会表彰、政府嘉奖与重要艺术奖项。',
          href: '/news/awards',
          actionLabel: '查看页面',
          isUnderConstruction: true,
        },
        {
          eyebrow: '新闻中心',
          title: '新闻稿',
          summary: '官方声明、音乐会新闻通稿及媒体资料下载。',
          href: '/news/press-releases',
          actionLabel: '查看页面',
          isUnderConstruction: true,
        },
      ],
    },
    mediaCoverage: {
      eyebrow: '媒体报道',
      title: '媒体视野中的 SAIMA',
      summary: '聚焦 SAIMA 在南澳推动多元文化交流与社区凝聚力的精选刊物与报道。',
      items: [
        {
          id: 'mccsa-spring-2026',
          publication: 'MCCSA',
          issue: 'MCCSA • 2026 年春季刊',
          title: 'Beyond Borders: How SAIMA Connects Cultures and Communities Through Music',
          summary:
            'SAIMA 获登南澳多元文化社区理事会（MCCSA）《Community Voices》杂志，重点报道我们通过音乐推动文化交流、社区参与与社会凝聚力的承诺。',
          highlight: '入选本期亮点推荐（Highlights）• 第 35 页',
          actionLabel: '查看刊物',
          url: 'https://mccsa.org.au/resource/community-voices-magazine/',
        },
      ],
    },
    updates: {
      eyebrow: '协会新闻',
      title: '协会新闻与重大进展',
      summary: '推动 SAIMA 艺术项目、政府资助与跨文化合作迈向新阶段的重要公告。',
      items: [
        {
          id: 'catherine-grant-advisor',
          category: '顾问任命',
          title:
            'SAIMA 诚邀格里菲斯大学（Griffith University）Catherine Grant 副教授担任学术与文化可持续发展顾问',
        },
        {
          id: 'sa-gov-celebrate-together-4985',
          category: '政府资助',
          title:
            'SAIMA 成功获批南澳大利亚州政府 Celebrate Together 资助项目 4,985 澳元拨款',
        },
        {
          id: 'city-of-unley-5000',
          category: '政府资助',
          title:
            'SAIMA 获颁昂利市（City of Unley）2026–27 社区资助项目 5,000 澳元资助',
        },
        {
          id: 'gov-grant-15000',
          category: '政府资助',
          title: 'SAIMA 成功获批 15,000 澳元澳大利亚政府资助（Australian Government Grant）',
        },
        {
          id: 'casm-collaboration',
          category: '机构合作',
          title: 'SAIMA 宣布与阿德莱德大学原住民音乐研究中心（CASM）建立合作关系',
        },
        {
          id: 'grayson-rotumah-advisor',
          category: '顾问任命',
          title:
            'SAIMA 诚邀阿德莱德大学原住民音乐研究中心联合主任 Grayson Rotumah 担任原住民音乐顾问（First Nations Music Advisor）',
        },
      ],
    },
    awards: {
      eyebrow: '荣誉与奖项',
      title: '荣誉与奖项',
      statusBadge: '建设中',
      description: '我们正在整理并汇编 SAIMA 所获社区荣誉、官方嘉奖与艺术奖项档案。',
      note: '该板块正在建设中，敬请期待后续更新。',
      actionLabel: '浏览协会新闻',
      actionHref: '/news/updates',
    },
    pressReleases: {
      eyebrow: '新闻稿',
      title: '新闻稿',
      statusBadge: '建设中',
      description: '官方新闻稿、音乐会媒体资料包及公开声明即将在此发布。',
      note: '如需媒体采访或新闻联络，请通过“联系我们”页面与我们取得联系。',
      actionLabel: '联系 SAIMA',
      actionHref: '/contact',
    },
  },
}
