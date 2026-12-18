import { desc, eq } from 'drizzle-orm';
import { db } from './index.ts';
import {
  assistantMessages,
  communities,
  futureScenarios,
  industries,
  industrySignals,
  intelligenceLinks,
  markets,
  occupations,
  roadmapProgress,
  roadmaps,
  sources,
  users,
} from './schema.ts';
import {
  COMMUNITIES_SEED,
  FUTURE_SCENARIOS_SEED,
  INDUSTRY_METADATA,
  INTELLIGENCE_LINKS_SEED,
  OCCUPATIONS_SEED,
  SIGNALS_SEED,
  SOURCES_SEED,
} from '../data/malaysiaDataAiSeed.ts';
import type {
  AssistantMessageItem,
  CommunityItem,
  ConnectionTrace,
  EpistemicCategory,
  EvidenceType,
  FutureScenarioItem,
  IndustrySignalItem,
  ModuleKey,
  OccupationItem,
  PersonalRoadmapData,
  SourceRecord,
  UserProfileData,
} from '../types/intelligence.ts';

let seedPromise: Promise<void> | null = null;

export async function ensureKnowledgeBaseSeeded(): Promise<void> {
  if (!seedPromise) {
    seedPromise = runIdempotentSeed().catch((err) => {
      seedPromise = null;
      throw err;
    });
  }
  return seedPromise;
}

