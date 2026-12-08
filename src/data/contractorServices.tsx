import {
    FiGlobe,
    FiFileText,
    FiMapPin,
    FiPhone,
    FiMessageSquare,
    FiMoon,
    FiBell,
    FiSmartphone,
    FiRepeat,
    FiStar,
    FiShare2,
    FiCpu,
} from "react-icons/fi";

import { IService } from "@/types";

// Everything in the $297/mo contractor plan. Mirrors the services board shown to prospects.
export const contractorServices: IService[] = [
    {
        title: "SEO Website",
        description: "A fast, mobile-first site built to show up when homeowners search for your trade in your town.",
        why: "People Google before they call. If you're not there, the next guy is.",
        icon: <FiGlobe size={24} />,
    },
    {
        title: "Quote Form",
        description: "Customers request a quote any time, with job details and photos sent straight to your phone.",
        why: "Jobs come in while you're working, not just when you pick up.",
        icon: <FiFileText size={24} />,
    },
    {
        title: "Google Profile Management",
        description: "Your Google Business Profile set up, optimized, and posted to weekly with your job photos.",
        why: "The map results are where most local calls come from.",
        icon: <FiMapPin size={24} />,
    },
    {
        title: "Local Business Number",
        description: "A local number that rings your cell, with every call tracked.",
        why: "Look professional and see exactly where your calls come from.",
        icon: <FiPhone size={24} />,
    },
    {
        title: "Missed-Call Text Back",
        description: "Miss a call on a job and the customer gets a text from you in seconds.",
        why: "Most callers won't leave a voicemail. They just call the next contractor.",
        icon: <FiMessageSquare size={24} />,
    },
    {
        title: "After-Hours Auto-Reply",
        description: "Nights and weekends, every new lead still gets a fast, friendly reply.",
        why: "Homeowners shop at night. The first to answer usually gets the job.",
        icon: <FiMoon size={24} />,
    },
    {
        title: "Instant Lead Alerts",
        description: "A text and a push notification the second a new lead comes in.",
        why: "Calling back in 5 minutes beats calling back tomorrow.",
        icon: <FiBell size={24} />,
    },
    {
        title: "Full CRM in Your Pocket",
        description: "Every lead, call, and text in one app on your phone, from first call to paid.",
        why: "No more lost sticky notes or forgotten callbacks.",
        icon: <FiSmartphone size={24} />,
    },
    {
        title: "Automatic Quote Follow-Up",
        description: "Quotes you've sent get followed up automatically so jobs don't go cold.",
        why: "Most jobs are won on the follow-up, not the first quote.",
        icon: <FiRepeat size={24} />,
    },
    {
        title: "Google Review System",
        description: "Every finished job gets a text asking for a Google review, so your rating keeps growing.",
        why: "The contractor with 40 reviews beats the one with 4, every time.",
        icon: <FiStar size={24} />,
    },
];

export const contractorAddOns: IService[] = [
    {
        title: "Social Media Management",
        description: "We post your jobs to Facebook and Instagram on a regular schedule, so you stay top of mind without lifting a finger.",
        why: "Optional add-on. Ask us for pricing.",
        icon: <FiShare2 size={24} />,
    },
    {
        title: "AI Chat Assistant",
        description: "An AI assistant on your website that answers customer questions day or night, grabs their name and number, and sends the lead straight to your phone. Like the chat bubble on this site.",
        why: "Optional add-on. Ask us for pricing.",
        icon: <FiCpu size={24} />,
    },
];
