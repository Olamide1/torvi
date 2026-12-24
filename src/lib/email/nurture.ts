import { getResend, FROM } from "@/lib/email";
import { makeUnsubToken } from "@/lib/unsubscribe";

const appUrl = () => process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";
import { tagKitLinks } from "./utm";
import { BONUS_COPY, isBonusOpen } from "@/lib/bonus";

/** quizRole ids (product_manager) to kit/landing slugs (product-manager) and labels. */
const ROLES: Record<string, { slug: string; label: string }> = {
  product_manager: { slug: "product-manager", label: "Product Manager" },
  ops_leader: { slug: "ops-leader", label: "Ops Leader" },
  consultant: { slug: "consultant", label: "Consultant" },
  founder: { slug: "founder", label: "Founder" },
  team_lead: { slug: "team-lead", label: "Team Lead" },
};
const roleOf = (quizRole?: string | null) => ROLES[quizRole ?? ""] ?? ROLES.product_manager;

const P = 'style="font-size:15px;color:#4A4F59;line-height:1.6;margin:0 0 16px"';
const LI = 'style="margin:0 0 8px"';
const BTN = 'style="display:inline-block;background:#2F5BFF;color:#fff;font-size:14px;font-weight:500;padding:12px 24px;border-radius:8px;text-decoration:none"';

function layout(title: string, body: string, email: string) {
  const token = makeUnsubToken(email);
  return `
    <div style="font-family:Inter,system-ui,sans-serif;max-width:480px;margin:0 auto;padding:40px 24px;color:#16181D">
      <p style="font-size:14px;color:#7B8391;margin:0 0 32px">Torvi</p>
      <h1 style="font-size:22px;font-weight:600;margin:0 0 16px;letter-spacing:-0.02em">${title}</h1>
      ${body}
      <p style="font-size:13px;color:#7B8391;margin:28px 0 0">— The Torvi team</p>
      <hr style="border:none;border-top:1px solid #EEF1F4;margin:28px 0 16px" />
      <p style="font-size:12px;color:#7B8391;line-height:1.5;margin:0">
        You are getting this because you asked for a Torvi starter kit.
        <a href="${appUrl()}/unsubscribe?t=${token}" style="color:#7B8391">Unsubscribe</a>
      </p>
    </div>`;
}

async function send(to: string, subject: string, html: string) {
  const token = makeUnsubToken(to);
  await getResend().emails.send({
    from: FROM,
    to,
    subject,
    html,
    headers: {
      "List-Unsubscribe": `<${appUrl()}/api/unsubscribe?t=${token}>`,
      "List-Unsubscribe-Post": "List-Unsubscribe=One-Click",
    },
  });
}

export interface NurtureTarget { email: string; quizRole?: string | null }

const KIT_DAY = { 1: "day1", 2: "day3", 3: "day5", 4: "day8" } as const; // matches DUE_DAYS in automation/nurture.ts

/** The early-buyer bonus line, only while the bonus is open at the moment the email is sent. */
function bonusLine(): string {
  return isBonusOpen(new Date()) ? `<p ${P}>${BONUS_COPY.emailLine}</p>` : "";
}

export function nurtureEmail(step: 1 | 2 | 3 | 4, u: NurtureTarget): { subject: string; html: string } {
  const e = nurtureEmailRaw(step, u);
  return { ...e, html: tagKitLinks(e.html, KIT_DAY[step]) };
}

