/** The icon tiles and level bars of the skills panel. Levels: 3 daily use · 2 working · 1 building. */
export const skillHighlights = {
  tiles: [
    { icon: 'siReact', name: 'React' },
    { icon: 'siNodedotjs', name: 'Node.js' },
    { icon: 'siMysql', name: 'MySQL' },
    { icon: 'siJavascript', name: 'JavaScript' },
    { lucide: 'monitor', name: 'Windows' },
    { lucide: 'network', name: 'Networking basics' },
    { lucide: 'headset', name: 'Tech support' },
    { icon: 'siGit', name: 'Git & GitHub' },
  ],
  bars: [
    { label: 'Technical troubleshooting', level: 3, text: 'Daily use' },
    { label: 'Application & user support', level: 3, text: 'Daily use' },
    { label: 'Windows, systems & basic networking', level: 2, text: 'Working knowledge' },
    { label: 'Web development', level: 1, text: 'Building through projects' },
  ],
}

/**
 * Skills, grouped by how they are used. This is the single place skills are listed on the site
 * (the separate tech-stack grid was removed because it repeated these items).
 * Levels (see ui.skillLevels): 'daily' | 'working' | 'building'. Omit `level` to show no pill.
 */
export const skillGroups = [
  {
    id: 'it',
    icon: 'monitor',
    title: 'IT & Application Support',
    blurb: 'What I do every day for customers, partners and staff.',
    items: [
      { name: 'Application Support', level: 'daily' },
      { name: 'Hardware & Software Troubleshooting', level: 'daily' },
      { name: 'User Account Activation & Access', level: 'daily' },
      { name: 'Case Escalation & Documentation', level: 'daily' },
      { name: 'Windows Installation & Configuration', level: 'working' },
      { name: 'Software Installation & Configuration', level: 'working' },
      { name: 'Networking Fundamentals', level: 'working' },
    ],
  },
  {
    id: 'data',
    icon: 'database',
    title: 'Data',
    blurb: 'Accuracy first: entering, verifying and reviewing account and operational data.',
    items: [
      { name: 'Data Entry & Verification', level: 'daily' },
      { name: 'Account / System Data Review', level: 'daily' },
      { name: 'SQL', level: 'working' },
      { name: 'MySQL', level: 'building' },
    ],
  },
  {
    id: 'web',
    icon: 'code',
    title: 'Web Development',
    blurb: 'The stack behind my personal full-stack projects.',
    items: [
      { name: 'HTML & CSS' },
      { name: 'JavaScript' },
      { name: 'React' },
      { name: 'Node.js & Express' },
      { name: 'Tailwind CSS' },
      { name: 'Bootstrap' },
    ],
  },
  {
    id: 'tools',
    icon: 'wrench',
    title: 'Tools',
    blurb: 'Everyday tools for support work and for writing code.',
    items: [
      { name: 'Microsoft Office & Excel' },
      { name: 'VS Code' },
      { name: 'Git & GitHub' },
      { name: 'PowerShell' },
      { name: 'npm & Vite' },
    ],
  },
]
