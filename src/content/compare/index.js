/**
 * Compare pages (template T7, P063–P070). To add one, create
 * content/compare/<slug>.js and add it below.
 * Competitor facts must be sourced and dated, with a trademark disclaimer,
 * and pass legal review before publishing (WEBSITE_SPEC.md §13, §17.4).
 */
import aiSdrTools from './ai-sdr-tools'
import apolloSequences from './apollo-sequences'
import hiringAnSdr from './hiring-an-sdr'
import instantly from './instantly'
import lemlist from './lemlist'
import outreach from './outreach'
import smartlead from './smartlead'

export const comparePages = [outreach, instantly, smartlead, lemlist, apolloSequences, hiringAnSdr, aiSdrTools]

/** P063 · /compare hub copy */
export const compareHub = {
  meta: {
    title: 'Compare 247Meetings with other tools | 247Meetings',
    description:
      'Honest, sourced comparisons of 247Meetings with Outreach, Instantly, Smartlead, lemlist, Apollo, hiring an SDR and other AI SDR tools.',
  },
  hero: {
    title: 'How 247Meetings compares',
    description:
      'Honest comparisons, including where other options are the better choice. Every fact about another product links to its source and is dated.',
  },
  principles: [
    'We say where others win, not just where we do.',
    'Every competitor fact links to a public source and a date.',
    'If we could not confirm something, we say so instead of guessing.',
  ],
}
