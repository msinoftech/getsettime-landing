import { BASE_URL } from "@/lib/config";

/** @type {import('next-sitemap').IConfig} */
module.exports = {
    siteUrl: BASE_URL, // replace with your actual domain
    generateRobotsTxt: true, // (optional) generate robots.txt
    sitemapSize: 7000,
    changefreq: 'daily',
    priority: 0.7,
    exclude: ['/404', '/privacy-policy', '/terms-of-service', '/dashboard', '/profile', '/settings', '/login', '/register', '/dashboard'], // exclude 404 or other unwanted routes
  }
  