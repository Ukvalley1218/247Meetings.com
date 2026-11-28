/** "SPF, DKIM & DMARC" → "spf-dkim-dmarc". Used for heading anchors. */
export function slugify(text) {
  return String(text)
    .toLowerCase()
    .replace(/[’'"]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}
