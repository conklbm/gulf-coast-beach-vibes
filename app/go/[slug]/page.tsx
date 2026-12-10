import { notFound, redirect } from 'next/navigation'
import affiliateLinks from '@/lib/affiliateLinks'
import { getLinksPageDestination } from '@/lib/linksPage'

// Server-side redirect — browser gets a 307 response immediately,
// no HTML is rendered or parsed. Vercel Analytics still records a
// page view for every /go/* URL hit.
// Slugs resolve from the affiliate registry first, then the /links page config.

export default function GoPage({ params }: { params: { slug: string } }) {
  const destination = affiliateLinks[params.slug] ?? getLinksPageDestination(params.slug)

  if (!destination) notFound()

  redirect(destination)
}
