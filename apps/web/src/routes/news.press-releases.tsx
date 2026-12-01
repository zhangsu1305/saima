import { createFileRoute } from '@tanstack/react-router'

import { NewsUnderConstruction } from '../components/news-under-construction'

export const Route = createFileRoute('/news/press-releases')({
  component: PressReleasesPage,
})

function PressReleasesPage() {
  return <NewsUnderConstruction section="pressReleases" />
}
