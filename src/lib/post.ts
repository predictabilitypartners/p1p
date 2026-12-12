/** Blog name, and the display title every post gets: "P29 · 0.4 · Profit Per Customer". */
export const BLOG_NAME = 'P29';

export function postTitle(d: { title: string; line?: number }) {
  const parts = [BLOG_NAME];
  if (typeof d.line === 'number') parts.push(d.line.toFixed(1));
  parts.push(d.title);
  return parts.join(' · ');
}
