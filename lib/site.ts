/** Public address of the site. Set NEXT_PUBLIC_SITE_URL once a custom domain is live. */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://quadri-olapade-portfolio.vercel.app").replace(/\/$/, "");
