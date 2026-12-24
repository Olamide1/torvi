import { Resend } from "resend";
import { unsubscribeUrl } from "@/lib/unsubscribe";
import { tagKitLinks } from "./utm";
import { BONUS_COPY } from "@/lib/bonus";

export function getResend() {
  return new Resend(process.env.RESEND_API_KEY);
}

export const FROM = process.env.RESEND_FROM_EMAIL ?? "Torvi <hello@placeholderllc.name.ng>";

export async function sendMagicLink(to: string, link: string) {
  await getResend().emails.send({
    from: FROM,
    to,
    subject: "Your Torvi sign-in link",
    html: `
      <div style="font-family:Inter,system-ui,sans-serif;max-width:480px;margin:0 auto;padding:40px 24px;color:#16181D">
        <p style="font-size:14px;color:#7B8391;margin:0 0 32px">Torvi</p>
        <h1 style="font-size:22px;font-weight:600;margin:0 0 12px;letter-spacing:-0.02em">Sign in to Torvi</h1>
        <p style="font-size:15px;color:#4A4F59;line-height:1.6;margin:0 0 28px">
          Click the button below to sign in. This link expires in 15 minutes.
        </p>
        <a href="${link}" style="display:inline-block;background:#2F5BFF;color:#fff;font-size:14px;font-weight:500;padding:12px 24px;border-radius:8px;text-decoration:none;letter-spacing:-0.01em">
          Sign in to Torvi
        </a>
        <p style="font-size:13px;color:#7B8391;margin:28px 0 0;line-height:1.5">
          If you didn't request this, you can safely ignore this email.
        </p>
        <hr style="border:none;border-top:1px solid #EEF1F4;margin:32px 0" />
        <p style="font-size:12px;color:#C8CDD5;margin:0">
          Or copy this link: <span style="color:#7B8391">${link}</span>
        </p>
      </div>
    `,
  });
}

const ROLE_TO_SLUG: Record<string, string> = {
  "Product Manager": "product-manager",
  "Ops Leader": "ops-leader",
  "Consultant": "consultant",
  "Founder": "founder",
  "Team Lead": "team-lead",
};

/** Tells the lead a few follow-ups are coming and how to stop them. Never blocks the kit email. */
function kitFooter(to: string): string {
  let link = "";
  try {
    link = ` <a href="${unsubscribeUrl(to)}" style="color:#7B8391">Unsubscribe</a>`;
  } catch {
    /* SESSION_SECRET missing: send the kit anyway */
  }
  return `<hr style="border:none;border-top:1px solid #EEF1F4;margin:24px 0 16px" />
        <p style="font-size:12px;color:#7B8391;line-height:1.5;margin:0">We'll send you a few short emails about building with Claude over the next week.${link}</p>`;
}

export async function sendKitEmail(to: string, roleLabel: string) {
  const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";
  const roleSlug = ROLE_TO_SLUG[roleLabel] ?? "product-manager";

  const promptPackUrl = `${appUrl}/kit/prompt-pack-${roleSlug}`;
  const toolBriefUrl = `${appUrl}/kit/tool-brief-template`;
  const worksheetUrl = `${appUrl}/kit/week-1-worksheet`;

  await getResend().emails.send({
    from: FROM,
    to,
    subject: ROLE_TO_SLUG[roleLabel] ? `Your ${roleLabel} starter kit` : "Your Torvi starter kit",
    html: tagKitLinks(`
      <div style="font-family:Inter,system-ui,sans-serif;max-width:480px;margin:0 auto;padding:40px 24px;color:#16181D">
        <p style="font-size:14px;color:#7B8391;margin:0 0 32px">Torvi</p>
        <h1 style="font-size:22px;font-weight:600;margin:0 0 12px;letter-spacing:-0.02em">Your ${roleLabel} starter kit</h1>
        <p style="font-size:15px;color:#4A4F59;line-height:1.6;margin:0 0 24px">
          Three resources matched to your role. Use them before you start building.
        </p>

        <table style="width:100%;border-collapse:collapse;margin:0 0 28px">
          <tr>
            <td style="padding:12px 0;border-top:1px solid #EEF1F4;vertical-align:top">
              <p style="font-size:14px;font-weight:600;color:#16181D;margin:0 0 2px">${roleLabel} prompt pack</p>
              <p style="font-size:13px;color:#7B8391;margin:0 0 8px">5 Claude prompts for the work you do every week.</p>
              <a href="${promptPackUrl}" style="font-size:13px;font-weight:500;color:#2F5BFF;text-decoration:none">Open prompt pack →</a>
            </td>
          </tr>
          <tr>
            <td style="padding:12px 0;border-top:1px solid #EEF1F4;vertical-align:top">
              <p style="font-size:14px;font-weight:600;color:#16181D;margin:0 0 2px">Tool brief template</p>
              <p style="font-size:13px;color:#7B8391;margin:0 0 8px">Define what you're building before you touch any tools.</p>
              <a href="${toolBriefUrl}" style="font-size:13px;font-weight:500;color:#2F5BFF;text-decoration:none">Open template →</a>
            </td>
          </tr>
          <tr>
            <td style="padding:12px 0;border-top:1px solid #EEF1F4;vertical-align:top">
              <p style="font-size:14px;font-weight:600;color:#16181D;margin:0 0 2px">First-build worksheet</p>
              <p style="font-size:13px;color:#7B8391;margin:0 0 8px">Answer these before you start building. Saves hours of wrong building.</p>
              <a href="${worksheetUrl}" style="font-size:13px;font-weight:500;color:#2F5BFF;text-decoration:none">Open worksheet →</a>
            </td>
          </tr>
        </table>

        <a href="${appUrl}/quiz?intent=enrol" style="display:inline-block;background:#2F5BFF;color:#fff;font-size:14px;font-weight:500;padding:12px 24px;border-radius:8px;text-decoration:none;letter-spacing:-0.01em">
          Get the guides — from €49
        </a>
        <p style="font-size:13px;color:#7B8391;margin:20px 0 0;line-height:1.5">— The Torvi team</p>
        ${kitFooter(to)}
      </div>
    `, "day0"),
  });
}

