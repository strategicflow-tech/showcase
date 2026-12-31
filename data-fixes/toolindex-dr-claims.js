// Removes the false ToolIndex Domain Rating claim (86/87) from stored copy.
// Idempotent: text without the claim is returned unchanged.
const REPLACEMENTS = require('./toolindex-dr-claims.json').sort((a, b) => b[0].length - a[0].length);

const DR_CLAIM = /\bDR[ -]?8[67](?![0-9]|-vs-)|Domain Rating[^.<]{0,30}(?<![0-9])8[67](?![0-9])/i;
const OLD_SLUG = 'domain-rating-explained-dr86-vs-low-dr-backlinks';
const NEW_SLUG = 'domain-rating-explained-low-vs-high-dr-backlinks';

function removeDrClaims(value) {
  let text = String(value || '').split(OLD_SLUG).join(NEW_SLUG);
  if (!DR_CLAIM.test(text)) return text;
  for (const [from, to] of REPLACEMENTS) text = text.split(from).join(to);
  // Wording not in the reviewed list: drop the whole sentence that carries the claim.
  if (DR_CLAIM.test(text)) {
    text = text.split(/(<\/?(?:p|h[1-6]|li|ul|ol|div|table|tr|td|th|blockquote)\b[^>]*>|\n)/)
      .map(block => DR_CLAIM.test(block)
        ? block.split(/(?<=[.!?])\s+/).filter(sentence => !DR_CLAIM.test(sentence)).join(' ')
        : block)
      .join('');
  }
  return text.replace(/<(p|li|h[1-6]|span)\b[^>]*>\s*<\/\1>/g, '').replace(/<div\b[^>]*>\s*<\/div>/g, '');
}

module.exports = { removeDrClaims, DR_CLAIM, OLD_SLUG, NEW_SLUG };
