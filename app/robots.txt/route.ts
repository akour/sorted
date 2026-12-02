import { publicRobotsTxt } from "@/lib/public-entity";

export function GET() {
  // Private pages remain crawlable so search engines can see their noindex tags.
  // Named answer-engine crawlers get the same allow rules as every other agent.
  return new Response(publicRobotsTxt(), { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
}
