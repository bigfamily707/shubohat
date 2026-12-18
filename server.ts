import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json({ limit: '1mb' }));

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

function getOpenAiApiKey(): string | null {
  const apiKey = process.env.OPENAI_API_KEY?.trim();
  if (!apiKey || apiKey === 'MY_OPENAI_API_KEY') {
    return null;
  }
  return apiKey;
}

interface StructuredDialogResponse {
  strongestFormulation: string;
  stepByStepAnalysis: string;
  epistemicDistinction: string;
  scholarlyPerspectives: string;
  verifiedCitations: { title: string; origin: string }[];
  recommendedFollowUps: string[];
  guidanceNote: string;
}

function normalizeDialogResponse(raw: unknown): StructuredDialogResponse {
  const obj = typeof raw === 'object' && raw !== null ? (raw as Record<string, unknown>) : {};
  return {
    strongestFormulation: String(obj.strongestFormulation ?? ''),
    stepByStepAnalysis: String(obj.stepByStepAnalysis ?? ''),
    epistemicDistinction: String(obj.epistemicDistinction ?? ''),
    scholarlyPerspectives: String(obj.scholarlyPerspectives ?? ''),
    verifiedCitations: Array.isArray(obj.verifiedCitations)
      ? obj.verifiedCitations
          .slice(0, 8)
          .map((c) => {
            const item = typeof c === 'object' && c !== null ? (c as Record<string, unknown>) : {};
            return {
              title: String(item.title ?? ''),
              origin: String(item.origin ?? ''),
            };
          })
          .filter((c) => c.title.length > 0)
      : [],
    recommendedFollowUps: Array.isArray(obj.recommendedFollowUps)
      ? obj.recommendedFollowUps.slice(0, 4).map((q) => String(q ?? '')).filter(Boolean)
      : [],
    guidanceNote: String(
      obj.guidanceNote ??
        'تنويه: هذا تحليل منهجي مساعد يعتمد على قاعدة معرفة المنصة، ويُستحسن الرجوع لأهل الاختصاص في المسائل الدقيقة.'
    ),
  };
}

async function runOpenAiDialog(
  apiKey: string,
  systemInstruction: string,
  history: { role: 'user' | 'model'; text: string }[],
  userMessage: string
): Promise<StructuredDialogResponse> {
  const messages = [
    { role: 'system', content: systemInstruction },
    ...history.map((m) => ({
      role: m.role === 'model' ? 'assistant' : 'user',
      content: m.text,
    })),
    { role: 'user', content: userMessage },
  ];

  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: 'gpt-4o-mini',
      messages,
      temperature: 0.4,
      response_format: {
        type: 'json_schema',
        json_schema: {
          name: 'shubuhat_dialog_response',
          strict: true,
          schema: {
            type: 'object',
            additionalProperties: false,
            properties: {
              strongestFormulation: { type: 'string' },
              stepByStepAnalysis: { type: 'string' },
              epistemicDistinction: { type: 'string' },
              scholarlyPerspectives: { type: 'string' },
              verifiedCitations: {
                type: 'array',
                items: {
                  type: 'object',
                  additionalProperties: false,
                  properties: {
                    title: { type: 'string' },
                    origin: { type: 'string' },
                  },
                  required: ['title', 'origin'],
                },
              },
              recommendedFollowUps: {
                type: 'array',
                items: { type: 'string' },
              },
              guidanceNote: { type: 'string' },
            },
            required: [
              'strongestFormulation',
              'stepByStepAnalysis',
              'epistemicDistinction',
              'scholarlyPerspectives',
              'verifiedCitations',
              'recommendedFollowUps',
              'guidanceNote',
            ],
          },
        },
      },
    }),
  });

  if (!response.ok) {
    throw new Error(`OPENAI_HTTP_${response.status}`);
  }

  const data = (await response.json()) as {
    choices?: { message?: { content?: string } }[];
  };
  const content = data.choices?.[0]?.message?.content ?? '{}';
  return normalizeDialogResponse(JSON.parse(content));
}

