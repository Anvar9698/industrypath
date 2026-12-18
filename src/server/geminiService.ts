import { GoogleGenAI } from '@google/genai';
import type {
  AssistantCitation,
  CommunityItem,
  FutureScenarioItem,
  IndustrySignalItem,
  ModuleKey,
  OccupationItem,
  PersonalRoadmapData,
  SourceRecord,
  UserProfileData,
} from '../types/intelligence.ts';

function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env['GEMINI_API_KEY'];
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY is not configured on the server. Please check Settings > Secrets.');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
}

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length > 2);
}

function scoreOverlap(queryTokens: string[], haystack: string): number {
  if (queryTokens.length === 0) return 0;
  const lower = haystack.toLowerCase();
  let score = 0;
  for (const token of queryTokens) {
    if (lower.includes(token)) score += 1;
  }
  return score;
}

export interface GroundedCorpus {
  sources: SourceRecord[];
  signals: IndustrySignalItem[];
  scenarios: FutureScenarioItem[];
  occupations: OccupationItem[];
  communities: CommunityItem[];
}

export interface AssistantQueryInput {
  question: string;
  activeModule: ModuleKey;
  targetOccupationSlug?: string;
  userProfile?: UserProfileData | null;
  activeRoadmap?: PersonalRoadmapData | null;
  corpus: GroundedCorpus;
}

