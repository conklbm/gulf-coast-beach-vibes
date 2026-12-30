import type { Metadata } from 'next'
import Image from 'next/image'
import { SOCIAL } from '@/lib/social'
import {
  LINKS_PAGE_BUTTONS,
  LINKS_PAGE_FEATURED,
  goHref,
  isExternalUrl,
  type LinksPageButton,
  type LinksPageIcon,
} from '@/lib/linksPage'
import { EtsyIcon, FacebookIcon, InstagramIcon, PinterestIcon } from '@/components/SocialIcons'

export const metadata: Metadata = {
  title: 'Links: Shop, Guides & Insider Tips',
  description:
    'Shop Gulf Coast Beach Vibes tees, wall art and dog art on Etsy, read our Gulf Coast travel guides, and get free insider beach tips.',
  alternates: { canonical: '/links' },
  robots: { index: false, follow: true },
}

/* Outbound links open in a new tab. Plain "noopener" (no noreferrer) so Etsy
   shop stats can still see gulfcoastbeachvibes.com as the referrer. */
function linkTargetProps(url: string) {
  return isExternalUrl(url) ? { target: '_blank', rel: 'noopener' } : {}
}

function ButtonIcon({ icon }: { icon?: LinksPageIcon }) {
  const cls = 'w-5 h-5'
  switch (icon) {
    case 'etsy':
      return <EtsyIcon className={cls} />
    case 'tee':
      return (
        <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
          <path strokeLinejoin="round" d="M8 3 3 6l2 4 2-1v12h10V9l2 1 2-4-5-3c-.5 1.5-2 2.5-4 2.5S8.5 4.5 8 3z" />
        </svg>
      )
    case 'art':
      return (
        <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
          <rect x="3" y="4" width="18" height="16" rx="2" />
          <path strokeLinejoin="round" d="m3 16 5-5 4 4 3-3 6 6" />
          <circle cx="16" cy="8.5" r="1.5" />
        </svg>
      )
    case 'dog':
      return (
        <svg className={cls} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="5" cy="10" r="2" />
          <circle cx="9" cy="5.5" r="2" />
          <circle cx="15" cy="5.5" r="2" />
          <circle cx="19" cy="10" r="2" />
          <path d="M12 11c-3 0-6 4.5-6 7 0 1.7 1.3 2.5 3 2.5 1.2 0 2-.6 3-.6s1.8.6 3 .6c1.7 0 3-.8 3-2.5 0-2.5-3-7-6-7z" />
        </svg>
      )
    case 'guide':
      return (
        <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
          <path strokeLinejoin="round" d="m9 4-6 2v14l6-2 6 2 6-2V4l-6 2-6-2zM9 4v14M15 6v14" />
        </svg>
      )
    case 'mail':
      return (
        <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path strokeLinejoin="round" d="m3 7 9 6 9-6" />
        </svg>
      )
    default:
      return null
  }
}

function LinkButton({ button }: { button: LinksPageButton }) {
  const external = isExternalUrl(button.url)
  const base =
    'group flex w-full items-center gap-4 rounded-2xl px-5 py-4 min-h-[64px] shadow-md transition-all duration-200 ' +
    'hover:-translate-y-0.5 hover:shadow-lg active:scale-[0.98] ' +
    'focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-offset-2 focus-visible:ring-offset-cream'
  const theme = button.highlight
    ? 'bg-coral text-white hover:bg-coral-600 focus-visible:ring-coral-300'
    : 'bg-white text-navy hover:bg-sand-100 ring-1 ring-navy/5 focus-visible:ring-ocean-300'
  const iconWrap = button.highlight ? 'bg-white/20 text-white' : 'bg-ocean-50 text-ocean-600'

  return (
    // Plain <a> (not next/link): /go/* is a server redirect we want counted on every tap.
    <a href={goHref(button.slug)} {...linkTargetProps(button.url)} className={`${base} ${theme}`}>
      {button.icon && (
        <span className={`flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full ${iconWrap}`}>
          <ButtonIcon icon={button.icon} />
        </span>
      )}
      <span className="flex-1 text-left">
        <span className="block font-semibold text-base sm:text-lg leading-snug">{button.label}</span>
        {button.description && (
          <span className={`block text-sm ${button.highlight ? 'text-white/80' : 'text-navy/60'}`}>
            {button.description}
          </span>
        )}
      </span>
      {external && <span className="sr-only">(opens in a new tab)</span>}
      <svg
        className="h-5 w-5 flex-shrink-0 opacity-60 transition-transform duration-200 group-hover:translate-x-1"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
        aria-hidden="true"
      >
        {external ? (
          <path strokeLinecap="round" strokeLinejoin="round" d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />
        ) : (
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
        )}
      </svg>
    </a>
  )
}

