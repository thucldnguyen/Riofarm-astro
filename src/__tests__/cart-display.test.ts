import { describe, expect, it } from 'vitest';
import { cartImagePath, escapeCartText } from '../lib/cart-display';

describe('cart display', () => {
  it('keeps Vietnamese product text and escapes HTML and attribute metacharacters', () => {
    expect(escapeCartText('Hạt Mắc Ca & "Dầu" < Gói > \'')).toBe('Hạt Mắc Ca &amp; &quot;Dầu&quot; &lt; Gói &gt; &#39;');
    expect(escapeCartText(3)).toBe('3');
    expect(escapeCartText({})).toBe('');
  });

  it('accepts catalog image paths and falls back for non-catalog paths', () => {
    expect(cartImagePath('/products/hat_mix.jpg')).toBe('/products/hat_mix.jpg');
    expect(cartImagePath('/blogs/macca-story04.jpg')).toBe('/blogs/macca-story04.jpg');
    expect(cartImagePath('https://example.com/product.jpg')).toBe('/blogs/macca-story04.jpg');
    expect(cartImagePath('/products/../elsewhere.jpg')).toBe('/blogs/macca-story04.jpg');
  });
});
