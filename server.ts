import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import dotenv from 'dotenv';
import {
  generateFullPresentation,
  editSlideWithAI,
  analyzeTopic,
} from './server/ai/orchestrator';
import { THEME_REGISTRY, THEME_LIST } from './src/lib/themes';
import { Presentation, ThemeId } from './src/types/presentation';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));

// In-memory persistent mock database for projects & telemetry
const projectsDb = new Map<string, Presentation>();
const generationLogs: Array<{
  id: string;
  topic: string;
  theme: string;
  slideCount: number;
  durationMs: number;
  status: string;
  timestamp: string;
}> = [];

// Seed an initial demo presentation if empty
const samplePresentation: Presentation = {
  id: 'pres-demo-ai-education',
  title: 'Sun’iy intellektning ta’limdagi o‘rni',
  topic: 'Sun’iy intellektning ta’limdagi o‘rni',
  language: 'Uzbek',
  theme: 'academic',
  slideCount: 8,
  aspectRatio: '16:9',
  analysis: {
    subject: 'Sun’iy intellekt va Ta’lim',
    category: 'Ta’lim va Axborot Texnologiyalari',
    detectedLanguage: 'Uzbek',
    targetAudience: 'O‘qituvchilar, talabalar va ta’lim mutasaddilari',
    difficulty: 'Intermediate',
    tone: 'Academic',
    presentationGoal: 'Educational',
    visualPriority: 'High',
    keyThemes: ['Personalizatsiya', 'Avtomatlashtirish', 'Etik masalalar', 'Kelajak ko‘nikmalari'],
  },
  design: THEME_REGISTRY.academic,
  slides: [
    {
      id: 'slide-1',
      order: 1,
      layout: 'hero',
      content: {
        title: 'Sun’iy Intellektning Ta’limdagi O‘rni',
        subtitle: 'Zamonaviy pedagogika, individual ta’lim traektoriyasi va istiqbollar',
        categoryBadge: 'ILMIY MA’RUZA',
        body: 'Sun’iy intellekt texnologiyalari ta’lim sohasida inqilobiy o‘zgarishlarni amalga oshirib, o‘qitish samaradorligini sifat jihatidan yangi bosqichga ko‘tarmoqda.',
        bulletPoints: [
          'Har bir o‘quvchiga moslashtirilgan o‘qitish tezligi',
          'O‘qituvchilarning ma’muriy yuklamasini 40% ga kamaytirish',
          '24/7 rejimida ishlovchi aqlli tyutorlik tizimlari',
        ],
        imageUrl: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1200&q=80',
        speakerNotes: 'Barcha qatnashchilarni qutlang. Mavzuning bugungi kun ta’lim tizimidagi dolzarbligini ta’kidlang.',
      },
    },
    {
      id: 'slide-2',
      order: 2,
      layout: 'three-cards',
      content: {
        title: 'AI Ta’limdagi Asosiy Uch Ustuni',
        subtitle: 'Pedagogik jarayonni boyituvchi asosiy funksional yo‘nalishlar',
        categoryBadge: 'STRUKTURA',
        cards: [
          {
            id: 'c1',
            title: 'Adaptiv Ta’lim',
            description: 'Talabaning bilim darajasiga qarab qiyinlik darajasini avtomatik sozlash.',
            icon: 'Brain',
            metric: '+35% o‘zlashtirish',
          },
          {
            id: 'c2',
            title: 'Baholash Avtomatizatsiyasi',
            description: 'Insholar, testlar va kodlarni soniyalar ichida xolisona tekshirish.',
            icon: 'CheckCircle',
            metric: '<2 soniya',
          },
          {
            id: 'c3',
            title: 'Prediktiv Analitika',
            description: 'Talabaning orqada qolish xavfini erta aniqlash va yordam ko‘rsatish.',
            icon: 'TrendingUp',
            metric: '92% aniqlik',
          },
        ],
        speakerNotes: 'Uchta asosiy ustunning o‘zaro uyg‘unligini misollar bilan tushuntiring.',
      },
    },
    {
      id: 'slide-3',
      order: 3,
      layout: 'statistics',
      content: {
        title: 'Global Ta’limda AI Samaradorligi Ko‘rsatkichlari',
        subtitle: 'Dunyo universitetlari va maktablaridagi empirik tadqiqot natijalari',
        categoryBadge: 'STATISTIKA',
        statistic: {
          value: '+42.8%',
          label: 'Materiallarni O‘zlashtirish Tezligi',
          context: 'AI yordamchi dasturlaridan foydalangan talabalar guruhida',
          growth: '+18% an’anaviy darslarga nisbatan',
        },
        bulletPoints: [
          'Vaqtni tejash: haftasiga o‘rtacha 6 soat o‘qituvchi vaqti ozod qilinadi',
          'Talabalar faolligi: interaktiv metodlar orqali 2.5 barobar oshadi',
          'Individual yondashuv: har bir mavzu bo‘yicha chuqur tushuncha hosil qilinadi',
        ],
        speakerNotes: 'Raqamlarga e’tibor qarating, bu empirik tadqiqotlar natijasidir.',
      },
    },
    {
      id: 'slide-4',
      order: 4,
      layout: 'comparison',
      content: {
        title: 'Taqqoslash: An’anaviy vs AI Asosidagi Ta’lim',
        subtitle: 'Metodologik o‘zgarishlar va sifat tafovuti',
        categoryBadge: 'TAQQOSLASH',
        comparisonItems: [
          {
            id: 'cmp1',
            feature: 'O‘qitish tezligi',
            optionA: 'Barcha uchun yagona o‘rtacha tezlik',
            optionB: 'Har bir talaba uchun moslashuvchan individual tezlik',
            isPositiveA: false,
            isPositiveB: true,
          },
          {
            id: 'cmp2',
            feature: 'Fikr-mulohaza (Feedback)',
            optionA: 'Bir necha kundan so‘ng olinadi',
            optionB: 'Har bir topshiriqdan so‘ng bir zumda',
            isPositiveA: false,
            isPositiveB: true,
          },
          {
            id: 'cmp3',
            feature: 'Qamrov va qulaylik',
            optionA: 'Faqat dars vaqti bilan cheklangan',
            optionB: '24/7 istalgan joyda mavjud',
            isPositiveA: false,
            isPositiveB: true,
          },
        ],
        speakerNotes: 'An’anaviy ta’limni inkor qilmasdan, AI uni qanday kuchaytirishini tushuntiring.',
      },
    },
    {
      id: 'slide-5',
      order: 5,
      layout: 'chart',
      content: {
        title: 'AI Ta’lim Vositalarining Sohalar Bo‘yicha Taqsimoti',
        subtitle: 'Universitetlarda eng ko‘p qo‘llanilayotgan texnologiyalar indeksi',
        categoryBadge: 'ANALITIKA',
        chartType: 'bar',
        chartData: [
          { label: 'Matn tahlili & Yozish', value: 89 },
          { label: 'Dasturlash yordamchilari', value: 94 },
          { label: 'Til o‘rganish AI', value: 82 },
          { label: 'Fan va Matematika', value: 76 },
          { label: 'Virtual Laboratoriyalar', value: 68 },
        ],
        bulletPoints: [
          'Dasturlash va tildan foydalanish eng yuqori darajada',
          'Virtual laboratoriyalar so‘nggi yilda 45% ga o‘sdi',
        ],
        speakerNotes: 'Grafikdagi har bir ustun bo‘yicha qisqacha izoh bering.',
      },
    },
    {
      id: 'slide-6',
      order: 6,
      layout: 'timeline',
      content: {
        title: 'Ta’lim Muassasalarida AI Integratsiyasi Bosqichlari',
        subtitle: 'Maktab va universitetlarda bosqichma-bosqich joriy qilish xaritasi',
        categoryBadge: 'YO‘L XARITASI',
        timelineItems: [
          { id: 't1', phase: '1-Bosqich', title: 'Raqamli infratuzilma', description: 'Platformalarni tanlash va ma’lumotlar bazasini tayyorlash.' },
          { id: 't2', phase: '2-Bosqich', title: 'O‘qituvchilarni o‘qitish', description: 'Pedagoglar uchun Prompt Engineering va AI etika kurslari.' },
          { id: 't3', phase: '3-Bosqich', title: 'Pilot loyihalarni boshlash', description: 'Ayrim fanlarda sinov tariqasida joriy etish va monitoring.' },
          { id: 't4', phase: '4-Bosqich', title: 'To‘liq ekotizim', description: 'Barcha yo‘nalishlarda integratsiya va sifat monitoringi.' },
        ],
        speakerNotes: 'Bosqichlarning ketma-ketligini va o‘qituvchilar tayyorgarligi muhimligini uqtiring.',
      },
    },
    {
      id: 'slide-7',
      order: 7,
      layout: 'quote',
      content: {
        title: 'Soha Mutaxassislarining Fikri',
        subtitle: 'Sun’iy intellekt va inson omili uyg‘unligi haqida',
        categoryBadge: 'EKSPERT XULOSASI',
        quote: {
          text: '“Sun’iy intellekt o‘qituvchining o‘rnini bosa olmaydi, biroq sun’iy intellektdan unumli foydalangan o‘qituvchi undan foydalanmagan o‘qituvchini ortda qoldiradi.”',
          author: 'Xalqaro Ta’lim Texnologiyalari Kengashi',
          role: 'Global Education Forum 2026',
        },
        speakerNotes: 'Bu iqtibos orqali o‘qituvchining roli kamaymasligini, aksincha nufuzi ortishini ta’kidlang.',
      },
    },
    {
      id: 'slide-8',
      order: 8,
      layout: 'conclusion',
      content: {
        title: 'Xulosa va Kelajak Sari Qadamlar',
        subtitle: 'Ta’lim tizimini transformatsiya qilish bo‘yicha asosiy xulosalar',
        categoryBadge: 'XULOSA',
        body: 'Sun’iy intellekt — ta’lim sifatini oshirish, teng imkoniyatlar yaratish va har bir o‘quvchining salohiyatini to‘liq ro‘yobga chiqarishda eng qudratli vositadir.',
        bulletPoints: [
          'Pedagogik tayyorgarlik va etika qoidalariga rioya qilish',
          'Texnologiyani insonparvar maqsadlarga yo‘naltirish',
          'Doimiy monitoring va sifat nazorati mexanizmlari',
        ],
        speakerNotes: 'Taqdimotni ijobiy va ilhomlantiruvchi chaqiriq bilan yakunlang. Savol-javoblarga o‘ting.',
      },
    },
  ],
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
};

