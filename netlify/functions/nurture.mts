// Runs the follow-up email job every hour on Netlify. Needs CRON_SECRET set in the site's environment.
export default async () => {
  const base = process.env.URL;
  const secret = process.env.CRON_SECRET;
  if (!base || !secret) {
    console.error("nurture: URL or CRON_SECRET missing, skipping");
    return;
  }
  const res = await fetch(`${base}/api/cron/nurture`, { method: "POST", headers: { authorization: `Bearer ${secret}` } });
  console.log("nurture:", res.status, await res.text());
};

export const config = { schedule: "@hourly" };
