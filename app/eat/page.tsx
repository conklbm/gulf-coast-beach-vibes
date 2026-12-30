import type { Metadata } from 'next'
import ContentCard from '@/components/ContentCard'

export const metadata: Metadata = {
  alternates: { canonical: '/eat' },
  title: 'Best Restaurants on the Gulf Coast',
  description:
    'The best restaurants, seafood shacks, and local eats across the Gulf Coast — from Gulf Shores, AL to Panama City Beach, FL.',
}

const eatGuides = [
  {
    slug: 'best-restaurants-orange-beach',
    title: "Best Orange Beach Restaurants: A Local's Guide",
    excerpt:
      'Where to eat in Orange Beach, AL, from a Mobile local: our favorite spot at Perdido Pass, plus well-reviewed seafood, waterfront, and date-night tables.',
    imageSrc: '/images/local/the-gulf-orange-beach-menu-board.webp',
    category: 'Orange Beach',
    meta: 'Dining guide',
  },
  {
    slug: 'best-restaurants-perdido-key',
    title: "Perdido Key Restaurants: Where to Eat on the Key",
    excerpt:
      "Where to eat on Perdido Key: seafood on the key, the Flora-Bama complex at the state line, and Innerarity Point, plus one favorite just west.",
    imageSrc: '/images/local/perdido-pass-gulf-view.webp',
    category: 'Perdido Key',
    meta: 'Dining guide',
  },
  {
    slug: 'best-seafood-gulf-shores',
    title: 'Best Seafood Restaurants in Gulf Shores, AL',
    excerpt:
      "From Lulu's to Gulf Shores Steamer — the best places to eat fresh Gulf seafood in Alabama's beach capital, ranked by a local.",
    imageSrc: '/images/best-seafood-gulf-shores.webp',
    category: 'Gulf Shores',
    meta: 'Seafood',
  },
  {
    slug: 'best-restaurants-destin',
    title: 'Best Restaurants in Destin, FL',
    excerpt:
      "Destin has some of the best waterfront dining on the Emerald Coast. Here's where to eat — from dockside raw bars to romantic dinner spots.",
    imageSrc: '/images/best-restaurants-destin.webp',
    category: 'Destin',
    meta: 'Dining guide',
  },
  {
    slug: 'best-restaurants-miramar-beach',
    title: "Miramar Beach Restaurants: Where to Eat in 2026",
    excerpt:
      "Miramar Beach restaurants by road: beachfront seafood on Scenic Gulf Drive, strip-center finds on US-98, and Sandestin date-night tables.",
    imageSrc: '/images/miramar-beach-florida.webp',
    category: 'Miramar Beach',
    meta: 'Dining guide',
  },
  {
    slug: 'best-restaurants-30a',
    title: 'Best Restaurants on 30A: A Town-by-Town Guide',
    excerpt:
      'Grayton Beach, Seaside, Seagrove, Alys and Rosemary Beach restaurants, plus who takes reservations and who does not.',
    imageSrc: '/images/best-restaurants-30a.webp',
    category: '30A',
    meta: 'Dining guide',
  },
  {
    slug: 'best-restaurants-navarre-beach',
    title: "Navarre Beach Restaurants: Where to Eat in 2026",
    excerpt:
      "Navarre Beach restaurants open after Hurricane Isaias: island-side waterfront spots and casual Navarre Parkway picks.",
    imageSrc: '/images/navarre-beach-florida.webp',
    category: 'Navarre Beach',
    meta: 'Dining guide',
  },
  {
    slug: 'royal-red-shrimp-gulf-coast',
    title: "Royal Red Shrimp: Where to Eat the Gulf's Sweetest Shrimp",
    excerpt:
      'What royal reds are, when they are in season, and the restaurants and seafood markets serving them from Gulf Shores to Destin.',
    imageSrc: '/images/best-seafood-gulf-shores.webp',
    category: 'All Destinations',
    meta: 'Seafood',
  },
  {
    slug: 'best-breakfast-gulf-coast',
    title: 'Best Breakfast Spots on the Gulf Coast',
    excerpt:
      "The Gulf Coast does breakfast right — from old-school diners to biscuit joints to oceanview egg sandwiches. Here are the spots worth waking up early for.",
    imageSrc: '/images/restaurants.webp',
    category: 'All Destinations',
    meta: 'Breakfast guide',
  },
]

export default function EatPage() {
  return (
    <>
      <section className="relative pt-32 pb-16 bg-navy overflow-hidden">
        <div className="section-container relative z-10 text-center">
          <p className="text-ocean-300 text-sm font-semibold tracking-widest uppercase mb-3">
            Restaurants & Food
          </p>
          <h1 className="font-display font-bold text-white text-4xl sm:text-5xl md:text-6xl mb-4">
            Where to Eat
          </h1>
          <p className="text-white/70 text-lg sm:text-xl max-w-xl mx-auto">
            Fresh Gulf seafood, local favorites, and hidden gems — across every destination on the Gulf Coast.
          </p>
        </div>
        <div className="wave-divider absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 40" xmlns="http://www.w3.org/2000/svg"
               preserveAspectRatio="none" className="w-full h-8 md:h-10 fill-cream block">
            <path d="M0,20 C360,40 720,0 1080,20 C1260,30 1380,10 1440,20 L1440,40 L0,40 Z" />
          </svg>
        </div>
      </section>

      <section className="py-16 bg-cream">
        <div className="section-container">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {eatGuides.map((guide) => (
              <ContentCard
                key={guide.slug}
                // All three food guides now live in /blog so they join the destination
                // clusters DestinationPosts builds. /eat/<slug> still 308s to them.
                href={`/blog/${guide.slug}`}
                imageSrc={guide.imageSrc}
                imageAlt={guide.title}
                category={guide.category}
                title={guide.title}
                excerpt={guide.excerpt}
                meta={guide.meta}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
