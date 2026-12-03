import type { MetadataRoute } from "next";
import { siteDetails } from "@/data/siteDetails";

// Tells Google which pages exist. Served at /sitemap.xml.
export default function sitemap(): MetadataRoute.Sitemap {
    const base = siteDetails.siteUrl.replace(/\/$/, "");
    return [
        { url: `${base}/`, changeFrequency: "monthly", priority: 1 },
        { url: `${base}/contact`, changeFrequency: "monthly", priority: 0.7 },
        { url: `${base}/privacy`, changeFrequency: "yearly", priority: 0.2 },
        { url: `${base}/terms`, changeFrequency: "yearly", priority: 0.2 },
    ];
}
