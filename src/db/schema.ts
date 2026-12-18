import { relations } from 'drizzle-orm';
import {
  boolean,
  integer,
  jsonb,
  pgTable,
  serial,
  text,
  timestamp,
  uniqueIndex,
} from 'drizzle-orm/pg-core';

export const markets = pgTable('markets', {
  id: serial('id').primaryKey(),
  code: text('code').notNull().unique(),
  name: text('name').notNull(),
  defaultLanguage: text('default_language').notNull().default('en'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const industries = pgTable('industries', {
  id: serial('id').primaryKey(),
  slug: text('slug').notNull().unique(),
  name: text('name').notNull(),
  shortName: text('short_name').notNull(),
  marketId: integer('market_id')
    .references(() => markets.id)
    .notNull(),
  overview: text('overview').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const sources = pgTable('sources', {
  id: serial('id').primaryKey(),
  code: text('code').notNull().unique(),
  title: text('title').notNull(),
  publisher: text('publisher').notNull(),
  url: text('url').notNull(),
  publishedAt: text('published_at').notNull(),
  retrievedAt: text('retrieved_at').notNull(),
  geoScope: text('geo_scope').notNull(),
  relatedIndustry: text('related_industry').notNull(),
  relatedSubject: text('related_subject').notNull(),
  evidenceType: text('evidence_type').notNull(),
  licenseNote: text('license_note').notNull(),
});

export const industrySignals = pgTable('industry_signals', {
  id: serial('id').primaryKey(),
  industryId: integer('industry_id')
    .references(() => industries.id)
    .notNull(),
  sourceId: integer('source_id')
    .references(() => sources.id)
    .notNull(),
  slug: text('slug').notNull().unique(),
  headline: text('headline').notNull(),
  publishedAt: text('published_at').notNull(),
  category: text('category').notNull(),
  epistemicCategory: text('epistemic_category').notNull(),
  summary: text('summary').notNull(),
  whyItMatters: text('why_it_matters').notNull(),
  affectedSegmentsJson: jsonb('affected_segments_json').$type<string[]>().notNull(),
  occupationalImplicationsJson: jsonb('occupational_implications_json').$type<string[]>().notNull(),
  relatedRolesJson: jsonb('related_roles_json').$type<string[]>().notNull(),
  relatedSkillsJson: jsonb('related_skills_json').$type<string[]>().notNull(),
});

export const futureScenarios = pgTable('future_scenarios', {
  id: serial('id').primaryKey(),
  industryId: integer('industry_id')
    .references(() => industries.id)
    .notNull(),
  slug: text('slug').notNull().unique(),
  title: text('title').notNull(),
  epistemicCategory: text('epistemic_category').notNull(),
  horizon: text('horizon').notNull(),
  confidenceLevel: text('confidence_level').notNull(),
  uncertaintyNote: text('uncertainty_note').notNull(),
  summary: text('summary').notNull(),
  supportingEvidenceJson: jsonb('supporting_evidence_json')
    .$type<{ statement: string; sourceCode: string; publisher: string; url: string }[]>()
    .notNull(),
  relevantTrendsJson: jsonb('relevant_trends_json').$type<string[]>().notNull(),
  possibleIndustryChangesJson: jsonb('possible_industry_changes_json').$type<string[]>().notNull(),
  occupationalEffectsJson: jsonb('occupational_effects_json')
    .$type<{ roleSlug: string; roleTitle: string; effect: string; isHypothesis: boolean }[]>()
    .notNull(),
  skillImplicationsJson: jsonb('skill_implications_json')
    .$type<{ skill: string; direction: string; rationale: string }[]>()
    .notNull(),
});

export const occupations = pgTable('occupations', {
  id: serial('id').primaryKey(),
  industryId: integer('industry_id')
    .references(() => industries.id)
    .notNull(),
  slug: text('slug').notNull().unique(),
  title: text('title').notNull(),
  shortTitle: text('short_title').notNull(),
  category: text('category').notNull(),
  overview: text('overview').notNull(),
  responsibilitiesJson: jsonb('responsibilities_json').$type<string[]>().notNull(),
  dailyTasksJson: jsonb('daily_tasks_json').$type<string[]>().notNull(),
  technicalSkillsJson: jsonb('technical_skills_json')
    .$type<{ name: string; priority: string; context: string }[]>()
    .notNull(),
  softSkillsJson: jsonb('soft_skills_json').$type<string[]>().notNull(),
  toolsJson: jsonb('tools_json').$type<string[]>().notNull(),
  educationRequirements: text('education_requirements').notNull(),
  entryLevelRequirementsJson: jsonb('entry_level_requirements_json').$type<string[]>().notNull(),
  salaryInfoJson: jsonb('salary_info_json')
    .$type<{
      available: boolean;
      summary: string;
      sourceNote: string;
      sourceUrl?: string;
      publisher?: string;
    }>()
    .notNull(),
  malaysiaMarketInfoJson: jsonb('malaysia_market_info_json')
    .$type<{
      demandContext: string;
      primaryHubs: string[];
      keySectors: string[];
      sourceCode: string;
    }>()
    .notNull(),
  careerProgressionJson: jsonb('career_progression_json')
    .$type<{ stage: string; titles: string[]; focus: string }[]>()
    .notNull(),
  relatedRoleSlugsJson: jsonb('related_role_slugs_json').$type<string[]>().notNull(),
  aiEvolutionJson: jsonb('ai_evolution_json')
    .$type<{
      summary: string;
      automatingTasks: string[];
      expandingTasks: string[];
      epistemicLabel: string;
    }>()
    .notNull(),
});

export const communities = pgTable('communities', {
  id: serial('id').primaryKey(),
  industryId: integer('industry_id')
    .references(() => industries.id)
    .notNull(),
  slug: text('slug').notNull().unique(),
  name: text('name').notNull(),
  category: text('category').notNull(),
  description: text('description').notNull(),
  mainFocus: text('main_focus').notNull(),
  targetParticipantsJson: jsonb('target_participants_json').$type<string[]>().notNull(),
  geoScope: text('geo_scope').notNull(),
  officialUrl: text('official_url').notNull(),
  membershipInfo: text('membership_info').notNull(),
  relatedRolesJson: jsonb('related_roles_json').$type<string[]>().notNull(),
  relatedSkillsJson: jsonb('related_skills_json').$type<string[]>().notNull(),
});

export const intelligenceLinks = pgTable('intelligence_links', {
  id: serial('id').primaryKey(),
  signalSlug: text('signal_slug').notNull(),
  scenarioSlug: text('scenario_slug').notNull(),
  occupationSlugsJson: jsonb('occupation_slugs_json').$type<string[]>().notNull(),
  communitySlugsJson: jsonb('community_slugs_json').$type<string[]>().notNull(),
  rationale: text('rationale').notNull(),
  roadmapAction: text('roadmap_action').notNull(),
  isHypothesis: boolean('is_hypothesis').notNull().default(false),
});

export const users = pgTable('users', {
  id: serial('id').primaryKey(),
  uid: text('uid').notNull().unique(),
  email: text('email').notNull(),
  displayName: text('display_name').notNull().default(''),
  role: text('role').notNull().default('user'),
  educationLevel: text('education_level').notNull().default('Undergraduate Student (Year 3/4)'),
  selectedIndustry: text('selected_industry').notNull().default('data-analytics-ai-my'),
  selectedMarket: text('selected_market').notNull().default('MY'),
  targetOccupationSlug: text('target_occupation_slug').notNull().default('data-analyst'),
  existingSkillsJson: jsonb('existing_skills_json').$type<string[]>().notNull().default([]),
  currentExperience: text('current_experience').notNull().default('Academic projects only'),
  careerObjective: text('career_objective')
    .notNull()
    .default('Secure an entry-level data or AI role in Malaysia within 6–12 months'),
  weeklyHours: integer('weekly_hours').notNull().default(10),
  learningApproach: text('learning_approach')
    .notNull()
    .default('Hands-on projects combined with structured courses'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const roadmaps = pgTable('roadmaps', {
  id: serial('id').primaryKey(),
  userId: integer('user_id')
    .references(() => users.id, { onDelete: 'cascade' })
    .notNull(),
  occupationSlug: text('occupation_slug').notNull(),
  occupationTitle: text('occupation_title').notNull(),
  payloadJson: jsonb('payload_json').$type<Record<string, unknown>>().notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const roadmapProgress = pgTable(
  'roadmap_progress',
  {
    id: serial('id').primaryKey(),
    roadmapId: integer('roadmap_id')
      .references(() => roadmaps.id, { onDelete: 'cascade' })
      .notNull(),
    milestoneId: text('milestone_id').notNull(),
    status: text('status').notNull().default('not_started'),
    updatedAt: timestamp('updated_at').defaultNow().notNull(),
  },
  (table) => ({
    roadmapMilestoneIdx: uniqueIndex('roadmap_milestone_unique_idx').on(
      table.roadmapId,
      table.milestoneId,
    ),
  }),
);

export const assistantMessages = pgTable('assistant_messages', {
  id: serial('id').primaryKey(),
  userId: integer('user_id')
    .references(() => users.id, { onDelete: 'cascade' })
    .notNull(),
  role: text('role').notNull(),
  content: text('content').notNull(),
  citationsJson: jsonb('citations_json')
    .$type<{ title: string; publisher: string; url: string; evidenceType: string }[]>()
    .notNull()
    .default([]),
  epistemicNote: text('epistemic_note'),
  moduleContext: text('module_context').notNull().default('overview'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const usersRelations = relations(users, ({ many }) => ({
  roadmaps: many(roadmaps),
  assistantMessages: many(assistantMessages),
}));

export const roadmapsRelations = relations(roadmaps, ({ one, many }) => ({
  user: one(users, {
    fields: [roadmaps.userId],
    references: [users.id],
  }),
  progressItems: many(roadmapProgress),
}));

export const roadmapProgressRelations = relations(roadmapProgress, ({ one }) => ({
  roadmap: one(roadmaps, {
    fields: [roadmapProgress.roadmapId],
    references: [roadmaps.id],
  }),
}));

export const industrySignalsRelations = relations(industrySignals, ({ one }) => ({
  industry: one(industries, {
    fields: [industrySignals.industryId],
    references: [industries.id],
  }),
  source: one(sources, {
    fields: [industrySignals.sourceId],
    references: [sources.id],
  }),
}));