export async function sendStallEmail(to: string, name: string) {
  const firstName = name?.split(" ")[0] ?? "there";
  const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";
  await getResend().emails.send({
    from: FROM,
    to,
    subject: "Still building?",
    html: `
      <div style="font-family:Inter,system-ui,sans-serif;max-width:480px;margin:0 auto;padding:40px 24px;color:#16181D">
        <p style="font-size:14px;color:#7B8391;margin:0 0 32px">Torvi</p>
        <h1 style="font-size:22px;font-weight:600;margin:0 0 12px;letter-spacing:-0.02em">Still building, ${firstName}?</h1>
        <p style="font-size:15px;color:#4A4F59;line-height:1.6;margin:0 0 16px">
          You haven't logged any progress in a week. That's usually a sign of a blocker, not a lack of motivation.
        </p>
        <p style="font-size:14px;color:#4A4F59;line-height:1.6;margin:0 0 28px">
          If something is in the way (technical, scope, time), open the AI coach in your hub and tell it where you are stuck. Most blockers take 10 minutes to unblock. If you are on the support plan, you can also email us.
        </p>
        <a href="${appUrl}/hub" style="display:inline-block;background:#2F5BFF;color:#fff;font-size:14px;font-weight:500;padding:12px 24px;border-radius:8px;text-decoration:none;letter-spacing:-0.01em;margin-bottom:16px">
          Go to your hub
        </a>
        <p style="font-size:13px;color:#7B8391;margin:0">— The Torvi team</p>
      </div>
    `,
  });
}

export async function sendCertificateEmail(
  to: string,
  name: string,
  certNumber: string,
  toolTitle: string
) {
  const firstName = name?.split(" ")[0] ?? "there";
  const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";
  await getResend().emails.send({
    from: FROM,
    to,
    subject: "Your Torvi certificate is ready",
    html: `
      <div style="font-family:Inter,system-ui,sans-serif;max-width:480px;margin:0 auto;padding:40px 24px;color:#16181D">
        <p style="font-size:14px;color:#7B8391;margin:0 0 32px">Torvi</p>
        <h1 style="font-size:22px;font-weight:600;margin:0 0 12px;letter-spacing:-0.02em">You shipped it, ${firstName}.</h1>
        <p style="font-size:15px;color:#4A4F59;line-height:1.6;margin:0 0 16px">
          Your certificate for <strong>${toolTitle}</strong> has been issued.
        </p>
        <p style="font-size:13px;color:#7B8391;margin:0 0 28px">Certificate number: ${certNumber}</p>
        <a href="${appUrl}/certificate/${certNumber}" style="display:inline-block;background:#2F5BFF;color:#fff;font-size:14px;font-weight:500;padding:12px 24px;border-radius:8px;text-decoration:none;letter-spacing:-0.01em;margin-bottom:16px">
          View your certificate
        </a>
        <p style="font-size:13px;color:#7B8391;margin:0">— The Torvi team</p>
      </div>
    `,
  });
}

