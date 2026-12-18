import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { z } from 'zod';
import { createServer as createViteServer } from 'vite';
import {
  EMERGING_TRENDS_SEED,
  FUTURE_RISKS_OPPORTUNITIES,
  INDUSTRY_CHALLENGES_OPPORTUNITIES,
  INDUSTRY_HISTORY_TIMELINE,
  INDUSTRY_LANDSCAPE_SEGMENTS,
  INDUSTRY_METADATA,
  KEY_ORGANIZATIONS_MY,
  MAJOR_TECHNOLOGIES_MY,
  REGULATORY_ECONOMIC_SHIFTS,
  SKILL_DEMAND_SHIFT_CHART_DATA,
} from './src/data/malaysiaDataAiSeed.ts';
import {
  getAssistantHistory,
  getConnectionTraceBySignalSlug,
  getLatestUserRoadmap,
  getOrCreateUserProfile,
  listCommunities,
  listOccupations,
  listScenarios,
  listSignals,
  listSources,
  saveAssistantExchange,
  saveUserRoadmap,
  updateRoadmapMilestoneStatus,
  updateUserProfileByUid,
} from './src/db/repository.ts';
import { optionalAuth, requireAuth, type AuthRequest } from './src/middleware/auth.ts';
import { answerGroundedQuestion, generatePersonalizedRoadmap } from './src/server/geminiService.ts';
import type { ModuleKey } from './src/types/intelligence.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const profileUpdateSchema = z.object({
  displayName: z.string().trim().min(1).max(80).optional(),
  educationLevel: z.string().trim().min(2).max(120).optional(),
  targetOccupationSlug: z
    .enum(['data-analyst', 'bi-analyst', 'data-scientist', 'data-engineer', 'ml-engineer', 'ai-engineer'])
    .optional(),
  existingSkills: z.array(z.string().trim().min(1).max(80)).max(30).optional(),
  currentExperience: z.string().trim().min(2).max(200).optional(),
  careerObjective: z.string().trim().min(4).max(300).optional(),
  weeklyHours: z.number().int().min(2).max(60).optional(),
  learningApproach: z.string().trim().min(2).max(160).optional(),
});

const roadmapGenerateSchema = z.object({
  educationLevel: z.string().trim().min(2).max(120),
  targetOccupationSlug: z.enum([
    'data-analyst',
    'bi-analyst',
    'data-scientist',
    'data-engineer',
    'ml-engineer',
    'ai-engineer',
  ]),
  existingSkills: z.array(z.string().trim().min(1).max(80)).max(30),
  currentExperience: z.string().trim().min(2).max(200),
  careerObjective: z.string().trim().min(4).max(300),
  weeklyHours: z.number().int().min(2).max(60),
  learningApproach: z.string().trim().min(2).max(160),
});

const milestoneStatusSchema = z.object({
  status: z.enum(['not_started', 'in_progress', 'completed']),
});

