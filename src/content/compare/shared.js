/** Shared pieces for competitor compare pages (WEBSITE_SPEC.md §7 G, §13). */

export const CHECKED = 'November 2026'

/** Used where we could not confirm a capability. Never claim a competitor lacks something. */
export const NOT_STATED = 'Not stated in the docs we reviewed'

export function trademarkDisclaimer(name) {
  return `${name} is a trademark of its owner. Information about ${name} comes from its public website and documentation, listed below, as of ${CHECKED}. Features and pricing change; check ${name}’s site for the latest.`
}

export function switchingSteps(name) {
  return {
    title: `Switching from ${name}, or running both`,
    items: [
      { title: 'Export your leads', text: `Export contacts from ${name} as CSV.` },
      { title: 'Import and verify', text: 'The import wizard maps, verifies and applies suppression.' },
      { title: 'Connect Workspace', text: 'Nova sends from your own Google mailboxes.' },
      { title: 'Start at Level 1', text: 'Review every email while you compare results.' },
    ],
  }
}
