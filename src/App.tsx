import { motion } from 'framer-motion';
import {
  ArrowRight,
  BrainCircuit,
  BriefcaseBusiness,
  GraduationCap,
  LayoutDashboard,
  MessageSquareHeart,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
  UserRound,
  WandSparkles,
} from 'lucide-react';
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

const chartData = [
  { name: 'Mon', score: 54 },
  { name: 'Tue', score: 61 },
  { name: 'Wed', score: 67 },
  { name: 'Thu', score: 72 },
  { name: 'Fri', score: 77 },
  { name: 'Sat', score: 81 },
  { name: 'Sun', score: 84 },
];

const features = [
  {
    title: 'AI Career Matching',
    description: 'Get personalized career suggestions driven by aptitude, academics, skills, and interest profiling.',
    icon: Sparkles,
  },
  {
    title: 'Skill Gap Intelligence',
    description: 'Compare your current skills with future role requirements and see exactly what to learn next.',
    icon: TrendingUp,
  },
  {
    title: 'Mentor Chat',
    description: 'Talk to a smart mentor for roadmap planning, project ideas, and interview preparation help.',
    icon: MessageSquareHeart,
  },
];

const platformModules = [
  { title: 'Student Dashboard', value: 'Career Match Score 92%', icon: LayoutDashboard },
  { title: 'AI Aptitude Assessment', value: 'Logical + Quant + Personality', icon: BrainCircuit },
  { title: 'Career Recommendations', value: '7 role matches', icon: Target },
  { title: 'Learning Roadmap', value: 'Beginner → Advanced', icon: WandSparkles },
  { title: 'Resume Builder', value: 'ATS score 89', icon: UserRound },
  { title: 'Admin Analytics', value: 'Student + Career management', icon: ShieldCheck },
];

const successStories = [
  {
    name: 'Priya S.',
    role: 'B.Tech Student',
    quote: 'The roadmap and aptitude analysis gave me the clarity to shift from uncertain to confident.',
  },
  {
    name: 'Aarav M.',
    role: 'MBA Aspirant',
    quote: 'I used the mentor chat and mock interview workflow to prepare for placement rounds with measurable progress.',
  },
  {
    name: 'Nisha R.',
    role: 'Computer Science Graduate',
    quote: 'The resume suggestions and AI recommendations cut down my job search cycle significantly.',
  },
];

const faqItems = [
  {
    question: 'Who is Career Compass AI built for?',
    answer: 'It is built for students, graduates, career switchers, and educational institutions that need personalized career direction.',
  },
  {
    question: 'How does the AI recommendation engine work?',
    answer: 'The system analyses aptitude, interests, academic profile, skills, and career goals to recommend the best-fit roles and learning paths.',
  },
  {
    question: 'Can institutions use the admin dashboard?',
    answer: 'Yes, administrators can manage students, careers, aptitude content, notifications, and platform analytics in one place.',
  },
];

const stats = [
  { label: 'Career Match Score', value: '92%' },
  { label: 'Job Readiness', value: '87%' },
  { label: 'Weekly Progress', value: '6 day streak' },
  { label: 'Skill Growth', value: '+18%' },
];