async function runIdempotentSeed(): Promise<void> {
  try {
    const existingMarkets = await db
      .select()
      .from(markets)
      .where(eq(markets.code, INDUSTRY_METADATA.marketCode));

    let marketId: number;
    if (existingMarkets.length === 0) {
      const inserted = await db
        .insert(markets)
        .values({
          code: INDUSTRY_METADATA.marketCode,
          name: INDUSTRY_METADATA.marketName,
          defaultLanguage: 'en',
        })
        .onConflictDoNothing()
        .returning();
      marketId = inserted[0]?.id ?? (await db.select().from(markets).where(eq(markets.code, INDUSTRY_METADATA.marketCode)))[0].id;
    } else {
      marketId = existingMarkets[0].id;
    }

    const existingIndustries = await db
      .select()
      .from(industries)
      .where(eq(industries.slug, INDUSTRY_METADATA.industrySlug));

    let industryId: number;
    if (existingIndustries.length === 0) {
      const inserted = await db
        .insert(industries)
        .values({
          slug: INDUSTRY_METADATA.industrySlug,
          name: INDUSTRY_METADATA.industryName,
          shortName: INDUSTRY_METADATA.shortName,
          marketId,
          overview: INDUSTRY_METADATA.overview,
        })
        .onConflictDoNothing()
        .returning();
      industryId =
        inserted[0]?.id ??
        (await db.select().from(industries).where(eq(industries.slug, INDUSTRY_METADATA.industrySlug)))[0].id;
    } else {
      industryId = existingIndustries[0].id;
    }

    // Seed sources
    for (const src of SOURCES_SEED) {
      await db.insert(sources).values(src).onConflictDoNothing({ target: sources.code });
    }
    const allSources = await db.select().from(sources);
    const sourceIdByCode = new Map(allSources.map((s) => [s.code, s.id]));

    // Seed signals
    for (const sig of SIGNALS_SEED) {
      const sourceId = sourceIdByCode.get(sig.sourceCode);
      if (!sourceId) continue;
      await db
        .insert(industrySignals)
        .values({
          industryId,
          sourceId,
          slug: sig.slug,
          headline: sig.headline,
          publishedAt: sig.publishedAt,
          category: sig.category,
          epistemicCategory: sig.epistemicCategory,
          summary: sig.summary,
          whyItMatters: sig.whyItMatters,
          affectedSegmentsJson: sig.affectedSegments,
          occupationalImplicationsJson: sig.occupationalImplications,
          relatedRolesJson: sig.relatedRoles,
          relatedSkillsJson: sig.relatedSkills,
        })
        .onConflictDoNothing({ target: industrySignals.slug });
    }

    // Seed future scenarios
    for (const sc of FUTURE_SCENARIOS_SEED) {
      await db
        .insert(futureScenarios)
        .values({
          industryId,
          slug: sc.slug,
          title: sc.title,
          epistemicCategory: sc.epistemicCategory,
          horizon: sc.horizon,
          confidenceLevel: sc.confidenceLevel,
          uncertaintyNote: sc.uncertaintyNote,
          summary: sc.summary,
          supportingEvidenceJson: sc.supportingEvidence,
          relevantTrendsJson: sc.relevantTrends,
          possibleIndustryChangesJson: sc.possibleIndustryChanges,
          occupationalEffectsJson: sc.occupationalEffects,
          skillImplicationsJson: sc.skillImplications,
        })
        .onConflictDoNothing({ target: futureScenarios.slug });
    }

    // Seed occupations
    for (const occ of OCCUPATIONS_SEED) {
      await db
        .insert(occupations)
        .values({
          industryId,
          slug: occ.slug,
          title: occ.title,
          shortTitle: occ.shortTitle,
          category: occ.category,
          overview: occ.overview,
          responsibilitiesJson: occ.responsibilities,
          dailyTasksJson: occ.dailyTasks,
          technicalSkillsJson: occ.technicalSkills,
          softSkillsJson: occ.softSkills,
          toolsJson: occ.tools,
          educationRequirements: occ.educationRequirements,
          entryLevelRequirementsJson: occ.entryLevelRequirements,
          salaryInfoJson: occ.salaryInfo,
          malaysiaMarketInfoJson: occ.malaysiaMarketInfo,
          careerProgressionJson: occ.careerProgression,
          relatedRoleSlugsJson: occ.relatedRoleSlugs,
          aiEvolutionJson: occ.aiEvolution,
        })
        .onConflictDoNothing({ target: occupations.slug });
    }

    // Seed communities
    for (const comm of COMMUNITIES_SEED) {
      await db
        .insert(communities)
        .values({
          industryId,
          slug: comm.slug,
          name: comm.name,
          category: comm.category,
          description: comm.description,
          mainFocus: comm.mainFocus,
          targetParticipantsJson: comm.targetParticipants,
          geoScope: comm.geoScope,
          officialUrl: comm.officialUrl,
          membershipInfo: comm.membershipInfo,
          relatedRolesJson: comm.relatedRoles,
          relatedSkillsJson: comm.relatedSkills,
        })
        .onConflictDoNothing({ target: communities.slug });
    }

    // Seed intelligence connection links if empty
    const existingLinks = await db.select().from(intelligenceLinks);
    if (existingLinks.length === 0) {
      for (const link of INTELLIGENCE_LINKS_SEED) {
        await db.insert(intelligenceLinks).values({
          signalSlug: link.signalSlug,
          scenarioSlug: link.scenarioSlug,
          occupationSlugsJson: link.occupationSlugs,
          communitySlugsJson: link.communitySlugs,
          rationale: link.rationale,
          roadmapAction: link.roadmapAction,
          isHypothesis: link.isHypothesis,
        });
      }
    }
  } catch (error) {
    console.error('Knowledge base seeding failed:', error);
    throw new Error('Failed to initialize intelligence database.', { cause: error });
  }
}

export async function listSources(): Promise<SourceRecord[]> {
  try {
    await ensureKnowledgeBaseSeeded();
    const rows = await db.select().from(sources);
    return rows.map((r) => ({
      ...r,
      evidenceType: r.evidenceType as EvidenceType,
    }));
  } catch (error) {
    console.error('Failed to list sources:', error);
    throw new Error('Unable to load verified source registry.', { cause: error });
  }
}