export async function sendUpsellEmail(to: string, name: string) {
  const firstName = name?.split(" ")[0] ?? "there";
  const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";
  await getResend().emails.send({
    from: FROM,
    to,
    subject: "Build your next tool",
    html: `
      <div style="font-family:Inter,system-ui,sans-serif;max-width:480px;margin:0 auto;padding:40px 24px;color:#16181D">
        <p style="font-size:14px;color:#7B8391;margin:0 0 32px">Torvi</p>
        <h1 style="font-size:22px;font-weight:600;margin:0 0 12px;letter-spacing:-0.02em">What's next, ${firstName}?</h1>
        <p style="font-size:15px;color:#4A4F59;line-height:1.6;margin:0 0 16px">
          You shipped one tool. Most people stop here. You don't have to.
        </p>
        <p style="font-size:14px;color:#4A4F59;line-height:1.6;margin:0 0 16px">
          Your guides stay open. Most roles have three tool paths, so you can build another tool with the same five steps, and it goes faster the second time.
        </p>
        <a href="${appUrl}/hub" style="display:inline-block;background:#2F5BFF;color:#fff;font-size:14px;font-weight:500;padding:12px 24px;border-radius:8px;text-decoration:none;letter-spacing:-0.01em;margin:0 0 28px">
          Open your guides
        </a>
        <p style="font-size:13px;color:#7B8391;margin:0">— The Torvi team</p>
      </div>
    `,
  });
}

export async function sendMembershipWelcomeEmail(to: string, name: string) {
  const firstName = name?.split(" ")[0] ?? "there";
  await getResend().emails.send({
    from: FROM,
    to,
    subject: "Welcome to Torvi membership",
    html: `
      <div style="font-family:Inter,system-ui,sans-serif;max-width:480px;margin:0 auto;padding:40px 24px;color:#16181D">
        <p style="font-size:14px;color:#7B8391;margin:0 0 32px">Torvi</p>
        <h1 style="font-size:22px;font-weight:600;margin:0 0 12px;letter-spacing:-0.02em">Welcome to membership, ${firstName}.</h1>
        <p style="font-size:15px;color:#4A4F59;line-height:1.6;margin:0 0 16px">
          Your membership is now active. Here's what you now have access to:
        </p>
        <ul style="font-size:14px;color:#4A4F59;line-height:1.8;padding-left:20px;margin:0 0 28px">
          <li>Ongoing template library</li>
          <li>New guides as they are added</li>
        </ul>
        <p style="font-size:13px;color:#7B8391;margin:0">— The Torvi team</p>
      </div>
    `,
  });
}

export async function sendWelcomeEmail(
  to: string,
  name: string,
  track: string,
  plan: "guides" | "guides_support" = "guides",
  /** Early-buyer bonus. Pass only for purchases made before the deadline (see lib/bonus.ts). */
  bonus: { url: string } | null = null
) {
  const firstName = name?.split(" ")[0] ?? "there";
  const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";
  await getResend().emails.send({
    from: FROM,
    to,
    subject: "You're in — here's what happens next",
    html: `
      <div style="font-family:Inter,system-ui,sans-serif;max-width:480px;margin:0 auto;padding:40px 24px;color:#16181D">
        <p style="font-size:14px;color:#7B8391;margin:0 0 32px">Torvi</p>
        <h1 style="font-size:22px;font-weight:600;margin:0 0 12px;letter-spacing:-0.02em">You're in, ${firstName}.</h1>
        <p style="font-size:15px;color:#4A4F59;line-height:1.6;margin:0 0 16px">
          You now have full access to the ${track} guides. Here's what happens next:
        </p>
        <ol style="font-size:14px;color:#4A4F59;line-height:1.8;padding-left:20px;margin:0 0 28px">
          <li>Go to your hub at the link below — you're already signed in</li>
          <li>Complete your learner profile</li>
          <li>Open your first guide and follow it step by step. The AI coach in the hub helps when you get stuck</li>
          ${plan === "guides_support" ? `<li>You have support included: send us a note through <a href="${appUrl}/contact" style="color:#2F5BFF">the contact page</a> and we reply within 2 working days. Want a peer to build alongside? Tell us and we will match you.</li>` : `<li>Stuck on something? Use the AI coach in the hub, or reach us through <a href="${appUrl}/contact" style="color:#2F5BFF">the contact page</a></li>`}
        </ol>
        <p style="font-size:14px;color:#4A4F59;line-height:1.6;margin:0 0 28px">
          Most guides are designed to fit around a full-time job: about four to six hours a week. Go at your own pace.
        </p>
        ${bonus ? `
        <div style="background:#FFFBEB;border:1px solid #FDE68A;border-radius:8px;padding:16px 18px;margin:0 0 28px">
          <p style="font-size:14px;font-weight:600;color:#16181D;margin:0 0 6px">${BONUS_COPY.title}</p>
          <p style="font-size:14px;color:#16181D;margin:0 0 6px">${BONUS_COPY.when}</p>
          <p style="font-size:14px;color:#4A4F59;line-height:1.6;margin:0 0 12px">${BONUS_COPY.what}</p>
          ${bonus.url
            ? `<a href="${bonus.url}" style="display:inline-block;background:#16181D;color:#fff;font-size:13px;font-weight:500;padding:10px 18px;border-radius:8px;text-decoration:none">${BONUS_COPY.cta}</a>`
            : `<p style="font-size:14px;font-weight:600;color:#92400E;margin:0">${BONUS_COPY.noLink}</p>`}
        </div>` : ""}
        <a href="${appUrl}/hub" style="display:inline-block;background:#2F5BFF;color:#fff;font-size:14px;font-weight:500;padding:12px 24px;border-radius:8px;text-decoration:none;letter-spacing:-0.01em;margin-bottom:20px">
          Go to your hub →
        </a>
        <p style="font-size:13px;color:#7B8391;margin:0">— The Torvi team</p>
      </div>
    `,
  });
}