const socials = [
  { href: SOCIAL.instagram, label: 'Instagram', Icon: InstagramIcon },
  { href: SOCIAL.facebook,  label: 'Facebook',  Icon: FacebookIcon },
  { href: SOCIAL.pinterest, label: 'Pinterest', Icon: PinterestIcon },
]

export default function LinksPage() {
  const featured = LINKS_PAGE_FEATURED?.slug && LINKS_PAGE_FEATURED.url ? LINKS_PAGE_FEATURED : null

  return (
    <div className="min-h-screen bg-cream pt-16 pb-16">
      {/* Beach hero */}
      <section className="relative h-56 sm:h-72 overflow-hidden" aria-label="Gulf Coast Beach Vibes">
        <Image
          src="/images/gulf-shores-beach-alabama.webp"
          alt="Aerial view of white sand and emerald-green Gulf water along Gulf Shores, Alabama"
          fill
          priority
          quality={70}
          sizes="(max-width: 640px) 100vw, 640px"
          className="object-cover object-[center_70%]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-navy/10 via-transparent to-cream" aria-hidden="true" />
      </section>

      <div className="relative mx-auto -mt-16 w-full max-w-md px-4 sm:max-w-lg">
        {/* Brand */}
        <header className="text-center">
          <div
            className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-white text-5xl shadow-lg ring-4 ring-cream"
            aria-hidden="true"
          >
            🌊
          </div>
          <h1 className="mt-4 font-display text-3xl font-bold leading-tight sm:text-4xl">
            <span className="text-navy">Gulf Coast </span>
            <span className="text-ocean">Beach Vibes</span>
          </h1>
          <p className="mt-2 text-base text-navy/70 sm:text-lg">
            Sugar-white sand, emerald water, and the good life from Dauphin Island to PCB.
          </p>

          <ul className="mt-5 flex items-center justify-center gap-3" aria-label="Follow Gulf Coast Beach Vibes">
            {socials.map(({ href, label, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Gulf Coast Beach Vibes on ${label} (opens in a new tab)`}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-navy text-white shadow-md transition-colors
                             hover:bg-ocean focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ocean-300
                             focus-visible:ring-offset-2 focus-visible:ring-offset-cream"
                >
                  <Icon className="h-5 w-5" />
                </a>
              </li>
            ))}
          </ul>
        </header>

        {/* Featured this week */}
        {featured && (
          <section className="mt-8" aria-labelledby="featured-heading">
            <h2
              id="featured-heading"
              className="mb-3 text-center text-xs font-semibold uppercase tracking-widest text-coral"
            >
              Featured this week
            </h2>
            <a
              href={goHref(featured.slug)}
              {...linkTargetProps(featured.url)}
              className="group flex items-center gap-4 overflow-hidden rounded-2xl bg-white p-3 shadow-md ring-1 ring-navy/5
                         transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg
                         focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ocean-300
                         focus-visible:ring-offset-2 focus-visible:ring-offset-cream"
            >
              <span className="relative h-24 w-24 flex-shrink-0 overflow-hidden rounded-xl bg-sand-200">
                <Image
                  src={featured.image}
                  alt={featured.imageAlt}
                  fill
                  sizes="96px"
                  unoptimized={isExternalUrl(featured.image)}
                  className="object-cover object-center transition-transform duration-300 group-hover:scale-105"
                />
              </span>
              <span className="flex-1">
                <span className="block font-display text-lg font-bold leading-snug text-navy">{featured.title}</span>
                {featured.price && <span className="mt-1 block text-sm font-semibold text-ocean-600">{featured.price}</span>}
                <span className="mt-1 inline-flex items-center gap-1 text-sm font-semibold text-coral">
                  View on Etsy
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </span>
                {isExternalUrl(featured.url) && <span className="sr-only">(opens in a new tab)</span>}
              </span>
            </a>
          </section>
        )}

        {/* Buttons */}
        <nav className="mt-8" aria-label="Gulf Coast Beach Vibes links">
          <ul className="flex flex-col gap-3">
            {LINKS_PAGE_BUTTONS.map((button) => (
              <li key={button.slug}>
                <LinkButton button={button} />
              </li>
            ))}
          </ul>
        </nav>

        <p className="mt-10 text-center text-sm text-navy/50">
          Made on the Gulf Coast · gulfcoastbeachvibes.com
        </p>
      </div>
    </div>
  )
}
