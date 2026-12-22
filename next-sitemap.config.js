const fs = require("node:fs");
const path = require("node:path");

const PRODUCTION_SITE_URL = process.env.NEXT_PUBLIC_BASE_URL;

const STATIC_PATHS = [
  "/",
  "/features",
  "/pricing",
  "/blog",
  "/solutions",
  "/solutions/doctor-appointment-scheduling-software",
  "/solutions/dentist-appointment-scheduling-software",
  "/solutions/dermatology-appointment-scheduling-software",
  "/solutions/physiotherapist-appointment-booking-software",
  "/solutions/salon-appointment-scheduling-software",
  "/solutions/tutor-appointment-booking-software",
  "/help-center",
  "/support",
  "/claim-now-free-appointment-scheduling-software",
];

function resolveSiteUrl() {
  const candidates = [
    process.env.SITE_URL,
    process.env.NEXT_PUBLIC_SITE_URL,
    process.env.NEXT_PUBLIC_BASE_URL,
  ];

  for (const candidate of candidates) {
    if (!candidate) continue;

    const normalized = candidate.trim().replace(/\/$/, "");
    if (!normalized) continue;
    if (/^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/i.test(normalized)) {
      continue;
    }

    return normalized;
  }

  return PRODUCTION_SITE_URL;
}

function loadBlogPaths() {
  const source = fs.readFileSync(
    path.join(__dirname, "lib", "blog-data.ts"),
    "utf8"
  );

  return [...source.matchAll(/slug:\s*"([^"]+)"/g)]
    .map((match) => match[1])
    .filter((slug) => slug !== "string")
    .map((slug) => `/blog/${slug}`);
}

/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: resolveSiteUrl(),
  generateRobotsTxt: true,
  generateIndexSitemap: false,
  sitemapSize: 7000,
  changefreq: "daily",
  priority: 0.7,
  exclude: [
    "/404",
    "/api",
    "/api/*",
  ],
  additionalPaths: async (config) => {
    const routePaths = [...STATIC_PATHS, ...loadBlogPaths()];
    const fields = [];

    for (const routePath of routePaths) {
      const field = await config.transform(config, routePath);
      if (field) fields.push(field);
    }

    return fields;
  },
  robotsTxtOptions: {
    policies: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/"],
      },
    ],
  },
};
