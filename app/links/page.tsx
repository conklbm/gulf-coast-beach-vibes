import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { linksConfig } from '@/lib/linksConfig'
import { SOCIAL } from '@/lib/social'
import { FacebookIcon, PinterestIcon, InstagramIcon } from '@/components/SocialIcons'

export const metadata: Metadata = {
  title: 'Links | Gulf Coast Beach Vibes',
  description: 'Shop beach tees, wall art, dog art, and more. Get our free Gulf Coast travel guides.',
  robots: { index: false, follow: false }, // noindex
}

export default function LinksPage() {
  const { tagline, heroImage, featuredItem, buttons } = linksConfig

  return (
    <div className="min-h-screen bg-gradient-to-b from-ocean-50 to-cream-100">
      <main className="max-w-2xl mx-auto px-4 py-8 sm:py-12">
        {/* Header */}
        <div className="text-center mb-6">
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-navy mb-3">
            Gulf Coast Beach Vibes
          </h1>
          <p className="text-navy/70 text-base sm:text-lg leading-relaxed max-w-md mx-auto">
            {tagline}
          </p>
        </div>

        {/* Hero Image */}
        <div className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden shadow-lg mb-8">
          <Image
            src={heroImage}
            alt="Gulf Coast beach"
            fill
            className="object-cover object-center"
            priority
          />
        </div>

        {/* Featured Item (conditionally rendered) */}
        {featuredItem.enabled && (
          <div className="bg-white rounded-2xl shadow-md p-4 sm:p-6 mb-6">
            <h2 className="font-display text-xl sm:text-2xl font-semibold text-navy mb-4 text-center">
              ✨ Featured This Week
            </h2>
            <Link
              href={featuredItem.linkUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block group"
            >
              <div className="relative w-full aspect-square rounded-xl overflow-hidden mb-3">
                <Image
                  src={featuredItem.imageUrl}
                  alt={featuredItem.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <p className="text-navy font-medium text-center group-hover:text-ocean transition-colors">
                {featuredItem.title}
              </p>
            </Link>
          </div>
        )}

        {/* Link Buttons */}
        <div className="space-y-3 mb-8">
          {buttons.map((button, idx) => {
            const isPrimary = button.variant === 'primary'
            const isExternal = button.href.startsWith('/go/')
            
            return (
              <Link
                key={idx}
                href={button.href}
                target={isExternal ? '_blank' : undefined}
                rel={isExternal ? 'noopener noreferrer' : undefined}
                className={`
                  block w-full text-center py-4 px-6 rounded-full font-semibold text-base sm:text-lg
                  transition-all duration-200 transform hover:scale-[1.02] active:scale-[0.98]
                  shadow-md hover:shadow-lg
                  ${isPrimary
                    ? 'bg-coral text-white hover:bg-coral-600'
                    : 'bg-white text-navy hover:bg-ocean hover:text-white border-2 border-ocean'
                  }
                `}
              >
                {button.icon && <span className="mr-2">{button.icon}</span>}
                {button.label}
              </Link>
            )
          })}
        </div>

        {/* Social Icons */}
        <div className="flex justify-center gap-6 pt-4 pb-8">
          <a
            href={SOCIAL.facebook}
            target="_blank"
            rel="noopener noreferrer"
            className="text-navy/60 hover:text-ocean transition-colors"
            aria-label="Facebook"
          >
            <FacebookIcon className="w-8 h-8" />
          </a>
          <a
            href={SOCIAL.pinterest}
            target="_blank"
            rel="noopener noreferrer"
            className="text-navy/60 hover:text-ocean transition-colors"
            aria-label="Pinterest"
          >
            <PinterestIcon className="w-8 h-8" />
          </a>
          <a
            href={SOCIAL.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="text-navy/60 hover:text-ocean transition-colors"
            aria-label="Instagram"
          >
            <InstagramIcon className="w-8 h-8" />
          </a>
        </div>

        {/* Footer */}
        <p className="text-center text-navy/50 text-sm">
          © {new Date().getFullYear()} Gulf Coast Beach Vibes
        </p>
      </main>
    </div>
  )
}