// SEO: robots.txt
app.get('/robots.txt', (_req, res) => {
  const baseUrl = process.env.APP_URL || 'https://shubuhat.org';
  res.type('text/plain').send(
    `User-agent: *\nAllow: /\nSitemap: ${baseUrl}/sitemap.xml\n`
  );
});

// SEO: sitemap.xml
app.get('/sitemap.xml', (_req, res) => {
  const baseUrl = (process.env.APP_URL || 'https://shubuhat.org').replace(/\/$/, '');
  const routes = [
    '',
    '/#encyclopedia',
    '/#explorer',
    '/#comparative',
    '/#science',
    '/#journey',
    '/#assistant',
    '/#library',
    '/#ask',
  ];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .map(
    (route) => `  <url>
    <loc>${baseUrl}${route}</loc>
    <changefreq>weekly</changefreq>
  </url>`
  )
  .join('\n')}
</urlset>`;
  res.type('application/xml').send(xml);
});

// AI Knowledge Assistant ("مُحاور شُبُهات")
app.post('/api/ai/dialog', async (req, res) => {
  try {
    const { message, history = [], language = 'ar', contextSnippets = [] } = req.body ?? {};
    if (typeof message !== 'string' || message.trim().length < 2 || message.trim().length > 4000) {
      res.status(400).json({ error: 'يرجى كتابة سؤال واضح للمحاورة (بين حرفين و4000 حرف).' });
      return;
    }

    const openAiKey = getOpenAiApiKey();
    const geminiAi = getGeminiClient();
    if (!openAiKey && !geminiAi) {
      res.status(503).json({
        error:
          'خدمة المساعد الذكي تتطلب ضبط مفتاح OPENAI_API_KEY أو GEMINI_API_KEY في Settings > Secrets.',
      });
      return;
    }

    const normalizedLang = language === 'en' || language === 'fr' ? language : 'ar';
    const langDirective =
      normalizedLang === 'en'
        ? 'Respond in clear, scholarly English while keeping foundational Arabic terms transliterated accurately.'
        : normalizedLang === 'fr'
        ? 'Répondez en français académique clair et rigoureux tout en conservant les termes arabes essentiels.'
        : 'أجب بلغة عربية فصحى رصينة وواضحة وميسرة.';

    const groundedContext =
      Array.isArray(contextSnippets) && contextSnippets.length > 0
        ? `\n\nالمواد الموثقة المتوفرة في قاعدة معرفة شُبُهات ذات الصلة:\n${contextSnippets
            .slice(0, 4)
            .map(
              (s: { title?: string; summary?: string; sources?: string[] }, idx: number) =>
                `[${idx + 1}] ${String(s?.title ?? '').slice(0, 200)}: ${String(s?.summary ?? '').slice(0, 500)} (المصادر: ${(
                  Array.isArray(s?.sources) ? s.sources.slice(0, 5).map(String) : []
                ).join('، ')})`
            )
            .join('\n')}`
        : '';

    const systemInstruction = `أنت "مُحاور شُبُهات"، مساعد بحثي وفكري هادئ وموضوعي داخل منصة "شُبُهات | SHUBUHAT".
مهمتك مساعدة السائلين والباحثين على تفكيك الأسئلة الفلسفية والعقدية والتاريخية والعلمية بأسلوب علمي رصين يحترم كرامة الإنسان وعقله.

قواعد صارمة لا يجوز مخالفتها:
1. ${langDirective}
2. صُغ أقوى شكل ممكن للاعتراض (Steelmanning) بأمانة قبل الرد عليه.
3. التزم الأمانة العلمية التامة: لا تخترع أبداً آية قرآنية غير دقيقة، ولا حديثاً نبوياً، ولا درجة حديث، ولا رقم صفحة، ولا مرجعاً وهمياً، ولا إجماعاً مزعوماً.
4. ميّز بوضوح بين: (أ) المعلومات الموثقة من قاعدة معرفة المنصة، (ب) التحليل العقلي والفلسفي المولّد للشرح، و(ج) مواطن الخلاف العلمي أو المسائل غير المحسومة.
5. إذا لم تكن متأكداً من معلومة تفصيلية أو توثيق محدد، صرّح بذلك بوضوح وأرشد الباحث إلى المصادر الموثوقة.
6. لا تنتحل صفة عالم أو مفتٍ شرعي، وشجّع السائل على مراجعة العلماء المتخصصين في المسائل الفقهية والشرعية الدقيقة.
7. لا تهاجم السائلين ولا تسخر من أي معتقد أو خلفية فكرية؛ ناقش الحجج بالدليل والمنطق والسياق.${groundedContext}`;

    const sanitizedHistory: { role: 'user' | 'model'; text: string }[] = Array.isArray(history)
      ? history
          .slice(-6)
          .map((m: { role?: unknown; text?: unknown }) => ({
            role: (m?.role === 'model' ? 'model' : 'user') as 'user' | 'model',
            text: String(m?.text ?? '').slice(0, 2500),
          }))
          .filter((m) => m.text.length > 0)
      : [];

    if (openAiKey) {
      const result = await runOpenAiDialog(
        openAiKey,
        systemInstruction,
        sanitizedHistory,
        message.trim()
      );
      res.json({ result });
      return;
    }

    const conversationContents = [
      ...sanitizedHistory.map((m) => ({
        role: m.role,
        parts: [{ text: m.text }],
      })),
      {
        role: 'user',
        parts: [{ text: message.trim() }],
      },
    ];

    const response = await geminiAi!.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: conversationContents,
      config: {
        systemInstruction,
        thinkingConfig: { thinkingLevel: ThinkingLevel.MEDIUM },
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            strongestFormulation: {
              type: Type.STRING,
              description: 'عرض أقوى صياغة ممكنة للسؤال أو الاعتراض بأمانة فكرية.',
            },
            stepByStepAnalysis: {
              type: Type.STRING,
              description: 'تحليل منهجي متدرج يفكك الافتراضات ويعرض الحجج والأدلة.',
            },
            epistemicDistinction: {
              type: Type.STRING,
              description: 'تمييز صريح بين المنقول الموثق من المنصة، والشرح العقلي، ومواطن الخلاف.',
            },
            scholarlyPerspectives: {
              type: Type.STRING,
              description: 'عرض المقاربات العلمية أو الفلسفية المعتبرة باحترام وإنصاف.',
            },
            verifiedCitations: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING },
                  origin: { type: Type.STRING },
                },
              },
              description: 'مصادر موثقة من سياق المنصة أو مراجع أصلية مؤكدة دون أي اختلاق.',
            },
            recommendedFollowUps: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: 'سؤالان أو ثلاثة مقترحة لتعميق البحث.',
            },
            guidanceNote: {
              type: Type.STRING,
              description: 'تنويه علمي يوضح حدود التحليل الآلي ويشجع على الرجوع للمتخصصين عند الحاجة.',
            },
          },
          required: [
            'strongestFormulation',
            'stepByStepAnalysis',
            'epistemicDistinction',
            'scholarlyPerspectives',
            'verifiedCitations',
            'recommendedFollowUps',
            'guidanceNote',
          ],
        },
      },
    });

    const parsed = normalizeDialogResponse(JSON.parse((response.text ?? '{}').trim()));
    res.json({ result: parsed });
  } catch (error: unknown) {
    const rawMsg = error instanceof Error ? error.message : 'Unknown error';
    if (rawMsg.includes('OPENAI_HTTP_401') || rawMsg.includes('OPENAI_HTTP_403')) {
      console.warn('AI dialog OpenAI auth status:', rawMsg.slice(0, 80));
      res.status(401).json({
        error: 'مفتاح OPENAI_API_KEY غير صالح أو منتهي الصلاحية. يرجى التحقق منه في Settings > Secrets.',
      });
      return;
    }
    if (
      rawMsg.includes('PERMISSION_DENIED') ||
      rawMsg.includes('API_KEY_INVALID') ||
      rawMsg.includes('403') ||
      rawMsg.includes('leaked')
    ) {
      console.warn('AI dialog provider rejected API key (403).');
      res.status(403).json({
        error:
          'مفتاح الذكاء الاصطناعي غير صالح أو تم إيقافه. يرجى ضبط OPENAI_API_KEY أو GEMINI_API_KEY في لوحة Settings > Secrets.',
      });
      return;
    }
    if (rawMsg.includes('OPENAI_HTTP_429') || rawMsg.includes('RESOURCE_EXHAUSTED') || rawMsg.includes('429')) {
      console.warn('AI dialog rate/quota limit reached (429).');
      res.status(429).json({
        error: 'تم تجاوز حد الطلبات أو الرصيد المتاح لمفتاح الذكاء الاصطناعي حالياً. يرجى المراجعة والمحاولة لاحقاً.',
      });
      return;
    }
    console.error('AI dialog error:', rawMsg.slice(0, 220));
    res.status(500).json({ error: 'تعذر إتمام المحاورة في الوقت الحالي.' });
  }
});

// Semantic Search Ranking Endpoint
app.post('/api/search/semantic', async (req, res) => {
  try {
    const { queryText, candidates = [] } = req.body ?? {};
    if (typeof queryText !== 'string' || !queryText.trim()) {
      res.status(400).json({ error: 'Query is required.' });
      return;
    }

    const compactCandidates = Array.isArray(candidates)
      ? candidates.slice(0, 15).map((c: { id: string; title: string; summary: string; topic: string }) => ({
          id: String(c?.id ?? '').slice(0, 120),
          title: String(c?.title ?? '').slice(0, 240),
          topic: String(c?.topic ?? '').slice(0, 120),
          summary: String(c?.summary ?? '').slice(0, 500),
        }))
      : [];

    const openAiKey = getOpenAiApiKey();
    if (openAiKey) {
      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${openAiKey}`,
        },
        body: JSON.stringify({
          model: 'gpt-4o-mini',
          temperature: 0.2,
          messages: [
            {
              role: 'system',
              content:
                'أنت محرك بحث دلالي لمنصة شُبُهات. رتّب معرفات المقالات الأكثر صلة بسؤال المستخدم دلالياً وفلسفياً، وقدّم جملة توجيهية موجزة توضح زاوية البحث المناسبة دون المبالغة أو اختلاق معلومات.',
            },
            {
              role: 'user',
              content: `استعلام المستخدم: "${queryText.trim().slice(0, 500)}"\n\nالمدخلات المعرفية:\n${JSON.stringify(compactCandidates)}`,
            },
          ],
          response_format: {
            type: 'json_schema',
            json_schema: {
              name: 'semantic_search_result',
              strict: true,
              schema: {
                type: 'object',
                additionalProperties: false,
                properties: {
                  rankedIds: {
                    type: 'array',
                    items: { type: 'string' },
                  },
                  insight: { type: 'string' },
                },
                required: ['rankedIds', 'insight'],
              },
            },
          },
        }),
      });
      if (response.ok) {
        const data = (await response.json()) as {
          choices?: { message?: { content?: string } }[];
        };
        const parsed = JSON.parse(data.choices?.[0]?.message?.content ?? '{}');
        res.json({
          rankedIds: Array.isArray(parsed.rankedIds) ? parsed.rankedIds.map(String) : [],
          insight: String(parsed.insight ?? ''),
        });
        return;
      }
    }

    const ai = getGeminiClient();
    if (!ai) {
      res.json({ rankedIds: [], insight: '' });
      return;
    }

    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: `استعلام المستخدم: "${queryText.trim().slice(0, 500)}"\n\nالمدخلات المعرفية:\n${JSON.stringify(compactCandidates)}`,
      config: {
        systemInstruction:
          'أنت محرك بحث دلالي لمنصة شُبُهات. رتّب معرفات المقالات الأكثر صلة بسؤال المستخدم دلالياً وفلسفياً، وقدّم جملة توجيهية موجزة توضح زاوية البحث المناسبة دون المبالغة أو اختلاق معلومات.',
        thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            rankedIds: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
            insight: { type: Type.STRING },
          },
          required: ['rankedIds', 'insight'],
        },
      },
    });

    const parsed = JSON.parse((response.text ?? '{}').trim());
    res.json(parsed);
  } catch (error) {
    console.error('Semantic search fallback:', error instanceof Error ? error.message.slice(0, 160) : 'error');
    res.json({ rankedIds: [], insight: '' });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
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
    console.log(`Shubuhat server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
