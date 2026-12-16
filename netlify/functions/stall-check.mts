// Runs the 7-day stall check once a day on Netlify. Needs CRON_SECRET set in the site's environment.
export default async () => {
  const base = process.env.URL;
  const secret = process.env.CRON_SECRET;
  if (!base || !secret) {
    console.error("stall-check: URL or CRON_SECRET missing, skipping");
    return;
  }
  const res = await fetch(`${base}/api/cron/check-stalls`, { method: "POST", headers: { authorization: `Bearer ${secret}` } });
  console.log("stall-check:", res.status, await res.text());
};

export const config = { schedule: "@daily" };
