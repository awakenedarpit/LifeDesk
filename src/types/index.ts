export type TaskCategory = 
  | 'College'
  | 'Practical'
  | 'Assignment'
  | 'Exam'
  | 'Project'
  | 'Hackathon'
  | 'Presentation'
  | 'Personal'
  | 'Other';

export type TaskPriority = 'Low' | 'Medium' | 'High' | 'Urgent';
export type TaskStatus = 'Not Started' | 'In Progress' | 'Completed';
export type ParticipationType = 'Individual' | 'Team';

export interface Task {
  id: string;
  name: string;
  description: string;
  category: TaskCategory;
  deadline: string;
  priority: TaskPriority;
  status: TaskStatus;
  notes?: string;
  tags?: string[];
  participationType?: ParticipationType;
  teamName?: string;
  createdAt: string;
}

export type DeadlineCategory = 'Assignment' | 'Practical' | 'PPT' | 'Project' | 'Hackathon' | 'Quiz' | 'Exam' | 'Event';
export type DeadlineStatus = 'Upcoming' | 'Due Soon' | 'Overdue' | 'Completed';

export interface Deadline {
  id: string;
  title: string;
  description: string;
  category: DeadlineCategory;
  dueDate: string;
  status: DeadlineStatus;
  taskId?: string;
}

export interface CalendarEvent {
  id: string;
  title: string;
  description?: string;
  category: string;
  startDate: string;
  startTime?: string;
  endDate?: string;
  allDay?: boolean;
  type: 'task' | 'deadline' | 'hackathon' | 'event';
  referenceId?: string;
}

export type MilestoneStage = 'Registration' | 'Idea Submission' | 'PPT Submission' | 'Screening Quiz' | 'Prototype' | 'Final Submission' | 'Final Pitch';
export type MilestoneStatus = 'Pending' | 'Current' | 'Completed' | 'Missed';

export interface HackathonMilestone {
  id: string;
  hackathonId: string;
  stage: MilestoneStage;
  title: string;
  date: string;
  time?: string;
  status: MilestoneStatus;
  notes?: string;
  associatedTaskId?: string;
}

export type ProblemStatementStatus =
  | 'Not Announced'
  | 'To Be Announced Today'
  | 'Announced, To Be Selected'
  | 'Selected'
  | 'To Be Announced on Event Day';

export interface Hackathon {
  id: string;
  name: string;
  organizer: string;
  registrationDeadline: string;
  currentStage: string;
  status: 'Upcoming' | 'In Progress' | 'Submitted' | 'Won' | 'Completed';
  notes?: string;
  trackName?: string;
  deliverable?: string;
  bannerImage?: string;
  milestones: HackathonMilestone[];
  problemStatementStatus?: ProblemStatementStatus;
  problemStatement?: string;
  eventDate?: string;
  participationType?: ParticipationType;
  teamName?: string;
}

export type ExpenseCategory = 'Food' | 'Travel' | 'College' | 'Study Material' | 'Software' | 'Hackathon' | 'Shopping' | 'Entertainment' | 'Recharge' | 'Hostel / Room' | 'Other';
export type PaymentSource = 'Cash' | 'UPI' | 'Card';
export type IncomeDestination = 'UPI' | 'Cash';
export type TransactionType = 'expense' | 'income' | 'transfer';

export interface Transaction {
  id: string;
  type: TransactionType;
  amount: number;
  description: string;
  category: ExpenseCategory | 'Pocket Money' | 'Scholarship' | 'Stipend' | 'Transfer' | 'Other';
  date: string;
  time?: string;
  paymentSource?: PaymentSource;
  destination?: IncomeDestination;
  transferFrom?: 'UPI' | 'Cash';
  transferTo?: 'UPI' | 'Cash';
  notes?: string;
  status: 'Settled' | 'Pending' | 'Free Tier';
}

export interface UserProfile {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  college: string;
  course: string;
  year?: string;
  semester?: string;
  currentSemester: string;
  bio: string;
  avatarUrl: string;
}

export interface Balances { upiBalance: number; cashBalance: number; }
export type AppTheme = 'light' | 'dark' | 'system';
export type AppNavTab = 'dashboard' | 'tasks' | 'calendar' | 'hackathons' | 'money' | 'analytics' | 'profile' | 'settings' | 'learning';

export interface LearningItem {
  id: string;
  userId: string;
  topic: string;
  category: string;
  status: 'To Learn' | 'Learning' | 'Learned';
  priority: 'Low' | 'Medium' | 'High';
  source?: string;
  resourceUrl?: string;
  note?: string;
  personalNotes?: string;
  createdAt: string;
  learnedAt?: string;
  updatedAt: string;
}

export type FeedbackCategory = 'Feature Request' | 'Bug Report' | 'UI / UX' | 'General';
export type FeedbackEmailStatus = 'pending' | 'sending' | 'sent' | 'failed';

export interface FeedbackEntry {
  id: string;
  userId: string;
  category: FeedbackCategory;
  rating: number;
  subject: string;
  message: string;
  pageContext?: string;
  createdAt: string;
  emailStatus?: FeedbackEmailStatus;
  emailSentAt?: string | null;
  emailError?: string | null;
  emailAttempts?: number;
}