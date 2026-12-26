/**
 * KKOO legal documents — English source of truth for public policy pages.
 * Entity details from company-trust.ts supplemented with full statutory disclosures.
 */
import { companyLegal } from '@/config/company-trust'

export type LegalBlock =
  | { type: 'p'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'ol'; items: string[] }
  | { type: 'note'; text: string }

export type LegalSection = {
  title: string
  blocks: LegalBlock[]
}

export type LegalDocument = {
  slug: string
  title: string
  lastUpdated: string
  intro: string
  sections: LegalSection[]
}

const ENTITY = companyLegal.legalEntity
const BRELA = companyLegal.brela
const BRAND = companyLegal.brand
const PLACE = companyLegal.jurisdiction
const OFFICE = '4th Floor, Togo Tower, Dar es Salaam, Tanzania'
const SUPPORT = companyLegal.supportEmail
const SUPPORT_PHONE = companyLegal.supportPhoneDisplay
const SUPPORT_HOURS = 'Mon–Sun, 07:00–22:00 EAT'
const SAFETY = companyLegal.safetyEmail
const DPO_EMAIL = 'privacy@kkooapp.co.tz'
const EFFECTIVE_DATE = 'December 2026'

const CORPORATE_CONTACT_BLOCK = `${ENTITY} (BRELA Reg. No. ${BRELA})\nRegistered Office: ${OFFICE}\nSupport: ${SUPPORT} · Phone / WhatsApp: ${SUPPORT_PHONE} (${SUPPORT_HOURS})\nData Protection Officer (DPO): ${DPO_EMAIL}\nSafety & Child Safety Contact: ${SAFETY}`