export async function listSignals(): Promise<IndustrySignalItem[]> {
  try {
    await ensureKnowledgeBaseSeeded();
    const rows = await db
      .select({
        signal: industrySignals,
        source: sources,
      })
      .from(industrySignals)
      .innerJoin(sources, eq(industrySignals.sourceId, sources.id))
      .orderBy(desc(industrySignals.publishedAt));

    return rows.map(({ signal, source }) => ({
      id: signal.id,
      slug: signal.slug,
      headline: signal.headline,
      publishedAt: signal.publishedAt,
      category: signal.category as IndustrySignalItem['category'],
      epistemicCategory: signal.epistemicCategory as EpistemicCategory,
      summary: signal.summary,
      whyItMatters: signal.whyItMatters,
      affectedSegments: signal.affectedSegmentsJson,
      occupationalImplications: signal.occupationalImplicationsJson,
      relatedRoles: signal.relatedRolesJson,
      relatedSkills: signal.relatedSkillsJson,
      source: {
        ...source,
        evidenceType: source.evidenceType as EvidenceType,
      },
    }));
  } catch (error) {
    console.error('Failed to list industry signals:', error);
    throw new Error('Unable to load industry signals.', { cause: error });
  }
}

export async function listScenarios(): Promise<FutureScenarioItem[]> {
  try {
    await ensureKnowledgeBaseSeeded();
    const rows = await db.select().from(futureScenarios);
    return rows.map((r) => ({
      id: r.id,
      slug: r.slug,
      title: r.title,
      epistemicCategory: r.epistemicCategory as EpistemicCategory,
      horizon: r.horizon as FutureScenarioItem['horizon'],
      confidenceLevel: r.confidenceLevel as FutureScenarioItem['confidenceLevel'],
      uncertaintyNote: r.uncertaintyNote,
      summary: r.summary,
      supportingEvidence: r.supportingEvidenceJson,
      relevantTrends: r.relevantTrendsJson,
      possibleIndustryChanges: r.possibleIndustryChangesJson,
      occupationalEffects: r.occupationalEffectsJson,
      skillImplications: r.skillImplicationsJson as FutureScenarioItem['skillImplications'],
    }));
  } catch (error) {
    console.error('Failed to list future scenarios:', error);
    throw new Error('Unable to load future scenarios.', { cause: error });
  }
}

export async function listOccupations(): Promise<OccupationItem[]> {
  try {
    await ensureKnowledgeBaseSeeded();
    const rows = await db.select().from(occupations);
    return rows.map((r) => ({
      id: r.id,
      slug: r.slug,
      title: r.title,
      shortTitle: r.shortTitle,
      category: r.category as OccupationItem['category'],
      overview: r.overview,
      responsibilities: r.responsibilitiesJson,
      dailyTasks: r.dailyTasksJson,
      technicalSkills: r.technicalSkillsJson as OccupationItem['technicalSkills'],
      softSkills: r.softSkillsJson,
      tools: r.toolsJson,
      educationRequirements: r.educationRequirements,
      entryLevelRequirements: r.entryLevelRequirementsJson,
      salaryInfo: r.salaryInfoJson,
      malaysiaMarketInfo: r.malaysiaMarketInfoJson,
      careerProgression: r.careerProgressionJson,
      relatedRoleSlugs: r.relatedRoleSlugsJson,
      aiEvolution: {
        ...r.aiEvolutionJson,
        epistemicLabel: r.aiEvolutionJson.epistemicLabel as EpistemicCategory,
      },
    }));
  } catch (error) {
    console.error('Failed to list occupations:', error);
    throw new Error('Unable to load occupations.', { cause: error });
  }
}

export async function listCommunities(): Promise<CommunityItem[]> {
  try {
    await ensureKnowledgeBaseSeeded();
    const rows = await db.select().from(communities);
    return rows.map((r) => ({
      id: r.id,
      slug: r.slug,
      name: r.name,
      category: r.category as CommunityItem['category'],
      description: r.description,
      mainFocus: r.mainFocus,
      targetParticipants: r.targetParticipantsJson,
      geoScope: r.geoScope as CommunityItem['geoScope'],
      officialUrl: r.officialUrl,
      membershipInfo: r.membershipInfo,
      relatedRoles: r.relatedRolesJson,
      relatedSkills: r.relatedSkillsJson,
    }));
  } catch (error) {
    console.error('Failed to list communities:', error);
    throw new Error('Unable to load communities.', { cause: error });
  }
}

