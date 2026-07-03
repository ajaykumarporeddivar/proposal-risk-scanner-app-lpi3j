export const proposals = [
  {
   : 1,
    proposalName: 'Proposal 1',
    clientName: 'Client 1',
    projectValue 10000,
 dueDate: '4-09-16',
    owner:John Doe',
  },
  {
    id: 2,
    proposalName: 'Proposal 2',
    clientName: 'Client 2',
    projectValue: 20000,
    dueDate: '2024-09-17',
    owner: 'Jane Doe',
  },
  {
    id: 3,
    proposalName: 'Proposal 3',
    clientName: 'Client 3',
    projectValue: 30000,
    dueDate: '2024-09-18',
    owner: 'John Doe',
  },
  {
    id: 4,
    proposalName: 'Proposal 4',
    clientName: 'Client 4',
    projectValue: 40000,
    dueDate: '2024-09-19',
    owner: 'Jane Doe',
  },
  {
    id: 5,
    proposalName: 'Proposal 5',
    clientName: 'Client 5',
    projectValue: 50000,
    dueDate: '2024-09-20',
    owner: 'John Doe',
  },
  {
    id: 6,
    proposalName: 'Proposal 6',
    clientName: 'Client 6',
    projectValue: 60000,
    dueDate: '2024-09-21',
    owner: 'Jane Doe',
  },
  {
    id: 7,
    proposalName: 'Proposal 7',
    clientName: 'Client 7',
    projectValue: 70000,
    dueDate: '2024-09-22',
    owner: 'John Doe',
  },
  {
    id: 8,
    proposalName: 'Proposal 8',
    clientName: 'Client 8',
    projectValue: 80000,
    dueDate: '2024-09-23',
    owner: 'Jane Doe',
  },
  {
    id: 9,
    proposalName: 'Proposal 9',
    clientName: 'Client 9',
    projectValue: 90000,
    dueDate: '2024-09-24',
    owner: 'John Doe',
  },
  {
    id: 10,
    proposalName: 'Proposal 10',
    clientName: 'Client 10',
    projectValue: 100000,
    dueDate: '2024-09-25',
    owner: 'Jane Doe',
  },
];

export const navItems = [
  {
    icon: 'LayoutDashboard',
    label: 'Dashboard',
    href: '/dashboard/overview',
  },
  {
    icon: 'FileText',
    label: 'Proposals',
    href: '/dashboard/proposals',
  },
  {
    icon: 'BarChart3',
    label: 'Reports',
    href: '/dashboard/reports',
  },
  {
    icon: 'Settings',
    label: 'Settings',
    href: '/dashboard/settings',
  },
];

export const metrics = [
  { id: 'pipeline', label: 'Pipeline Value', value: '$486K', change: '+18.4%', trend: 'up', detail: 'Expansion-ready value this quarter' },
  { id: 'cycle', label: 'Cycle Time', value: '2.1d', change: '-31%', trend: 'down', detail: 'Median time from intake to decision' },
]

export const records = [
  { id: 'rec_001', name: 'Primary workflow intake', customer: 'Current workspace', status: 'queued', owner: 'Operations', value: 82000, priority: 'high', confidence: 96, cycleTime: '1.8d', nextStep: 'Prepare owner-ready output', notes: 'Generated contract fallback preserved deploy compatibility.', createdAt: '2026-05-01' },
  { id: 'rec_002', name: 'Risk review queue', customer: 'Current workspace', status: 'in_review', owner: 'Revenue', value: 64000, priority: 'medium', confidence: 88, cycleTime: '2.4d', nextStep: 'Resolve missing evidence', notes: 'Canonical record shape supports dashboard and feature screens.', createdAt: '2026-05-03' },
  { id: 'rec_003', name: 'Client-ready package', customer: 'Current workspace', status: 'approved', owner: 'Success', value: 41000, priority: 'medium', confidence: 91, cycleTime: '2.0d', nextStep: 'Export report', notes: 'Workflow output is ready for buyer review.', createdAt: '2026-05-04' },
]

export const activity = [
  { id: 'evt_1', title: 'Workflow intake normalized', actor: 'NEXUS OS', timestamp: '2026-05-23T10:30:00Z', status: 'queued' },
  { id: 'evt_2', title: 'Deploy contract checked', actor: 'BUILD gate', timestamp: '2026-05-23T10:45:00Z', status: 'approved' },
]
