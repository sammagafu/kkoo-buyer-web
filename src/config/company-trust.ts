/**
 * Trust / company infrastructure for marketing surfaces (footer, About, Safety, Coverage, Support).
 * Update legal entity and social URLs when corporate details change.
 */

export const companyLegal = {
  brand: 'KkooApp',
  /** Registered operating company (BRELA). */
  legalEntity: 'KkooApp Innovation Limited',
  brela: '209048183',
  brelaNumber: '209048183',
  officeAddress: '4th Floor, Togo Tower, Dar es Salaam, Tanzania',
  jurisdiction: 'United Republic of Tanzania',
  supportEmail: 'info@kkooapp.co.tz',
  safetyEmail: 'safety@kkooapp.co.tz',
  privacyEmail: 'privacy@kkooapp.co.tz',
  pressEmail: 'press@kkooapp.co.tz',
  investorsEmail: 'investors@kkooapp.co.tz',
  supportPhone: '+255 788 419 991',
  supportPhoneHref: 'tel:+255788419991',
  supportPhoneDisplay: '+255 788 419 991',
  whatsappUrl: 'https://wa.me/255788419991',
  supportHours: 'Mon–Sun, 07:00–22:00 EAT',
} as const

export const companySocialLinks = [
  {
    key: 'whatsapp',
    label: 'WhatsApp',
    href: 'https://wa.me/255788419991',
    icon: 'mdi:whatsapp',
  },
  {
    key: 'instagram',
    label: 'Instagram',
    href: 'https://www.instagram.com/kkooapp',
    icon: 'mdi:instagram',
  },
  {
    key: 'facebook',
    label: 'Facebook',
    href: 'https://www.facebook.com/kkooapp',
    icon: 'mdi:facebook',
  },
  {
    key: 'x',
    label: 'X',
    href: 'https://x.com/kkooapp',
    icon: 'mdi:twitter',
  },
  {
    key: 'linkedin',
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/company/kkoo',
    icon: 'mdi:linkedin',
  },
  {
    key: 'tiktok',
    label: 'TikTok',
    href: 'https://www.tiktok.com/@kkooapp',
    icon: 'ic:baseline-tiktok',
  },
] as const

export type CoverageCityStatus = 'live' | 'expanding' | 'planned'

export interface CoverageCity {
  name: string
  status: CoverageCityStatus
  phaseLabel?: string
  services: readonly string[]
}

export interface CoverageCountryGroup {
  countryKey: 'tanzania' | 'eastAfricaNext'
  cities: readonly CoverageCity[]
}

/** Live and planned service coverage — Dar es Salaam live first, honest expansion roadmap. */
export const coverageCities: readonly CoverageCountryGroup[] = [
  {
    countryKey: 'tanzania',
    cities: [
      {
        name: 'Dar es Salaam',
        status: 'live',
        phaseLabel: 'Live Now',
        services: ['Shop', 'Food', 'Groceries', 'Express Delivery', 'Scheduled Delivery', 'Rides'],
      },
      {
        name: 'Arusha',
        status: 'planned',
        phaseLabel: 'Coming Next',
        services: ['Shop', 'Food', 'Point of Sale', 'Parcels'],
      },
      {
        name: 'Mwanza',
        status: 'planned',
        phaseLabel: 'Coming Next',
        services: ['Shop', 'Groceries', 'Storefronts'],
      },
      {
        name: 'Dodoma',
        status: 'planned',
        phaseLabel: 'Coming Next',
        services: ['Shop', 'Food', 'Rides'],
      },
    ],
  },
  {
    countryKey: 'eastAfricaNext',
    cities: [
      {
        name: 'Nairobi',
        status: 'planned',
        phaseLabel: 'East Africa Roadmap',
        services: ['Shop', 'Food', 'Delivery'],
      },
      {
        name: 'Kampala',
        status: 'planned',
        phaseLabel: 'East Africa Roadmap',
        services: ['Shop', 'Delivery'],
      },
    ],
  },
]

export const COOKIE_CONSENT_KEY = 'kkoo_cookie_consent_v1'
