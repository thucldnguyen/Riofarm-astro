// Cart storage is browser-controlled. Escape values before interpolating them
// into text nodes or quoted attributes in the cart markup.
const escaped: Record<string, string> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
};

export function escapeCartText(value: unknown): string {
  return (typeof value === 'string' || typeof value === 'number' ? String(value) : '')
    .replace(/[&<>"']/g, (character) => escaped[character]);
}

export function cartImagePath(value: unknown): string {
  if (typeof value === 'string' && /^\/(?:products|blogs)\/[a-z0-9_./-]+\.(?:jpe?g|png|webp|avif|gif)$/i.test(value) && !value.includes('..')) {
    return value;
  }
  return '/blogs/macca-story04.jpg';
}