export async function answerGroundedQuestion(input: AssistantQueryInput): Promise<{
  content: string;
  citations: AssistantCitation[];
  epistemicNote: string;
  connectedModules: ModuleKey[];
}> {
  const ai = getGeminiClient();
  const tokens = tokenize(input.question);

  // Hybrid deterministic retrieval over verified PostgreSQL corpus
  const rankedSignals = [...input.corpus.signals]
    .map((s) => ({
      item: s,
      score: scoreOverlap(
        tokens,
        `${s.headline} ${s.summary} ${s.whyItMatters} ${s.relatedSkills.join(' ')} ${s.relatedRoles.join(' ')} ${s.source.publisher}`,
      ),
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 4)
    .map((x) => x.item);

  const rankedScenarios = [...input.corpus.scenarios]
    .map((sc) => ({
      item: sc,
      score: scoreOverlap(
        tokens,
        `${sc.title} ${sc.summary} ${sc.relevantTrends.join(' ')} ${sc.skillImplications.map((k) => k.skill).join(' ')}`,
      ),
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map((x) => x.item);

  const rankedOccupations = [...input.corpus.occupations]
    .map((occ) => ({
      item: occ,
      score:
        scoreOverlap(
          tokens,
          `${occ.title} ${occ.overview} ${occ.technicalSkills.map((t) => t.name).join(' ')} ${occ.tools.join(' ')} ${occ.aiEvolution.summary}`,
        ) + (occ.slug === input.targetOccupationSlug ? 2 : 0),
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map((x) => x.item);

  const rankedCommunities = [...input.corpus.communities]
    .map((c) => ({
      item: c,
      score:
        scoreOverlap(
          tokens,
          `${c.name} ${c.category} ${c.description} ${c.mainFocus} ${c.relatedRoles.join(' ')} ${c.relatedSkills.join(' ')}`,
        ) + (input.targetOccupationSlug && c.relatedRoles.includes(input.targetOccupationSlug) ? 1 : 0),
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 4)
    .map((x) => x.item);

  const sourceMap = new Map(input.corpus.sources.map((s) => [s.code, s]));

  const contextBlock = JSON.stringify(
    {
      market: 'Malaysia',
      industry: 'Data Science, Data Analytics & Artificial Intelligence',
      userContext: {
        activeModule: input.activeModule,
        targetOccupationSlug: input.targetOccupationSlug || input.userProfile?.targetOccupationSlug || 'data-analyst',
        educationLevel: input.userProfile?.educationLevel || 'Not specified',
        existingSkills: input.userProfile?.existingSkills || [],
        weeklyHours: input.userProfile?.weeklyHours || null,
        roadmapSummary: input.activeRoadmap
          ? {
              target: input.activeRoadmap.occupationTitle,
              topGaps: input.activeRoadmap.selfReportedSummary.skillGaps.map((g) => g.skill),
            }
          : null,
      },
      retrievedSignals: rankedSignals.map((s) => ({
        headline: s.headline,
        publishedAt: s.publishedAt,
        epistemicCategory: s.epistemicCategory,
        summary: s.summary,
        whyItMatters: s.whyItMatters,
        occupationalImplications: s.occupationalImplications,
        relatedSkills: s.relatedSkills,
        sourceCode: s.source.code,
        publisher: s.source.publisher,
      })),
      retrievedScenarios: rankedScenarios.map((sc) => ({
        title: sc.title,
        epistemicCategory: sc.epistemicCategory,
        horizon: sc.horizon,
        confidenceLevel: sc.confidenceLevel,
        uncertaintyNote: sc.uncertaintyNote,
        summary: sc.summary,
        supportingSourceCodes: sc.supportingEvidence.map((e) => e.sourceCode),
      })),
      retrievedOccupations: rankedOccupations.map((occ) => ({
        slug: occ.slug,
        title: occ.title,
        overview: occ.overview,
        coreSkills: occ.technicalSkills.map((t) => `${t.name} (${t.priority})`),
        entryLevelRequirements: occ.entryLevelRequirements,
        salaryInfo: occ.salaryInfo,
        malaysiaContext: occ.malaysiaMarketInfo.demandContext,
        aiEvolution: occ.aiEvolution,
      })),
      retrievedCommunities: rankedCommunities.map((c) => ({
        name: c.name,
        category: c.category,
        geoScope: c.geoScope,
        officialUrl: c.officialUrl,
        mainFocus: c.mainFocus,
      })),
      availableSources: input.corpus.sources.map((s) => ({
        code: s.code,
        title: s.title,
        publisher: s.publisher,
        evidenceType: s.evidenceType,
        publishedAt: s.publishedAt,
      })),
    },
    null,
    2,
  );

  const systemInstruction = `You are the IndustryPath Intelligence Assistant for Malaysia's Data Science, Data Analytics, and Artificial Intelligence sector.

STRICT EPISTEMIC RULES:
1. Ground factual statements strictly in the provided retrieved context and availableSources.
2. NEVER fabricate statistics, MYR salary numbers, hiring percentages, company announcements, or URLs. If reliable Malaysia salary or numerical data is unavailable in the context, state transparently that verified standardized figures are unavailable and direct the user to the cited official publisher (e.g., PIKOM, TalentCorp MyCOL, MYFutureJobs, DOSM).
3. Explicitly separate Verified Facts from Evidence-Based Analysis and Hypothetical Future Scenarios (and mention uncertainty where relevant).
4. Connect your answer across IndustryPath's five modules (Industry Intelligence, Future Intelligence, Careers & Skills, Communities, Personal Roadmap) where helpful.
5. Keep your response concise, practical, structured in clean readable paragraphs or short bullet points, tailored to Malaysian students, fresh graduates, and young professionals.
6. Only include source codes in citedSourceCodes that exist verbatim in availableSources.`;

  const interaction = await ai.interactions.create({
    model: 'gemini-4-hydrogen',
    system_instruction: systemInstruction,
    input: `VERIFIED PLATFORM CONTEXT:\n${contextBlock}\n\nUSER QUESTION:\n${input.question}`,
    generation_config: { thinking_level: 'low' },
    store: false,
    response_format: {
      type: 'text',
      mime_type: 'application/json',
      schema: {
        type: 'object',
        properties: {
          answer: {
            type: 'string',
            description: 'Clear, grounded answer distinguishing verified facts from analysis/scenarios.',
          },
          epistemicNote: {
            type: 'string',
            description: '1-sentence summary of evidence vs. analytical uncertainty in this answer.',
          },
          citedSourceCodes: {
            type: 'array',
            items: { type: 'string' },
            description: 'List of exact source codes from availableSources supporting this answer.',
          },
          connectedModules: {
            type: 'array',
            items: { type: 'string' },
            description: 'Relevant module keys from: overview, industry, future, careers, communities, roadmap.',
          },
        },
        required: ['answer', 'epistemicNote', 'citedSourceCodes', 'connectedModules'],
      },
    },
  });

  const rawText = interaction.output_text?.trim();
  if (!rawText) {
    throw new Error('The AI assistant returned an empty response. Please try asking again.');
  }

  const parsed = JSON.parse(rawText) as {
    answer: string;
    epistemicNote: string;
    citedSourceCodes: string[];
    connectedModules: string[];
  };

  const validModuleSet = new Set<ModuleKey>([
    'overview',
    'industry',
    'future',
    'careers',
    'communities',
    'roadmap',
    'profile',
  ]);

  const citations: AssistantCitation[] = [];
  const seenCodes = new Set<string>();
  for (const code of parsed.citedSourceCodes ?? []) {
    const src = sourceMap.get(code);
    if (src && !seenCodes.has(code)) {
      seenCodes.add(code);
      citations.push({
        title: src.title,
        publisher: src.publisher,
        url: src.url,
        evidenceType: src.evidenceType,
      });
    }
  }

  const connectedModules = (parsed.connectedModules ?? [])
    .filter((m): m is ModuleKey => validModuleSet.has(m as ModuleKey))
    .slice(0, 4);

  return {
    content: parsed.answer,
    citations,
    epistemicNote:
      parsed.epistemicNote ||
      'Grounded in curated IndustryPath Malaysia Data & AI sources; future outlook elements reflect analytical hypotheses.',
    connectedModules: connectedModules.length > 0 ? connectedModules : ['industry', 'careers'],
  };
}

export interface RoadmapGenerationRequest {
  educationLevel: string;
  targetOccupationSlug: string;
  existingSkills: string[];
  currentExperience: string;
  careerObjective: string;
  weeklyHours: number;
  learningApproach: string;
  corpus: GroundedCorpus;
}

export async function generatePersonalizedRoadmap(
  req: RoadmapGenerationRequest,
): Promise<PersonalRoadmapData> {
  const ai = getGeminiClient();
  const targetOcc =
    req.corpus.occupations.find((o) => o.slug === req.targetOccupationSlug) ?? req.corpus.occupations[0];

  const relatedSignals = req.corpus.signals
    .filter((s) => s.relatedRoles.includes(targetOcc.slug))
    .slice(0, 4);

  const relatedCommunities = req.corpus.communities
    .filter((c) => c.relatedRoles.includes(targetOcc.slug))
    .slice(0, 4);

  const relatedScenarios = req.corpus.scenarios
    .filter((sc) => sc.occupationalEffects.some((ef) => ef.roleSlug === targetOcc.slug))
    .slice(0, 3);

  const normalizedExisting = new Set(req.existingSkills.map((s) => s.toLowerCase().trim()));

  const contextPayload = JSON.stringify(
    {
      market: 'Malaysia',
      industry: 'Data Science, Data Analytics & Artificial Intelligence',
      userInput: {
        educationLevel: req.educationLevel,
        currentExperience: req.currentExperience,
        careerObjective: req.careerObjective,
        weeklyHours: req.weeklyHours,
        learningApproach: req.learningApproach,
        selfReportedExistingSkills: req.existingSkills,
      },
      targetOccupation: {
        slug: targetOcc.slug,
        title: targetOcc.title,
        overview: targetOcc.overview,
        technicalSkills: targetOcc.technicalSkills,
        tools: targetOcc.tools,
        entryLevelRequirements: targetOcc.entryLevelRequirements,
        malaysiaMarketInfo: targetOcc.malaysiaMarketInfo,
        aiEvolution: targetOcc.aiEvolution,
      },
      connectedMalaysiaSignals: relatedSignals.map((s) => ({
        slug: s.slug,
        headline: s.headline,
        whyItMatters: s.whyItMatters,
        relatedSkills: s.relatedSkills,
      })),
      connectedFutureScenarios: relatedScenarios.map((sc) => ({
        title: sc.title,
        horizon: sc.horizon,
        roleEffect: sc.occupationalEffects.find((e) => e.roleSlug === targetOcc.slug)?.effect,
      })),
      verifiedCommunities: relatedCommunities.map((c) => ({
        slug: c.slug,
        name: c.name,
        mainFocus: c.mainFocus,
      })),
    },
    null,
    2,
  );

  const systemInstruction = `You are the IndustryPath Personal Roadmap Architect for Malaysia's Data Science, Data Analytics & AI industry.
Create a realistic, actionable personal career development roadmap calibrated to the user's available weekly hours (${req.weeklyHours} hrs/week), education level, self-reported skills, and target occupation in Malaysia.

STRICT RULES:
1. NEVER claim the user's existing skills are "verified" or "objectively tested" — explicitly frame them as self-reported.
2. Connect every learning priority, project suggestion, and milestone to current Malaysia industry conditions (e.g., local cloud regions, PDPA compliance, OpenDOSM datasets, AI-augmented analytical expectations).
3. Design practical, Malaysia-relevant portfolio projects (e.g., using DOSM OpenDOSM public statistics, Klang Valley retail/fintech scenarios, or bilingual BM/EN data workflows).
4. Calibrate timeline week ranges realistically to ${req.weeklyHours} hours/week (provide 5–6 sequential milestones with unique slug IDs like "ms-1", "ms-2", etc.).
5. Never invent fake employers, salaries, or guarantees of job placement.`;

  const interaction = await ai.interactions.create({
    model: 'gemini-4-hydrogen',
    system_instruction: systemInstruction,
    input: `GENERATE PERSONALIZED ROADMAP FROM THIS VERIFIED CONTEXT:\n${contextPayload}`,
    generation_config: { thinking_level: 'low' },
    store: false,
    response_format: {
      type: 'text',
      mime_type: 'application/json',
      schema: {
        type: 'object',
        properties: {
          strengths: {
            type: 'array',
            items: { type: 'string' },
            description: 'Self-reported existing strengths relevant to the target occupation.',
          },
          skillGaps: {
            type: 'array',
            items: {
              type: 'object',
              properties: {
                skill: { type: 'string' },
                priority: { type: 'string', enum: ['High', 'Medium', 'Foundational'] },
                whyItMatters: { type: 'string' },
              },
              required: ['skill', 'priority', 'whyItMatters'],
            },
          },
          learningPriorities: {
            type: 'array',
            items: {
              type: 'object',
              properties: {
                order: { type: 'integer' },
                focus: { type: 'string' },
                rationale: { type: 'string' },
              },
              required: ['order', 'focus', 'rationale'],
            },
          },
          technicalSkillsToDevelop: {
            type: 'array',
            items: { type: 'string' },
          },
          practicalProjects: {
            type: 'array',
            items: {
              type: 'object',
              properties: {
                title: { type: 'string' },
                difficulty: { type: 'string', enum: ['Entry', 'Intermediate', 'Portfolio Capstone'] },
                malaysiaContext: { type: 'string' },
                skillsApplied: { type: 'array', items: { type: 'string' } },
                whyRelevant: { type: 'string' },
              },
              required: ['title', 'difficulty', 'malaysiaContext', 'skillsApplied', 'whyRelevant'],
            },
          },
          careerPreparationSteps: {
            type: 'array',
            items: { type: 'string' },
          },
          milestones: {
            type: 'array',
            items: {
              type: 'object',
              properties: {
                id: { type: 'string' },
                phase: { type: 'string' },
                weekRange: { type: 'string' },
                title: { type: 'string' },
                description: { type: 'string' },
                relevanceReason: { type: 'string' },
                skillsTargeted: { type: 'array', items: { type: 'string' } },
                deliverable: { type: 'string' },
              },
              required: [
                'id',
                'phase',
                'weekRange',
                'title',
                'description',
                'relevanceReason',
                'skillsTargeted',
                'deliverable',
              ],
            },
          },
        },
        required: [
          'strengths',
          'skillGaps',
          'learningPriorities',
          'technicalSkillsToDevelop',
          'practicalProjects',
          'careerPreparationSteps',
          'milestones',
        ],
      },
    },
  });

  const rawText = interaction.output_text?.trim();
  if (!rawText) {
    throw new Error('Unable to generate roadmap right now. Please try again.');
  }

  const parsed = JSON.parse(rawText) as {
    strengths: string[];
    skillGaps: { skill: string; priority: 'High' | 'Medium' | 'Foundational'; whyItMatters: string }[];
    learningPriorities: { order: number; focus: string; rationale: string }[];
    technicalSkillsToDevelop: string[];
    practicalProjects: PersonalRoadmapData['practicalProjects'];
    careerPreparationSteps: string[];
    milestones: Omit<PersonalRoadmapData['milestones'][number], 'status'>[];
  };

  const fallbackStrengths =
    parsed.strengths?.length > 0
      ? parsed.strengths
      : req.existingSkills.length > 0
        ? req.existingSkills.map((s) => `${s} (self-reported)`)
        : ['Starting from foundational baseline — no prior technical skills reported yet'];

  const filteredGaps =
    parsed.skillGaps?.length > 0
      ? parsed.skillGaps
      : targetOcc.technicalSkills
          .filter((t) => !normalizedExisting.has(t.name.toLowerCase()))
          .map((t) => ({
            skill: t.name,
            priority: (t.priority === 'Core' ? 'High' : 'Medium') as 'High' | 'Medium',
            whyItMatters: t.context,
          }));

  return {
    occupationSlug: targetOcc.slug,
    occupationTitle: targetOcc.title,
    generatedAt: new Date().toISOString(),
    assessmentDisclaimer:
      'This skill profile and gap analysis is derived solely from your self-reported background and IndustryPath’s Malaysia role framework. IndustryPath has not conducted an objective technical examination of your skills.',
    selfReportedSummary: {
      strengths: fallbackStrengths,
      skillGaps: filteredGaps,
    },
    learningPriorities: parsed.learningPriorities ?? [],
    technicalSkillsToDevelop: parsed.technicalSkillsToDevelop ?? [],
    practicalProjects: parsed.practicalProjects ?? [],
    recommendedCommunitySlugs: relatedCommunities.map((c) => c.slug),
    careerPreparationSteps: parsed.careerPreparationSteps ?? [],
    milestones: (parsed.milestones ?? []).map((m, idx) => ({
      ...m,
      id: m.id || `ms-${idx + 1}`,
      status: 'not_started',
    })),
    connectedSignalSlugs: relatedSignals.map((s) => s.slug),
  };
}
