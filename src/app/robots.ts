import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
    return {
        rules: {
            userAgent: "*",
            allow: "/",
        },
        sitemap: "https://amirul.app/sitemap.xml",
        host: "https://amirul.app",
    };
}