export async function getConnectionTraceBySignalSlug(signalSlug: string): Promise<ConnectionTrace | null> {
  try {
    await ensureKnowledgeBaseSeeded();
    const [allSignals, allScenarios, allOccupations, allCommunities, allLinks] = await Promise.all([
      listSignals(),
      listScenarios(),
      listOccupations(),
      listCommunities(),
      db.select().from(intelligenceLinks).where(eq(intelligenceLinks.signalSlug, signalSlug)),
    ]);

    const signal = allSignals.find((s) => s.slug === signalSlug);
    if (!signal) return null;

    const scenarioMap = new Map(allScenarios.map((s) => [s.slug, s]));
    const occupationMap = new Map(allOccupations.map((o) => [o.slug, o]));
    const communityMap = new Map(allCommunities.map((c) => [c.slug, c]));

    const linkedScenarios: ConnectionTrace['scenarios'] = [];
    const linkedOccupationSlugs = new Set<string>(signal.relatedRoles);
    const linkedCommunitySlugs = new Set<string>();
    const roadmapGuidance: ConnectionTrace['roadmapGuidance'] = [];

    for (const link of allLinks) {
      const scenario = scenarioMap.get(link.scenarioSlug);
      if (scenario && !linkedScenarios.some((item) => item.scenario.slug === scenario.slug)) {
        linkedScenarios.push({
          scenario,
          rationale: link.rationale,
          isHypothesis: link.isHypothesis,
        });
      }
      for (const occSlug of link.occupationSlugsJson) linkedOccupationSlugs.add(occSlug);
      for (const commSlug of link.communitySlugsJson) linkedCommunitySlugs.add(commSlug);
      roadmapGuidance.push({
        action: link.roadmapAction,
        rationale: link.rationale,
        targetRoles: link.occupationSlugsJson,
        isHypothesis: link.isHypothesis,
      });
    }

    const matchedOccupations: ConnectionTrace['occupations'] = Array.from(linkedOccupationSlugs)
      .map((slug) => occupationMap.get(slug))
      .filter((o): o is OccupationItem => Boolean(o))
      .map((occupation) => {
        const scenarioEffect = linkedScenarios
          .flatMap((s) => s.scenario.occupationalEffects)
          .find((ef) => ef.roleSlug === occupation.slug);
        return {
          occupation,
          impactSummary: scenarioEffect?.effect ?? occupation.aiEvolution.summary,
          isHypothesis: scenarioEffect?.isHypothesis ?? true,
        };
      });

    const matchedSkills: ConnectionTrace['skills'] = signal.relatedSkills.map((skillName) => {
      const scenarioSkill = linkedScenarios
        .flatMap((s) => s.scenario.skillImplications)
        .find((sk) => sk.skill.toLowerCase() === skillName.toLowerCase());
      return {
        name: skillName,
        rationale:
          scenarioSkill?.rationale ??
          `Directly referenced by ${signal.source.publisher} signal implications for Malaysia's Data & AI workforce.`,
        isHypothesis: Boolean(scenarioSkill),
      };
    });

    const matchedCommunities: CommunityItem[] = Array.from(linkedCommunitySlugs)
      .map((slug) => communityMap.get(slug))
      .filter((c): c is CommunityItem => Boolean(c));

    return {
      signal,
      industryImpact: {
        segments: signal.affectedSegments,
        whyItMatters: signal.whyItMatters,
        isHypothesis: signal.epistemicCategory !== 'Verified Fact',
      },
      scenarios: linkedScenarios,
      occupations: matchedOccupations,
      skills: matchedSkills,
      communities: matchedCommunities,
      roadmapGuidance,
    };
  } catch (error) {
    console.error('Failed to build connection trace:', error);
    throw new Error('Unable to resolve cross-module connections.', { cause: error });
  }
}

