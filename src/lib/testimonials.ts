/**
 * Real feedback only. Every entry must be a quote the person actually gave,
 * with their permission to publish it. Do not write, edit the meaning of, or
 * invent entries. While this list is empty the section does not render.
 *
 * How to add one: copy the person's own words, keep their wording (trim only
 * for length), and fill every field. Set `permission` to true only after they
 * said yes to being quoted with that name and role.
 */
export interface Testimonial {
  quote: string;
  name: string; // as they want it shown, e.g. "Amara O."
  role: string; // e.g. "Product manager, fintech"
  tried: string; // what they actually did, e.g. "Used the free kit on a real task"
  permission: boolean;
}

export const TESTIMONIALS: Testimonial[] = [];
