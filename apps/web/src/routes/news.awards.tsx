import { createFileRoute } from '@tanstack/react-router'

import { NewsUnderConstruction } from '../components/news-under-construction'

export const Route = createFileRoute('/news/awards')({
  component: AwardsPage,
})

function AwardsPage() {
  return <NewsUnderConstruction section="awards" />
}
