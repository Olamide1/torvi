/**
 * Tags every link to our own site in a free-kit sequence email with UTM parameters,
 * so clicks show up in analytics per email. Unsubscribe links are left alone.
 * day: "day0", "day1", "day3", "day5", "day8".
 */
export function tagKitLinks(html: string, day: string): string {
  const base = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";
  const params = `utm_source=email&utm_medium=sequence&utm_campaign=freekit&utm_content=${day}`;
  return html.replace(/href="([^"]+)"/g, (whole, href: string) => {
    const ours = href.startsWith(base) || href.startsWith("https://torvilearning.online");
    if (!ours || /\/unsubscribe/.test(href) || /utm_source=/.test(href)) return whole;
    const hash = href.indexOf("#");
    const path = hash === -1 ? href : href.slice(0, hash);
    const frag = hash === -1 ? "" : href.slice(hash);
    return `href="${path}${path.includes("?") ? "&" : "?"}${params}${frag}"`;
  });
}
