/**
 * Store links for KkooApp mobile apps (verified Android applicationIds) + subdomain web apps.
 */

import { subdomainConfig } from './subdomains';

const env = import.meta.env;

const BUYERS_PLAY_URL =
  (env.VITE_KKOO_BUYERS_GOOGLE_PLAY_URL as string | undefined) ??
  'https://play.google.com/store/apps/details?id=kkoo.co.tz.kkoo';

const BUSINESS_PLAY_URL =
  (env.VITE_KKOO_BUSINESS_GOOGLE_PLAY_URL as string | undefined) ??
  'https://play.google.com/store/apps/details?id=co.tz.kkooapp.kkooBusiness';

const RIDES_PLAY_URL =
  (env.VITE_KKOO_RIDES_GOOGLE_PLAY_URL as string | undefined) ??
  'https://play.google.com/store/apps/details?id=co.tz.kkoooapp.kkoo.riders';

export const appLinks = {
  /** KkooApp Buyers (Marketplace, Eats, Groceries, Rides) - mobile apps */
  marketplace: {
    googlePlay: BUYERS_PLAY_URL,
    appStore:
      (env.VITE_KKOO_BUYERS_APP_STORE_URL as string | undefined) ?? '',
  },
  /** KkooApp Business (sellers & Point of Sale) - mobile + desktop */
  business: {
    googlePlay: BUSINESS_PLAY_URL,
    appStore:
      (env.VITE_KKOO_BUSINESS_APP_STORE_URL as string | undefined) ?? '',
    windows:
      (env.VITE_KKOO_BUSINESS_WINDOWS_URL as string | undefined) ??
      'https://kkooapp.co.tz/downloads/kkoo-business/Kkoo-Business-Setup.exe',
    mac:
      (env.VITE_KKOO_BUSINESS_MAC_URL as string | undefined) ??
      'https://kkooapp.co.tz/downloads/kkoo-business/Kkoo-Business.dmg',
  },
  /** KkooApp Eats (part of KkooApp Buyers super-app) */
  eats: {
    googlePlay: BUYERS_PLAY_URL,
    appStore: (env.VITE_KKOO_EATS_APP_STORE_URL as string | undefined) ?? '',
  },
  /** KkooApp Riders (drivers & delivery couriers) - mobile apps */
  rides: {
    googlePlay: RIDES_PLAY_URL,
    appStore: (env.VITE_KKOO_RIDES_APP_STORE_URL as string | undefined) ?? '',
  },
  /** KkooApp Stays (part of KkooApp Buyers super-app) */
  stay: {
    googlePlay: BUYERS_PLAY_URL,
    appStore: (env.VITE_KKOO_STAY_APP_STORE_URL as string | undefined) ?? '',
  },

  /** Subdomain apps (web) - routing for main domain */
  subdomains: {
    eats: subdomainConfig.getServiceUrl('eats'),
    stay: subdomainConfig.getServiceUrl('stay'),
    ride: subdomainConfig.getServiceUrl('ride'),
    market: subdomainConfig.getServiceUrl('market'),
  },

  /** Main domain */
  main: subdomainConfig.mainDomain,
} as const
