export type EvidenceType =
  | 'Official Statistic'
  | 'Government Policy'
  | 'Company Announcement'
  | 'Research Finding'
  | 'Job-Market Observation'
  | 'Analytical Hypothesis';

export type EpistemicCategory =
  | 'Verified Fact'
  | 'Evidence-Based Analysis'
  | 'Analytical Hypothesis'
  | 'Hypothetical Future Scenario';

export type ModuleKey =
  | 'overview'
  | 'industry'
  | 'future'
  | 'careers'
  | 'communities'
  | 'roadmap'
  | 'profile';

export interface SourceRecord {
  id: number;
  code: string;
  title: string;
  publisher: string;
  url: string;
  publishedAt: string;
  retrievedAt: string;
  geoScope: string;
  relatedIndustry: string;
  relatedSubject: string;
  evidenceType: EvidenceType;
  licenseNote: string;
}

export interface IndustrySignalItem {
  id: number;
  slug: string;
  headline: string;
  publishedAt: string;
  category: 'Infrastructure' | 'Regulation & Policy' | 'Enterprise Adoption' | 'Talent & Skills' | 'Research & Innovation';
  epistemicCategory: EpistemicCategory;
  summary: string;
  whyItMatters: string;
  affectedSegments: string[];
  occupationalImplications: string[];
  relatedRoles: string[];
  relatedSkills: string[];
  source: SourceRecord;
}

export interface FutureScenarioItem {
  id: number;
  slug: string;
  title: string;
  epistemicCategory: EpistemicCategory;
  horizon: 'Near-Term (1–2 Years)' | 'Medium-Term (3–5 Years)' | 'Long-Term (5+ Years)';
  confidenceLevel: 'High' | 'Moderate' | 'Exploratory';
  uncertaintyNote: string;
  summary: string;
  supportingEvidence: {
    statement: string;
    sourceCode: string;
    publisher: string;
    url: string;
  }[];
  relevantTrends: string[];
  possibleIndustryChanges: string[];
  occupationalEffects: {
    roleSlug: string;
    roleTitle: string;
    effect: string;
    isHypothesis: boolean;
  }[];
  skillImplications: {
    skill: string;
    direction: 'Rising Core' | 'Evolving Workflow' | 'Specialized Premium';
    rationale: string;
  }[];
}

export interface OccupationItem {
  id: number;
  slug: string;
  title: string;
  shortTitle: string;
  category: 'Analytics & Insights' | 'Engineering & Infrastructure' | 'Modeling & AI Systems';
  overview: string;
  responsibilities: string[];
  dailyTasks: string[];
  technicalSkills: {
    name: string;
    priority: 'Core' | 'Growing' | 'Foundational';
    context: string;
  }[];
  softSkills: string[];
  tools: string[];
  educationRequirements: string;
  entryLevelRequirements: string[];
  salaryInfo: {
    available: boolean;
    summary: string;
    sourceNote: string;
    sourceUrl?: string;
    publisher?: string;
  };
  malaysiaMarketInfo: {
    demandContext: string;
    primaryHubs: string[];
    keySectors: string[];
    sourceCode: string;
  };
  careerProgression: {
    stage: string;
    titles: string[];
    focus: string;
  }[];
  relatedRoleSlugs: string[];
  aiEvolution: {
    summary: string;
    automatingTasks: string[];
    expandingTasks: string[];
    epistemicLabel: EpistemicCategory;
  };
}

export interface CommunityItem {
  id: number;
  slug: string;
  name: string;
  category:
    | 'Developer Community'
    | 'Data Science & AI Community'
    | 'Professional Association'
    | 'University & Student Club'
    | 'Learning & Skills Ecosystem';
  description: string;
  mainFocus: string;
  targetParticipants: string[];
  geoScope: 'Malaysia (National)' | 'Klang Valley / Regional MY' | 'Global (Active in MY)';
  officialUrl: string;
  membershipInfo: string;
  relatedRoles: string[];
  relatedSkills: string[];
}

export interface ConnectionTrace {
  signal: IndustrySignalItem;
  industryImpact: {
    segments: string[];
    whyItMatters: string;
    isHypothesis: boolean;
  };
  scenarios: {
    scenario: FutureScenarioItem;
    rationale: string;
    isHypothesis: boolean;
  }[];
  occupations: {
    occupation: OccupationItem;
    impactSummary: string;
    isHypothesis: boolean;
  }[];
  skills: {
    name: string;
    rationale: string;
    isHypothesis: boolean;
  }[];
  communities: CommunityItem[];
  roadmapGuidance: {
    action: string;
    rationale: string;
    targetRoles: string[];
    isHypothesis: boolean;
  }[];
}

export interface UserProfileData {
  uid: string;
  email: string;
  displayName: string;
  role: 'user' | 'admin';
  educationLevel: string;
  selectedIndustry: string;
  selectedMarket: string;
  targetOccupationSlug: string;
  existingSkills: string[];
  currentExperience: string;
  careerObjective: string;
  weeklyHours: number;
  learningApproach: string;
  updatedAt?: string;
}

export interface RoadmapMilestone {
  id: string;
  phase: string;
  weekRange: string;
  title: string;
  description: string;
  relevanceReason: string;
  skillsTargeted: string[];
  deliverable: string;
  status: 'not_started' | 'in_progress' | 'completed';
}

export interface RoadmapProject {
  title: string;
  difficulty: 'Entry' | 'Intermediate' | 'Portfolio Capstone';
  malaysiaContext: string;
  skillsApplied: string[];
  whyRelevant: string;
}

export interface PersonalRoadmapData {
  id?: number;
  occupationSlug: string;
  occupationTitle: string;
  generatedAt: string;
  assessmentDisclaimer: string;
  selfReportedSummary: {
    strengths: string[];
    skillGaps: {
      skill: string;
      priority: 'High' | 'Medium' | 'Foundational';
      whyItMatters: string;
    }[];
  };
  learningPriorities: {
    order: number;
    focus: string;
    rationale: string;
  }[];
  technicalSkillsToDevelop: string[];
  practicalProjects: RoadmapProject[];
  recommendedCommunitySlugs: string[];
  careerPreparationSteps: string[];
  milestones: RoadmapMilestone[];
  connectedSignalSlugs: string[];
}

export interface AssistantCitation {
  title: string;
  publisher: string;
  url: string;
  evidenceType: string;
}

export interface AssistantMessageItem {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  citations: AssistantCitation[];
  epistemicNote?: string;
  connectedModules?: ModuleKey[];
  createdAt: string;
}
