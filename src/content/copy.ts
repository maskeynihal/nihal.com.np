import type { Copy } from './schema';

/**
 * Interface copy, from docs/specs/02-copy.md section 3. Validated by `Copy` at build.
 * Fragments still marked [CONFIRM]/[ASK] in the spec are not here: they live in
 * `pending.ts` (build-time only) and the displayed sentence keeps only its confirmed part.
 * Client scripts must not import this file; use `client-copy.ts`.
 * Templates use {braces}: {year}.
 */
export const copy = {
  nav: {
    label: 'sheet index',
    rows: [
      'desk',
      'about',
      'projects',
      'open source',
      'writing',
      'cv',
      'contact',
    ],
  },
  prefs: {
    motion: 'reduce motion',
    sound: 'sound',
    on: 'on',
    off: 'off',
    system: 'set by your system',
  },
  titleBlock: {
    name: 'nihal maskey',
    kicker: 'principal engineer · kathmandu, nepal',
    line: 'Principal engineer at Leapfrog Technology. I set the technical direction for teams that build health-tech software, from first design to production.',
    email: 'contact@nihal.com.np',
    timeLabel: 'kathmandu · utc+5:45',
    seeProjects: 'see the projects →',
    reset: 'put everything back',
    skip: 'skip the 3D desk',
    oledNote: 'the oled readings are demo values',
  },
  headings: {
    about: 'about',
    projects: 'projects',
    openSource: 'open source',
    writing: 'writing',
    cv: 'cv',
    contact: 'contact',
  },
  about: {
    paragraphs: [
      "I'm a principal engineer in Kathmandu, Nepal. I joined Leapfrog Technology as an intern in 2020, have led engineering teams there since 2021, and became a principal engineer in 2026.",
      'Today I set the technical direction for a US behavioral health platform. It helps primary care providers reach mental health specialists, helps care teams coordinate, and gives patients and caregivers simple check-ins between visits, so clinicians can measure progress and step in early. I am responsible for how the platform holds up, and for the security and compliance work that comes with sensitive health data.',
      'I lead across the US, Australia and Nepal. Most of my week goes to decisions that last: how the platform grows, what we standardise across teams, and which risks we retire before they cost anyone. I grow engineers into leads, review designs and code, plan the roadmap with product and client leadership, and keep decisions written down where everyone can find them.',
    ],
    facts: [
      { label: 'location', value: 'Kathmandu, Nepal' },
      { label: 'role', value: 'Principal Engineer, Leapfrog Technology' },
      {
        label: 'focus',
        value: 'Health tech, platform architecture, engineering leadership',
      },
      {
        label: 'open to',
        value: 'consulting, mentorship, speaking',
      },
    ],
  },
  work: {
    intro:
      'Side projects. Each one solves a problem I hit at work or at home, and each one shipped.',
    play: 'play',
    leave: 'esc to leave',
    openNewTab: 'open the game in a new tab',
    more: 'more',
    stack: 'stack',
    scrollLeft: 'scroll left',
    scrollRight: 'scroll right',
  },
  openSource: {
    columns: ['repo', 'what', 'merged'],
    since: 'since',
    ownHeading: 'my projects',
    contribHeading: 'contributions',
  },
  writing: {
    intro:
      'Practical notes on servers, Laravel and hardware, written after solving the problem.',
    all: 'all posts on hashnode',
    allHref: 'https://nihalmaskey.hashnode.dev',
  },
  cv: {
    cards: [
      {
        label: 'education',
        title: 'BE computer engineering',
        text: 'Kantipur Engineering College, Tribhuvan University, 2021.',
      },
      {
        label: 'skills',
        title: 'What I work on',
        text: 'Technical strategy, full-stack web products, cloud architecture, security and compliance for sensitive data, and growing engineers into leads.',
      },
    ],
  },
  contact: {
    lead: 'Email is fastest. I reply within two working days.',
    copied: 'copied',
    overlap: 'Kathmandu is UTC+5:45 with no daylight saving.',
    socials: [
      { label: 'github', href: 'https://github.com/maskeynihal' },
      { label: 'linkedin', href: 'https://www.linkedin.com/in/maskeynihal' },
      { label: 'x', href: 'https://x.com/nihalmaskey' },
      { label: 'instagram', href: 'https://www.instagram.com/maskeynihal' },
      { label: 'hashnode', href: 'https://nihalmaskey.hashnode.dev' },
    ],
    form: {
      name: 'your name',
      email: 'your email',
      subject: "what's this about",
      message: 'message',
      send: 'send message',
    },
    success:
      "Message sent. I'll reply from contact@nihal.com.np within two working days.",
    errors: {
      email: "That email doesn't look right.",
      message: 'Add a sentence or two.',
      network: "Didn't send. Email me directly: contact@nihal.com.np",
    },
  },
  footer: {
    copyright: '© {year} Nihal Maskey.',
    source: 'Source on GitHub.',
    sourceHref: 'https://github.com/maskeynihal/nihal.com.np',
  },
  meta: {
    title: 'Nihal Maskey · Principal Engineer in Kathmandu, Nepal',
    description:
      'Nihal Maskey is a principal engineer in Kathmandu, Nepal. He sets the technical direction for health-tech engineering at Leapfrog Technology.',
    keywords:
      'Nihal Maskey, principal engineer Nepal, principal engineer Kathmandu, principal engineer at Leapfrog Technology, software engineer in Nepal, software engineer Kathmandu, lead engineer Nepal, team lead Nepal, team lead Kathmandu, lead engineer at Leapfrog Technology, healthcare software engineer, health tech engineer Nepal, behavioral health software engineer, full stack developer Nepal, React developer Nepal, Node.js developer Kathmandu, TypeScript engineer, AWS engineer Nepal, Laravel developer Nepal, engineering manager Nepal',
    ogAlt: 'Nihal Maskey, principal engineer, Kathmandu, Nepal',
  },
  notFound: {
    title: 'nothing here · nihal maskey',
    description: 'That page moved or never existed.',
    heading: 'nothing here',
    sheet: 'sheet not found',
    body: 'That page moved or never existed.',
    back: 'back to the desk',
  },
  sent: {
    title: 'sent · nihal maskey',
    description:
      "Message sent. I'll reply from contact@nihal.com.np within two working days.",
    heading: 'sent',
    body: "I'll reply from contact@nihal.com.np within two working days.",
    back: 'back to the desk',
  },
  desk: {
    hint: 'tap anything on the desk',
    dismiss: 'got it',
  },
  status: {
    loading: 'loading 3D',
    off: '3D is off on this device. Everything still works.',
    lost: "3D paused. Reload if it doesn't come back.",
  },
  consoleLine:
    'hi. source: github.com/maskeynihal/nihal.com.np. press R with the desk focused to reset it.',
} satisfies Copy;