projectsDb.set(samplePresentation.id, samplePresentation);

// ==================== API ENDPOINTS ====================

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Topic Analysis endpoint
app.post('/api/ai/analyze-topic', async (req, res) => {
  try {
    const { topic } = req.body;
    if (!topic || typeof topic !== 'string') {
      return res.status(400).json({ error: 'Topic is required' });
    }
    const analysis = await analyzeTopic(topic);
    res.json({ analysis });
  } catch (error: any) {
    console.error('Topic analysis error:', error);
    res.status(500).json({ error: error.message || 'Topic analysis failed' });
  }
});

// Full Presentation Generation Pipeline
app.post('/api/ai/generate-presentation', async (req, res) => {
  const startTime = Date.now();
  try {
    const { topic, slideCount = 10, theme = 'modern' } = req.body;
    if (!topic || typeof topic !== 'string') {
      return res.status(400).json({ error: 'Topic is required' });
    }

    const count = Math.max(3, Math.min(30, Number(slideCount) || 10));
    const validTheme: ThemeId = (THEME_REGISTRY[theme as ThemeId] ? theme : 'modern') as ThemeId;

    const stepLogs: Array<{ step: string; status: string; detail?: string }> = [];
    const presentation = await generateFullPresentation(
      topic,
      count,
      validTheme,
      (stepId, status, detail) => {
        stepLogs.push({ step: stepId, status, detail });
      }
    );

    // Save to projects db
    projectsDb.set(presentation.id, presentation);

    // Telemetry log
    generationLogs.push({
      id: presentation.id,
      topic,
      theme: validTheme,
      slideCount: presentation.slides.length,
      durationMs: Date.now() - startTime,
      status: 'success',
      timestamp: new Date().toISOString(),
    });

    res.json({
      success: true,
      presentation,
      stepLogs,
      durationMs: Date.now() - startTime,
    });
  } catch (error: any) {
    console.error('Presentation generation error:', error);
    generationLogs.push({
      id: `failed-${Date.now()}`,
      topic: req.body?.topic || 'Unknown',
      theme: req.body?.theme || 'modern',
      slideCount: req.body?.slideCount || 0,
      durationMs: Date.now() - startTime,
      status: 'failed',
      timestamp: new Date().toISOString(),
    });
    res.status(500).json({ error: error.message || 'Generation failed' });
  }
});

