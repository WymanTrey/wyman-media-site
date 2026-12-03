import type { MetadataRoute } from "next";
import { siteDetails } from "@/data/siteDetails";

// Lets search engines crawl the site and points them to the sitemap. Served at /robots.txt.
export default function robots(): MetadataRoute.Robots {
    const base = siteDetails.siteUrl.replace(/\/$/, "");
    return {
        rules: { userAgent: "*", allow: "/", disallow: "/api/" },
        sitemap: `${base}/sitemap.xml`,
    };
}
