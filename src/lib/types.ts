// All collections live under /users/{uid}

// /users/{uid}
export interface UserProfile {
  uid: string;
  displayName: string | null;
  email: string | null;
  photoURL: string | null;
  tz: string; // e.g. 'Europe/London'
  currency: 'GBP' | 'USD' | 'EUR'; // Default GBP
  pqe: boolean; // prompt personalization enabled
  nlRecall: boolean;
  reviewTimes: {
    daily: string; // "HH:mm"
    weekly: string; // "day-HH:mm" e.g. "1-09:00" for Monday 9am
    monthly: string; // "day-HH:mm" e.g. "1-09:00" for 1st of month 9am
  };
  notifications: {
    push: boolean;
    email: boolean;
  };
  createdAt: number; // timestamp
  updatedAt: number; // timestamp
}

// /users/{uid}/lifeAreas/{lifeAreaId}
export interface LifeArea {
  id: string;
  title: string;
  description?: string;
  vision?: string;
  principles?: string[];
  parentAreaId?: string | null;
  status: 'active' | 'archived' | 'hidden';
  journalCadence: 'off' | 'daily' | 'weekly' | 'monthly' | 'custom';
  customCadenceRule?: string | null; // RRULE
  isFocus: boolean;
  isActive: boolean; // driven by Mode
  kpis?: Array<{
    id: string;
    name: string;
    unit: string;
    targetValue: number;
    currentValue: number;
    lastUpdated: number; // timestamp
  }>;
  timeSpent7d?: number;
  entriesCount30d?: number;
  createdAt: number;
  updatedAt: number;
  archivedAt?: number;
}

// /users/{uid}/goals/{goalId}
export interface Goal {
  id: string;
  title: string;
  description?: string;
  type: 'project' | 'microProject' | 'goal' | 'microGoal';
  status: 'planned' | 'active' | 'paused' | 'completed' | 'archived' | 'dropped';
  lifeAreaId?: string | null;
  parentGoalId?: string | null;
  priority?: number | null; // 0-100
  startAt?: number; // timestamp
  targetAt?: number; // timestamp
  progress: number; // 0-100
  progressMethod: 'auto' | 'manual';
  isObjective: boolean;
  objectiveCadence?: 'daily' | 'weekly' | 'monthly' | 'sixMonthly' | null;
  tags?: string[];
  createdAt: number;
  updatedAt: number;
  completedAt?: number;
  lastTouchedAt: number;
  isArchived: boolean;
}

// /users/{uid}/tasks/{taskId}
export interface Task {
  id: string;
  title: string;
  description?: string;
  status: 'backlog' | 'scheduled' | 'today' | 'inProgress' | 'blocked' | 'done' | 'archived' | 'irrelevant';
  importance: number; // 0-100
  urgency: number; // 0-100
  quadrant?: 'important_urgent' | 'important_not_urgent' | 'not_important_urgent' | 'not_important_not_urgent'; // derived
  progress: number; // 0-100
  scheduledFor?: number | null; // timestamp
  dueAt?: number | null; // timestamp
  startAt?: number | null; // timestamp
  estimateMins?: number | null;
  goalId?: string | null;
  lifeAreaId?: string | null;
  subtasks?: Array<{
    id: string;
    title: string;
    weight: number;
    percent: number; // 0-100
  }>;
  objectiveCandidate: boolean;
  blockedReason?: string | null;
  priorityScore?: number; // derived
  lastProgressSource: 'manual' | 'subtask' | 'review';
  lastProgressAt: number;
  lastTouchedAt: number;
  createdAt: number;
  updatedAt: number;
  completedAt?: number;
  isArchived: boolean;
}

// /users/{uid}/objectives/{objectiveId}
export interface Objective {
  id: string;
  title: string;
  cadence: 'daily' | 'weekly' | 'monthly' | 'sixMonthly';
  lifeAreaId?: string | null;
  goalId?: string | null;
  status: 'active' | 'paused' | 'retired';
  notes?: string;
  createdAt: number;
  updatedAt: number;
}

// /users/{uid}/objectiveChecks/{checkId}
export interface ObjectiveCheck {
  id: string;
  objectiveId: string;
  date: string; // ISO date string YYYY-MM-DD
  status: 'completed' | 'skipped' | 'na';
  note?: string;
  createdAt: number;
}

// /users/{uid}/reviews/{reviewId}
export interface Review {
  id: string;
  type: 'daily' | 'weekly' | 'monthly' | 'sixMonthly';
  date: string; // ISO date string YYYY-MM-DD
  startedAt: number; // timestamp
  submittedAt?: number; // timestamp
  status: 'open' | 'submitted' | 'missed';
  promptCountServed: number;
  summary?: string;
  createdAt: number;
  updatedAt: number;
}