const assistantQuerySchema = z.object({
  question: z.string().trim().min(3).max(800),
  activeModule: z
    .enum(['overview', 'industry', 'future', 'careers', 'communities', 'roadmap', 'profile'])
    .default('overview'),
  targetOccupationSlug: z.string().trim().max(60).optional(),
});

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: '1mb' }));

  // Health endpoint
  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  // MODULE OVERVIEW (Aggregated connected intelligence)
  app.get('/api/intelligence/overview', async (_req, res) => {
    try {
      const [signals, scenarios, occupations, communities, sources] = await Promise.all([
        listSignals(),
        listScenarios(),
        listOccupations(),
        listCommunities(),
        listSources(),
      ]);

      res.json({
        metadata: INDUSTRY_METADATA,
        signals,
        scenarios,
        occupations,
        communities,
        sources,
        emergingTrends: EMERGING_TRENDS_SEED,
        skillShiftChart: SKILL_DEMAND_SHIFT_CHART_DATA,
      });
    } catch (error) {
      console.error('Overview API error:', error);
      res.status(500).json({ error: 'Unable to load IndustryPath overview right now.' });
    }
  });

  // MODULE 1 — INDUSTRY INTELLIGENCE
  app.get('/api/intelligence/industry', async (_req, res) => {
    try {
      const [signals, sources] = await Promise.all([listSignals(), listSources()]);
      res.json({
        metadata: INDUSTRY_METADATA,
        historyTimeline: INDUSTRY_HISTORY_TIMELINE,
        landscapeSegments: INDUSTRY_LANDSCAPE_SEGMENTS,
        keyOrganizations: KEY_ORGANIZATIONS_MY,
        majorTechnologies: MAJOR_TECHNOLOGIES_MY,
        challengesOpportunities: INDUSTRY_CHALLENGES_OPPORTUNITIES,
        signals,
        sources,
      });
    } catch (error) {
      console.error('Industry API error:', error);
      res.status(500).json({ error: 'Unable to load Industry Intelligence.' });
    }
  });

  // MODULE 2 — FUTURE INTELLIGENCE
  app.get('/api/intelligence/future', async (_req, res) => {
    try {
      const [scenarios, sources] = await Promise.all([listScenarios(), listSources()]);
      res.json({
        emergingTrends: EMERGING_TRENDS_SEED,
        regulatoryEconomicShifts: REGULATORY_ECONOMIC_SHIFTS,
        scenarios,
        risksOpportunities: FUTURE_RISKS_OPPORTUNITIES,
        sources,
      });
    } catch (error) {
      console.error('Future API error:', error);
      res.status(500).json({ error: 'Unable to load Future Intelligence.' });
    }
  });

  // MODULE 3 — CAREERS & SKILLS INTELLIGENCE
  app.get('/api/intelligence/occupations', async (_req, res) => {
    try {
      const [occupations, signals, scenarios, communities] = await Promise.all([
        listOccupations(),
        listSignals(),
        listScenarios(),
        listCommunities(),
      ]);
      res.json({
        occupations,
        signals,
        scenarios,
        communities,
        skillShiftChart: SKILL_DEMAND_SHIFT_CHART_DATA,
      });
    } catch (error) {
      console.error('Occupations API error:', error);
      res.status(500).json({ error: 'Unable to load Career & Skills profiles.' });
    }
  });

  // MODULE 4 — PROFESSIONAL COMMUNITIES & OPPORTUNITIES
  app.get('/api/intelligence/communities', async (_req, res) => {
    try {
      const communities = await listCommunities();
      res.json({ communities });
    } catch (error) {
      console.error('Communities API error:', error);
      res.status(500).json({ error: 'Unable to load communities directory.' });
    }
  });

  // INTELLIGENCE CONNECTION ENGINE TRACE
  app.get('/api/intelligence/connections/:signalSlug', async (req, res) => {
    try {
      const signalSlug = String(req.params.signalSlug || '').trim();
      if (!signalSlug || signalSlug.length > 100) {
        res.status(400).json({ error: 'Invalid signal identifier.' });
        return;
      }
      const trace = await getConnectionTraceBySignalSlug(signalSlug);
      if (!trace) {
        res.status(404).json({ error: 'Industry signal not found.' });
        return;
      }
      res.json({ trace });
    } catch (error) {
      console.error('Connection trace API error:', error);
      res.status(500).json({ error: 'Unable to resolve intelligence connection trace.' });
    }
  });

  // SOURCE REGISTRY
  app.get('/api/intelligence/sources', async (_req, res) => {
    try {
      const sources = await listSources();
      res.json({ sources });
    } catch (error) {
      console.error('Sources API error:', error);
      res.status(500).json({ error: 'Unable to load verified source registry.' });
    }
  });

  // CROSS-MODULE GLOBAL SEARCH
  app.get('/api/intelligence/search', async (req, res) => {
    try {
      const q = String(req.query.q || '').trim().toLowerCase();
      if (q.length < 2 || q.length > 120) {
        res.json({ signals: [], scenarios: [], occupations: [], communities: [], sources: [] });
        return;
      }
      const [signals, scenarios, occupations, communities, sources] = await Promise.all([
        listSignals(),
        listScenarios(),
        listOccupations(),
        listCommunities(),
        listSources(),
      ]);

      res.json({
        signals: signals
          .filter((s) =>
            `${s.headline} ${s.summary} ${s.whyItMatters} ${s.relatedSkills.join(' ')} ${s.source.publisher}`
              .toLowerCase()
              .includes(q),
          )
          .slice(0, 5),
        scenarios: scenarios
          .filter((sc) =>
            `${sc.title} ${sc.summary} ${sc.relevantTrends.join(' ')}`.toLowerCase().includes(q),
          )
          .slice(0, 4),
        occupations: occupations
          .filter((o) =>
            `${o.title} ${o.overview} ${o.tools.join(' ')} ${o.technicalSkills.map((t) => t.name).join(' ')}`
              .toLowerCase()
              .includes(q),
          )
          .slice(0, 6),
        communities: communities
          .filter((c) =>
            `${c.name} ${c.category} ${c.description} ${c.mainFocus}`.toLowerCase().includes(q),
          )
          .slice(0, 5),
        sources: sources
          .filter((s) => `${s.title} ${s.publisher} ${s.relatedSubject}`.toLowerCase().includes(q))
          .slice(0, 5),
      });
    } catch (error) {
      console.error('Search API error:', error);
      res.status(500).json({ error: 'Search temporarily unavailable.' });
    }
  });

  // USER PROFILE (Authenticated, PostgreSQL-backed)
  app.get('/api/profile', requireAuth, async (req: AuthRequest, res) => {
    try {
      const { profile } = await getOrCreateUserProfile(
        req.user!.uid,
        req.user!.email ?? '',
        req.user!.name,
      );
      res.json({ profile });
    } catch (error) {
      console.error('Get profile error:', error);
      res.status(500).json({ error: 'Unable to load user profile.' });
    }
  });

  app.put('/api/profile', requireAuth, async (req: AuthRequest, res) => {
    try {
      const parsed = profileUpdateSchema.safeParse(req.body);
      if (!parsed.success) {
        res.status(400).json({ error: 'Invalid profile fields provided.' });
        return;
      }
      await getOrCreateUserProfile(req.user!.uid, req.user!.email ?? '', req.user!.name);
      const profile = await updateUserProfileByUid(req.user!.uid, parsed.data);
      res.json({ profile });
    } catch (error) {
      console.error('Update profile error:', error);
      res.status(500).json({ error: 'Unable to update user profile.' });
    }
  });

  // MODULE 5 — PERSONAL ROADMAP (Authenticated read & progress; optional auth generate)
  app.get('/api/roadmap', requireAuth, async (req: AuthRequest, res) => {
    try {
      const { id: userId } = await getOrCreateUserProfile(
        req.user!.uid,
        req.user!.email ?? '',
        req.user!.name,
      );
      const roadmap = await getLatestUserRoadmap(userId);
      res.json({ roadmap });
    } catch (error) {
      console.error('Get roadmap error:', error);
      res.status(500).json({ error: 'Unable to load saved roadmap.' });
    }
  });

  app.post('/api/roadmap/generate', optionalAuth, async (req: AuthRequest, res) => {
    try {
      const parsed = roadmapGenerateSchema.safeParse(req.body);
      if (!parsed.success) {
        res.status(400).json({ error: 'Please complete all required roadmap profile inputs.' });
        return;
      }

      const [sources, signals, scenarios, occupations, communities] = await Promise.all([
        listSources(),
        listSignals(),
        listScenarios(),
        listOccupations(),
        listCommunities(),
      ]);

      const generated = await generatePersonalizedRoadmap({
        ...parsed.data,
        corpus: { sources, signals, scenarios, occupations, communities },
      });

      let persisted = false;
      let savedRoadmap = generated;

      if (req.user) {
        const { id: userId } = await getOrCreateUserProfile(
          req.user.uid,
          req.user.email ?? '',
          req.user.name,
        );
        await updateUserProfileByUid(req.user.uid, {
          educationLevel: parsed.data.educationLevel,
          targetOccupationSlug: parsed.data.targetOccupationSlug,
          existingSkills: parsed.data.existingSkills,
          currentExperience: parsed.data.currentExperience,
          careerObjective: parsed.data.careerObjective,
          weeklyHours: parsed.data.weeklyHours,
          learningApproach: parsed.data.learningApproach,
        });
        savedRoadmap = await saveUserRoadmap(userId, generated);
        persisted = true;
      }

      res.json({ roadmap: savedRoadmap, persisted });
    } catch (error) {
      console.error('Roadmap generation error:', error);
      const message =
        error instanceof Error ? error.message : 'Unable to generate personalized roadmap.';
      res.status(500).json({ error: message });
    }
  });

  app.patch('/api/roadmap/:roadmapId/milestones/:milestoneId', requireAuth, async (req: AuthRequest, res) => {
    try {
      const roadmapId = Number(req.params.roadmapId);
      const milestoneId = String(req.params.milestoneId || '').trim();
      if (!Number.isInteger(roadmapId) || roadmapId <= 0 || !milestoneId || milestoneId.length > 64) {
        res.status(400).json({ error: 'Invalid roadmap or milestone identifier.' });
        return;
      }
      const parsed = milestoneStatusSchema.safeParse(req.body);
      if (!parsed.success) {
        res.status(400).json({ error: 'Invalid milestone status.' });
        return;
      }

      const { id: userId } = await getOrCreateUserProfile(
        req.user!.uid,
        req.user!.email ?? '',
        req.user!.name,
      );

      const updated = await updateRoadmapMilestoneStatus(
        userId,
        roadmapId,
        milestoneId,
        parsed.data.status,
      );

      if (!updated) {
        res.status(404).json({ error: 'Roadmap not found or access denied.' });
        return;
      }

      res.json({ ok: true, milestoneId, status: parsed.data.status });
    } catch (error) {
      console.error('Milestone update error:', error);
      res.status(500).json({ error: 'Unable to update milestone progress.' });
    }
  });

  // CONTEXTUAL AI ASSISTANT
  app.get('/api/assistant/history', requireAuth, async (req: AuthRequest, res) => {
    try {
      const { id: userId } = await getOrCreateUserProfile(
        req.user!.uid,
        req.user!.email ?? '',
        req.user!.name,
      );
      const messages = await getAssistantHistory(userId);
      res.json({ messages });
    } catch (error) {
      console.error('Assistant history error:', error);
      res.status(500).json({ error: 'Unable to load conversation history.' });
    }
  });

  app.post('/api/assistant/query', optionalAuth, async (req: AuthRequest, res) => {
    try {
      const parsed = assistantQuerySchema.safeParse(req.body);
      if (!parsed.success) {
        res.status(400).json({ error: 'Please enter a valid question (at least 3 characters).' });
        return;
      }

      const [sources, signals, scenarios, occupations, communities] = await Promise.all([
        listSources(),
        listSignals(),
        listScenarios(),
        listOccupations(),
        listCommunities(),
      ]);

      let userProfile = null;
      let activeRoadmap = null;
      let dbUserId: number | null = null;

      if (req.user) {
        const synced = await getOrCreateUserProfile(
          req.user.uid,
          req.user.email ?? '',
          req.user.name,
        );
        dbUserId = synced.id;
        userProfile = synced.profile;
        activeRoadmap = await getLatestUserRoadmap(synced.id);
      }

      const reply = await answerGroundedQuestion({
        question: parsed.data.question,
        activeModule: parsed.data.activeModule as ModuleKey,
        targetOccupationSlug: parsed.data.targetOccupationSlug,
        userProfile,
        activeRoadmap,
        corpus: { sources, signals, scenarios, occupations, communities },
      });

      if (dbUserId !== null) {
        await saveAssistantExchange(
          dbUserId,
          parsed.data.question,
          reply,
          parsed.data.activeModule as ModuleKey,
        );
      }

      res.json({
        message: {
          id: `msg-${Date.now()}`,
          role: 'assistant',
          content: reply.content,
          citations: reply.citations,
          epistemicNote: reply.epistemicNote,
          connectedModules: reply.connectedModules,
          createdAt: new Date().toISOString(),
        },
        persisted: dbUserId !== null,
      });
    } catch (error) {
      console.error('Assistant query error:', error);
      const message =
        error instanceof Error ? error.message : 'Unable to answer your question right now.';
      res.status(500).json({ error: message });
    }
  });

  // Vite middleware in development; static dist/ in production
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`IndustryPath server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start IndustryPath server:', err);
  process.exit(1);
});
