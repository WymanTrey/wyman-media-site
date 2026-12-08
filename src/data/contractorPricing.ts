import { IPackagePricing } from "@/types";

export const contractorTier: IPackagePricing = {
    name: 'Everything Included',
    monthly: 297,
    features: [
        'SEO website with a before/after gallery',
        'Quote form that sends jobs straight to your phone',
        'Google Business Profile setup + weekly management',
        'Local business number with call tracking',
        'Missed-call text back + after-hours auto-reply',
        'Instant lead alerts by text and push',
        'Full CRM: every lead in one app on your phone',
        'Automatic quote follow-up',
        'Automatic Google review requests after every job',
        'Built-in referral system',
        'Hosting, updates + a monthly results report',
    ],
    addOns: [
        'Social media management (Facebook + Instagram)',
        'AI chat assistant that answers customers 24/7',
    ],
}