export async function getOrCreateUserProfile(
  uid: string,
  email: string,
  displayName?: string,
): Promise<{ id: number; profile: UserProfileData }> {
  try {
    const cleanEmail = email || 'member@industrypath.my';
    const initialRole = cleanEmail.toLowerCase() === 'sayfullayevanvar9@gmail.com' ? 'admin' : 'user';
    const fallbackName = displayName || cleanEmail.split('@')[0] || 'IndustryPath Learner';

    const inserted = await db
      .insert(users)
      .values({
        uid,
        email: cleanEmail,
        displayName: fallbackName,
        role: initialRole,
      })
      .onConflictDoUpdate({
        target: users.uid,
        set: {
          email: cleanEmail,
          updatedAt: new Date(),
        },
      })
      .returning();

    const row = inserted[0];
    return {
      id: row.id,
      profile: mapUserRow(row),
    };
  } catch (error) {
    console.error('User profile upsert failed:', error);
    throw new Error('Unable to sync user profile.', { cause: error });
  }
}

export async function updateUserProfileByUid(
  uid: string,
  updates: Partial<{
    displayName: string;
    educationLevel: string;
    targetOccupationSlug: string;
    existingSkills: string[];
    currentExperience: string;
    careerObjective: string;
    weeklyHours: number;
    learningApproach: string;
  }>,
): Promise<UserProfileData> {
  try {
    const setPayload: Record<string, unknown> = { updatedAt: new Date() };
    if (updates.displayName !== undefined) setPayload.displayName = updates.displayName;
    if (updates.educationLevel !== undefined) setPayload.educationLevel = updates.educationLevel;
    if (updates.targetOccupationSlug !== undefined) setPayload.targetOccupationSlug = updates.targetOccupationSlug;
    if (updates.existingSkills !== undefined) setPayload.existingSkillsJson = updates.existingSkills;
    if (updates.currentExperience !== undefined) setPayload.currentExperience = updates.currentExperience;
    if (updates.careerObjective !== undefined) setPayload.careerObjective = updates.careerObjective;
    if (updates.weeklyHours !== undefined) setPayload.weeklyHours = updates.weeklyHours;
    if (updates.learningApproach !== undefined) setPayload.learningApproach = updates.learningApproach;

    const updated = await db
      .update(users)
      .set(setPayload)
      .where(eq(users.uid, uid))
      .returning();

    if (!updated[0]) {
      throw new Error('User profile not found.');
    }
    return mapUserRow(updated[0]);
  } catch (error) {
    console.error('Failed to update user profile:', error);
    throw new Error('Unable to save profile updates.', { cause: error });
  }
}

export async function saveUserRoadmap(
  userId: number,
  roadmapData: PersonalRoadmapData,
): Promise<PersonalRoadmapData> {
  try {
    const inserted = await db
      .insert(roadmaps)
      .values({
        userId,
        occupationSlug: roadmapData.occupationSlug,
        occupationTitle: roadmapData.occupationTitle,
        payloadJson: roadmapData as unknown as Record<string, unknown>,
      })
      .returning();

    const roadmapRow = inserted[0];
    for (const ms of roadmapData.milestones) {
      await db
        .insert(roadmapProgress)
        .values({
          roadmapId: roadmapRow.id,
          milestoneId: ms.id,
          status: ms.status || 'not_started',
        })
        .onConflictDoNothing();
    }

    return {
      ...roadmapData,
      id: roadmapRow.id,
    };
  } catch (error) {
    console.error('Failed to persist roadmap:', error);
    throw new Error('Unable to save personal roadmap.', { cause: error });
  }
}

