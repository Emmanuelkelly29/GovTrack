// ============================================================
// GovTrack Nigeria — Shared TypeScript Types
// ============================================================

export type UserRole =
  | "SUPER_ADMIN"
  | "GOVERNOR"
  | "GOVERNOR_PA"
  | "COMMISSIONER"
  | "COMMISSIONER_PA"
  | "CONTRACTOR"
  | "AUDITOR"
  | "LGA_OFFICER";

export type ProjectStatus =
  | "PROPOSED"
  | "PENDING_APPROVAL"
  | "APPROVED"
  | "REJECTED"
  | "NOT_STARTED"
  | "ONGOING"
  | "DELAYED"
  | "SUSPENDED"
  | "COMPLETED"
  | "ARCHIVED";

export type InspectionStatus = "PENDING" | "PASSED" | "FAILED";
export type AlertLevel = "GREEN" | "YELLOW" | "RED" | "FLASHING_RED";
export type FundingSource = "STATE_BUDGET" | "FEDERAL_GRANT" | "DONOR" | "PPP" | "LOAN";

// ─── User ────────────────────────────────────────────────────
export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  ministry?: string;
  lga?: string;
  avatarUrl?: string;
  isVerified: boolean;
  isActive: boolean;
  createdAt: Date;
}

// ─── Contractor ──────────────────────────────────────────────
export interface Contractor {
  id: string;
  companyName: string;
  cacNumber: string;
  taxClearance: string;
  bvn: string;
  nin: string;
  email: string;
  phone: string;
  address: string;
  directorName: string;
  performanceScore: number; // 0-100
  completedProjects: number;
  ongoingProjects: number;
  delayedProjects: number;
  isVerified: boolean;
  verificationStatus: "PENDING" | "APPROVED" | "REJECTED";
  createdAt: Date;
}

// ─── Project ─────────────────────────────────────────────────
export interface Project {
  id: string;
  title: string;
  description: string;
  ministry: string;
  lga: string;
  location: string;
  budget: number;
  fundingSource: FundingSource;
  startDate: Date;
  endDate: Date;
  status: ProjectStatus;
  completionPercentage: number;
  contractorId?: string;
  contractorName?: string;
  createdById: string;
  approvedById?: string;
  alertLevel: AlertLevel;
  inspectionStatus?: InspectionStatus;
  latitude?: number;
  longitude?: number;
  tags?: string[];
  createdAt: Date;
  updatedAt: Date;
}

// ─── Progress Report ─────────────────────────────────────────
export interface ProgressReport {
  id: string;
  projectId: string;
  submittedById: string;
  submittedByName: string;
  reportDate: Date;
  percentageComplete: number;
  description: string;
  imageUrls: string[];
  videoUrls: string[];
  latitude?: number;
  longitude?: number;
  aiAnalysis?: AIAnalysisResult;
  status: "PENDING_REVIEW" | "REVIEWED" | "FLAGGED";
  createdAt: Date;
}

// ─── AI Analysis ─────────────────────────────────────────────
export interface AIAnalysisResult {
  estimatedCompletion: number;
  workSpeed: "SLOW" | "NORMAL" | "FAST";
  estimatedDaysToComplete: number;
  anomaliesDetected: boolean;
  anomalyDescription?: string;
  confidenceScore: number;
}

// ─── Alert ───────────────────────────────────────────────────
export interface ProjectAlert {
  id: string;
  projectId: string;
  projectTitle: string;
  level: AlertLevel;
  message: string;
  daysOverdue?: number;
  createdAt: Date;
  isRead: boolean;
}

// ─── Flag / Quality Issue ─────────────────────────────────────
export interface QualityFlag {
  id: string;
  projectId: string;
  raisedById: string;
  raisedByName: string;
  issue: "POOR_QUALITY" | "WRONG_MATERIALS" | "DELAYED" | "UNSAFE_WORK";
  comment: string;
  contractorResponse?: string;
  isResolved: boolean;
  createdAt: Date;
}

// ─── Audit Log ───────────────────────────────────────────────
export interface AuditLog {
  id: string;
  userId: string;
  userName: string;
  userRole: UserRole;
  action: string;
  resourceType: string;
  resourceId: string;
  details: string;
  ipAddress: string;
  createdAt: Date;
}

// ─── Dashboard Stats ─────────────────────────────────────────
export interface DashboardStats {
  totalProjects: number;
  ongoingProjects: number;
  completedProjects: number;
  delayedProjects: number;
  suspendedProjects: number;
  abandonedProjects: number;
  totalBudget: number;
  utilizedBudget: number;
  redAlerts: number;
  yellowAlerts: number;
  totalContractors: number;
  avgContractorScore: number;
}

// ─── Ministry Performance ─────────────────────────────────────
export interface MinistryPerformance {
  ministry: string;
  totalProjects: number;
  completedProjects: number;
  ongoingProjects: number;
  delayedProjects: number;
  performanceScore: number;
  budgetUtilization: number;
}

// ─── LGA Performance ─────────────────────────────────────────
export interface LGAPerformance {
  lga: string;
  totalProjects: number;
  completedProjects: number;
  ongoingProjects: number;
  delayedProjects: number;
  performanceScore: number;
}

// ─── Monthly Chart Data ───────────────────────────────────────
export interface MonthlyData {
  month: string;
  completed: number;
  ongoing: number;
  delayed: number;
  proposed: number;
}

// ─── Whistleblower Report ─────────────────────────────────────
export interface WhistleblowerReport {
  id: string;
  projectId?: string;
  description: string;
  category: "ABANDONED" | "CORRUPTION" | "POOR_WORK" | "FRAUD" | "OTHER";
  evidenceUrls?: string[];
  status: "RECEIVED" | "INVESTIGATING" | "RESOLVED" | "DISMISSED";
  createdAt: Date;
}