// /users/{uid}/journalEntries/{entryId}
export interface JournalEntry {
  id: string;
  scope: 'general' | 'lifeArea';
  lifeAreaId?: string | null;
  content: string;
  taskIds?: string[];
  goalIds?: string[];
  mood?: 1 | 2 | 3 | 4 | 5;
  reviewId: string;
  createdAt: number;
}

// /users/{uid}/promptsServed/{promptId}
export interface PromptServed {
  id: string;
  reviewId: string;
  type: 'general' | 'lifeArea' | 'meta';
  text: string;
  inputsDigest: string; // hash
  model: string;
  createdAt: number;
}

// /users/{uid}/reports/{reportId}
export interface Report {
  id: string;
  reviewType: 'daily' | 'weekly' | 'monthly' | 'sixMonthly';
  date: string; // ISO date YYYY-MM-DD
  storagePath: string;
  createdAt: number;
}

// /users/{uid}/modes/{modeId}
export interface Mode {
  id: string;
  title: string;
  description?: string;
  status: 'planned' | 'active' | 'archived' | 'completed';
  durationType: 'weekly' | 'monthly' | 'custom';
  startAt: number; // timestamp
  endAt: number; // timestamp
  lifeAreaIds: string[];
  mindsetIds: string[];
  attitudeIds: string[];
  tone: 'coaching' | 'reflective' | 'disciplined' | 'creative' | 'balanced';
  colorCode: string; // hex
  createdAt: number;
  updatedAt: number;
  completedAt?: number;
}

// /users/{uid}/mindsets/{mindsetId}
export interface Mindset {
  id: string;
  title: string;
  description?: string;
  category?: string;
  isPositive: boolean;
  tags?: string[];
  usageCount: number;
  createdAt: number;
  updatedAt: number;
}

// /users/{uid}/attitudes/{attitudeId}
export interface Attitude {
  id:string;
  title: string;
  description?: string;
  category?: string;
  isPositive: boolean;
  tags?: string[];
  usageCount: number;
  createdAt: number;
  updatedAt: number;
}

// /users/{uid}/activities/{activityId}
export interface Activity {
  id: string;
  title: string;
  description?: string;
  startAt: number; // timestamp
  endAt: number; // timestamp
  durationMins: number; // derived
  lifeAreaId?: string;
  goalId?: string;
  taskId?: string;
  modeId?: string;
  activityTypeId?: string;
  energyLevel?: 1 | 2 | 3 | 4 | 5;
  motivationLevel?: 1 | 2 | 3 | 4 | 5 | null;
  tags?: string[];
  source: 'manual' | 'recall' | 'import';
  createdAt: number;
  updatedAt: number;
}

// /users/{uid}/activityTypes/{typeId}
export interface ActivityType {
  id: string;
  title: string;
  description?: string;
  lifeAreaId?: string;
  goalId?: string;
  defaultDurationMins?: number;
  tags?: string[];
  linkedAttitudes?: string[];
  linkedMindsets?: string[];
  usageCount: number;
  createdAt: number;
  updatedAt: number;
}

// /users/{uid}/timeSlices/{sliceId}
export interface TimeSlice {
  id: string;
  date: string; // YYYY-MM-DD
  minutes: number;
  lifeAreaId?: string;
  goalId?: string;
  taskId?: string;
  activityTypeId?: string;
  modeId?: string;
}

// /users/{uid}/transactions/{txId}
export interface Transaction {
  id: string;
  title: string;
  amount: number;
  type: 'expense' | 'income';
  timestamp: number;
  lifeAreaId?: string;
  goalId?: string;
  taskId?: string;
  tags?: string[];
  notes?: string;
  source: 'manual' | 'import';
  createdAt: number;
  updatedAt: number;
}

// /users/{uid}/budgets/{budgetId}
export interface Budget {
  id: string;
  period: 'weekly' | 'monthly';
  startDate: number; // timestamp
  lifeAreaId?: string;
  goalId?: string;
  amountLimit: number;
  rollover: boolean;
  notes?: string;
  createdAt: number;
  updatedAt: number;
}

// /users/{uid}/budgetLedgers/{ledgerId}
export interface BudgetLedger {
  id: string;
  periodKey: string; // e.g., '2024-W23' or '2024-06'
  scope: 'lifeArea' | 'goal';
  scopeId: string;
  limit: number;
  spent: number;
  variance: number;
  rolloverCredit: number;
}

// /users/{uid}/energyDaily/{dateId}
export interface EnergyDaily {
  id: string; // YYYY-MM-DD
  date: string; // YYYY-MM-DD
  energy: 1 | 2 | 3 | 4 | 5;
  motivation?: 1 | 2 | 3 | 4 | 5 | null;
  notes?: string;
  from: 'dailyReview';
  createdAt: number;
}