export default function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <header className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">
        <div className="flex items-center gap-3">
          <div className="rounded-2xl bg-gradient-to-br from-blue-500 to-violet-600 p-2"><Sparkles className="h-5 w-5" /></div>
          <div>
            <div className="text-lg font-semibold">Career Compass AI</div>
            <div className="text-xs text-slate-400">Intelligent Career Guidance Platform</div>
          </div>
        </div>
        <nav className="hidden gap-6 text-sm text-slate-300 md:flex">
          <a href="#about">About</a>
          <a href="#features">Features</a>
          <a href="#dashboard">Dashboard</a>
          <a href="#modules">Modules</a>
          <a href="#contact">Contact</a>
        </nav>
        <button className="rounded-full bg-gradient-to-r from-blue-500 to-violet-600 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-violet-900/30">
          Launch Demo
        </button>
      </header>

      <main>
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 bg-grid opacity-60" />
          <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 py-16 lg:grid-cols-[1.1fr_0.9fr] lg:px-10 lg:py-20">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-violet-400/30 bg-violet-500/10 px-3 py-1 text-sm text-violet-200">
                <Sparkles className="h-4 w-4" /> AI-powered future planning for students
              </div>
              <h1 className="max-w-2xl text-5xl font-bold leading-tight text-white lg:text-6xl">
                Find your ideal career path with <span className="text-gradient">AI precision</span>
              </h1>
              <p className="mt-5 max-w-xl text-lg text-slate-300">
                Career Compass AI combines aptitude analysis, personalized mentorship, resume intelligence, and roadmap building into one unified platform for confident career decisions.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <button className="rounded-full bg-gradient-to-r from-blue-500 to-violet-600 px-5 py-3 font-semibold">Get Started</button>
                <button className="rounded-full border border-slate-600 px-5 py-3 font-semibold text-slate-100">Explore Platform</button>
              </div>
              <div className="mt-10 grid gap-3 sm:grid-cols-2">
                {stats.map((stat) => (
                  <div key={stat.label} className="glass-card rounded-2xl p-4">
                    <div className="text-2xl font-bold text-white">{stat.value}</div>
                    <div className="text-sm text-slate-400">{stat.label}</div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7 }}
              className="glass-card rounded-3xl p-5"
            >
              <div className="rounded-2xl bg-slate-900/80 p-4">
                <div className="mb-4 flex items-center justify-between">
                  <div>
                    <div className="text-sm text-slate-400">Student Dashboard Snapshot</div>
                    <div className="text-xl font-semibold">Career readiness overview</div>
                  </div>
                  <div className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs text-emerald-300">Live AI insight</div>
                </div>
                <div className="h-56 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={chartData}>
                      <defs>
                        <linearGradient id="fillGradient" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#4F46E5" stopOpacity={0.8} />
                          <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0.2} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                      <XAxis dataKey="name" stroke="#94a3b8" />
                      <YAxis stroke="#94a3b8" />
                      <Tooltip />
                      <Area type="monotone" dataKey="score" stroke="#8B5CF6" fill="url(#fillGradient)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-xl bg-slate-800/80 p-3">
                    <div className="flex items-center gap-2 text-blue-300"><BrainCircuit className="h-4 w-4" /> AI aptitude</div>
                    <div className="mt-2 text-lg font-semibold">Logical + technical profile</div>
                  </div>
                  <div className="rounded-xl bg-slate-800/80 p-3">
                    <div className="flex items-center gap-2 text-violet-300"><BriefcaseBusiness className="h-4 w-4" /> Career path</div>
                    <div className="mt-2 text-lg font-semibold">Data Scientist / Product Analyst</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <section id="about" className="mx-auto max-w-7xl px-6 py-14 lg:px-10">
          <div className="mb-8 text-center">
            <div className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-300">Platform overview</div>
            <h2 className="mt-3 text-3xl font-bold text-white">A complete AI career growth system</h2>
          </div>
          <div id="features" className="grid gap-4 md:grid-cols-3">
            {features.map(({ title, description, icon: Icon }) => (
              <motion.div whileHover={{ y: -4 }} key={title} className="glass-card rounded-3xl p-6">
                <div className="mb-4 inline-flex rounded-2xl bg-violet-500/15 p-3 text-violet-300"><Icon className="h-6 w-6" /></div>
                <h3 className="text-xl font-semibold text-white">{title}</h3>
                <p className="mt-3 text-slate-300">{description}</p>
              </motion.div>
            ))}
          </div>
        </section>

        <section id="dashboard" className="mx-auto max-w-7xl px-6 py-10 lg:px-10">
          <div className="mb-6 text-center">
            <div className="text-sm uppercase tracking-[0.32em] text-violet-300">Student Dashboard</div>
            <h2 className="mt-2 text-3xl font-bold text-white">Performance insights at a glance</h2>
          </div>
          <div className="grid gap-4 lg:grid-cols-4">
            {[
              { title: 'Career Match Score', value: '92%', icon: GraduationCap },
              { title: 'Job Readiness', value: '87%', icon: BriefcaseBusiness },
              { title: 'Mentor Guidance', value: '24/7', icon: MessageSquareHeart },
              { title: 'Profile Security', value: '256-bit', icon: ShieldCheck },
            ].map(({ title, value, icon: Icon }) => (
              <div key={title} className="glass-card rounded-2xl p-5">
                <div className="mb-4 flex items-center gap-2 text-blue-300"><Icon className="h-4 w-4" /> {title}</div>
                <div className="text-3xl font-bold text-white">{value}</div>
              </div>
            ))}
          </div>
        </section>

        <section id="modules" className="mx-auto max-w-7xl px-6 py-14 lg:px-10">
          <div className="mb-6 text-center">
            <div className="text-sm uppercase tracking-[0.32em] text-blue-300">End-to-End Workflow</div>
            <h2 className="mt-2 text-3xl font-bold text-white">Every career-growth module in one platform</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {platformModules.map(({ title, value, icon: Icon }) => (
              <div key={title} className="glass-card rounded-2xl p-5">
                <div className="mb-4 inline-flex rounded-xl bg-blue-500/10 p-2 text-blue-200"><Icon className="h-5 w-5" /></div>
                <div className="text-lg font-semibold text-white">{title}</div>
                <div className="mt-2 text-sm text-slate-300">{value}</div>
              </div>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-14 lg:px-10">
          <div className="mb-8 text-center">
            <div className="text-sm uppercase tracking-[0.32em] text-violet-300">Success stories</div>
            <h2 className="mt-2 text-3xl font-bold text-white">Students who turned ambiguity into direction</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {successStories.map((story) => (
              <div key={story.name} className="glass-card rounded-3xl p-6">
                <div className="mb-3 text-yellow-300">★★★★★</div>
                <p className="text-slate-200">“{story.quote}”</p>
                <div className="mt-5 text-sm text-white">{story.name}</div>
                <div className="text-sm text-slate-400">{story.role}</div>
              </div>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-14 lg:px-10">
          <div className="mb-8 text-center">
            <div className="text-sm uppercase tracking-[0.32em] text-blue-300">FAQ</div>
            <h2 className="mt-2 text-3xl font-bold text-white">Answers to common questions</h2>
          </div>
          <div className="grid gap-4">
            {faqItems.map((item) => (
              <div key={item.question} className="glass-card rounded-2xl p-5">
                <div className="text-lg font-semibold text-white">{item.question}</div>
                <div className="mt-2 text-slate-300">{item.answer}</div>
              </div>
            ))}
          </div>
        </section>

        <section id="contact" className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
          <div className="glass-card rounded-3xl p-8">
            <div className="grid gap-6 lg:grid-cols-[1fr_0.9fr]">
              <div>
                <div className="text-sm uppercase tracking-[0.35em] text-violet-300">Contact</div>
                <h2 className="mt-2 text-3xl font-bold text-white">Let AI guide your next move</h2>
                <p className="mt-3 max-w-xl text-slate-300">
                  From aptitude tests to mentorship and mock interviews, Career Compass AI helps students turn ambitions into action.
                </p>
              </div>
              <form className="grid gap-3">
                <input className="rounded-xl border border-slate-700 bg-slate-900/70 px-4 py-3 text-slate-100 outline-none" placeholder="Your email" />
                <textarea className="min-h-28 rounded-xl border border-slate-700 bg-slate-900/70 px-4 py-3 text-slate-100 outline-none" placeholder="Tell us about your career goals" />
                <button className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-500 to-violet-600 px-5 py-3 font-semibold text-white">
                  Book a Consultation <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-800 px-6 py-8 text-sm text-slate-400">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>© 2026 Career Compass AI. Designed for student success.</div>
          <div className="flex gap-3">
            <span>Privacy</span>
            <span>Terms</span>
            <span>Support</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
