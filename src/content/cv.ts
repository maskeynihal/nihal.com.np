import type { CvRow } from './schema';

/** CV table, from docs/specs/02-copy.md section 3 (#cv). Bullets are plain text under each role. */
export const cv: CvRow[] = [
  {
    when: '2026 →',
    role: 'Principal Engineer',
    org: 'Leapfrog Technology',
    details: [
      'Set technical direction for a US behavioral health platform used by care teams, providers, patients and caregivers.',
      'Own platform reliability, security and compliance for sensitive health data.',
      'Grow engineers into leads and set engineering standards across teams.',
      'Plan the roadmap and delivery with product and client leadership.',
    ],
    confirmed: true,
  },
  {
    when: '2025 → 2026',
    role: 'Lead Engineer',
    org: 'Leapfrog Technology',
    details: [
      'Led the engineering team for a US health-tech platform.',
      'Owned technical decisions, security and compliance for sensitive health data.',
      'Mentored engineers and set engineering and security standards.',
      'Worked with product and design on what ships next.',
    ],
    confirmed: true,
  },
  {
    when: '2023 → 2025',
    role: 'Senior Software Engineer',
    org: 'Leapfrog Technology',
    details: [
      'Coordinated work across teams in the US, Australia and Nepal.',
      'Improved frontend and backend performance across the platform.',
      'Automated backups, monitoring and notifications.',
      'Shaped the technical roadmap and wrote user stories.',
    ],
    confirmed: true,
  },
  {
    when: '2021 → 2023',
    role: 'Software Engineer',
    org: 'Leapfrog Technology',
    details: [
      'Led a team of more than 15 across development, design, DevOps and QA.',
      'Planned releases with product owners and shipped major versions.',
      'Was the main point of contact for stakeholders and management.',
    ],
    confirmed: true,
  },
  {
    when: '2020 → 2021',
    role: 'Associate Software Engineer',
    org: 'Leapfrog Technology',
    details: [
      'Built features with senior engineers and product owners.',
      'Tracked down root causes in production bugs.',
      'Built a browser extension the team used daily.',
    ],
    confirmed: true,
  },
  {
    when: '2020',
    role: 'Software Engineer Intern',
    org: 'Leapfrog Technology',
    details: [
      'Learned JavaScript and the canvas API by rebuilding Pac-Man with path-finding ghosts.',
      'Built first projects in Node.js and React.',
    ],
    confirmed: true,
  },
  {
    when: '2019 → 2020',
    role: 'Web Application Developer',
    org: 'Technorio, Kathmandu',
    details: [
      'Shipped web apps for insurance management, video streaming and ticketing.',
      'Set up GitHub Actions deploys.',
      'Wrote project estimates with business development.',
    ],
    confirmed: true,
  },
];
