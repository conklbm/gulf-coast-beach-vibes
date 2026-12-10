/**
 * Links-in-bio page configuration.
 * Update the featured item weekly by editing the `featuredItem` field.
 */

export interface LinkButton {
  label: string
  href: string  // internal path or /go/slug
  icon?: string // optional emoji
  variant?: 'primary' | 'secondary'
}

export interface FeaturedItem {
  title: string
  imageUrl: string
  linkUrl: string
  enabled: boolean
}

export const linksConfig = {
  tagline: 'Your local guide to Gulf Coast beaches from Alabama to Florida',
  heroImage: '/images/gulf-shores-beach-alabama.jpg',
  
  // Weekly featured Etsy item — set enabled: false to hide when empty
  featuredItem: {
    enabled: false,
    title: '',
    imageUrl: '',
    linkUrl: '',
  } as FeaturedItem,

  // Shop + content buttons in display order
  buttons: [
    {
      label: 'Shop Beach Tees',
      href: '/go/etsy-tees',
      icon: '👕',
    },
    {
      label: 'Shop Beach Wall Art and Posters',
      href: '/go/etsy-wall-art',
      icon: '🖼️',
    },
    {
      label: 'Shop Beach Dog Art',
      href: '/go/etsy-dog-art',
      icon: '🐕',
    },
    {
      label: 'Shop Everything on Etsy',
      href: '/go/etsy-shop',
      icon: '🛍️',
      variant: 'primary' as const,
    },
    {
      label: 'Gulf Coast Travel Guides',
      href: '/',
      icon: '🏖️',
    },
    {
      label: 'Get the Insider Tips',
      href: '/newsletter',
      icon: '✉️',
    },
  ] as LinkButton[],

  // Examples for future buttons (keep commented):
  // {
  //   label: 'Shop Beach Magnets',
  //   href: '/go/etsy-magnets',
  //   icon: '🧲',
  // },
  // {
  //   label: 'Shop Beach Tote Bags',
  //   href: '/go/etsy-totes',
  //   icon: '👜',
  // },
}
