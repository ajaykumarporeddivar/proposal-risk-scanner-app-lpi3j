export type ApiResponse<T> = { ok: boolean; data?: T; error?: string };
export type SortDir = 'asc' | 'desc';

export interface DemoUser {
  id: string;
  name: string;
  email: string;
  role: string;
  plan: string;
  avatar: string;
  joinedAt: string;
}

export type ProposalStatus = 'Draft' | 'Submitted' | 'Approved' | 'Rejected' | 'Archived';
export type RiskSeverity = 'Low' | 'Medium' | 'High' | 'Critical';
export type RiskCategory = 'Legal' | 'Financial' | 'Operational' | 'Delivery' | 'Technical';
export type ImpactType = 'Timeline' | 'Budget' | 'Scope' | 'Quality' | 'Client Relationship';
export type ProofType = 'Case Study' | 'Testimonial' | 'Metric' | 'Award' | 'Client Logo';

export interface Proposal {
  id: string;
  proposalName: string;
  clientName: string;
  projectValue: number;
  dueDate: string; // ISO Date string
  owner: string;
  status: ProposalStatus;
  risksCount: number;
  scopesCount: number;
  proofsCount: number;
  lastActivity: string; // ISO Date string
}

export interface RiskyTerm {
  id: string;
  createdAt: string; // ISO Date string
  updatedAt: string; // ISO Date string
  term: string;
  category: RiskCategory;
  severity: RiskSeverity;
  status: 'Flagged' | 'Reviewed' | 'Mitigated' | 'Accepted';
  proposalId: string;
  resolutionNotes: string;
}

export interface MissingScope {
  id: string;
  createdAt: string; // ISO Date string
  updatedAt: string; // ISO Date string
  item: string;
  impact: ImpactType;
  severity: RiskSeverity;
  status: 'Identified' | 'Clarified' | 'Added' | 'Waived';
  proposalId: string;
  details: string;
}

export interface WeakProof {
  id: string;
  createdAt: string; // ISO Date string
  updatedAt: string; // ISO Date string
  proofItem: string;
  type: ProofType;
  strength: RiskSeverity; // Reusing severity scale for strength: Low = Weak, Critical = Strong
  status: 'Needs Review' | 'Strengthened' | 'Accepted';
  proposalId: string;
  recommendation: string;
}

export type ActivityType = 'created_proposal' | 'reviewed_risk' | 'updated_scope' | 'exported_report' | 'proposal_status_change';

export interface ActivityItem {
  id: string;
  timestamp: string; // ISO Date string
  type: ActivityType;
  description: string;
  involvedUser: string;
  proposalId?: string;
}

export interface Metric {
  id: string;
  name: string;
  value: number;
  unit: string;
  change: number; // percentage change
  trend: 'up' | 'down' | 'neutral';
}

// For dashboard records which combine different types
export type DashboardRecordType = 'proposal' | 'risky_term' | 'missing_scope' | 'weak_proof';

export interface DashboardRecord {
  id: string;
  type: DashboardRecordType;
  name: string; // Proposal name, risk term, scope item, proof item
  status: string;
  priority: 'low' | 'medium' | 'high' | 'critical';
  dueDate?: string; // For proposals or resolution dates
  owner?: string; // For proposals or responsible person
  clientName?: string; // For proposals
  proposalId?: string; // For associated items
}