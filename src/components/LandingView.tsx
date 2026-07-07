import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Sparkles,
  ArrowRight,
  Coins,
  Cpu,
  Package,
  RefreshCw,
  Terminal,
  Check,
  ChevronRight,
  Database,
  Server,
  ShoppingCart,
  Users,
  BarChart3,
} from 'lucide-react';

interface LandingViewProps {
  roiVol: number;
  setRoiVol: (val: number) => void;
  roiBasket: number;
  setRoiBasket: (val: number) => void;
  roiLeakage: number;
  setRoiLeakage: (val: number) => void;
  computedMetrics: { netSavings: number; responseTimeMs: number; inventoryRev: number };
  pipelineActive: boolean;
  pipelineStep: number;
  handleSimulatePipe: () => void;
  logs: string[];
  setLogs: React.Dispatch<React.SetStateAction<string[]>>;
  schemaTab: 'fastify' | 'prisma' | 'postgres';
  setSchemaTab: (tab: 'fastify' | 'prisma' | 'postgres') => void;
  SCHEMA_CODES: Record<string, string>;
  FAQS: { q: string; a: string }[];
  faqActive: number | null;
  setFaqActive: (idx: number | null) => void;
  newsletterEmail: string;
  setNewsletterEmail: (val: string) => void;
  newsletterSuccess: boolean;
  setNewsletterSuccess: (val: boolean) => void;
  triggerAlert: (type: 'success' | 'error' | 'info', msg: string) => void;
  handleRequestDashboardView: (moduleIdx: number) => void;
}

