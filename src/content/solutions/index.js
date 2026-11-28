/**
 * Solution-by-role pages (template T4, P039–P046). To add one, create
 * content/solutions/<slug>.js (copy founders.js) and add it below.
 * Label, href and H1 come from content/nav.js (roles list).
 */
import agencies from './agencies'
import enterprise from './enterprise'
import founders from './founders'
import marketingTeams from './marketing-teams'
import recruiters from './recruiters'
import revops from './revops'
import salesLeaders from './sales-leaders'
import sdrTeams from './sdr-teams'

export const solutionPages = [founders, sdrTeams, salesLeaders, revops, agencies, recruiters, marketingTeams, enterprise]
