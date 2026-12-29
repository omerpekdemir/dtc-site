import type { APIRoute } from "astro";

import { yol } from "@/lib/yol";

export const GET: APIRoute = ({ site }) =>
  new Response(
    `User-agent: *\nAllow: /\n${site ? `\nSitemap: ${new URL(yol("/sitemap-index.xml"), site)}\n` : ""}`
  );
