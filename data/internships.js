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
 * Everything below was checked on 28 December 2026: the deadline is the one the
 * page states, and the link opens the page that deadline comes from. Before
 * adding a new one, open the link and read the deadline there - do not copy a
 * date from a listing site that does not lead back to the programme itself.
 */
const INTERNSHIPS = [
  {
    name: 'AI Engineer internship track',
    org: 'Lamdax',
    note: 'Remote, 6 months full-time, works around university exams',
    deadline: '2026-12-12',
    link: 'https://bosla-jobs.com/job/software-development-ai-qc-product-ux-ui-internships-d7c858aa-af11-4460-ae24-16236fd7f0aa',
    mode: 'online',
    place: 'egypt'
  },
  {
    name: 'Student Summer Research Fellowship 2027',
    org: 'ETH Zurich',
    note: 'Zurich, July-August, paid, CS and AI labs; needs two years of study done',
    deadline: '2026-12-16',
    link: 'https://inf.ethz.ch/studies/summer-research-fellowship/how-to-apply.html',
    mode: 'offline',
    place: 'abroad'
  },
  {
    name: 'AIM Safety Fellowship 2027',
    org: 'AIM Intelligence',
    note: 'Paid, 3 months: Seoul office or fully remote',
    deadline: '2026-12-18',
    link: 'https://aim-fellowship-website.vercel.app/',
    mode: 'online',
    place: 'abroad'
  },
  {
    name: 'UTRIP summer internship 2027',
    org: 'University of Tokyo',
    note: 'Tokyo, six weeks full-time, priority to third-year students, needs a reference letter',
    deadline: '2026-12-25',
    link: 'https://www.s.u-tokyo.ac.jp/en/utrip/apply-now/index.html',
    mode: 'offline',
    place: 'abroad'
  },
  {
    name: 'FY27 Intern, AI Platform & Rack Software Engineering',
    org: 'Qualcomm',
    note: 'Riyadh, 3 months, Python and Linux, AI infrastructure',
    deadline: '2026-12-31',
    link: 'https://careers.qualcomm.com/careers/job/446722155908',
    mode: 'offline',
    place: 'abroad'
  },
  {
    name: 'AI Engineer Intern',
    org: 'KoreaShopABC',
    note: 'Zahraa El Maadi, 3 months, unpaid, builds AI agents',
    deadline: '2026-12-31',
    link: 'https://bosla-jobs.com/job/ai-engineer-intern-on-site-1b10fd65-f252-42be-9269-73efe7773184',
    mode: 'offline',
    place: 'egypt'
  },
  {
    name: 'Business Intelligence Intern',
    org: 'BBI',
    note: 'Egypt, Power BI and SQL, no experience needed',
    deadline: '2026-12-31',
    link: 'https://bosla-jobs.com/job/business-intelligence-intern-b08cacc4-565f-4a5f-ac98-c57226db32f0',
    mode: 'offline',
    place: 'egypt'
  },
  {
    name: 'Research internship 2027',
    org: 'RC Trust',
    note: 'Germany, up to 90 days, bachelor students welcome, AI research',
    deadline: '2026-12-31',
    link: 'https://rc-trust.ai/career/internship-program',
    mode: 'offline',
    place: 'abroad'
  },
  {
    name: 'Workshop on Scientific Computing and AI 2027',
    org: 'ICTP and Kuwait University',
    note: 'Kuwait City, 3-5 April, free, travel grants, for students based in the Arab region',
    deadline: '2026-12-31',
    link: 'https://indico.ictp.it/event/11558',
    mode: 'offline',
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
    name: 'IT Digital Solutions Intern',
    org: 'World Food Programme',
    note: 'Cairo, 3 months, Power Apps automation, no experience needed',
    deadline: '2027-01-01',
    link: 'https://bosla-jobs.com/job/it-digital-solutions-intern-ab0680e1-51cf-4027-a506-8f18c55cbdfc',
    mode: 'offline',
    place: 'egypt'
  },
  {
    name: 'Policy Fellowship Spring 2027',
    org: 'Paragon Policy Fellowship',
    note: 'Remote tech policy projects with state and local governments, 27 Jan-23 Apr; unpaid',
    deadline: '2027-01-01',
    link: 'https://www.paragonfellowship.org/students',
    mode: 'online',
    place: 'abroad'
  },
  {
    name: 'AI & Data Trainee',
    org: 'Smart Technology Solutions',
    note: 'Egypt, entry level, Python with TensorFlow or PyTorch',
    deadline: '2027-01-03',
    link: 'https://bosla-jobs.com/job/ai-data-trainee-6c6873fc-989e-45f5-a22c-1c2a1dc3e013',
    mode: 'offline',
    place: 'egypt'
  },
  {
    name: 'Residential fellowship 2027',
    org: 'Safe AI Germany',
    note: 'Berlin or Tubingen, 3,000 EUR a month, no fees; they cannot sponsor a visa; paid',
    deadline: '2027-01-03',
    link: 'https://safeaigermany.org/programmes/residential-fellowship/',
    mode: 'offline',
    place: 'abroad'
  },
  {
    name: 'Spring 2027 Software Engineering Fellowship',
    org: 'MLH Fellowship',
    note: 'Remote, 12 weeks from 25 Jan, 20 h/week; needs an MLH hackathon on your record',
    deadline: '2027-01-04',
    link: 'https://fellowship.mlh.com/apply',
    mode: 'online',
    place: 'abroad'
  },
  {
    name: 'Agent Harness Challenge on Physical-Engineering Last Exam',
    org: 'Google Research and Kaggle',
    note: 'Online competition, build an engineering agent, free to enter, open to all; unpaid',
    deadline: '2027-01-05',
    link: 'https://www.kaggle.com/competitions/physical-engineerings-last-exam',
    mode: 'online',
    place: 'abroad'
  },
  {
    name: 'Changemakers for Responsible Tech & AI 2027',
    org: 'ChangemakerXchange',
    note: 'For young people already building a tech or AI project; online sessions, regional summit, stipend',
    deadline: '2027-01-06',
    link: 'https://changemakerxchange.org/ai/',
    mode: 'online',
    place: 'abroad'
  },
  {
    name: 'Summer program 2027',
    org: 'RIKEN CBS',
    note: 'Neuroscience not AI; 8 June-5 Aug in Japan, housing and airfare covered if approved',
    deadline: '2027-01-08',
    link: 'https://cbs.riken.jp/en/summer/apply.html',
    mode: 'offline',
    place: 'abroad'
  },
  {
    name: 'iScholar international summer research 2027',
    org: 'University of Rochester',
    note: 'Rochester NY, chemistry labs, CS students accepted; paid with housing and up to 1,250 USD travel',
    deadline: '2027-01-08',
    link: 'https://www.sas.rochester.edu/chm/undergraduate/i-scholar.html',
    mode: 'offline',
    place: 'abroad'
  },
  {
    name: 'Summer 2027 fellowship',
    org: 'MATS',
    note: 'Berkeley or London, 12 weeks fully funded, AI safety research; paid',
    deadline: '2027-01-10',
    link: 'https://www.matsprogram.org/program/summer-2027',
    mode: 'offline',
    place: 'abroad'
  },
  {
    name: 'Winter 2027 AI fellowship',
    org: '3percentclub',
    note: 'Free six-week AI fellowship, online or in New York, 27 Jan-7 Mar; apply by 10 Jan; unpaid',
    deadline: '2027-01-10',
    link: 'https://www.3percentclub.org/winter',
    mode: 'online',
    place: 'abroad'
  },
  {
    name: 'Aspire Leaders Program 2027',
    org: 'Aspire Institute',
    note: 'Free online leadership programme for first-generation or low-income students; 10 Jan deadline; unpaid',
    deadline: '2027-01-10',
    link: 'https://www.aspireleaders.org/',
    mode: 'online',
    place: 'abroad'
  },
  {
    name: 'Technical AI Safety course, January cohort',
    org: 'BlueDot Impact',
    note: 'Free, online, part-time five hours a week, 18 Jan-28 Feb; apply by 10 Jan; unpaid',
    deadline: '2027-01-10',
    link: 'https://bluedot.org/courses/technical-ai-safety',
    mode: 'online',
    place: 'abroad'
  },
  {
    name: 'Frontier AI Governance course, January cohort',
    org: 'BlueDot Impact',
    note: 'Free, online intensive, five days 18-23 Jan, about six hours a day; apply by 10 Jan; unpaid',
    deadline: '2027-01-10',
    link: 'https://bluedot.org/courses/frontier-ai-governance',
    mode: 'online',
    place: 'abroad'
  },
  {
    name: 'Global AI Innovation Challenge 2027',
    org: 'Davos AI',
    note: 'Online, free entry, 30,000 USD prizes, ideas, prototypes or startups, final pitches 19-20 January; unpaid',
    deadline: '2027-01-10',
    link: 'https://davosai.org/challenge',
    mode: 'online',
    place: 'abroad'
  },
  {
    name: 'Summer School 2027',
    org: 'Vienna BioCenter',
    note: 'Vienna, paid, free housing, travel and visa costs; needs two years done by 30 June',
    deadline: '2027-01-11',
    link: 'https://training.vbc.ac.at/how-to-apply/',
    mode: 'offline',
    place: 'abroad'
  },
  {
    name: 'GreenMind Sustainable AI Hackathon 2.0',
    org: 'Green Computing Foundation',
    note: 'Global online stages, proposals due 11 January, 150,000 INR in awards, no fee stated; unpaid',
    deadline: '2027-01-11',
    link: 'https://greencomputingfoundation.org/greenmind-hackathon/',
    mode: 'online',
    place: 'abroad'
  },
  {
    name: 'Global UGRAD 2027-2028',
    org: 'U.S. Department of State (U.S. Embassy Cairo)',
    note: 'One semester at a US university, fully funded, Egyptian citizens 18 and over, computer science and data science are listed as eligible fields; paid',
    deadline: '2027-01-11',
    link: 'https://eg.usembassy.gov/education/exchange-opportunities/',
    mode: 'offline',
    place: 'abroad'
  },
  {
    name: 'IMPRS Student Summer Research Internships 2027',
    org: 'Max Planck Institute (Dresden)',
    note: 'Dresden, about EUR 1000 a month plus travel, visa and housing help, bachelor students with four semesters done; paid',
    deadline: '2027-01-12',
    link: 'https://imprs.mpi-cbg.de/3768/Internships',
    mode: 'offline',
    place: 'abroad'
  },
  {
    name: 'Spring 2027 fellowship',
    org: 'SPAR (Kairos)',
    note: 'Fully remote, AI safety and policy projects, any level; unpaid',
    deadline: '2027-01-13',
    link: 'https://spar.kairos-project.org/projects/sp27/',
    mode: 'online',
    place: 'abroad'
  },
  {
    name: 'TelcoRetrieve Challenge',
    org: 'ITU, GSMA and ETSI (on Zindi)',
    note: 'Online LLM challenge, open to all, free to enter, 25,000 EUR prize pool, final submission 13 January; unpaid',
    deadline: '2027-01-13',
    link: 'https://zindi.world/competitions/telcoretrieve-challenge-unlocking-telco-knowledge',
    mode: 'online',
    place: 'abroad'
  },
  {
    name: 'Undergraduate Complexity Research 2027',
    org: 'Santa Fe Institute',
    note: 'Santa Fe, 10 weeks 30 May to 7 August, 7,000 USD stipend, housing, meals and travel covered; paid',
    deadline: '2027-01-13',
    link: 'https://www.santafe.edu/engage/learn/programs/undergraduate-complexity-research',
    mode: 'offline',
    place: 'abroad'
  },
  {
    name: 'Summer research internship 2027',
    org: 'Max Planck Institute for Astronomy',
    note: 'Heidelberg, up to 3 months, about EUR 1000 a month; paid',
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
    name: 'Project AI Automation Intern',
    org: 'Siemens Energy',
    note: 'UAE, Python and Power BI, generative AI workflows',
    deadline: '2027-01-14',
    link: 'https://bosla-jobs.com/job/project-ai-automation-intern-1104c052-916f-4377-8f9b-548c3cdad05b',
    mode: 'offline',
    place: 'abroad'
  },
  {
    name: 'Season of KDE 2027',
    org: 'KDE',
    note: 'Remote open-source mentorship, open worldwide, applications just opened',
    deadline: '2027-01-14',
    link: 'https://mentorship.kde.org/sok/',
    mode: 'online',
    place: 'abroad'
  },
  {
    name: 'AI Intern',
    org: 'APCO Worldwide',
    note: 'Amman, full-time, Python and data analysis',
    deadline: '2027-01-15',
    link: 'https://bosla-jobs.com/job/intern-artificial-intelligence-701ad10d-736a-4f0b-b54e-3ca6f4051bce',
    mode: 'offline',
    place: 'abroad'
  },
  {
    name: 'Summer Research Internship 2027',
    org: 'NUS Computing',
    note: 'Singapore, 10 weeks from May, SGD 5,000 scholarship, find your own housing; paid',
    deadline: '2027-01-15',
    link: 'https://www.comp.nus.edu.sg/programmes/pg/events/res-internship/',
    mode: 'offline',
    place: 'abroad'
  },
  {
    name: 'International Internship Program 2027',
    org: 'Academia Sinica',
    note: 'Taiwan, airfare reimbursed and housing arranged by the host lab',
    deadline: '2027-01-15',
    link: 'https://tigp.sinica.edu.tw/archives/7a31198da5269cc7',
    mode: 'offline',
    place: 'abroad'
  },
  {
    name: 'Youth Advisory Board 2027',
    org: 'ITU',
    note: 'UN advisory board for 18-28s, twelve members, online meetings; unpaid',
    deadline: '2027-01-15',
    link: 'https://www.itu.int/en/action/youth/Pages/itu-secretary-generals-youth-advisory-board.aspx',
    mode: 'online',
    place: 'abroad'
  },
  {
    name: 'SoC Summer Research Internship 2027',
    org: 'National University of Singapore, School of Computing',
    note: 'Singapore, 10 weeks, SGD 500 a week, open to all countries with priority to underrepresented ones; paid',
    deadline: '2027-01-15',
    link: 'https://www.comp.nus.edu.sg/programmes/pg/events/res-internship/',
    mode: 'offline',
    place: 'abroad'
  },
  {
    name: 'Kupcinet-Getz summer program 2027',
    org: 'Weizmann Institute',
    note: 'Rehovot, 8 weeks, 1,100 USD stipend, no fees; needs GPA 3.6 out of 4; paid',
    deadline: '2027-01-20',
    link: 'https://info.weizmann.ac.il/en/kupcinet-getz-international-summer-program/',
    mode: 'offline',
    place: 'abroad'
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
    name: 'Albright Study of the U.S. Institute on Economic Prosperity and Growth',
    org: 'U.S. Department of State (U.S. Embassy Cairo)',
    note: 'Five weeks in the US, fully funded, Egyptian citizens 18 to 25, one semester done and one left after summer 2027; paid',
    deadline: '2027-01-21',
    link: 'https://eg.usembassy.gov/education/exchange-opportunities/',
    mode: 'offline',
    place: 'abroad'
  },
  {
    name: 'Marine & community conservation externship',
    org: 'National Geographic Society x The Nature Conservancy',
    note: 'Fully remote worldwide, 8 weeks at about 10 hours a week, $500 on completion; stipend only',
    deadline: '2027-01-24',
    link: 'https://www.afterschoolafrica.com/124103/national-geographic-society/',
    mode: 'online',
    place: 'abroad'
  },
  {
    name: 'Summer Student Program 2027',
    org: 'HZDR',
    note: 'Dresden, physics and radiation labs, helps with housing and part of travel; not AI-specific; paid',
    deadline: '2027-01-24',
    link: 'https://www.hzdr.de/db/Cms?pNid=2527&pOid=34484',
    mode: 'offline',
    place: 'abroad'
  },
  {
    name: 'Research fellowship 2027',
    org: 'Reactorfield',
    note: 'Ten weeks March-May using frontier AI on a problem from her own field; no fee; aimed at researchers, not beginners; unpaid',
    deadline: '2027-01-24',
    link: 'https://reactorfield.com/how-it-works',
    mode: 'online',
    place: 'abroad'
  },
  {
    name: 'Deep Field Fellowship 2027',
    org: 'BlueDot Impact',
    note: 'Eight weeks in San Francisco, 8 Mar-30 Apr, flights, housing and food covered plus 10,000 USD; 18 and over, undergraduates welcome; paid',
    deadline: '2027-01-24',
    link: 'https://bluedot.org/programs/deep-field',
    mode: 'offline',
    place: 'abroad'
  },
  {
    name: 'AI safety research fellowship 2027',
    org: 'Pivotal Research',
    note: 'London, 17 May-27 Aug, 15-18k GBP stipend, housing and travel covered; anyone 18+, visa sponsorship not guaranteed; paid',
    deadline: '2027-01-25',
    link: 'https://www.pivotal-research.org/fellowships/ai-safety-fellowship',
    mode: 'offline',
    place: 'abroad'
  },
  {
    name: 'AI Governance Taskforce Spring 2027',
    org: 'Arcadia Impact',
    note: 'Remote AI governance projects, 8 hours a week from 29 Mar; aimed at professionals so a stretch for her; unpaid',
    deadline: '2027-01-25',
    link: 'https://www.arcadiaimpact.org/aigt',
    mode: 'online',
    place: 'abroad'
  },
  {
    name: 'AI Engineer Intern',
    org: 'Exab',
    note: 'Nasr City Cairo, full-time on-site, Python and Git',
    deadline: '2027-01-28',
    link: 'https://bosla-jobs.com/job/ai-engineer-intern-8d55c2d9-84ff-4b6d-8112-61952e116676',
    mode: 'offline',
    place: 'egypt'
  },
  {
    name: 'FY2027 internship programme',
    org: 'National Institute for Materials Science (NIMS)',
    note: 'Tsukuba, up to 90 days, daily allowance and housing, airfare help for undergraduates, needs a host researcher first; paid',
    deadline: '2027-01-29',
    link: 'https://www.nims.go.jp/eng/hr-development/internship.html',
    mode: 'offline',
    place: 'abroad'
  },
  {
    name: 'NeuroData AI Summer School 2027',
    org: 'HHMI Janelia Research Campus',
    note: '19-24 July in Virginia, no fee, room and board, up to 550 USD travel; aimed at PhD students, advanced undergrads considered; funded',
    deadline: '2027-01-29',
    link: 'https://neurodata-ai.org/apply/',
    mode: 'offline',
    place: 'abroad'
  },
  {
    name: 'AI workflow automation internship',
    org: 'Boost My Business AI Innovation',
    note: 'Dubai, paid, 6-12 weeks hybrid, small firm',
    deadline: '2027-01-31',
    link: 'https://bosla-jobs.com/job/%D8%AA%D8%AF%D8%B1%D9%8A%D8%A8-%D8%AC%D8%A7%D9%85%D8%B9%D9%8A-%D9%85%D8%AF%D9%81%D9%88%D8%B9-%D9%81%D9%8A-%D8%AF%D8%A8%D9%8A-%D8%B5%D9%85%D9%85-%D8%B3%D9%8A%D8%B1-%D8%A7%D9%84%D8%B9%D9%85%D9%84-%D9%88%D8%A3%D8%AA%D9%85%D8%AA-%D8%A7%D9%84%D9%85%D9%87%D8%A7%D9%85-%D8%A8%D8%A7%D9%84%D8%B0%D9%83%D8%A7%D8%A1-%D8%A7%D9%84%D8%A7%D8%B5%D8%B7%D9%86%D8%A7%D8%B9%D9%8A-9091f62e-8fe3-43b2-9cdc-e37df1233fbc',
    mode: 'offline',
    place: 'abroad'
  },
  {
    name: 'Summer research programme 2027',
    org: 'ESO',
    note: 'Garching, 6 weeks, any STEM field, all nationalities, 2 years done; paid',
    deadline: '2027-01-31',
    link: 'https://www.eso.org/sci/meetings/2027/SummerResearch2027/faq.html',
    mode: 'offline',
    place: 'abroad'
  },
  {
    name: 'Digital Minds Fellowship 2027',
    org: 'Cambridge Digital Minds',
    note: '12 weeks, remote or in Cambridge, 1,000 GBP a week, no fees, 18 and over; paid',
    deadline: '2027-01-31',
    link: 'https://digitalminds.cam/fellowship/',
    mode: 'online',
    place: 'abroad'
  },
  {
    name: 'Summer school on machine learning and AI engineering 2027',
    org: 'University of Hildesheim',
    note: 'Hildesheim, 19-30 July, tuition covered and no fee; travel and stay funded only for partner universities; unpaid',
    deadline: '2027-01-31',
    link: 'https://hi-cs.eu/summer/',
    mode: 'offline',
    place: 'abroad'
  },
  {
    name: 'CaMinA computational neuroscience school 2027',
    org: 'TReND in Africa',
    note: 'Yaounde, 5-21 July, fully funded travel and housing, open to students based in Africa; costs covered',
    deadline: '2027-01-31',
    link: 'https://trendinafrica.org/trend-camina/',
    mode: 'offline',
    place: 'abroad'
  },
  {
    name: 'Summer internship program 2027',
    org: 'Smithsonian National Air and Space Museum',
    note: 'Washington DC from 1 June, 8,000 USD stipend, open to non-US citizens; she arranges visa and travel; paid',
    deadline: '2027-01-31',
    link: 'https://internships.si.edu/opportunity/summer-internship-program',
    mode: 'offline',
    place: 'abroad'
  },
  {
    name: 'Young Scholars Academy 2027',
    org: 'Kingsgate Advisors Institute',
    note: 'Fully funded virtual policy and data programme for young Africans 18-35; not AI-specific; unpaid',
    deadline: '2027-01-31',
    link: 'https://kingsgateinstitute.org/ysa-application/',
    mode: 'online',
    place: 'abroad'
  },
  {
    name: 'beVisioneers Fellowship 2027/28',
    org: 'beVisioneers (Mercedes-Benz)',
    note: 'Twelve-month environmental project fellowship for ages 18-28, starts June, financial aid available; unpaid',
    deadline: '2027-01-31',
    link: 'https://applications.bevisioneers.world/courses',
    mode: 'online',
    place: 'abroad'
  },
  {
    name: 'PIBBSS Summer Fellowship 2027',
    org: 'Principles of Intelligence (PIBBSS)',
    note: 'June-September, Singapore or London, 4,000 USD a month, no PhD needed but most fellows are PhD-level; paid',
    deadline: '2027-01-31',
    link: 'https://princint.ai/programs/fellowship/',
    mode: 'offline',
    place: 'abroad'
  },
  {
    name: 'International Summer Student Program 2027',
    org: 'GSI Helmholtz Centre for Heavy Ion Research (GSI-FAIR)',
    note: 'Darmstadt, 26 July to 16 September, accelerator lab work for advanced undergraduates, help with accommodation and part of travel; stipend only',
    deadline: '2027-01-31',
    link: 'https://theory.gsi.de/stud-pro/',
    mode: 'offline',
    place: 'abroad'
  },
  {
    name: 'Summer Student Programme 2027',
    org: 'Paul Scherrer Institute (PSI)',
    note: 'Villigen, 8 to 12 weeks from 5 July, living costs covered, Swiss visa rules need the internship to count as compulsory for her degree; paid',
    deadline: '2027-01-31',
    link: 'https://www.psi.ch/en/summerstudents',
    mode: 'offline',
    place: 'abroad'
  },
  {
    name: 'Summer Undergraduate Research Fellowship 2027',
    org: 'Rockefeller University',
    note: 'New York, 10 weeks, paid, international students eligible',
    deadline: '2027-02-01',
    link: 'https://www.rockefeller.edu/education-and-training/surf/',
    mode: 'offline',
    place: 'abroad'
  },
  {
    name: 'AI Agents for RAN Challenge',
    org: 'ITU and Huawei (on Zindi)',
    note: 'Online data challenge, open to all, free to enter, teams of up to 4, 30,000 EUR prize pool; unpaid',
    deadline: '2027-02-05',
    link: 'https://zindi.world/competitions/ai-agents-for-ran-challenge',
    mode: 'online',
    place: 'abroad'
  },
  {
    name: 'AMD Global Physical AI Behavioral Safety Challenge',
    org: 'AMD and Zindi',
    note: 'Online, open to all, free to enter, 10,000 USD prizes, phase one closes 14 February; unpaid',
    deadline: '2027-02-14',
    link: 'https://zindi.world/competitions/amd-global-physical-ai-safety-challenge',
    mode: 'online',
    place: 'abroad'
  },
  {
    name: 'Research Experience in AI Safety and Security 2027',
    org: 'University of Birmingham',
    note: '8 weeks in summer 2027, 8 places with the fee waived, travel and living costs yours, second year and up; funded place only',
    deadline: '2027-02-15',
    link: 'https://aiverification.io/summer/',
    mode: 'offline',
    place: 'abroad'
  },
  {
    name: 'Millennium Fellowship 2027',
    org: 'FutureHouse',
    note: 'Full-time research fellowship, 250,000 USD a year, open to any career stage, a long shot for a second-year student; paid',
    deadline: '2027-02-19',
    link: 'https://www.futurehouse.org/fellowship/apply',
    mode: 'offline',
    place: 'abroad'
  },
  {
    name: 'Summer research programme 2027',
    org: 'Technion',
    note: 'Haifa, research placement, needs two years done and GPA 80%',
    deadline: '2027-02-22',
    link: 'https://int.technion.ac.il/programs/summer-research-program-in-science-and-engineering/application-requirements-and-deadlines/',
    mode: 'offline',
    place: 'abroad'
  },
  {
    name: 'Internship Program, IT and Electrical Engineering',
    org: 'Hitachi Rail GTS Egypt',
    note: 'Cairo, tracks include IT and electrical engineering',
    deadline: '2027-03-05',
    link: 'https://bosla-jobs.com/job/internship-program-2369f3d8-c855-40a1-a60b-c09e5dc55d10',
    mode: 'offline',
    place: 'egypt'
  },
  {
    name: 'FuSEP summer research 2027',
    org: 'USTC',
    note: 'Hefei, 23 June-30 July, fees and campus housing waived, travel grant for strong applicants; needs two years done',
    deadline: '2027-03-20',
    link: 'https://fusep.ustc.edu.cn/fusep/',
    mode: 'offline',
    place: 'abroad'
  },
  {
    name: 'AI Engineering Intern',
    org: 'Bask Health',
    note: 'Egypt, full-time remote internship',
    deadline: '2027-04-02',
    link: 'https://bosla-jobs.com/job/ai-engineering-intern-db8f209d-7bd2-46b4-a773-82beecfb7e4c',
    mode: 'online',
    place: 'egypt'
  },
  {
    name: 'Software Engineering Intern',
    org: 'Bask Health',
    note: 'Remote, JavaScript and TypeScript, students welcome',
    deadline: '2027-04-02',
    link: 'https://bosla-jobs.com/job/software-engineering-intern-002f8faf-26f0-4e88-9d3a-40abab07fc93',
    mode: 'online',
    place: 'egypt'
  },
  {
    name: 'Inbound summer research programme 2027',
    org: 'KFUPM',
    note: 'Dhahran, 6 weeks July-August, free housing, needs GPA 3.5 and a mentor',
    deadline: '2027-04-25',
    link: 'https://ri.kfupm.edu.sa/dr/opportunities/students/undergraduate-students/kfupm-inbound-summer-research-program',
    mode: 'offline',
    place: 'abroad'
  }
];