// AI Slide Edit Assistant
app.post('/api/ai/edit-slide', async (req, res) => {
  try {
    const { slide, instruction, theme = 'modern', topic = '' } = req.body;
    if (!slide || !instruction) {
      return res.status(400).json({ error: 'Slide and instruction are required' });
    }

    const updatedSlide = await editSlideWithAI(
      slide,
      instruction,
      theme as ThemeId,
      topic
    );

    res.json({ success: true, slide: updatedSlide });
  } catch (error: any) {
    console.error('Edit slide error:', error);
    res.status(500).json({ error: error.message || 'Slide edit failed' });
  }
});

// Templates list
app.get('/api/templates', (req, res) => {
  res.json({ templates: THEME_LIST });
});

// Projects CRUD
app.get('/api/projects', (req, res) => {
  const projects = Array.from(projectsDb.values()).sort(
    (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
  );
  res.json({ projects });
});

app.get('/api/projects/:id', (req, res) => {
  const project = projectsDb.get(req.params.id);
  if (!project) {
    return res.status(404).json({ error: 'Project not found' });
  }
  res.json({ project });
});

app.put('/api/projects/:id', (req, res) => {
  const presentation: Presentation = req.body;
  if (!presentation || !presentation.id) {
    return res.status(400).json({ error: 'Valid presentation object required' });
  }
  presentation.updatedAt = new Date().toISOString();
  projectsDb.set(presentation.id, presentation);
  res.json({ success: true, project: presentation });
});

app.post('/api/projects/:id/duplicate', (req, res) => {
  const project = projectsDb.get(req.params.id);
  if (!project) {
    return res.status(404).json({ error: 'Project not found' });
  }
  const duplicated: Presentation = {
    ...JSON.parse(JSON.stringify(project)),
    id: `pres-${Date.now()}`,
    title: `${project.title} (Nusxa)`,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  projectsDb.set(duplicated.id, duplicated);
  res.json({ success: true, project: duplicated });
});

app.post('/api/projects', (req, res) => {
  const presentation: Presentation = req.body;
  if (!presentation || !presentation.id) {
    return res.status(400).json({ error: 'Valid presentation object required' });
  }
  presentation.updatedAt = new Date().toISOString();
  projectsDb.set(presentation.id, presentation);
  res.json({ success: true, project: presentation });
});

app.delete('/api/projects/:id', (req, res) => {
  const deleted = projectsDb.delete(req.params.id);
  res.json({ success: deleted });
});

// Admin metrics & logs
app.get('/api/admin/metrics', (req, res) => {
  const totalGenerations = generationLogs.length;
  const successful = generationLogs.filter(g => g.status === 'success').length;
  const avgDuration =
    totalGenerations > 0
      ? Math.round(generationLogs.reduce((acc, g) => acc + g.durationMs, 0) / totalGenerations)
      : 0;

  res.json({
    metrics: {
      totalProjects: projectsDb.size,
      totalGenerations,
      successRate: totalGenerations > 0 ? Math.round((successful / totalGenerations) * 100) : 100,
      avgDurationMs: avgDuration,
      activeTemplatesCount: THEME_LIST.length,
    },
    logs: generationLogs.slice(-20).reverse(),
  });
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`SlideGenius AI Server running on port ${PORT}`);
  });
}

startServer();
