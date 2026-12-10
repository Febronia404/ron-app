/* Internships shown in the Internships tab of the RON app.
 *
 * The app reads this file on every load, so this is the one place opportunities
 * live. To add one, copy a block and change the values - nothing else to edit:
 *
 *   {
 *     name:     "AI Engineering Intern",     // title, shown in bold
 *     org:      "Bask Health",               // organisation, under the title
 *     note:     "Remote from Egypt",         // one short line, optional ("")
 *     deadline: "2027-04-02",                // YYYY-MM-DD, drives the badge and the sort
 *     link:     "https://...",               // the page where she applies, optional ("")
 *     mode:     "online",                    // "online" or "offline"
 *     place:    "egypt"                      // "egypt" or "abroad"
 *   }
 *
 * mode and place are what the filter chips use: Online / Offline / Egypt / Abroad.
 * Nearest deadline first; anything within 7 days, or already past, shows in red.
 *
 * Everything below was checked on 10 December 2026: the deadline is the one the
 * page states, and the link opens the page that deadline comes from. Before
 * adding a new one, open the link and read the deadline there - do not copy a
 * date from a listing site that does not lead back to the programme itself.
 */
const INTERNSHIPS = [
  {
    name: 'AIM Safety Fellowship 2027',
    org: 'AIM Intelligence',
    note: 'Paid, 3 months: Seoul office or fully remote',
    deadline: '2026-12-18',
    link: 'https://opportunitylab.net/aim-safety-fellowship-2027/',
    mode: 'online',
    place: 'abroad'
  },
  {
    name: 'Partnerships & Regional Platform intern',
    org: 'UNDRR, UN office in Cairo',
    note: 'Cairo, 6 months from February, unpaid, open to all nationalities',
    deadline: '2027-01-01',
    link: 'https://careers.un.org/jobSearchDescription/289478?language=en',
    mode: 'offline',
    place: 'egypt'
  },
  {
    name: 'Summer research internship 2027',
    org: 'Max Planck Institute for Astronomy',
    note: 'Heidelberg, up to 3 months, about EUR 1000 a month',
    deadline: '2027-01-14',
    link: 'https://www.mpia.de/en/careers/internships/summer',
    mode: 'offline',
    place: 'abroad'
  },
  {
    name: 'Next Gen Catalyst Program',
    org: 'Beyti (Almarai)',
    note: 'Egypt, 6 months Feb-Jul, tracks include IT and Finance',
    deadline: '2027-01-14',
    link: 'https://bosla-jobs.com/job/next-gen-catalyst-program-6cb5a2a2-9336-403a-b95a-838c64b8377d',
    mode: 'offline',
    place: 'egypt'
  },
  {
    name: 'CERN openlab Summer Student Programme 2027',
    org: 'CERN',
    note: 'Geneva, 2 months, paid, fully on-site, computing projects',
    deadline: '2027-01-21',
    link: 'https://careers.cern/jobs/cern-openlab-summer-student-programme-2027/',
    mode: 'offline',
    place: 'abroad'
  },
  {
    name: 'Marine & community conservation externship',
    org: 'National Geographic Society x The Nature Conservancy',
    note: 'Fully remote worldwide, 8 weeks at about 10 hours a week, $500 on completion',
    deadline: '2027-01-24',
    link: 'https://www.afterschoolafrica.com/124103/national-geographic-society/',
    mode: 'online',
    place: 'abroad'
  },
  {
    name: 'Commercial & account management intern',
    org: 'IN-VR',
    note: 'Remote, Cairo-based team, remote-first company',
    deadline: '2027-03-01',
    link: 'https://www.drjobpro.com/egypt/jobs/commercial-and-account-management-intern-remote-cairo-in-vr-MX5PVX1P278Q52A',
    mode: 'online',
    place: 'egypt'
  },
  {
    name: 'AI Engineering Intern',
    org: 'Bask Health',
    note: 'Egypt, full-time remote internship',
    deadline: '2027-04-02',
    link: 'https://bosla-jobs.com/job/ai-engineering-intern-db8f209d-7bd2-46b4-a773-82beecfb7e4c',
    mode: 'online',
    place: 'egypt'
  }
];