export default function LandingView({
  roiVol,
  setRoiVol,
  roiBasket,
  setRoiBasket,
  roiLeakage,
  setRoiLeakage,
  computedMetrics,
  pipelineActive,
  pipelineStep,
  handleSimulatePipe,
  logs,
  setLogs,
  schemaTab,
  setSchemaTab,
  SCHEMA_CODES,
  FAQS,
  faqActive,
  setFaqActive,
  newsletterEmail,
  setNewsletterEmail,
  newsletterSuccess,
  setNewsletterSuccess,
  triggerAlert,
  handleRequestDashboardView,
}: LandingViewProps) {
  const [activeFeatureTab, setActiveFeatureTab] = useState<'register' | 'inventory' | 'loyalty' | 'analytics'>('register');

  const featureTabs = [
    {
      id: 'register',
      label: 'Smart POS',
      title: 'Realtime Checkout Control',
      description:
        'Orchestrate seamless customer journeys across tills, tablet stations, and mobile checkout pods with instant validation and offline write-behind support.',
      highlights: ['Instant payment routing', 'Dynamic price updates', 'Receipt macro automation'],
      icon: ShoppingCart,
      accent: 'from-purple-600 to-pink-500',
    },
    {
      id: 'inventory',
      label: 'Stock Compass',
      title: 'Unified Inventory Intelligence',
      description:
        'Track stock levels, reorder signals, and shrinkage events in one unified dashboard with predictive restock recommendations.',
      highlights: ['Auto reorder triggers', 'Warehouse sync', 'Cycle count auditing'],
      icon: Package,
      accent: 'from-blue-500 to-indigo-600',
    },
    {
      id: 'loyalty',
      label: 'CRM Loyalty',
      title: 'Member Engagement Engine',
      description:
        'Drive repeat revenue with tiered loyalty campaigns, points wallet automation, and cross-channel incentives for premium shoppers.',
      highlights: ['VIP tier automation', 'Points boost campaigns', 'Personalized offers'],
      icon: Users,
      accent: 'from-pink-500 to-[#E06D5E]',
    },
    {
      id: 'analytics',
      label: 'Insight Matrix',
      title: 'Executive Analytics Console',
      description:
        'Turn every transaction into actionable intelligence with revenue heatmaps, performance KPIs, and anomaly alerts for operations leaders.',
      highlights: ['Sales velocity dashboards', 'Margin analytics', 'Alert-driven insights'],
      icon: BarChart3,
      accent: 'from-emerald-500 to-cyan-500',
    },
  ];

  const activeFeature = featureTabs.find((tab) => tab.id === activeFeatureTab) || featureTabs[0];

  return (
    <div className="w-full space-y-16 py-8">
      {/* HERO SECTION */}
      <section className="text-center py-12 md:py-20 max-w-5xl mx-auto space-y-6">
        <span className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-500/10 via-pink-500/10 to-[#E06D5E]/10 border border-[#E5C6C1]/60 px-4 py-2 rounded-full text-[11px] font-bold tracking-wider uppercase text-pink-600 shadow-sm">
          <Sparkles className="w-4 h-4 text-pink-500 animate-spin" />
          Absolute Omnichannel POS &amp; Supply Intelligence
        </span>

        <h1 className="font-sans font-extrabold text-4xl sm:text-6xl md:text-7xl leading-tight tracking-tight text-slate-800">
          The Corporate Backbone for{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 via-pink-500 to-[#E06D5E]">
            High-Frequency Retail
          </span>
        </h1>

        <p className="text-slate-500 text-sm sm:text-base md:text-lg max-w-3xl mx-auto font-light leading-relaxed">
          Completely replace legacy slow registers. Scale instantly with a real-time Fastify orchestration framework, unified database sharding, and lightning checkout nodes.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-6">
          <button
            onClick={() => handleRequestDashboardView(0)}
            className="w-full sm:w-auto bg-gradient-to-r from-purple-600 via-pink-500 to-[#E06D5E] hover:opacity-95 text-white font-semibold px-8 py-4 rounded-xl shadow-lg shadow-[#E06D5E]/15 cursor-pointer transition duration-300 flex items-center justify-center gap-3 text-base h-12"
          >
            <span>Initialize Alpha Terminal</span>
            <ArrowRight className="w-5 h-5 text-white" />
          </button>
          <button
            onClick={() => {
              document.getElementById('roi-terminal')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="w-full sm:w-auto bg-white/70 hover:bg-white border border-[#E5C6C1]/60 text-slate-700 hover:text-slate-900 focus:text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-300 focus:ring-offset-2 focus:ring-offset-white px-8 py-4 rounded-xl cursor-pointer transition duration-300 h-12 font-medium shadow-sm"
          >
            Run ROI Intelligence
          </button>
        </div>
      </section>

      {/* FEATURE SHOWCASE TABS */}
      <section className="bg-slate-950/5 border border-white/75 rounded-[2rem] p-6 md:p-8 shadow-[0_24px_80px_rgba(15,23,42,0.08)]">
        <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-6 mb-8">
          <div className="max-w-2xl">
            <span className="text-pink-600 font-mono text-xs tracking-widest uppercase block font-bold mb-3">
              Product Highlights
            </span>
            <h2 className="font-sans font-bold text-3xl md:text-4xl text-slate-900 leading-tight">
              Explore the RetailOS modules driving every smart store experience.
            </h2>
            <p className="text-slate-500 text-sm sm:text-base mt-4 max-w-xl font-light leading-relaxed">
              Four deep feature zones built for checkout agility, inventory precision, loyalty growth, and executive intelligence.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {featureTabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveFeatureTab(tab.id as any)}
                className={`text-sm px-4 py-2 rounded-2xl font-semibold transition focus:outline-none focus:ring-2 focus:ring-purple-300 focus:ring-offset-2 focus:ring-offset-white ${
                  activeFeatureTab === tab.id
                    ? 'bg-[#E5C6C1]/50 text-slate-900 shadow-sm'
                    : 'bg-white/80 text-slate-600 hover:bg-white hover:text-slate-900 focus:bg-white focus:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          <div className="rounded-[2rem] border border-[#E5C6C1]/50 bg-white/90 p-8 shadow-sm h-full flex flex-col justify-between">
            <div>
              <div className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold text-white ${activeFeature.accent}`}>
                <activeFeature.icon className="w-4 h-4" />
                {activeFeature.label}
              </div>
              <h3 className="mt-6 text-3xl font-bold text-slate-900">{activeFeature.title}</h3>
              <p className="mt-4 text-slate-500 text-sm leading-relaxed">{activeFeature.description}</p>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 my-6">
                {activeFeature.highlights.map((highlight) => (
                  <div key={highlight} className="rounded-3xl bg-slate-50 border border-[#E5C6C1]/40 p-4">
                    <div className="text-sm font-semibold text-slate-800">{highlight}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-auto flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => handleRequestDashboardView(0)}
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-purple-600 via-pink-500 to-[#E06D5E] px-6 py-3 text-sm font-semibold text-white shadow-lg hover:opacity-95 transition"
              >
                Launch Module
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => document.getElementById('roi-terminal')?.scrollIntoView({ behavior: 'smooth' })}
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-slate-100 px-6 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-200 transition"
              >
                View Demo Data
              </button>
            </div>
          </div>

          <div className="grid h-full grid-rows-[1fr_1fr] gap-4">
            <div className="rounded-[2rem] border border-[#E5C6C1]/50 bg-white/90 p-6 shadow-sm h-full flex flex-col justify-between">
              <div>
                <span className="text-xs font-mono uppercase tracking-[0.25em] text-slate-400">Live engagement</span>
                <div className="mt-4 grid grid-cols-2 gap-4">
                  <div className="rounded-3xl bg-slate-50 p-4">
                    <span className="block text-xs text-slate-500 uppercase tracking-[0.22em]">Active POS</span>
                    <span className="mt-3 block text-3xl font-bold text-slate-900">24</span>
                  </div>
                  <div className="rounded-3xl bg-slate-50 p-4">
                    <span className="block text-xs text-slate-500 uppercase tracking-[0.22em]">Sync Throughput</span>
                    <span className="mt-3 block text-3xl font-bold text-slate-900">1.8K/s</span>
                  </div>
                  <div className="rounded-3xl bg-slate-50 p-4">
                    <span className="block text-xs text-slate-500 uppercase tracking-[0.22em]">Loyalty Signals</span>
                    <span className="mt-3 block text-3xl font-bold text-slate-900">96%</span>
                  </div>
                  <div className="rounded-3xl bg-slate-50 p-4">
                    <span className="block text-xs text-slate-500 uppercase tracking-[0.22em]">API Uptime</span>
                    <span className="mt-3 block text-3xl font-bold text-slate-900">99.98%</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-[2rem] border border-[#E5C6C1]/50 bg-white/90 p-6 shadow-sm h-full flex flex-col justify-between">
              <div>
                <span className="text-xs font-mono uppercase tracking-[0.25em] text-slate-400">Deployment stack</span>
                <h4 className="mt-4 text-lg font-bold text-slate-900">Full enterprise-grade rollout</h4>
                <p className="mt-3 text-sm text-slate-500 leading-relaxed">
                  From register cockpit to backend ledger, RetailOS ships with prebuilt Fastify endpoints, sharded Postgres partitions, and real-time analytics streams.
                </p>
                <ul className="mt-5 space-y-3 text-sm text-slate-600">
                  <li className="flex items-start gap-2"><span className="mt-1 h-2 w-2 rounded-full bg-purple-600" /> Modular register controls</li>
                  <li className="flex items-start gap-2"><span className="mt-1 h-2 w-2 rounded-full bg-pink-500" /> Precision inventory telemetry</li>
                  <li className="flex items-start gap-2"><span className="mt-1 h-2 w-2 rounded-full bg-slate-800" /> Scalable loyalty engine</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INTERACTIVE ROI TERMINAL */}
      <section id="roi-terminal" className="scroll-mt-24">
        <div className="bg-white/70 backdrop-blur-xl border border-white/60 rounded-3xl p-6 md:p-10 shadow-[0_8px_32px_0_rgba(229,198,193,0.22)] relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-bl from-pink-300/10 via-transparent to-transparent rounded-full pointer-events-none"></div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-5 space-y-6 flex flex-col justify-between">
              <div>
                <span className="text-pink-600 font-mono text-xs tracking-widest uppercase block mb-2 font-bold">ROI Simulator</span>
                <h2 className="font-sans font-bold text-2xl md:text-3xl text-slate-800">
                  Calculate Your Enterprise Performance Boost
                </h2>
                <p className="text-slate-500 text-xs sm:text-sm mt-3 leading-relaxed">
                  Adjust transaction levels to calculate projected annual leakage recovery, millisecond fastify API optimizations, and stock revenue preservation.
                </p>
              </div>

              {/* SLIDERS */}
              <div className="space-y-5 pt-4">
                <div>
                  <div className="flex justify-between text-xs font-mono mb-2">
                    <span className="text-slate-500 font-semibold">Monthly Transaction Volume</span>
                    <span className="text-purple-600 font-bold">${roiVol.toLocaleString()}</span>
                  </div>
                  <input
                    type="range"
                    min="10000"
                    max="1000000"
                    step="10000"
                    value={roiVol}
                    onChange={(e) => setRoiVol(Number(e.target.value))}
                    className="w-full accent-purple-600 cursor-pointer h-2 bg-slate-100 rounded-lg appearance-none"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs font-mono mb-2">
                    <span className="text-slate-500 font-semibold">Average Basket Checkout Cost</span>
                    <span className="text-pink-600 font-bold">${roiBasket}</span>
                  </div>
                  <input
                    type="range"
                    min="10"
                    max="500"
                    step="5"
                    value={roiBasket}
                    onChange={(e) => setRoiBasket(Number(e.target.value))}
                    className="w-full accent-pink-500 cursor-pointer h-2 bg-slate-100 rounded-lg appearance-none"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs font-mono mb-2">
                    <span className="text-slate-500 font-semibold">Legacy Leakage Percentage</span>
                    <span className="text-[#E06D5E] font-bold">{roiLeakage}%</span>
                  </div>
                  <input
                    type="range"
                    min="0.5"
                    max="15"
                    step="0.1"
                    value={roiLeakage}
                    onChange={(e) => setRoiLeakage(Number(e.target.value))}
                    className="w-full accent-[#E06D5E] cursor-pointer h-2 bg-slate-100 rounded-lg appearance-none"
                  />
                </div>
              </div>
            </div>

            {/* RESULTS CARDS */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4 items-stretch">
              <div className="bg-white/90 border border-[#E5C6C1]/30 rounded-2xl p-6 flex flex-col justify-between hover:border-pink-300 transition duration-300 shadow-sm">
                <div>
                  <div className="bg-pink-500/10 p-2.5 rounded-lg w-fit mb-4">
                    <Coins className="w-6 h-6 text-pink-500" />
                  </div>
                  <h4 className="text-xs font-mono text-slate-500 uppercase tracking-wider font-bold">Projected Recovered Net Savings</h4>
                </div>
                <div className="pt-6">
                  <span className="text-2xl sm:text-3xl font-sans font-bold text-slate-800 block">
                    ${computedMetrics.netSavings.toLocaleString()}
                  </span>
                  <span className="text-[10px] font-mono text-pink-600 block mt-1 font-semibold">
                    82% Recovery Rate of Leakages
                  </span>
                </div>
              </div>

              <div className="bg-white/90 border border-[#E5C6C1]/30 rounded-2xl p-6 flex flex-col justify-between hover:border-purple-300 transition duration-300 shadow-sm">
                <div>
                  <div className="bg-purple-500/10 p-2.5 rounded-lg w-fit mb-4">
                    <Cpu className="w-6 h-6 text-purple-500" />
                  </div>
                  <h4 className="text-xs font-mono text-slate-500 uppercase tracking-wider font-bold">Fastify Response Boost</h4>
                </div>
                <div className="pt-6">
                  <span className="text-2xl sm:text-3xl font-sans font-bold text-slate-800 block">
                    {computedMetrics.responseTimeMs}ms
                  </span>
                  <span className="text-[10px] font-mono text-purple-600 block mt-1 font-semibold">
                    Non-Blocking Stream IO Mode
                  </span>
                </div>
              </div>

              <div className="bg-white/90 border border-[#E5C6C1]/30 rounded-2xl p-6 flex flex-col justify-between hover:border-[#E06D5E]/50 transition duration-300 shadow-sm">
                <div>
                  <div className="bg-[#E06D5E]/10 p-2.5 rounded-lg w-fit mb-4">
                    <Package className="w-6 h-6 text-[#E06D5E]" />
                  </div>
                  <h4 className="text-xs font-mono text-slate-500 uppercase tracking-wider font-bold">Inventory Saved Revenue</h4>
                </div>
                <div className="pt-6">
                  <span className="text-2xl sm:text-3xl font-sans font-bold text-slate-800 block">
                    ${computedMetrics.inventoryRev.toLocaleString()}
                  </span>
                  <span className="text-[10px] font-mono text-[#E06D5E] block mt-1 font-semibold">
                    4.5% Wastage Overhaul Savings
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* LIVE PIPE SCHEMATIC ENGINE */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* PIPELINE STAGES */}
        <div className="lg:col-span-8 bg-white/70 backdrop-blur-xl border border-white/60 rounded-3xl p-6 md:p-8 flex flex-col justify-between shadow-[0_8px_32px_0_rgba(229,198,193,0.22)]">
          <div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div>
                <span className="text-pink-600 font-mono text-xs tracking-widest uppercase block font-bold">Live Data Telemetry</span>
                <h3 className="font-sans font-bold text-xl md:text-2xl mt-1 text-slate-800">
                  Unified Ingestion Schematic Flow
                </h3>
              </div>
              <button
                onClick={handleSimulatePipe}
                disabled={pipelineActive}
                className="bg-gradient-to-r from-purple-600 to-pink-500 hover:opacity-95 text-white font-semibold text-xs py-2.5 px-4 rounded-lg flex items-center justify-center gap-1.5 transition cursor-pointer disabled:opacity-50 h-11 sm:h-9 shadow-sm"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${pipelineActive ? 'animate-spin' : ''}`} />
                <span>Simulate Data Burst</span>
              </button>
            </div>

            {/* PATHWAY GRID - Fluid responsive matrix */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 relative mt-10">
              {[
                { title: 'POS Node Input', icon: ShoppingCart, desc: 'Ingesting 120 checkout payloads/s', color: 'from-pink-500 to-purple-500' },
                { title: 'Fastify Endpoint', icon: Cpu, desc: 'JWT security checks & validations', color: 'from-purple-500 to-indigo-500' },
                { title: 'Prisma Client', icon: Database, desc: 'Query pooling & connection sharding', color: 'from-indigo-500 to-blue-500' },
                { title: 'PostgreSQL Storage', icon: Server, desc: 'Partitioned commits & safe ledger log', color: 'from-blue-500 to-pink-500' },
              ].map((step, idx) => {
                const Icon = step.icon;
                const isCurrent = pipelineStep === idx;
                const hasPassed = pipelineStep > idx;
                return (
                  <div
                    key={step.title}
                    className={`p-4 rounded-xl border relative transition-all duration-300 ${
                      isCurrent
                        ? 'bg-indigo-50/50 border-indigo-300 shadow-md'
                        : hasPassed
                        ? 'bg-emerald-50/50 border-emerald-300'
                        : 'bg-white border-[#E5C6C1]/30 shadow-sm'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div
                        className={`p-2 rounded-lg ${
                          isCurrent || hasPassed
                            ? 'bg-gradient-to-tr ' + step.color + ' text-white'
                            : 'bg-slate-100 text-slate-400'
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                      </div>
                      <span className="text-[10px] font-mono text-slate-400">STAGE {idx + 1}</span>
                    </div>
                    <h4 className={`text-xs font-bold ${isCurrent ? 'text-indigo-600 font-bold' : 'text-slate-800'}`}>
                      {step.title}
                    </h4>
                    <p className="text-[10px] text-slate-500 mt-1 leading-relaxed">{step.desc}</p>

                    {/* Connector indicator */}
                    {idx < 3 && (
                      <div className="hidden lg:block absolute -right-3.5 top-1/2 -translate-y-1/2 z-10">
                        <ArrowRight className={`w-3.5 h-3.5 ${hasPassed ? 'text-pink-500' : 'text-slate-300'}`} />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="text-[10px] text-slate-400 font-mono flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 mt-6 pt-4 border-t border-[#E5C6C1]/30">
            <span>Target Node Cluster: AWS-EAST-SHARD-04</span>
            <span>Database Engine: PostgreSQL v16.3</span>
          </div>
        </div>

        {/* PRISMA LOG CONSOLE */}
        <div className="lg:col-span-4 bg-white/70 backdrop-blur-xl border border-white/60 rounded-3xl p-5 flex flex-col justify-between shadow-[0_8px_32px_0_rgba(229,198,193,0.22)]">
          <div>
            <div className="flex items-center justify-between mb-3 pb-2 border-b border-[#E5C6C1]/30">
              <div className="flex items-center gap-2">
                <Terminal className="w-4 h-4 text-pink-500" />
                <span className="font-mono text-xs font-bold text-slate-800">Prisma &amp; Fastify Console</span>
              </div>
              <span className="text-[10px] font-mono text-pink-500 uppercase tracking-wider animate-pulse font-bold">
                Live Ticker
              </span>
            </div>

            <div className="h-64 overflow-y-auto space-y-1.5 font-mono text-[10px] leading-relaxed text-slate-700 pr-2">
              {logs.map((log, idx) => (
                <div key={idx} className="flex gap-1.5">
                  <span className="text-slate-400 shrink-0 select-none">[{1256 + idx}]</span>
                  <span>{log}</span>
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={() =>
              setLogs(['Console cleared manually.', 'Ready for incoming payloads...'])
            }
            className="text-[10px] font-mono text-slate-400 hover:text-slate-700 underline mt-4 text-left cursor-pointer"
          >
            Clear Console Logs
          </button>
        </div>
      </section>

      {/* PRODUCTION ARCHITECTURE SCHEMA TOGGLE */}
      <section className="bg-white/70 backdrop-blur-xl border border-white/60 rounded-3xl p-6 md:p-8 shadow-[0_8px_32px_0_rgba(229,198,193,0.22)]">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div>
            <span className="text-pink-600 font-mono text-xs tracking-widest uppercase block font-bold">Tech Stack</span>
            <h3 className="font-sans font-bold text-xl md:text-2xl mt-1 text-slate-800">
              Production Architecture Blueprint
            </h3>
          </div>

          {/* Schema Tabs */}
          <div className="flex rounded-lg bg-slate-100 p-1 border border-[#E5C6C1]/40 self-start">
            {[
              { id: 'fastify', label: 'Fastify API' },
              { id: 'prisma', label: 'Prisma Client' },
              { id: 'postgres', label: 'PostgreSQL Index' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setSchemaTab(tab.id as any)}
                className={`text-xs px-3.5 py-1.5 rounded-md font-semibold cursor-pointer transition ${
                  schemaTab === tab.id
                    ? 'bg-gradient-to-r from-purple-600 to-pink-500 text-white shadow-sm'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Code Window */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 overflow-x-auto relative shadow-inner">
          <div className="absolute top-4 right-4 text-[10px] font-mono text-slate-400 uppercase tracking-widest select-none bg-slate-800 px-2 py-1 rounded">
            {schemaTab === 'fastify' && 'REST Controller'}
            {schemaTab === 'prisma' && 'Data Relations'}
            {schemaTab === 'postgres' && 'Raw Query Index'}
          </div>
          <pre className="font-mono text-xs text-pink-200 leading-6">
            <code>{SCHEMA_CODES[schemaTab]}</code>
          </pre>
        </div>
      </section>

      {/* TRIPLE-TIER LICENSING ARRAY */}
      <section className="space-y-10">
        <div className="text-center space-y-3">
          <span className="text-pink-600 font-mono text-xs tracking-widest uppercase block font-bold">Flexible Tiers</span>
          <h3 className="font-sans font-bold text-2xl md:text-3xl text-slate-800">
            Select Your Operational Footprint
          </h3>
          <p className="text-slate-500 text-xs sm:text-sm max-w-2xl mx-auto font-light">
            Choose the deployment configuration that mirrors your geographic store density and peak data throughput.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {[
            { name: 'Core Starter', price: '$249', limit: 'Up to 3 registers', color: 'border-[#E5C6C1]/30 shadow-sm' },
            {
              name: 'Regional Pro',
              price: '$899',
              limit: 'Up to 20 registers',
              color: 'border-purple-300 shadow-[0_8px_32px_0_rgba(139,92,246,0.15)] bg-purple-50/5',
              popular: true,
            },
            {
              name: 'Global Enterprise',
              price: 'Custom',
              limit: 'Unlimited registers',
              color: 'border-[#E06D5E]/50 shadow-[0_8px_32px_0_rgba(224,109,94,0.15)]',
            },
          ].map((tier) => (
            <div
              key={tier.name}
              className={`bg-white/70 backdrop-blur-xl border rounded-2xl p-6 flex flex-col justify-between relative hover:border-slate-400 transition duration-300 ${tier.color}`}
            >
              {tier.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-purple-600 to-pink-500 text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow-sm">
                  Recommended
                </span>
              )}

              <div className="space-y-4">
                <div>
                  <h4 className="font-sans font-bold text-lg text-slate-800">{tier.name}</h4>
                  <p className="text-xs text-slate-400 mt-1">{tier.limit}</p>
                </div>

                <div className="pt-2">
                  <span className="text-3xl font-sans font-bold text-slate-800">{tier.price}</span>
                  {tier.price !== 'Custom' && <span className="text-slate-500 text-xs font-light"> / mo</span>}
                </div>

                <ul className="text-xs text-slate-600 space-y-2.5 pt-4">
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-pink-500 shrink-0" /> Fastify Endpoint Access
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-pink-500 shrink-0" /> PostgreSQL Persistent Ledger
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-pink-500 shrink-0" /> Real-time Inventory tracking
                  </li>
                  {tier.name !== 'Core Starter' && (
                    <>
                      <li className="flex items-center gap-2">
                        <Check className="w-3.5 h-3.5 text-pink-500 shrink-0" /> VIP Loyalty Engine
                      </li>
                      <li className="flex items-center gap-2">
                        <Check className="w-3.5 h-3.5 text-pink-500 shrink-0" /> Advanced Telemetry Analytics
                      </li>
                    </>
                  )}
                </ul>
              </div>

              <button
                onClick={() => handleRequestDashboardView(0)}
                className="w-full bg-slate-800 hover:bg-slate-900 text-white text-xs font-semibold py-3 px-4 rounded-lg transition mt-8 cursor-pointer h-11"
              >
                Select {tier.name} Tier
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ SYSTEM ACCORDION */}
      <section className="max-w-4xl mx-auto space-y-8">
        <div className="text-center space-y-3">
          <span className="text-pink-600 font-mono text-xs tracking-widest uppercase block font-bold">Got Questions?</span>
          <h3 className="font-sans font-bold text-2xl text-slate-800">System Integration FAQ</h3>
        </div>

        <div className="space-y-3">
          {FAQS.map((faq, idx) => (
            <div
              key={idx}
              className="bg-white/70 backdrop-blur-xl border border-[#E5C6C1]/30 rounded-xl overflow-hidden transition duration-200 shadow-sm"
            >
              <button
                onClick={() => setFaqActive(faqActive === idx ? null : idx)}
                className="w-full text-left px-5 py-4 flex items-center justify-between text-slate-700 hover:text-slate-900 font-semibold text-sm md:text-base cursor-pointer h-14"
              >
                <span>{faq.q}</span>
                <ChevronRight
                  className={`w-4 h-4 text-slate-400 transition-transform duration-300 ${
                    faqActive === idx ? 'rotate-90 text-pink-500' : ''
                  }`}
                />
              </button>
              {faqActive === idx && (
                <div className="px-5 pb-4 text-xs md:text-sm text-slate-500 leading-relaxed border-t border-[#E5C6C1]/10 pt-3">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* GLOBAL FOOTER */}
      <footer className="bg-white/80 border border-[#E5C6C1]/40 p-8 rounded-3xl text-slate-500 shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-2">
              <div className="bg-gradient-to-tr from-purple-600 to-pink-500 p-2 rounded-lg">
                <Cpu className="w-5 h-5 text-white" />
              </div>
              <span className="font-sans font-bold text-slate-800 text-base">RetailOS</span>
            </div>
            <p className="text-xs text-slate-500 max-w-xs leading-relaxed">
              Flagship POS &amp; supply chain telemetry networks. Empowering smart registers with unified Fastify endpoints and sharded Postgres engines.
            </p>

            {/* NEWSLETTER FORM */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (newsletterEmail) {
                  setNewsletterSuccess(true);
                  triggerAlert('success', 'Secure Connection Established. Registered.');
                }
              }}
              className="pt-2 max-w-sm"
            >
              <label className="text-[10px] font-mono uppercase text-slate-400 tracking-wider block mb-1 font-bold">
                Security Newsletter
              </label>
              <div className="flex gap-2">
                <input
                  type="email"
                  required
                  placeholder="operator@security.net"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  className="bg-white border border-[#E5C6C1]/50 text-xs px-3 py-2 rounded-lg text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-pink-300 focus:border-pink-400 w-full h-11"
                />
                <button
                  type="submit"
                  className="bg-slate-800 hover:bg-slate-900 text-white text-xs px-4 py-2 rounded-lg transition shrink-0 cursor-pointer h-11 font-bold"
                >
                  Join
                </button>
              </div>
              {newsletterSuccess && (
                <span className="text-[10px] font-mono text-emerald-600 mt-2 block font-semibold">
                  ✓ Secure Connection Established
                </span>
              )}
            </form>
          </div>

          <div>
            <h4 className="text-xs font-mono uppercase text-slate-800 tracking-wider mb-4 font-bold">Core Platform</h4>
            <ul className="text-xs space-y-2.5">
              <li className="hover:text-pink-600 cursor-pointer transition" onClick={() => handleRequestDashboardView(0)}>
                Billing Kiosk
              </li>
              <li className="hover:text-pink-600 cursor-pointer transition" onClick={() => handleRequestDashboardView(1)}>
                Stock Compass
              </li>
              <li className="hover:text-pink-600 cursor-pointer transition" onClick={() => handleRequestDashboardView(2)}>
                Loyalty Segments
              </li>
              <li className="hover:text-pink-600 cursor-pointer transition" onClick={() => handleRequestDashboardView(3)}>
                Transit Telemetry
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-mono uppercase text-slate-800 tracking-wider mb-4 font-bold">Security</h4>
            <ul className="text-xs space-y-2.5 text-slate-500">
              <li>MFA Handshakes</li>
              <li>AES-256 Wrapping</li>
              <li>HSM Chip Keys</li>
              <li>Security Audits</li>
            </ul>
          </div>
        </div>
      </footer>
    </div>
  );
}