function nurtureEmailRaw(step: 1 | 2 | 3 | 4, u: NurtureTarget): { subject: string; html: string } {
  const r = roleOf(u.quizRole);
  const url = appUrl();
  const isPM = r.slug === "product-manager";

  if (step === 1) {
    return {
      subject: "Try one prompt on a real task today",
      html: layout("Use the kit on one real task", `
        <p ${P}>Most people save a prompt pack and never open it again. Here is a way to get value from yours in about 15 minutes.</p>
        <ol style="font-size:15px;color:#4A4F59;line-height:1.6;padding-left:20px;margin:0 0 20px">
          <li ${LI}>Pick one job from this week that you will have to do again.</li>
          <li ${LI}>Open the prompt pack and choose the prompt closest to it.</li>
          <li ${LI}>Fill in the [BRACKETS], then paste in your real notes, not a cleaned-up version.</li>
          <li ${LI}>Compare the result with what you would have written. Write down what it got wrong. That list becomes the rules for a tool later.</li>
        </ol>
        <a href="${url}/kit/prompt-pack-${r.slug}" ${BTN}>Open your ${r.label} prompt pack</a>`, u.email),
    };
  }
  if (step === 2) {
    const example = isPM
      ? `<p ${P}>Here is a small working example, a project intake tool that routes requests to the right owner. Add a request and see where it goes and why. It was built by the Torvi team with Claude, using sample data.</p>
         <p style="margin:0 0 20px"><a href="${url}/examples/project-intake" style="color:#2F5BFF;font-weight:500">Try the example tool →</a></p>`
      : `<p ${P}>Here is the kind of tool people build for the ${r.label} role, with examples you can look through.</p>
         <p style="margin:0 0 20px"><a href="${url}/lp/${r.slug}" style="color:#2F5BFF;font-weight:500">See example tools →</a></p>`;
    return {
      subject: "What a finished tool looks like",
      html: layout("A prompt answers once. A tool answers every time.", `
        <p ${P}>A prompt helps you with one task. A tool does the same job the same way every time, for someone else. Building one comes down to three steps:</p>
        <ol style="font-size:15px;color:#4A4F59;line-height:1.6;padding-left:20px;margin:0 0 20px">
          <li ${LI}><strong>Write the brief.</strong> One problem, one user, the inputs, the output, and how you will know it works.</li>
          <li ${LI}><strong>Write the rules down.</strong> What it should do, and what it should never do.</li>
          <li ${LI}><strong>Test on real, messy inputs.</strong> Tidy examples hide the failures.</li>
        </ol>
        ${example}
        <p ${P}>When you are ready to turn the brief into a working tool, <a href="${url}/enroll?role=${encodeURIComponent(u.quizRole ?? "")}" style="color:#2F5BFF;font-weight:500">the Torvi guides</a> take you through it step by step.</p>
        <a href="${url}/kit/tool-brief-template" ${BTN}>Fill in your tool brief</a>`, u.email),
    };
  }
  if (step === 3) return {
    subject: "Ready to build one?",
    html: layout("If the brief feels doable, build it", `
      <p ${P}>If you filled in the tool brief and it feels doable, the Torvi guides take you from that brief to a working tool, step by step, at your own pace.</p>
      <p style="font-size:15px;font-weight:600;color:#16181D;margin:0 0 6px">Guides, €49</p>
      <ul style="font-size:14px;color:#4A4F59;line-height:1.6;padding-left:20px;margin:0 0 16px">
        <li>Every guide for your role, step by step</li>
        <li>Exact prompts, checklists and common mistakes</li>
        <li>An AI coach inside the app</li>
        <li>A certificate when you ship</li>
      </ul>
      <p style="font-size:15px;font-weight:600;color:#16181D;margin:0 0 6px">Guides + support, €79</p>
      <p style="font-size:14px;color:#4A4F59;line-height:1.6;margin:0 0 16px">Everything above, plus email support with a reply within 2 working days, and peer matching on request.</p>
      <p style="font-size:14px;color:#4A4F59;line-height:1.6;margin:0 0 20px">One-time payment, lifetime access. If it is not for you, ask within 7 days and you get a full refund.</p>
      ${bonusLine()}
      <a href="${url}/enroll?role=${encodeURIComponent(u.quizRole ?? "")}" ${BTN}>See the guides</a>
      <p style="font-size:13px;color:#7B8391;line-height:1.5;margin:20px 0 0">Not now? No problem. Your kit links keep working.</p>`, u.email),
  };
  return {
    subject: "Last note about the guides",
    html: layout("Not sure yet? The short version", `
      <p ${P}>This is the last email in this series. If you are still weighing up the guides, these are the questions people usually have:</p>
      <ul style="font-size:14px;color:#4A4F59;line-height:1.6;padding-left:20px;margin:0 0 16px">
        <li ${LI}><strong>"I am not a developer."</strong> The guides are written for people in your role, not engineers. You build with Claude and Cursor, step by step.</li>
        <li ${LI}><strong>"I do not have the time."</strong> Most guides are designed to fit around a full-time job: about four to six hours a week. Go at your own pace.</li>
        <li ${LI}><strong>"What if it is not for me?"</strong> Ask within 7 days and you get a full refund.</li>
      </ul>
      <p style="font-size:14px;color:#4A4F59;line-height:1.6;margin:0 0 16px">Guides is €49, and Guides + support is €79. One-time payment, lifetime access.</p>
      ${bonusLine()}
      <a href="${url}/enroll?role=${encodeURIComponent(u.quizRole ?? "")}" ${BTN}>See the guides</a>
      <p style="font-size:13px;color:#7B8391;line-height:1.5;margin:20px 0 0">Not now? No problem. Your kit links keep working.</p>`, u.email),
  };
}