export async function sendSupportUpgradeEmail(to: string, name: string) {
  const firstName = name?.split(" ")[0] ?? "there";
  const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";
  await getResend().emails.send({
    from: FROM,
    to,
    subject: "Support is now on your plan",
    html: `
      <div style="font-family:Inter,system-ui,sans-serif;max-width:480px;margin:0 auto;padding:40px 24px;color:#16181D">
        <p style="font-size:14px;color:#7B8391;margin:0 0 32px">Torvi</p>
        <h1 style="font-size:22px;font-weight:600;margin:0 0 12px;letter-spacing:-0.02em">Support is on, ${firstName}.</h1>
        <p style="font-size:15px;color:#4A4F59;line-height:1.6;margin:0 0 16px">
          Your plan is now Guides + support. Here is what that adds:
        </p>
        <ul style="font-size:14px;color:#4A4F59;line-height:1.8;padding-left:20px;margin:0 0 20px">
          <li>Email support: send a note through <a href="${appUrl}/contact" style="color:#2F5BFF">the contact page</a> and we reply within 2 working days.</li>
          <li>Peer matching: ask in the same note if you would like someone to build alongside.</li>
        </ul>
        <p style="font-size:14px;color:#4A4F59;line-height:1.6;margin:0 0 28px">
          Your guides and progress are unchanged. The 7-day refund applies to this upgrade, counted from today.
        </p>
        <a href="${appUrl}/hub" style="display:inline-block;background:#2F5BFF;color:#fff;font-size:14px;font-weight:500;padding:12px 24px;border-radius:8px;text-decoration:none;margin-bottom:28px">
          Back to your hub →
        </a>
        <p style="font-size:13px;color:#7B8391;margin:0">— The Torvi team</p>
      </div>
    `,
  });
}

/** Sent once when a purchase is fully refunded. Access ends at the same moment. */
export async function sendRefundEmail(to: string, name: string) {
  const firstName = name?.split(" ")[0] || "there";
  const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";
  await getResend().emails.send({
    from: FROM,
    to,
    subject: "Your Torvi refund",
    html: `
      <div style="font-family:Inter,system-ui,sans-serif;max-width:480px;margin:0 auto;padding:40px 24px;color:#16181D">
        <p style="font-size:14px;color:#7B8391;margin:0 0 32px">Torvi</p>
        <h1 style="font-size:22px;font-weight:600;margin:0 0 12px;letter-spacing:-0.02em">Your refund is on its way, ${firstName}.</h1>
        <p style="font-size:15px;color:#4A4F59;line-height:1.6;margin:0 0 16px">
          We have refunded your Torvi purchase in full. Depending on your bank, it can take 5 to 10 business days to show up on your statement.
        </p>
        <p style="font-size:15px;color:#4A4F59;line-height:1.6;margin:0 0 16px">
          Your access to the guides has ended. The free starter kit links still work.
        </p>
        <p style="font-size:14px;color:#4A4F59;line-height:1.6;margin:0 0 24px">
          If you have a minute, we would value hearing what we could have done better. You can tell us through <a href="${appUrl}/contact" style="color:#2F5BFF">the contact page</a>.
        </p>
        <p style="font-size:13px;color:#7B8391;margin:0">— The Torvi team</p>
      </div>
    `,
  });
}
