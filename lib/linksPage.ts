/**
 * Config for the links-in-bio page at /links.
 *
 * Every button (and the featured item) links through /go/<slug>, so each click
 * shows up as its own page view in Vercel Analytics. app/go/[slug]/page.tsx
 * resolves these slugs via getLinksPageDestination(), so adding a button is one
 * edit here: add an entry to LINKS_PAGE_BUTTONS and redeploy.
 *
 * Etsy URLs get utm_source / utm_medium / utm_campaign appended in code
 * (withLinksUtm), so enter the plain Etsy URL here.
 */

export type LinksPageIcon = 'etsy' | 'tee' | 'art' | 'dog' | 'guide' | 'mail'

export interface LinksPageButton {
  /** /go/<slug> key. Prefix with "links-" so it can't collide with affiliate slugs. */
  slug: string
  label: string
  /** Absolute URL (opens in a new tab) or internal path like "/newsletter". */
  url: string
  /** Optional short line under the label. */
  description?: string
  icon?: LinksPageIcon
  /** Coral highlight instead of the default white button. */
  highlight?: boolean
}

export interface LinksPageFeatured {
  slug: string
  title: string
  /** Etsy listing URL. */
  url: string
  /** Local "/images/..." path or https URL (remote images render unoptimized). */
  image: string
  imageAlt: string
  /** Optional, e.g. "$24.99". */
  price?: string
}

export const LINKS_PAGE_BUTTONS: LinksPageButton[] = [
  // TEMPORARY holiday deal: runs through Dec 31, 2026. Remove this entry after that.
  {
    slug: 'links-starlink-mini-deal',
    label: 'Starlink Mini Holiday Deal ($99 + $150 Bonus)',
    url: '/blog/starlink-mini-gulf-coast',
    description: 'Storm backup, boating & beach trips — Roam offer ends Dec 31',
    icon: 'guide',
    highlight: true,
  },
  {
    slug: 'links-etsy-tees',
    label: 'Shop Beach Tees',
    url: 'https://www.etsy.com/shop/GulfCoastBeachVibes?section_id=59909347',
    icon: 'tee',
    highlight: true,
  },
  {
    slug: 'links-etsy-wall-art',
    label: 'Shop Beach Wall Art and Posters',
    url: 'https://www.etsy.com/shop/GulfCoastBeachVibes?section_id=61025911',
    icon: 'art',
  },
  {
    slug: 'links-etsy-dog-art',
    label: 'Shop Beach Dog Art',
    url: 'https://www.etsy.com/shop/GulfCoastBeachVibes?search_query=dog',
    icon: 'dog',
  },
  // Not Etsy sections yet. Uncomment once the section exists (swap in its section_id).
  // {
  //   slug: 'links-etsy-magnets',
  //   label: 'Shop Beach Magnets',
  //   url: 'https://www.etsy.com/shop/GulfCoastBeachVibes?section_id=XXXXXXXX',
  //   icon: 'etsy',
  // },
  // {
  //   slug: 'links-etsy-tote-bags',
  //   label: 'Shop Beach Tote Bags',
  //   url: 'https://www.etsy.com/shop/GulfCoastBeachVibes?section_id=XXXXXXXX',
  //   icon: 'etsy',
  // },
  {
    slug: 'links-etsy-shop',
    label: 'Shop Everything on Etsy',
    url: 'https://www.etsy.com/shop/GulfCoastBeachVibes',
    icon: 'etsy',
  },
  {
    slug: 'links-travel-guides',
    label: 'Gulf Coast Travel Guides',
    url: '/',
    description: 'Beaches, eats and trip plans from Dauphin Island to PCB',
    icon: 'guide',
  },
  {
    slug: 'links-newsletter',
    label: 'Get the Insider Tips',
    url: '/newsletter',
    description: 'Free local tips in your inbox',
    icon: 'mail',
  },
]

/**
 * "Featured this week" slot. Set to null to hide the section.
 *
 * Example:
 * export const LINKS_PAGE_FEATURED: LinksPageFeatured | null = {
 *   slug: 'links-featured',
 *   title: 'Gulf Shores Retro Beach Tee',
 *   url: 'https://www.etsy.com/listing/1234567890/gulf-shores-retro-beach-tee',
 *   image: 'https://i.etsystatic.com/.../il_794xN.1234567890_abcd.jpg',
 *   imageAlt: 'Sand-colored tee with a retro Gulf Shores sunset print',
 *   price: '$24.99',
 * }
 */
export const LINKS_PAGE_FEATURED: LinksPageFeatured | null = null

// ── Helpers ────────────────────────────────────────────────────────────────

const UTM_SOURCE = 'gcbv_links'
const UTM_MEDIUM = 'social'

export function isExternalUrl(url: string): boolean {
  return /^https?:\/\//i.test(url)
}

function isEtsyUrl(url: string): boolean {
  try {
    const host = new URL(url).hostname.toLowerCase()
    return host === 'etsy.com' || host.endsWith('.etsy.com')
  } catch {
    return false
  }
}

/**
 * Appends utm_source=gcbv_links&utm_medium=social&utm_campaign=<slug> to Etsy
 * URLs, keeping any existing query string and hash. Other URLs pass through.
 */
export function withLinksUtm(url: string, slug: string): string {
  if (!isEtsyUrl(url)) return url
  const u = new URL(url)
  u.searchParams.set('utm_source', UTM_SOURCE)
  u.searchParams.set('utm_medium', UTM_MEDIUM)
  u.searchParams.set('utm_campaign', slug)
  return u.toString()
}

/** Final redirect target for a links-page slug, or undefined if it isn't one. */
export function getLinksPageDestination(slug: string): string | undefined {
  const entry =
    LINKS_PAGE_BUTTONS.find((b) => b.slug === slug) ??
    (LINKS_PAGE_FEATURED?.slug === slug ? LINKS_PAGE_FEATURED : undefined)
  return entry ? withLinksUtm(entry.url, entry.slug) : undefined
}

export function goHref(slug: string): string {
  return `/go/${slug}`
}