export async function sendNurtureEmail(step: 1 | 2 | 3 | 4, u: NurtureTarget) {
  const { subject, html } = nurtureEmail(step, u);
  await send(u.email, subject, html);
}

export function abandonEmail(u: NurtureTarget, which: 1 | 2 = 1): { subject: string; html: string } {
  const url = appUrl();
  if (which === 2) {
    return {
      subject: "Still thinking about the Torvi guides?",
      html: layout("Still thinking it over?", `
        <p ${P}>You were part-way through checking out for the Torvi guides. No pressure. If a question is holding you back, ask us through the contact page and we will answer it.</p>
        <ul style="font-size:14px;color:#4A4F59;line-height:1.6;padding-left:20px;margin:0 0 20px">
          <li>One-time payment, lifetime access, no subscription.</li>
          <li>Ask within 7 days and you get a full refund.</li>
        </ul>
        <a href="${url}/enroll?role=${encodeURIComponent(u.quizRole ?? "")}" ${BTN}>Back to the guides</a>
        <p style="font-size:13px;color:#7B8391;line-height:1.5;margin:20px 0 0">Questions first? <a href="${url}/contact" style="color:#7B8391">Contact us</a>.</p>`, u.email),
    };
  }
  return {
    subject: "Your Torvi checkout is still open",
    html: layout("You didn't finish checking out", `
      <p ${P}>You started checkout for the Torvi guides but didn't finish. If something stopped you, such as a question about which plan to pick, the price, or what happens if it isn't right for you, here is the short version:</p>
      <ul style="font-size:14px;color:#4A4F59;line-height:1.6;padding-left:20px;margin:0 0 20px">
        <li>One-time payment, lifetime access, no subscription.</li>
        <li>Ask within 7 days and you get a full refund.</li>
        <li>Not sure which plan? Guides is the whole path. Support adds email help and peer matching.</li>
      </ul>
      <a href="${url}/enroll?role=${encodeURIComponent(u.quizRole ?? "")}" ${BTN}>Back to the guides</a>
      <p style="font-size:13px;color:#7B8391;line-height:1.5;margin:20px 0 0">Questions first? <a href="${url}/contact" style="color:#7B8391">Contact us</a>.</p>`, u.email),
  };
}

export async function sendAbandonEmail(u: NurtureTarget, which: 1 | 2 = 1) {
  const { subject, html } = abandonEmail(u, which);
  await send(u.email, subject, html);
}

export function supportOfferEmail(u: { email: string; name?: string }): { subject: string; html: string } {
  const url = appUrl();
  const first = u.name?.split(" ")[0] || "there";
  return {
    subject: "Want someone on hand while you build?",
    html: layout(`How is the build going, ${first}?`, `
      <p ${P}>You have had your guides for a few days. Most people hit a snag somewhere in the first build: a prompt that gives the wrong output, a step that doesn't match their setup, or a decision about scope.</p>
      <p ${P}>If you would like a person to ask, you can add support to your plan for €30 (the difference between Guides and Guides + support). It adds:</p>
      <ul style="font-size:14px;color:#4A4F59;line-height:1.6;padding-left:20px;margin:0 0 16px">
        <li>Email support with a reply within 2 working days</li>
        <li>Peer matching, if you would like someone to build alongside</li>
      </ul>
      <p style="font-size:14px;color:#4A4F59;line-height:1.6;margin:0 0 20px">One-time payment. The same 7-day refund applies to the upgrade. The AI coach in your hub stays free either way.</p>
      <a href="${url}/hub" ${BTN}>Add support, €30</a>
      <p style="font-size:13px;color:#7B8391;line-height:1.5;margin:20px 0 0">You will find the button at the top of your hub. If you are all set, ignore this.</p>`, u.email),
  };
}

export async function sendSupportOfferEmail(u: { email: string; name?: string }) {
  const { subject, html } = supportOfferEmail(u);
  await send(u.email, subject, html);
}
