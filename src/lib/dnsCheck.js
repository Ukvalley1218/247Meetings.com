/**
 * Deliverability checker client (WEBSITE_SPEC.md §9.2). FRONTEND ONLY.
 *
 * BACKEND CONTRACT (to be built by the backend team as a serverless function,
 * e.g. /api/dns-check on Vercel / Netlify / Cloudflare):
 *
 *   GET  {VITE_DNS_CHECK_ENDPOINT}?domain=example.com
 *
 *   200  {
 *          "domain": "example.com",
 *          "checks": [
 *            { "id": "spf",   "status": "pass" | "warn" | "fail", "record": "v=spf1 …" | null, "summary": "…", "fix": "…" | null },
 *            { "id": "dkim",  … },   // e.g. selector google._domainkey
 *            { "id": "dmarc", … },   // _dmarc.example.com
 *            { "id": "mx",    … }
 *          ]
 *        }
 *   400  { "error": { "code": "invalid_domain", "message": "…" } }
 *   429  { "error": { "code": "rate_limited",   "message": "…" } }   // rate-limit by IP
 *
 * Spec requirements for the backend: DNS TXT lookups for SPF (v=spf1), DMARC
 * (_dmarc.), common DKIM selectors (google._domainkey) and MX; no storage of the
 * domain without consent; rate-limited by IP.
 *
 * Until VITE_DNS_CHECK_ENDPOINT is set, the page runs in demo mode with a
 * sample result for example.com.
 */
const ENDPOINT = import.meta.env.VITE_DNS_CHECK_ENDPOINT

export const isLive = Boolean(ENDPOINT)

/** Human-friendly copy for each check, used when the backend omits text. */
export const checkInfo = {
  spf: { title: 'SPF', what: 'Lists the servers allowed to send email for your domain.', fix: 'Publish one TXT record starting with v=spf1 that includes every service that sends for you.' },
  dkim: { title: 'DKIM', what: 'A signature that proves your emails were not changed and really came from you.', fix: 'Turn on DKIM signing with your email provider and publish its public key record.' },
  dmarc: { title: 'DMARC', what: 'Tells receivers what to do when SPF or DKIM fail, and where to send reports.', fix: 'Publish a TXT record at _dmarc with p=none and a report address, then tighten the policy over time.' },
  mx: { title: 'MX', what: 'Tells the internet which servers receive email for your domain.', fix: 'Add MX records pointing to your email provider.' },
}

const DOMAIN_RE = /^(?=.{3,253}$)([a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/

/** "https://www.Example.com/path" → "example.com", or null if not a valid domain. */
export function normalizeDomain(input) {
  const cleaned = String(input)
    .trim()
    .toLowerCase()
    .replace(/^[a-z]+:\/\//, '')
    .replace(/^www\./, '')
    .split(/[/?#@\s]/)[0]
    .replace(/\.$/, '')
  return DOMAIN_RE.test(cleaned) ? cleaned : null
}

export const demoResult = {
  domain: 'example.com',
  demo: true,
  checks: [
    { id: 'spf', status: 'pass', record: 'v=spf1 include:_spf.google.com ~all', summary: 'One SPF record found, authorising your email provider.' },
    { id: 'dkim', status: 'pass', record: 'google._domainkey: v=DKIM1; k=rsa; p=MIIBIjANBg…', summary: 'A DKIM key was found for the google selector.' },
    { id: 'dmarc', status: 'warn', record: 'v=DMARC1; p=none; rua=mailto:dmarc@example.com', summary: 'DMARC exists but only monitors (p=none).', fix: 'Once reports look clean, move to p=quarantine, then p=reject.' },
    { id: 'mx', status: 'pass', record: '1 smtp.google.com', summary: 'MX records point to your email provider.' },
  ],
}

/** Runs a live check against the backend. Throws Error with a readable message on failure. */
export async function checkDomain(domain) {
  let res
  try {
    res = await fetch(`${ENDPOINT}?domain=${encodeURIComponent(domain)}`, { headers: { Accept: 'application/json' } })
  } catch {
    throw new Error('We could not reach the checker. Check your connection and try again.')
  }
  const body = await res.json().catch(() => null)
  if (res.status === 429) throw new Error('Too many checks from your network. Please wait a minute and try again.')
  if (!res.ok || !body?.checks) throw new Error(body?.error?.message ?? 'The check failed. Please try again.')
  return body
}