export async function getLatestUserRoadmap(userId: number): Promise<PersonalRoadmapData | null> {
  try {
    const rows = await db
      .select()
      .from(roadmaps)
      .where(eq(roadmaps.userId, userId))
      .orderBy(desc(roadmaps.createdAt))
      .limit(1);

    if (rows.length === 0) return null;
    const roadmapRow = rows[0];
    const progressRows = await db
      .select()
      .from(roadmapProgress)
      .where(eq(roadmapProgress.roadmapId, roadmapRow.id));

    const statusByMilestone = new Map(progressRows.map((p) => [p.milestoneId, p.status]));
    const parsed = roadmapRow.payloadJson as unknown as PersonalRoadmapData;

    return {
      ...parsed,
      id: roadmapRow.id,
      milestones: (parsed.milestones ?? []).map((ms) => ({
        ...ms,
        status: (statusByMilestone.get(ms.id) ?? ms.status ?? 'not_started') as
          | 'not_started'
          | 'in_progress'
          | 'completed',
      })),
    };
  } catch (error) {
    console.error('Failed to fetch user roadmap:', error);
    throw new Error('Unable to load your saved roadmap.', { cause: error });
  }
}

export async function updateRoadmapMilestoneStatus(
  userId: number,
  roadmapId: number,
  milestoneId: string,
  status: 'not_started' | 'in_progress' | 'completed',
): Promise<boolean> {
  try {
    const owned = await db
      .select()
      .from(roadmaps)
      .where(eq(roadmaps.id, roadmapId))
      .limit(1);

    if (!owned[0] || owned[0].userId !== userId) {
      return false;
    }

    await db
      .insert(roadmapProgress)
      .values({
        roadmapId,
        milestoneId,
        status,
        updatedAt: new Date(),
      })
      .onConflictDoUpdate({
        target: [roadmapProgress.roadmapId, roadmapProgress.milestoneId],
        set: { status, updatedAt: new Date() },
      });

    return true;
  } catch (error) {
    console.error('Failed to update milestone status:', error);
    throw new Error('Unable to update milestone progress.', { cause: error });
  }
}

export async function saveAssistantExchange(
  userId: number,
  userPrompt: string,
  assistantReply: {
    content: string;
    citations: { title: string; publisher: string; url: string; evidenceType: string }[];
    epistemicNote?: string;
  },
  moduleContext: ModuleKey,
): Promise<void> {
  try {
    await db.insert(assistantMessages).values([
      {
        userId,
        role: 'user',
        content: userPrompt,
        citationsJson: [],
        moduleContext,
      },
      {
        userId,
        role: 'assistant',
        content: assistantReply.content,
        citationsJson: assistantReply.citations,
        epistemicNote: assistantReply.epistemicNote ?? null,
        moduleContext,
      },
    ]);
  } catch (error) {
    console.error('Failed to save assistant messages:', error);
    throw new Error('Unable to store conversation history.', { cause: error });
  }
}

export async function getAssistantHistory(userId: number): Promise<AssistantMessageItem[]> {
  try {
    const rows = await db
      .select()
      .from(assistantMessages)
      .where(eq(assistantMessages.userId, userId))
      .orderBy(desc(assistantMessages.createdAt))
      .limit(24);

    return rows.reverse().map((r) => ({
      id: String(r.id),
      role: r.role as 'user' | 'assistant',
      content: r.content,
      citations: r.citationsJson ?? [],
      epistemicNote: r.epistemicNote ?? undefined,
      createdAt: r.createdAt.toISOString(),
    }));
  } catch (error) {
    console.error('Failed to load assistant history:', error);
    throw new Error('Unable to load assistant history.', { cause: error });
  }
}

function mapUserRow(row: typeof users.$inferSelect): UserProfileData {
  return {
    uid: row.uid,
    email: row.email,
    displayName: row.displayName,
    role: row.role === 'admin' ? 'admin' : 'user',
    educationLevel: row.educationLevel,
    selectedIndustry: row.selectedIndustry,
    selectedMarket: row.selectedMarket,
    targetOccupationSlug: row.targetOccupationSlug,
    existingSkills: row.existingSkillsJson ?? [],
    currentExperience: row.currentExperience,
    careerObjective: row.careerObjective,
    weeklyHours: row.weeklyHours,
    learningApproach: row.learningApproach,
    updatedAt: row.updatedAt.toISOString(),
  };
}
