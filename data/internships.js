/* Internships shown in the Internships tab of the RON app.
 *
 * Edit this array before publishing. The app reads it on every load, so this
 * file is the one place opportunities live.
 *
 * Shape of each entry:
 *   {
 *     name:     "ML research internship",   // title shown in bold
 *     org:      "Kayan Labs",               // organisation, shown under it
 *     note:     "Remote, 8 weeks, summer",  // one line, optional ("")
 *     deadline: "2027-01-15",               // YYYY-MM-DD, drives the sort and the badge
 *     link:     "https://example.com/apply" // opens in a new tab, optional ("")
 *   }
 *
 * Nearest deadline first. Anything within 7 days, or already past, shows in red.
 * The three entries below are placeholders for the layout - replace them.
 */
const INTERNSHIPS = [
  {
    name: 'ML research internship',
    org: 'Kayan Labs',
    note: 'Remote, 8 weeks over the summer, mentor-led',
    deadline: '2026-12-11',
    link: 'https://example.com/kayan-ml'
  },
  {
    name: 'Computer vision intern',
    org: 'Northline Robotics',
    note: 'On-site Cairo, works on the perception team',
    deadline: '2026-12-13',
    link: 'https://example.com/northline-cv'
  },
  {
    name: 'Data science summer programme',
    org: 'Mizan Analytics',
    note: 'Paid, hybrid, accepts second-year students',
    deadline: '2027-01-08',
    link: 'https://example.com/mizan-ds'
  }
];