export const legalDocuments = {
  terms: {
    slug: 'terms-of-use',
    title: 'Terms of Use',
    lastUpdated: EFFECTIVE_DATE,
    intro: `These Terms of Use (“Terms”) govern your access to and use of ${BRAND} websites, mobile applications (KkooApp Buyers, KkooApp Business, and KkooApp Riders), and related services operated by ${ENTITY} (BRELA Reg. No. ${BRELA}, registered office at ${OFFICE}) (“${BRAND},” “we,” “us,” or “our”). The Services include marketplace shopping, food and grocery ordering, rides, parcel and courier delivery, merchant tools, subscriptions, referrals, gift vouchers, and checkout facilitation. By creating an account or using the Services, you agree to these Terms and our Privacy Policy, Cookie Policy, Refund & Cancellation Policy, Acceptable Use Policy, Child Safety Standards, and Data Deletion policy.`,
    sections: [
      {
        title: '1. Who we are',
        blocks: [
          {
            type: 'p',
            text: `${ENTITY} (BRELA Reg. No. ${BRELA}), with its registered office at ${OFFICE}, operates ${BRAND} in the ${PLACE} and expanding East African markets. We provide a technology platform that connects buyers, independent merchants (including retail shops, restaurants, grocers, and hotels), and independent riders or couriers. Unless we expressly state otherwise, ${BRAND} is not the seller or manufacturer of goods, the restaurant preparing food, or the transport carrier performing a ride or delivery.`,
          },
          {
            type: 'p',
            text: `Support: ${SUPPORT} · Phone / WhatsApp: ${SUPPORT_PHONE} (${SUPPORT_HOURS}). Safety & Child Safety: ${SAFETY}. Data Protection Officer: ${DPO_EMAIL}.`,
          },
        ],
      },
      {
        title: '2. Eligibility and accounts',
        blocks: [
          {
            type: 'ul',
            items: [
              'You must be at least 18 years old and legally able to enter into a binding contract under the laws of the United Republic of Tanzania (and your local jurisdiction) to create an account or transact on KkooApp Buyers, KkooApp Business, or KkooApp Riders.',
              'You may browse public catalogues, store microsites, and product details without creating an account. An account is required to place orders, book rides, pay, save wishlists, message support, or operate a merchant/rider profile.',
              'Authentication supports phone-number one-time codes (OTP, including via WhatsApp/SMS), Sign in with Apple, and Google Sign-In where enabled.',
              'You must provide accurate, complete registration details (including a valid phone number) and keep your account information up to date.',
              'You are responsible for safeguarding your devices, OTP codes, OAuth credentials, and backup codes. You may not share an account, impersonate another person, or create accounts without authority.',
              'We may refuse registration, restrict features, suspend, or terminate accounts to protect users, prevent fraud, enforce these Terms, or comply with applicable law.',
            ],
          },
        ],
      },
      {
        title: `3. The ${BRAND} platform role`,
        blocks: [
          {
            type: 'p',
            text: `${BRAND} operates as an online marketplace and logistics-technology intermediary. Product descriptions, prices, inventory, food preparation times, and merchant warranties are set by independent merchants unless explicitly labelled as a ${BRAND}-operated offer. Ride and delivery fulfilment is performed by independent riders or courier partners who accept jobs through KkooApp Riders.`,
          },
          {
            type: 'p',
            text: `Escrow-backed dispute resolution, live tracking, ratings, verification badges, and customer support are provided to promote trust and safety; they do not make ${ENTITY} the retailer, food preparer, insurer, or employer of independent merchants or riders.`,
          },
        ],
      },
      {
        title: '4. Orders, payments, and escrow settlement',
        blocks: [
          {
            type: 'ul',
            items: [
              'All prices, service fees, applicable taxes, delivery fees, and eligible discounts are displayed clearly at checkout before you confirm an order or ride.',
              'By confirming an order, booking a ride or parcel delivery, or activating a subscription, you authorise a real charge to your selected payment method (mobile money such as M-Pesa, Mixx by Yas / Tigo Pesa, Airtel Money, HaloPesa, debit/credit card, or cash on delivery where offered).',
              `Non-bank / non-e-money-issuer disclosure: ${ENTITY} is a technology company, not a licensed commercial bank or electronic money issuer. ${BRAND} does not hold customer deposits in an unregulated in-app stored-value wallet. All online checkout collection, buyer-protection escrow holding, and merchant/rider payout settlement are processed and held by Selcom and Bank of Tanzania-licensed banks and mobile-money operators.`,
              'For eligible marketplace deliveries paid online, buyer funds are held via Selcom escrow through the 24-hour post-delivery dispute window before settlement to the merchant, in accordance with our Refund & Cancellation Policy.',
              'You are responsible for any applicable statutory levies, customs duties, or third-party bank/telecom charges associated with your transaction.',
            ],
          },
        ],
      },
      {
        title: '5. Subscriptions, plans, and promotional pricing',
        blocks: [
          {
            type: 'p',
            text: `${BRAND} offers optional paid subscriptions and promotional programmes. Full pricing, billing frequency, included benefits, and renewal terms are presented on the sign-up screen before you confirm.`,
          },
          {
            type: 'ul',
            items: [
              'Weekly Pass (Buyers): A recurring weekly membership offering delivery-fee perks and eligible buyer benefits as displayed in-app. Billing recurs every 7 days unless cancelled at least 24 hours before the end of the current weekly cycle.',
              'Seller Elite (Merchants): A recurring merchant subscription unlocking advanced store analytics, marketing, CRM, and priority tools in KkooApp Business. Billing recurs on the selected billing cycle (monthly or as displayed at checkout) unless cancelled before the renewal date.',
              'Auto-renewal & cancellation: Subscriptions billed through Apple App Store or Google Play renew automatically via your Apple ID or Google Play account and may be managed or cancelled in your device’s App Store / Google Play subscription settings at least 24 hours before renewal. Subscriptions billed directly via Selcom / web may be cancelled at any time in your KkooApp account settings. Cancellation stops future renewals while keeping benefits active until the end of the current paid period.',
              'Merchant launch promotion (90-day 0% microsite commission): Eligible new merchants receive 0% platform commission on direct storefront microsite orders for their first 90 days from onboarding. Orders discovered through the KkooApp Marketplace carry the standard 2% Marketplace discovery fee (unless a separate published offer applies). Standard third-party Selcom / payment-rail transaction charges apply where online payment is used.',
              '10% Selcom online-payment ride discount: Eligible passengers who pay for rides online via Selcom checkout receive a 10% fare discount as shown in the fare breakdown before booking. Promotional discounts are subject to displayed maximum discount caps, market availability, and non-stacking rules, and may be updated or ended with notice.',
              'Vouchers, referrals, and loyalty points: Gift vouchers, Share & Earn referral rewards, and loyalty points follow their published programme rules, have no independent cash redemption value outside stated payout thresholds, and may be revoked in cases of fraud or self-referral abuse.',
            ],
          },
        ],
      },
      {
        title: '6. Delivery, rides, and timing',
        blocks: [
          {
            type: 'p',
            text: 'Estimated preparation, arrival, and delivery times are good-faith estimates only. Actual times depend on traffic, weather, merchant readiness, rider availability, and verification checks. You must provide accurate pickup and drop-off addresses and remain reachable by phone during active orders or trips.',
          },
        ],
      },
      {
        title: '7. Cancellations, returns, and refunds',
        blocks: [
          {
            type: 'p',
            text: `Cancellations, the 24-hour post-delivery dispute and money-back window, perishable food rules, ride cancellation fees, and refund settlement timelines are governed by our Refund & Cancellation Policy (/refund-policy).`,
          },
        ],
      },
      {
        title: '8. User content, moderation, and licence',
        blocks: [
          {
            type: 'p',
            text: `You retain ownership of content you submit (reviews, photos, chat messages, product listings, and community posts). You grant ${ENTITY} a worldwide, non-exclusive, royalty-free licence to host, reproduce, display, and distribute that content as necessary to operate, moderate, and improve the Services. You warrant that your content is lawful, accurate, and does not infringe third-party rights.`,
          },
          {
            type: 'p',
            text: `We enforce strict moderation against objectionable content and abuse, including in-app reporting and user blocking, and we act on reports within 24 hours as detailed in our Acceptable Use Policy (/acceptable-use) and Child Safety Standards (/child-safety).`,
          },
        ],
      },
      {
        title: '9. Acceptable use and child safety',
        blocks: [
          {
            type: 'p',
            text: 'You must use the Services lawfully and in good faith. Fraud, illegal or counterfeit goods, harassment, hate speech, spam, security circumvention, and any form of child sexual abuse or exploitation (CSAM/CSAE) are strictly prohibited under our Acceptable Use Policy (/acceptable-use) and Child Safety Standards (/child-safety).',
          },
        ],
      },
      {
        title: '10. Third-party services',
        blocks: [
          {
            type: 'p',
            text: 'The Services integrate third-party providers including Selcom and licensed mobile-money/card networks, Meta/WhatsApp Cloud API, Google Firebase, Apple Sign-In, Google Sign-In, and map/routing providers. Their respective terms and privacy notices apply to their independent services.',
          },
        ],
      },
      {
        title: '11. Disclaimers',
        blocks: [
          {
            type: 'p',
            text: `THE SERVICES ARE PROVIDED ON AN “AS IS” AND “AS AVAILABLE” BASIS. TO THE MAXIMUM EXTENT PERMITTED BY LAW, ${BRAND} DISCLAIMS IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, AND NON-INFRINGEMENT. We do not warrant uninterrupted or error-free operation, or guarantee the conduct of every independent merchant or rider.`,
          },
        ],
      },
      {
        title: '12. Limitation of liability',
        blocks: [
          {
            type: 'p',
            text: `TO THE MAXIMUM EXTENT PERMITTED BY LAW, ${ENTITY} AND ITS DIRECTORS, EMPLOYEES, AND AGENTS WILL NOT BE LIABLE FOR INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, OR FOR LOST PROFITS, DATA, OR GOODWILL. OUR AGGREGATE LIABILITY FOR CLAIMS ARISING OUT OF THE SERVICES IN ANY TWELVE-MONTH PERIOD IS LIMITED TO THE GREATER OF (A) THE PLATFORM FEES YOU PAID TO ${BRAND} FOR THE SERVICE GIVING RISE TO THE CLAIM IN THAT PERIOD, OR (B) TWENTY THOUSAND TANZANIAN SHILLINGS (TZS 20,000), EXCEPT WHERE LIABILITY CANNOT BE LIMITED UNDER APPLICABLE LAW (INCLUDING DEATH OR PERSONAL INJURY CAUSED BY NEGLIGENCE, OR FRAUD).`,
          },
        ],
      },
      {
        title: '13. Indemnity',
        blocks: [
          {
            type: 'p',
            text: `You agree to indemnify and hold harmless ${ENTITY} from claims, damages, losses, and reasonable legal fees arising from your misuse of the Services, your content or listings, your breach of these Terms, or your violation of law or third-party rights.`,
          },
        ],
      },
      {
        title: '14. Suspension, termination, and self-serve account deletion',
        blocks: [
          {
            type: 'p',
            text: 'You may stop using the Services or permanently delete your account at any time in-app (Settings → Delete Account), on the web (/settings#delete-account), or via our Data Deletion page (/data-deletion). We may suspend or terminate access immediately if you breach these Terms, create safety or fraud risk, or as required by law or a licensed payment partner.',
          },
        ],
      },
      {
        title: '15. Changes to the Services or Terms',
        blocks: [
          {
            type: 'p',
            text: 'We may update the Services and these Terms from time to time. Material updates will be posted on this page with an updated effective date, and where appropriate we will notify you in-app, via WhatsApp/SMS, or by email. Continued use after the effective date constitutes acceptance.',
          },
        ],
      },
      {
        title: '16. Governing law and disputes',
        blocks: [
          {
            type: 'p',
            text: `These Terms are governed by the laws of the ${PLACE}. Courts located in Dar es Salaam, Tanzania have exclusive jurisdiction over disputes, without prejudice to mandatory consumer protections that apply to you. Before filing a formal claim, please contact ${SUPPORT} so we can work to resolve your concern promptly.`,
          },
        ],
      },
      {
        title: '17. Contact',
        blocks: [
          {
            type: 'p',
            text: CORPORATE_CONTACT_BLOCK,
          },
        ],
      },
    ],
  } satisfies LegalDocument,

  privacy: {
    slug: 'privacy-policy',
    title: 'Privacy Policy',
    lastUpdated: EFFECTIVE_DATE,
    intro: `This Privacy Policy explains how ${ENTITY} (BRELA Reg. No. ${BRELA}, registered office at ${OFFICE}) (“${BRAND},” “we,” “us”) collects, uses, shares, retains, and protects personal data across KkooApp Buyers, KkooApp Business, KkooApp Riders, and our websites in compliance with the Tanzania Personal Data Protection Act, 2022 (Act No. 11 of 2022) (“PDPA 2022”) and applicable platform privacy standards. Please read it together with our Cookie Policy (/cookie-policy) and Data Deletion policy (/data-deletion).`,
    sections: [
      {
        title: '1. Data controller & Data Protection Officer (DPO)',
        blocks: [
          {
            type: 'p',
            text: `${ENTITY} (BRELA Reg. No. ${BRELA}), located at ${OFFICE}, is the Data Controller responsible for personal data processed through the Services.`,
          },
          {
            type: 'p',
            text: `Data Protection Officer (DPO): ${DPO_EMAIL}\nGeneral Support: ${SUPPORT} · Phone / WhatsApp: ${SUPPORT_PHONE} (${SUPPORT_HOURS})\nSafety & Child Safety: ${SAFETY}`,
          },
        ],
      },
      {
        title: '2. Personal data we collect',
        blocks: [
          {
            type: 'ul',
            items: [
              'Identity & contact data: full name, phone number, email address, profile photo, and (for merchants and riders) KYC verification documents such as NIDA/government ID, business registration (BRELA/TIN), driver licence, and vehicle details.',
              'Account & preference data: language preference, saved delivery addresses, wishlists, notification settings, referral codes, and active subscription status.',
              'Transaction & financial data: order items, cart contents, receipts, escrow/dispute records, vouchers, loyalty points, merchant payout details, and payment transaction references from Selcom (we do not store full payment card PAN or CVV numbers).',
              'Location data: foreground location for buyers/merchants and, exclusively for KkooApp Riders while online or on-trip, background location (detailed in Section 3 below).',
              'Device & diagnostic data: device model, OS version, app version, IP address, push notification tokens (FCM/APNs), crash diagnostics, and security/fraud-prevention telemetry.',
              'Communications & UGC: support tickets, live support and order chat messages, product/ride reviews, ratings, and uploaded dispute or delivery-proof photos.',
            ],
          },
        ],
      },
      {
        title: '3. Location & background location disclosures',
        blocks: [
          {
            type: 'p',
            text: 'We only collect location data necessary to power local commerce, rides, and delivery, and we strictly separate foreground and background permissions across our three applications:',
          },
          {
            type: 'ul',
            items: [
              'KkooApp Buyers (Foreground location only — “While Using the App”): Used only when the app is actively open on your screen to detect your city, show nearby shops and restaurants, calculate delivery/ride estimates, and pin accurate pickup or drop-off addresses. KkooApp Buyers does NOT collect background location when the app is closed.',
              'KkooApp Business (Foreground location only — “While Using the App”): Used only when a merchant actively pins or updates their store pickup location during onboarding or profile edits. KkooApp Business does NOT collect background location.',
              'KkooApp Riders (Background location — “Always” / ACCESS_BACKGROUND_LOCATION): KkooApp Riders collects precise location data even when the app is minimized, in the background, or the screen is locked ONLY while a rider is toggled Online or completing an active delivery/ride job. This is required to dispatch nearby jobs fairly, provide live map tracking and accurate ETAs to buyers and merchants, verify route distance and drop-off completion, and support rider SOS/safety features.',
              'How riders stop background location: Riders can stop background location tracking at any instant by toggling their status to “Offline” in KkooApp Riders, or by changing location permissions in iOS/Android system settings. No background location is collected while a rider is Offline.',
            ],
          },
        ],
      },
      {
        title: '4. Device permissions, authentication & communications',
        blocks: [
          {
            type: 'ul',
            items: [
              'Camera & Photos / Media library: Accessed solely when you choose to upload a product or menu image, scan a QR code, submit KYC verification documents, capture delivery proof, update a profile avatar, or attach evidence to a support dispute.',
              'Push Notifications: Used to deliver real-time order status updates, ride arrival alerts, live chat messages, security alerts, and optional promotions via Firebase Cloud Messaging (FCM) and Apple Push Notification service (APNs). You can manage preferences in-app or disable notifications in device settings.',
              'WhatsApp OTP & Order Receipts: With your phone number, we send one-time verification codes (OTP), order/trip confirmations, and support replies via Meta’s WhatsApp Cloud API (and SMS fallback where needed).',
              'Sign in with Apple & Google Sign-In: If you authenticate with Apple or Google, we receive only the identity fields you approve (such as name, email or Apple Private Relay address, and Google profile photo). We use this strictly to create, link, and secure your KkooApp account. We never sell OAuth data or use it for advertising profiling. Our use of information received from Google APIs adheres strictly to the Google API Services User Data Policy, including the Limited Use requirements.',
            ],
          },
        ],
      },
      {
        title: '5. Lawful bases under PDPA 2022',
        blocks: [
          {
            type: 'p',
            text: `We process personal data strictly in accordance with the Tanzania Personal Data Protection Act, 2022 (Act No. 11 of 2022) on one or more of the following lawful bases:`,
          },
          {
            type: 'ul',
            items: [
              'Performance of a contract: creating your account, fulfilling orders, rides, and deliveries, operating Selcom escrow/settlement, and providing customer support.',
              'Legal obligation: complying with Tanzanian tax (TRA), accounting, anti-fraud, KYC/AML, consumer protection, and lawful regulatory or court orders.',
              'Consent: optional marketing communications, device camera/photo access, push notifications, and location permissions (which you may withdraw at any time).',
              'Legitimate & vital interests: maintaining platform security, preventing fraud and account takeover, enforcing Acceptable Use and Child Safety Standards, and protecting user safety during live trips.',
            ],
          },
        ],
      },
      {
        title: '6. Sharing & third-party processors',
        blocks: [
          {
            type: 'p',
            text: 'We do not sell your personal data. We share personal data only as necessary to deliver the Services:',
          },
          {
            type: 'ul',
            items: [
              'Merchants & Riders: receive only the order, pickup/drop-off, and contact details required to prepare and complete your order or ride.',
              'Selcom & licensed payment partners: process mobile-money and card checkouts, escrow holding, refunds, and merchant/rider payouts under Bank of Tanzania-regulated payment rails.',
              'Meta / WhatsApp Cloud API: delivers WhatsApp OTP verification codes, transactional order/ride receipts, and customer support messages.',
              'Google Firebase / FCM & Apple APNs: deliver push notifications and anonymized crash/performance diagnostics.',
              'Map tiles, geocoding & routing providers: resolve addresses, display maps, and calculate delivery and ride distances/ETAs.',
              'Cloud hosting, email, and security infrastructure providers: host encrypted application data and backups under written data-processing agreements.',
              'Regulators, law enforcement & safety authorities: where required by Tanzanian law, court order, or mandatory safety reporting (including NCMEC and the Tanzania Police Force Cybercrime Unit for child safety incidents).',
            ],
          },
        ],
      },
      {
        title: '7. Cross-border data transfers',
        blocks: [
          {
            type: 'p',
            text: `Some of our cloud infrastructure and vetted sub-processors operate servers outside the ${PLACE}. Whenever personal data is transferred across borders, ${ENTITY} complies with Part V of the Tanzania Personal Data Protection Act, 2022 by implementing contractual data-protection clauses, encryption in transit and at rest, and technical/organisational safeguards ensuring an adequate level of protection.`,
          },
        ],
      },
      {
        title: '8. Data retention schedule',
        blocks: [
          {
            type: 'p',
            text: 'We keep personal data only for as long as necessary to fulfil the purpose collected and meet statutory obligations:',
          },
          {
            type: 'ul',
            items: [
              'Account profile, saved addresses, carts, OAuth tokens & push tokens: retained while your account is active, and permanently deleted or anonymized immediately upon self-serve account deletion (or within 30 days for manual web requests).',
              'Completed financial, order, tax, payout & invoice records: retained in anonymized form (linked only to a non-identifying numeric ID) for 7 years to comply with Tanzanian tax (TRA) and commercial accounting laws.',
              'Rider GPS trip & delivery telemetry: retained for up to 180 days for safety, dispute resolution, and route verification, then purged or irreversibly aggregated.',
              'Customer support tickets, dispute records & UGC moderation logs: retained for up to 3 years after case closure (or longer if required for an active legal hold).',
              'Security, authentication & crash logs: retained for up to 12 months to detect abuse and maintain service reliability.',
            ],
          },
        ],
      },
      {
        title: '9. Security',
        blocks: [
          {
            type: 'p',
            text: 'All data transmitted between KkooApp mobile apps, websites, APIs, and third-party processors is protected using TLS/HTTPS encryption in transit. We apply encryption at rest for sensitive credentials and tokens, hashed/salted secrets, strict role-based access control (RBAC), automated session revocation, continuous security monitoring, and staff data-protection training. Please safeguard your device and never share OTP codes with anyone.',
          },
        ],
      },
      {
        title: '10. Your rights under PDPA 2022 & regulatory complaints',
        blocks: [
          {
            type: 'p',
            text: `Under the Tanzania Personal Data Protection Act, 2022 (Act No. 11 of 2022), you have the right to:`,
          },
          {
            type: 'ul',
            items: [
              'Be informed about how your personal data is collected and used.',
              'Request access to and a copy of the personal data we hold about you.',
              'Request correction/rectification of inaccurate or incomplete personal data.',
              'Request permanent account deletion or partial data deletion (available instantly in-app under Settings → Delete Account, on web at /settings#delete-account, or via /data-deletion).',
              'Object to or restrict certain processing, and withdraw consent at any time without affecting prior lawful processing.',
              'Lodge a complaint with the Personal Data Protection Commission (PDPC) of the United Republic of Tanzania if you believe your data protection rights have been infringed.',
            ],
          },
          {
            type: 'p',
            text: `To exercise any right, email our Data Protection Officer at ${DPO_EMAIL} or contact ${SUPPORT}. We verify identity before fulfilling requests and respond within statutory timeframes (and no later than 30 days).`,
          },
        ],
      },
      {
        title: '11. Children & 18+ age threshold',
        blocks: [
          {
            type: 'p',
            text: `In accordance with the Tanzania Law of the Child Act and the Personal Data Protection Act, 2022 (PDPA 2022), all ${BRAND} apps and Services are intended strictly for individuals aged 18 years and older. We do not knowingly collect, process, or retain personal data from anyone under 18. If you believe a person under 18 has created an account or submitted personal data, notify ${DPO_EMAIL} or ${SAFETY} immediately and we will promptly terminate the account and delete the data. See also our Child Safety Standards (/child-safety).`,
          },
        ],
      },
      {
        title: '12. Cookies and similar technologies',
        blocks: [
          {
            type: 'p',
            text: 'We use essential cookies, browser storage, and our own usage statistics as detailed in our Cookie Policy (/cookie-policy). We do not use third-party advertising or cross-site tracking cookies.',
          },
        ],
      },
      {
        title: '13. Changes to this Privacy Policy',
        blocks: [
          {
            type: 'p',
            text: 'We may update this Privacy Policy to reflect product, legal, or regulatory changes. When we make material changes, we update the effective date above and notify users in-app, via email, or via WhatsApp/SMS where appropriate.',
          },
        ],
      },
      {
        title: '14. Contact',
        blocks: [
          {
            type: 'p',
            text: CORPORATE_CONTACT_BLOCK,
          },
        ],
      },
    ],
  } satisfies LegalDocument,

  cookies: {
    slug: 'cookie-policy',
    title: 'Cookie Policy',
    lastUpdated: EFFECTIVE_DATE,
    intro: `This Cookie Policy explains how ${ENTITY} (BRELA Reg. No. ${BRELA}, ${OFFICE}) (“${BRAND}”) uses cookies and similar technologies on ${BRAND} websites and web apps. It should be read with our Privacy Policy (/privacy-policy).`,
    sections: [
      {
        title: '1. What are cookies?',
        blocks: [
          {
            type: 'p',
            text: 'Cookies are small text files stored on your device. Similar technologies include local storage, session storage, pixels, and SDKs that store or read identifiers on your browser or device.',
          },
        ],
      },
      {
        title: '2. How we use cookies',
        blocks: [
          {
            type: 'ul',
            items: [
              'Essential: keep you signed in, protect social sign-in (Google, Apple, X) with short-lived security cookies, remember language, and operate cart and checkout. These are required for the site to function.',
              'Functional: remember choices such as city, light/dark theme, or recently viewed items to improve convenience.',
              'Usage statistics: record which pages are visited, using a random session ID that clears when you close the tab. This data stays on KkooApp servers and helps us improve performance and features.',
              'Referrals: remember a Share & Earn code or the store you ordered from during your visit, so the right person or seller gets credit.',
            ],
          },
          {
            type: 'p',
            text: 'We do not use third-party advertising, social media, or cross-site tracking cookies.',
          },
        ],
      },
      {
        title: '3. Your choices',
        blocks: [
          {
            type: 'p',
            text: `Because we use only essential cookies, browser storage, and our own usage statistics, we do not show a cookie banner. If we add third-party analytics or advertising cookies, we will ask for your consent first and update this policy. You can clear site data in your browser at any time, or email ${DPO_EMAIL} with questions about our usage statistics.`,
          },
        ],
      },
      {
        title: '4. Managing cookies',
        blocks: [
          {
            type: 'p',
            text: 'Most browsers let you block or delete cookies. If you block essential cookies, parts of the Services (sign-in, cart, checkout) may not work. Device-level privacy controls also apply on mobile apps.',
          },
        ],
      },
      {
        title: '5. Third parties',
        blocks: [
          {
            type: 'p',
            text: 'When you use features from vetted providers, such as Selcom checkout, maps, or Google, Apple, or X sign-in, those providers may set their own cookies on their own sites. They process data under their own policies and our written contracts with them.',
          },
        ],
      },
      {
        title: '6. Updates',
        blocks: [
          {
            type: 'p',
            text: 'We may update this Cookie Policy when our practices or technologies change. Check the “Last updated” date at the top of this page.',
          },
        ],
      },
      {
        title: '7. Contact',
        blocks: [
          {
            type: 'p',
            text: CORPORATE_CONTACT_BLOCK,
          },
        ],
      },
    ],
  } satisfies LegalDocument,

  refunds: {
    slug: 'refund-policy',
    title: 'Refund & Cancellation Policy',
    lastUpdated: EFFECTIVE_DATE,
    intro: `This Refund & Cancellation Policy explains how ${ENTITY} (BRELA Reg. No. ${BRELA}) (“${BRAND}”) handles cancellations, returns, buyer-protection disputes, and refunds across Marketplace goods, food & groceries, passenger rides, courier deliveries, and subscriptions. Specific return or cancellation options displayed on an order or checkout screen apply alongside this policy.`,
    sections: [
      {
        title: '1. 24-hour post-delivery dispute & money-back protection (Selcom escrow)',
        blocks: [
          {
            type: 'p',
            text: 'For eligible orders paid online through KkooApp, customer payments are held in buyer-protection escrow by Selcom and Bank of Tanzania-licensed payment partners prior to merchant settlement. Every eligible delivered order includes a 24-hour post-delivery inspection and dispute window.',
          },
          {
            type: 'ul',
            items: [
              'If your order is not delivered, arrives damaged, is missing items, is counterfeit, or is materially different from its listing, open a dispute in-app or via Support within 24 hours of delivery.',
              'While a timely dispute is under review, escrow settlement to the merchant is paused so approved refunds can be returned promptly to your original payment method.',
              'After 24 hours without an open dispute (or once you confirm delivery satisfaction), funds settle to the merchant via Selcom; post-settlement claims are handled directly with the merchant with KkooApp support assistance.',
              'Please attach clear evidence (photos, videos, order number, and issue summary) so our team can resolve your claim rapidly.',
            ],
          },
        ],
      },
      {
        title: '2. Marketplace goods (damaged, wrong, or missing items)',
        blocks: [
          {
            type: 'p',
            text: 'You are eligible for a full refund, partial refund, or replacement when a marketplace item is never delivered, arrives damaged or defective, is missing essential parts, or materially differs from the merchant’s description or photos.',
          },
          {
            type: 'ul',
            items: [
              'Orders cancelled before merchant dispatch/pickup qualify for a full refund.',
              'For eligible returns, items must be returned unused and in original packaging unless damaged or defective on arrival.',
              'Custom/personalised items, opened hygiene-sealed goods, and clearly marked final-sale clearance items are non-returnable unless defective, damaged, or wrong on arrival.',
              'Change-of-mind returns depend on the individual merchant’s stated return policy.',
            ],
          },
        ],
      },
      {
        title: '3. Food, restaurants, and groceries (perishables)',
        blocks: [
          {
            type: 'ul',
            items: [
              'Before preparation begins: You may cancel a food or grocery order for a full refund before the restaurant or store accepts and begins preparing/packing it.',
              'Once preparation begins: Because freshly prepared meals and perishable groceries cannot be resold, orders generally cannot be cancelled for change of mind once preparation has started.',
              'Wrong, missing, spilled, or spoiled items: If food or groceries arrive missing items, incorrect, tampered with, severely damaged in transit, or spoiled/unsafe, report the issue immediately (within the 24-hour window, ideally upon receipt) with clear photos for a refund or credit.',
            ],
          },
        ],
      },
      {
        title: '4. Passenger rides and parcel / courier deliveries',
        blocks: [
          {
            type: 'ul',
            items: [
              'Free cancellation grace period: You may cancel a ride or courier request without charge before a rider is dispatched or within the short grace period displayed in the app.',
              'Late cancellation / no-show: A modest cancellation fee may apply if you cancel after a rider has already travelled toward pickup or if you do not arrive at pickup within the waiting window.',
              'Service failures & fare errors: If a ride or delivery fails due to rider error, platform error, duplicate charge, or verified safety incident, contact support for a fare adjustment or full refund.',
              'Parcel issues: Report lost or damaged parcels immediately with your booking reference and proof of contents/packaging.',
            ],
          },
        ],
      },
      {
        title: '5. Subscriptions (Weekly Pass & Seller Elite)',
        blocks: [
          {
            type: 'ul',
            items: [
              'You may cancel Weekly Pass or Seller Elite at any time to prevent future billing cycles. Access continues through the end of your current paid billing period.',
              'Partial-period refunds are generally not issued once a billing cycle has started, except where required by applicable consumer law or in cases of verified billing error.',
              'For subscriptions purchased via Apple App Store or Google Play, refund requests are processed according to Apple’s or Google’s store refund policies through your Apple ID or Google Play account.',
            ],
          },
        ],
      },
      {
        title: '6. Vouchers and promotional credits',
        blocks: [
          {
            type: 'p',
            text: `Gift vouchers and promotional discounts (such as the 10% Selcom online-payment ride discount) follow their published programme terms. ${BRAND} does not operate a stored-value wallet — customer funds are processed by Selcom and Bank of Tanzania-licensed banks and payment operators. Where a paid order using a promo code is refunded, the monetary amount you actually paid is refunded to your original payment method; expired promotional discounts are not redeemable for cash.`,
          },
        ],
      },
      {
        title: '7. Refund settlement timelines (mobile money & cards)',
        blocks: [
          {
            type: 'ul',
            items: [
              'Mobile money (M-Pesa, Mixx by Yas / Tigo Pesa, Airtel Money, HaloPesa via Selcom): Approved refunds are initiated promptly and typically settle within 1–3 business days.',
              'Debit & credit cards (Visa / Mastercard via Selcom): Approved refunds typically reflect on your card statement within 5–10 business days, depending on your issuing bank.',
              'Cash on delivery: Where an approved refund applies to a cash-paid order, our support team arranges settlement via verified mobile money transfer.',
            ],
          },
        ],
      },
      {
        title: '8. How to request a refund & chargebacks',
        blocks: [
          {
            type: 'ol',
            items: [
              `Open the relevant order or trip in the ${BRAND} app or web account (/orders or /disputes), or open our Support widget.`,
              'Select Report a Problem / Open Dispute within 24 hours of delivery and submit your order number, description, and photos/video.',
              'Our support team reviews the evidence with the merchant or rider and notifies you in-app, by WhatsApp/SMS, or by email.',
              'Please contact KkooApp Support before filing a bank or mobile-money chargeback so we can resolve your claim directly without payment-network delays.',
            ],
          },
        ],
      },
      {
        title: '9. Contact',
        blocks: [
          {
            type: 'p',
            text: CORPORATE_CONTACT_BLOCK,
          },
        ],
      },
    ],
  } satisfies LegalDocument,

  acceptableUse: {
    slug: 'acceptable-use',
    title: 'Acceptable Use Policy',
    lastUpdated: EFFECTIVE_DATE,
    intro: `This Acceptable Use Policy (“AUP”) defines the rules for safe, respectful, and lawful use of all ${BRAND} Services (KkooApp Buyers, KkooApp Business, KkooApp Riders, and web) operated by ${ENTITY} (BRELA Reg. No. ${BRELA}). Violations may result in immediate content removal, user blocking, payout holds, permanent account termination, and referral to law enforcement.`,
    sections: [
      {
        title: '1. Lawful use only',
        blocks: [
          {
            type: 'p',
            text: `You must comply with the laws of the ${PLACE} and all other applicable laws. You may not use ${BRAND} to solicit, facilitate, finance, or conceal unlawful conduct.`,
          },
        ],
      },
      {
        title: '2. Prohibited conduct and content',
        blocks: [
          {
            type: 'ul',
            items: [
              'Zero tolerance for Child Sexual Abuse Material (CSAM) or Child Sexual Exploitation and Abuse (CSAE) — governed strictly by our Child Safety Standards (/child-safety).',
              'Fraud, identity theft, phishing, fake orders, referral/promo abuse, payment manipulation, or abusive chargebacks.',
              'Listing, buying, or transporting illegal, stolen, counterfeit, hazardous, or restricted goods/services (including illicit narcotics, prohibited weapons, unlicensed pharmaceuticals, or stolen property).',
              'Harassment, bullying, hate speech, defamation, threats of violence, sexually explicit material, or non-consensual intimate imagery.',
              'Spam, automated scraping, reverse engineering, credential stuffing, or attacking platform infrastructure.',
              `Impersonating ${BRAND} staff, merchants, riders, or other users, or circumventing platform fees, ratings, KYC verification, or security controls.`,
              'Operating a vehicle or performing deliveries while intoxicated, impaired, or without required licences and insurance.',
            ],
          },
        ],
      },
      {
        title: '3. User-Generated Content (UGC) moderation, reporting & blocking',
        blocks: [
          {
            type: 'p',
            text: `${BRAND} maintains zero tolerance for objectionable content or abusive users across product listings, reviews, photos, chat messages, and community discussions.`,
          },
          {
            type: 'ul',
            items: [
              'In-app Reporting: Every review, listing, community thread, and chat conversation includes a Report option so users can immediately flag abusive, fraudulent, obscene, or policy-violating content.',
              'In-app Blocking: Users can block abusive accounts directly from chat or community profiles to immediately prevent further messages and hide that user’s content from their view.',
              '24-hour Moderation SLA: KkooApp’s Trust & Safety team commits to reviewing and acting on all objectionable content and abuse reports within 24 hours — removing violating content and suspending or permanently ejecting accounts that engage in severe or repeated abuse.',
              'Escalation: Reports involving physical danger, threats, or child safety are prioritised immediately and escalated to relevant authorities.',
            ],
          },
        ],
      },
      {
        title: '4. Merchant and listing standards',
        blocks: [
          {
            type: 'ul',
            items: [
              'Listings must be truthful, accurately priced, and accompanied by genuine imagery that you have the right to use.',
              'Merchants are responsible for holding all required business, food-safety, and regulatory licences for their category.',
              'Confirmed orders must be honoured within stated preparation and stock commitments.',
            ],
          },
        ],
      },
      {
        title: '5. Child safety & emergency reporting',
        blocks: [
          {
            type: 'p',
            text: `Any suspected child exploitation, abuse, or endangerment is zero-tolerance and handled under our dedicated Child Safety Standards (/child-safety). Report urgent safety incidents immediately in-app or to ${SAFETY}. If someone is in immediate physical danger, contact local emergency services first.`,
          },
        ],
      },
      {
        title: '6. Enforcement',
        blocks: [
          {
            type: 'p',
            text: `${ENTITY} may investigate suspected breaches, remove content without prior notice, pause escrow payouts pending investigation, restrict features, or permanently terminate accounts. We preserve and disclose evidence to law enforcement when legally required or necessary to protect safety.`,
          },
        ],
      },
      {
        title: '7. Contact',
        blocks: [
          {
            type: 'p',
            text: CORPORATE_CONTACT_BLOCK,
          },
        ],
      },
    ],
  } satisfies LegalDocument,

  childSafety: {
    slug: 'child-safety',
    title: 'Child Safety Standards',
    lastUpdated: EFFECTIVE_DATE,
    intro: `${ENTITY} (BRELA Reg. No. ${BRELA}, ${OFFICE}) maintains strict, zero-tolerance Child Safety Standards across KkooApp Buyers, KkooApp Business, KkooApp Riders, and all ${BRAND} web properties. We prohibit all forms of Child Sexual Abuse Material (CSAM) and Child Sexual Exploitation and Abuse (CSAE) and comply with applicable Tanzanian and international child-protection laws as well as Google Play and Apple App Store child safety requirements.`,
    sections: [
      {
        title: '1. Zero tolerance for CSAM and CSAE',
        blocks: [
          {
            type: 'p',
            text: `${BRAND} strictly prohibits any content, listing, message, image, video, link, or behaviour that depicts, promotes, solicits, or facilitates Child Sexual Abuse Material (CSAM) or Child Sexual Exploitation and Abuse (CSAE), including grooming, sextortion, trafficking, or sexualisation of minors. Zero exceptions apply.`,
          },
        ],
      },
      {
        title: '2. Strict 18+ age requirement',
        blocks: [
          {
            type: 'ul',
            items: [
              'All KkooApp accounts (Buyers, Merchants, and Riders) are restricted to individuals aged 18 years and older in compliance with the Tanzania Law of the Child Act and the Personal Data Protection Act, 2022.',
              'Merchants and riders undergo identity and government-ID verification (KYC) prior to activation.',
              'Any account discovered to belong to a minor under 18 is promptly suspended and its personal data deleted in accordance with our Privacy Policy.',
            ],
          },
        ],
      },
      {
        title: '3. Proactive moderation & in-app reporting',
        blocks: [
          {
            type: 'ul',
            items: [
              'Every user can report suspicious listings, reviews, chat messages, or user accounts directly in-app or via the Support widget and safety email.',
              'Users can immediately block other accounts in-app to stop contact.',
              'Our Trust & Safety team combines automated safeguards with dedicated human review to detect, remove, and escalate prohibited content. All safety and objectionable-content reports are reviewed within 24 hours, with suspected CSAM/CSAE treated as an immediate highest-priority emergency.',
            ],
          },
        ],
      },
      {
        title: '4. Immediate enforcement & law-enforcement escalation',
        blocks: [
          {
            type: 'p',
            text: 'Upon detecting or receiving a credible report of CSAM or CSAE, KkooApp takes immediate action:',
          },
          {
            type: 'ol',
            items: [
              'Immediate removal of the offending content and permanent ban/termination of the offending account(s) and associated devices/identifiers.',
              'Secure preservation of relevant audit logs and evidence strictly for lawful reporting.',
              'Mandatory reporting and escalation to the National Center for Missing & Exploited Children (NCMEC) and the Tanzania Police Force Cybercrime Unit (and other competent regional or international law-enforcement authorities).',
              'Full cooperation with official investigations and lawful disclosure orders.',
            ],
          },
        ],
      },
      {
        title: '5. Designated Child Safety Point of Contact',
        blocks: [
          {
            type: 'p',
            text: `If you encounter suspected CSAM, CSAE, or any threat to a child’s safety on ${BRAND}, contact our designated Child Safety Point of Contact immediately:`,
          },
          {
            type: 'note',
            text: `Child Safety Point of Contact: ${SAFETY}\nEmergency / Support Phone & WhatsApp: ${SUPPORT_PHONE} (${SUPPORT_HOURS})\nEntity: ${ENTITY} (BRELA Reg. No. ${BRELA})\nRegistered Office: ${OFFICE}`,
          },
          {
            type: 'p',
            text: 'If a child is in immediate physical danger, please contact your local police or emergency services right away before or alongside alerting KkooApp.',
          },
        ],
      },
    ],
  } satisfies LegalDocument,

  dataDeletion: {
    slug: 'data-deletion',
    title: 'Account & Data Deletion',
    lastUpdated: EFFECTIVE_DATE,
    intro: `${ENTITY} (BRELA Reg. No. ${BRELA}, ${OFFICE}) gives every user of KkooApp Buyers, KkooApp Business, and KkooApp Riders clear, permanent control over their account and personal data in compliance with the Tanzania Personal Data Protection Act, 2022 (PDPA 2022), Apple App Store Guideline 5.1.1(v), and Google Play Data Deletion requirements.`,
    sections: [
      {
        title: '1. Apps covered by this policy',
        blocks: [
          {
            type: 'p',
            text: `This deletion process applies to all applications and web services operated by ${ENTITY}:`,
          },
          {
            type: 'ul',
            items: [
              'KkooApp Buyers (iOS, Android, and buyer web app)',
              'KkooApp Business (Merchant & POS app and seller web portal)',
              'KkooApp Riders (Courier & driver app)',
            ],
          },
        ],
      },
      {
        title: '2. Instant self-serve permanent account deletion',
        blocks: [
          {
            type: 'p',
            text: 'You can permanently delete your account yourself at any time — no waiting for manual review required:',
          },
          {
            type: 'ul',
            items: [
              'In-app (KkooApp Buyers, KkooApp Business, or KkooApp Riders): Open Settings → Delete Account, review what is removed, type DELETE to confirm, and submit.',
              'On the web (when signed in): Visit /settings#delete-account, type DELETE in the Danger Zone confirmation box, and submit.',
              'Public web request (if you cannot sign in or uninstalled the app): Submit the Data Deletion Request form below on this page, or email privacy@kkooapp.co.tz / info@kkooapp.co.tz. You will receive a CS-... tracking reference immediately.',
            ],
          },
          {
            type: 'note',
            text: 'Permanent deletion is irreversible and scrubs your personal identifiers immediately — KkooApp never substitutes temporary “archiving” or soft hiding when you request permanent deletion.',
          },
        ],
      },
      {
        title: '3. Partial data deletion (without closing your account)',
        blocks: [
          {
            type: 'p',
            text: 'If you wish to keep your KkooApp account open while deleting specific personal data — such as saved delivery addresses, profile photo, search history, or marketing/notification preferences — you may edit or remove those items directly in Account Settings, or choose “Partial data deletion” in the web form below and tell us which data categories to erase.',
          },
        ],
      },
      {
        title: '4. What is permanently deleted immediately',
        blocks: [
          {
            type: 'ul',
            items: [
              'Profile identity & PII: full name, phone number, email address, date of birth, profile avatar, and device fingerprint are scrubbed and irreversibly anonymized.',
              'Credentials & sessions: passwords, backup codes, OAuth links (Apple/Google), push notification tokens (FCM/APNs), and all active login sessions are permanently revoked and deleted.',
              'Account convenience data: saved addresses, shopping carts, wishlists, marketing preferences, and store handles (where applicable) are cleared.',
            ],
          },
        ],
      },
      {
        title: '5. Statutory legal & tax retention schedule',
        blocks: [
          {
            type: 'p',
            text: 'Certain non-identifying transactional records must be retained by law even after permanent account deletion:',
          },
          {
            type: 'ul',
            items: [
              'Financial, tax, order, invoice & payout records: Retained in anonymized form (linked solely to a non-identifying internal numeric ID, with your name, phone, and email scrubbed) for 7 years to comply with Tanzanian tax (TRA / Income Tax Act) and commercial accounting statutes.',
              'Active dispute, fraud-prevention & safety records: Retained only for the duration required to resolve open disputes, prevent payment fraud, or comply with lawful regulatory/court holds (typically up to 3 years).',
              'Encrypted disaster-recovery backups cycle out automatically within 30–90 days and are never restored to reactivate a deleted user profile.',
            ],
          },
        ],
      },
      {
        title: '6. Processing time & Meta / WhatsApp note',
        blocks: [
          {
            type: 'ul',
            items: [
              'Self-serve deletion (Settings → Delete Account): Executes immediately, logs you out across all devices, and returns a CS-... audit confirmation number.',
              'Public web form or email requests: Verified and completed within 30 days (usually within 7 business days), with written confirmation sent to your contact email or phone.',
              'Meta / WhatsApp note: Deleting your KkooApp account permanently deletes data stored by KkooApp Innovation Limited tied to your phone number; message history stored locally on your device inside WhatsApp or on Meta’s systems is managed under Meta’s own settings.',
            ],
          },
        ],
      },
      {
        title: '7. Contact & Data Protection Officer',
        blocks: [
          {
            type: 'p',
            text: CORPORATE_CONTACT_BLOCK,
          },
        ],
      },
    ],
  } satisfies LegalDocument,
} as const

export type LegalDocKey = keyof typeof legalDocuments
