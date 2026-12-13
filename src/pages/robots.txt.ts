import { CLINIC_CONFIG } from "../data/clinicConfig";

const robotsTxt = [
  "User-agent: *",
  CLINIC_CONFIG.isDemoMode ? "Disallow: /" : "Allow: /",
  "",
  `Sitemap: ${CLINIC_CONFIG.siteUrl}/sitemap-index.xml`,
  "",
  "# Demo: set isDemoMode to false in src/data/clinicConfig.ts for a client production site.",
  "# Update the client's canonical site URL in the same config before deployment.",
  "",
].join("\n");

export function GET() {
  return new Response(robotsTxt, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
