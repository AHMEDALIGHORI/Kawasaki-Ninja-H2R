import { motion } from 'motion/react';
import { useState, useRef } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, AreaChart, Area } from 'recharts';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import ModelViewer from '../components/ModelViewer';

gsap.registerPlugin(ScrollTrigger);

export default function Specifications() {
  const [compareModel, setCompareModel] = useState<string | null>(null);
  const [activeMetric, setActiveMetric] = useState<string>("Power (HP)");
  const [activeHistoryMetric, setActiveHistoryMetric] = useState<string>("Power (HP)");
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.fromTo('.header-content',
      { opacity: 0, y: -50 },
      { opacity: 1, y: 0, duration: 1, ease: "power3.out" }
    );

    const specCards = gsap.utils.toArray('.spec-card');
    specCards.forEach((card: any, i) => {
      gsap.fromTo(card,
        { opacity: 0, y: 50, scale: 0.95 },
        {
          opacity: 1, y: 0, scale: 1, duration: 0.8, ease: "power2.out",
          scrollTrigger: {
            trigger: card,
            start: "top 85%",
          }
        }
      );
    });

    const chartCards = gsap.utils.toArray('.chart-card');
    chartCards.forEach((card: any, i) => {
      gsap.fromTo(card,
        { opacity: 0, y: 50 },
        {
          opacity: 1, y: 0, duration: 0.8, ease: "power2.out",
          scrollTrigger: {
            trigger: card,
            start: "top 85%",
          }
        }
      );
    });
  }, { scope: containerRef });

  const models = ["None", "Ninja H2 (Street)", "Ninja ZX-10R", "GPZ900R (1984)"];

  const specsData = [
    {
      category: "Engine",
      items: [
        { label: "Engine Type", "Ninja H2R": "Liquid-cooled, 4-stroke In-Line Four with Supercharger", "Ninja H2 (Street)": "Liquid-cooled, 4-stroke In-Line Four with Supercharger", "Ninja ZX-10R": "Liquid-cooled, 4-stroke In-Line Four", "GPZ900R (1984)": "Liquid-cooled, 4-stroke In-Line Four" },
        { label: "Displacement", "Ninja H2R": "998 cc", "Ninja H2 (Street)": "998 cc", "Ninja ZX-10R": "998 cc", "GPZ900R (1984)": "908 cc" },
        { label: "Compression Ratio", "Ninja H2R": "8.3:1", "Ninja H2 (Street)": "8.5:1", "Ninja ZX-10R": "13.0:1", "GPZ900R (1984)": "11.0:1" },
        { label: "Transmission", "Ninja H2R": "6-speed, dog-ring", "Ninja H2 (Street)": "6-speed, dog-ring", "Ninja ZX-10R": "6-speed, return", "GPZ900R (1984)": "6-speed, return" },
      ]
    },
    {
      category: "Performance",
      items: [
        { label: "Maximum Power", "Ninja H2R": "310 HP / 14,000 rpm", "Ninja H2 (Street)": "228 HP / 11,500 rpm", "Ninja ZX-10R": "203 HP / 13,200 rpm", "GPZ900R (1984)": "115 HP / 9,500 rpm" },
        { label: "With Ram Air", "Ninja H2R": "326 HP / 14,000 rpm", "Ninja H2 (Street)": "242 HP / 11,500 rpm", "Ninja ZX-10R": "213 HP / 13,200 rpm", "GPZ900R (1984)": "N/A" },
        { label: "Maximum Torque", "Ninja H2R": "165 N•m / 12,500 rpm", "Ninja H2 (Street)": "141.7 N•m / 11,000 rpm", "Ninja ZX-10R": "114.9 N•m / 11,400 rpm", "GPZ900R (1984)": "85.3 N•m / 8,500 rpm" },
      ]
    },
    {
      category: "Chassis & Suspension",
      items: [
        { label: "Frame Type", "Ninja H2R": "Trellis, high-tensile steel", "Ninja H2 (Street)": "Trellis, high-tensile steel", "Ninja ZX-10R": "Twin spar, cast aluminum", "GPZ900R (1984)": "Diamond, steel" },
        { label: "Front Brakes", "Ninja H2R": "Dual radial-mount Brembo Stylema®", "Ninja H2 (Street)": "Dual radial-mount Brembo Stylema®", "Ninja ZX-10R": "Dual radial-mount Brembo M50", "GPZ900R (1984)": "Dual disc, 1-piston calipers" },
      ]
    },
    {
      category: "Dimensions",
      items: [
        { label: "Curb Weight", "Ninja H2R": "476.3 lb", "Ninja H2 (Street)": "524.8 lb", "Ninja ZX-10R": "456.4 lb", "GPZ900R (1984)": "557.7 lb" },
        { label: "Top Speed (Est.)", "Ninja H2R": "240+ mph (386+ km/h)", "Ninja H2 (Street)": "209 mph (337 km/h)", "Ninja ZX-10R": "186 mph (299 km/h)", "GPZ900R (1984)": "151 mph (243 km/h)" },
      ]
    }
  ];

  const rawPerformanceData = {
    "Power (HP)": { "Ninja H2R": 310, "Ninja H2 (Street)": 228, "Ninja ZX-10R": 203, "GPZ900R (1984)": 115 },
    "Torque (Nm)": { "Ninja H2R": 165, "Ninja H2 (Street)": 141.7, "Ninja ZX-10R": 114.9, "GPZ900R (1984)": 85.3 },
    "Weight (lb)": { "Ninja H2R": 476.3, "Ninja H2 (Street)": 524.8, "Ninja ZX-10R": 456.4, "GPZ900R (1984)": 557.7 },
    "Top Speed (mph)": { "Ninja H2R": 240, "Ninja H2 (Street)": 209, "Ninja ZX-10R": 186, "GPZ900R (1984)": 151 }
  };

  const metrics = Object.keys(rawPerformanceData);

  const chartData = [
    {
      name: "Ninja H2R",
      value: rawPerformanceData[activeMetric as keyof typeof rawPerformanceData]["Ninja H2R"],
      fill: "#10b981" // emerald-500
    }
  ];

  if (compareModel && compareModel !== "None") {
    chartData.push({
      name: compareModel,
      value: rawPerformanceData[activeMetric as keyof typeof rawPerformanceData][compareModel as keyof typeof rawPerformanceData["Power (HP)"]],
      fill: "#f59e0b" // amber-500
    });
  }

  // Historical Data for Lineage Trends
  const historyData = [
    { year: "1971", model: "750 H2 Mach IV", "Power (HP)": 74, "Top Speed (mph)": 120 },
    { year: "1990", model: "Ninja ZX-11", "Power (HP)": 145, "Top Speed (mph)": 176 },
    { year: "2000", model: "Ninja ZX-12R", "Power (HP)": 178, "Top Speed (mph)": 186 },
    { year: "2006", model: "Ninja ZX-14", "Power (HP)": 190, "Top Speed (mph)": 186 },
    { year: "2015", model: "Ninja H2R (Gen 1)", "Power (HP)": 310, "Top Speed (mph)": 240 },
    { year: "2024", model: "Ninja H2R (Current)", "Power (HP)": 326, "Top Speed (mph)": 249 }
  ];
  const historyMetrics = ["Power (HP)", "Top Speed (mph)"];

  const CustomHistoryTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-zinc-900/90 border border-zinc-700 p-3 rounded-lg shadow-xl font-mono">
          <p className="text-zinc-400 text-xs mb-1">{label} - <span className="text-zinc-200">{payload[0].payload.model}</span></p>
          <p className="text-emerald-500 font-bold text-lg">
            {payload[0].value} <span className="text-xs text-emerald-700">{activeHistoryMetric.includes('HP') ? 'HP' : 'mph'}</span>
          </p>
        </div>
      );
    }
    return null;
  };

  const scrollToSection = (category: string) => {
    const parentId = `card-${category.replace(/\s+/g, '-').toLowerCase()}`;
    const targetId = `spec-${category.replace(/\s+/g, '-').toLowerCase()}`;
    const parentElement = document.getElementById(parentId);
    const targetElement = document.getElementById(targetId);
    
    if (parentElement && targetElement) {
      const y = parentElement.getBoundingClientRect().top + window.scrollY - 100;
      window.scrollTo({ top: y, behavior: 'smooth' });

      gsap.fromTo(targetElement, 
        { 
          boxShadow: "0 8px 32px 0 rgba(0, 0, 0, 0.4), inset 0 0 0 1px rgba(255, 255, 255, 0.05)", 
          borderColor: "rgba(255, 255, 255, 0.1)" 
        },
        { 
          boxShadow: "0 0 30px 5px rgba(16,185,129,0.6), inset 0 0 0 1px rgba(16,185,129,0.5)", 
          borderColor: "rgba(16,185,129,0.8)", 
          duration: 0.4, 
          yoyo: true, 
          repeat: 3, 
          ease: "power1.inOut" 
        }
      );
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0, transition: { type: "spring", stiffness: 100 } }
  };

  return (
    <div ref={containerRef} className="pt-12 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="header-content text-center mb-12 liquid-glass p-10 rounded-3xl relative">
          <div className="absolute top-4 left-4 screw"></div>
          <div className="absolute top-4 right-4 screw"></div>
          <div className="absolute bottom-4 left-4 screw"></div>
          <div className="absolute bottom-4 right-4 screw"></div>

          <motion.h1 
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, type: "spring", bounce: 0.5 }}
            className="text-5xl md:text-7xl font-black uppercase italic tracking-tighter mb-6 drop-shadow-md"
          >
            Technical <span className="led-text">Specs</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-xl text-zinc-300 max-w-2xl mx-auto drop-shadow-sm"
          >
            The raw numbers behind the most powerful production motorcycle. Compare against other legends.
          </motion.p>
        </div>

        {/* Comparison Selector */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="mb-8 flex flex-col items-center"
        >
          <div className="text-xs font-bold text-zinc-400 uppercase tracking-widest mb-4 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-amber-500 shadow-[0_0_8px_#f59e0b] animate-pulse"></span>
            Select Comparison Target
          </div>
          <div 
            className="flex flex-wrap justify-center gap-3 bg-zinc-900/80 p-3 rounded-2xl border border-zinc-800 shadow-[inset_0_0_20px_rgba(0,0,0,0.8)]"
            role="group"
            aria-label="Comparison target models"
          >
            {models.map(model => (
              <button
                key={model}
                onClick={() => setCompareModel(model === "None" ? null : model)}
                aria-pressed={(model === "None" && compareModel === null) || compareModel === model}
                className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold uppercase tracking-wider transition-all focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 focus:ring-offset-zinc-900 ${
                  (model === "None" && compareModel === null) || compareModel === model
                    ? 'physical-button text-zinc-50 shadow-[0_0_15px_rgba(16,185,129,0.4)]'
                    : 'bg-zinc-800 text-zinc-400 hover:bg-zinc-700 hover:text-zinc-200 shadow-[inset_0_2px_4px_rgba(0,0,0,0.4)] border border-zinc-700/50'
                }`}
              >
                {model}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Quick Jump Navigation */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="mb-12 flex flex-col items-center"
        >
          <div 
            className="flex flex-wrap justify-center gap-3"
            role="navigation"
            aria-label="Quick jump to specification categories"
          >
            {specsData.map(section => (
              <button
                key={`nav-${section.category}`}
                onClick={() => scrollToSection(section.category)}
                aria-label={`Scroll to ${section.category} section`}
                className="px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider bg-zinc-900/80 text-zinc-400 hover:bg-zinc-800 hover:text-emerald-400 border border-zinc-800 hover:border-emerald-500/50 transition-all shadow-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                {section.category}
              </button>
            ))}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {specsData.map((section, sIdx) => (
            <div 
              key={section.category}
              id={`card-${section.category.replace(/\s+/g, '-').toLowerCase()}`}
              className="spec-card brushed-metal p-4 rounded-[2rem] shadow-2xl"
            >
              <div className="flex justify-between items-center mb-4 px-2">
                <div className="flex gap-2">
                  <div className="screw"></div>
                  <div className="screw"></div>
                </div>
                <h2 
                  onClick={() => scrollToSection(section.category)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      scrollToSection(section.category);
                    }
                  }}
                  role="button"
                  tabIndex={0}
                  aria-label={`Highlight ${section.category} section`}
                  className="text-sm font-bold uppercase tracking-widest text-zinc-300 drop-shadow-md cursor-pointer hover:text-emerald-400 transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 focus:ring-offset-zinc-900 rounded-md px-2 py-1"
                  title="Click to highlight section"
                >
                  {section.category}
                </h2>
                <div className="flex gap-2">
                  <div className="screw"></div>
                  <div className="screw"></div>
                </div>
              </div>
              
              <div 
                id={`spec-${section.category.replace(/\s+/g, '-').toLowerCase()}`}
                className="liquid-glass rounded-2xl p-6 relative overflow-hidden"
              >
                {/* Scanline effect */}
                <div className="absolute inset-0 bg-[linear-gradient(transparent_50%,rgba(0,0,0,0.25)_50%)] bg-[length:100%_4px] pointer-events-none"></div>
                
                {/* Column Headers for Comparison */}
                {compareModel && (
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-4 pb-4 mb-4 border-b-2 border-zinc-800 relative z-10">
                    <div className="hidden sm:block"></div>
                    <div className="text-[10px] font-bold text-emerald-500 uppercase tracking-widest">Ninja H2R</div>
                    <div className="text-[10px] font-bold text-amber-500 uppercase tracking-widest">{compareModel}</div>
                  </div>
                )}

                <motion.dl 
                  variants={containerVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  className="space-y-4 relative z-10"
                >
                  {section.items.map((item, iIdx) => (
                    <motion.div 
                      variants={itemVariants}
                      key={iIdx} 
                      className={`grid grid-cols-1 ${compareModel ? 'sm:grid-cols-3' : 'sm:grid-cols-3'} gap-2 sm:gap-4 pb-4 border-b border-emerald-900/30 last:border-0 last:pb-0 group`}
                    >
                      <dt className="text-xs font-bold text-emerald-700 uppercase tracking-widest group-hover:text-emerald-500 transition-colors flex items-center">
                        {item.label}
                      </dt>
                      
                      <dd className={`text-sm ${compareModel ? '' : 'sm:col-span-2'} font-mono led-text opacity-90 group-hover:opacity-100 transition-opacity`}>
                        {compareModel && <div className="text-[9px] text-emerald-900 uppercase mb-1 block sm:hidden">Ninja H2R</div>}
                        {item["Ninja H2R"]}
                      </dd>

                      {compareModel && (
                        <dd className="text-sm font-mono text-amber-400 opacity-90 group-hover:opacity-100 transition-opacity drop-shadow-[0_0_8px_rgba(251,191,36,0.5)]">
                          <div className="text-[9px] text-amber-900 uppercase mb-1 block sm:hidden">{compareModel}</div>
                          {item[compareModel as keyof typeof item]}
                        </dd>
                      )}
                    </motion.div>
                  ))}
                </motion.dl>
              </div>
            </div>
          ))}
        </div>

        {/* 3D Model Viewer Section */}
        <div className="mb-16">
          <div className="flex flex-col items-center mb-8">
            <h2 className="text-3xl font-black uppercase tracking-widest text-zinc-300 drop-shadow-md mb-2">
              Interactive <span className="led-text">3D Model</span>
            </h2>
            <p className="text-zinc-400 text-sm text-center max-w-2xl">
              Explore the Ninja H2R in a fully interactive 3D environment. Drag to rotate and scroll to zoom in and out to see the details.
            </p>
          </div>
          <ModelViewer />
        </div>

        {/* Performance Visualization Section */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-12 mb-16">
          {/* Current Comparison Chart */}
          <div className="chart-card brushed-metal p-4 rounded-[2rem] shadow-2xl">
            <div className="flex justify-between items-center mb-6 px-4 pt-2">
              <div className="flex gap-2">
                <div className="screw"></div>
                <div className="screw"></div>
              </div>
              <h2 className="text-xl font-black uppercase tracking-widest text-zinc-300 drop-shadow-md">
                Model <span className="led-text">Comparison</span>
              </h2>
              <div className="flex gap-2">
                <div className="screw"></div>
                <div className="screw"></div>
              </div>
            </div>

            <div className="liquid-glass rounded-2xl p-6 relative overflow-hidden">
              {/* Scanline effect */}
              <div className="absolute inset-0 bg-[linear-gradient(transparent_50%,rgba(0,0,0,0.25)_50%)] bg-[length:100%_4px] pointer-events-none z-0"></div>
              
              <div className="relative z-10 flex flex-col items-center mb-8">
                <div 
                  className="flex flex-wrap justify-center gap-2 bg-zinc-900/80 p-2 rounded-xl border border-zinc-800 shadow-[inset_0_0_15px_rgba(0,0,0,0.8)]"
                  role="group"
                  aria-label="Select metric to compare"
                >
                  {metrics.map(metric => (
                    <button
                      key={metric}
                      onClick={() => setActiveMetric(metric)}
                      aria-pressed={activeMetric === metric}
                      className={`px-3 py-1.5 rounded-lg text-[10px] sm:text-xs font-bold uppercase tracking-wider transition-all focus:outline-none focus:ring-2 focus:ring-emerald-500 ${
                        activeMetric === metric
                          ? 'physical-button text-zinc-50 shadow-[0_0_10px_rgba(16,185,129,0.3)]'
                          : 'bg-zinc-800 text-zinc-400 hover:bg-zinc-700 hover:text-zinc-200 shadow-[inset_0_1px_3px_rgba(0,0,0,0.4)] border border-zinc-700/50'
                      }`}
                    >
                      {metric}
                    </button>
                  ))}
                </div>
              </div>

              <div 
                className="relative z-10 h-[300px] w-full"
                role="img"
                aria-label={`Bar chart comparing ${activeMetric} between Ninja H2R and ${compareModel || 'itself'}`}
              >
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
                    <XAxis 
                      dataKey="name" 
                      stroke="#a1a1aa" 
                      tick={{ fill: '#a1a1aa', fontSize: 11, fontFamily: 'monospace' }} 
                      axisLine={{ stroke: '#3f3f46' }}
                      tickLine={{ stroke: '#3f3f46' }}
                    />
                    <YAxis 
                      stroke="#a1a1aa" 
                      tick={{ fill: '#a1a1aa', fontSize: 11, fontFamily: 'monospace' }}
                      axisLine={{ stroke: '#3f3f46' }}
                      tickLine={{ stroke: '#3f3f46' }}
                    />
                    <Tooltip 
                      cursor={{ fill: '#18181b', opacity: 0.4 }}
                      contentStyle={{ 
                        backgroundColor: 'rgba(9, 9, 11, 0.9)', 
                        borderColor: '#27272a',
                        borderRadius: '0.5rem',
                        boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.5)',
                        fontFamily: 'monospace'
                      }}
                      itemStyle={{ color: '#10b981', fontWeight: 'bold' }}
                      labelStyle={{ color: '#a1a1aa', marginBottom: '0.25rem' }}
                    />
                    <Bar dataKey="value" radius={[4, 4, 0, 0]} maxBarSize={80}>
                      {chartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.fill} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Historical Evolution Chart */}
          <div className="chart-card brushed-metal p-4 rounded-[2rem] shadow-2xl">
            <div className="flex justify-between items-center mb-6 px-4 pt-2">
              <div className="flex gap-2">
                <div className="screw"></div>
                <div className="screw"></div>
              </div>
              <h2 className="text-xl font-black uppercase tracking-widest text-zinc-300 drop-shadow-md">
                Hyperbike <span className="led-text">Lineage</span>
              </h2>
              <div className="flex gap-2">
                <div className="screw"></div>
                <div className="screw"></div>
              </div>
            </div>

            <div className="liquid-glass rounded-2xl p-6 relative overflow-hidden">
              {/* Scanline effect */}
              <div className="absolute inset-0 bg-[linear-gradient(transparent_50%,rgba(0,0,0,0.25)_50%)] bg-[length:100%_4px] pointer-events-none z-0"></div>
              
              <div className="relative z-10 flex flex-col items-center mb-8">
                <div 
                  className="flex flex-wrap justify-center gap-2 bg-zinc-900/80 p-2 rounded-xl border border-zinc-800 shadow-[inset_0_0_15px_rgba(0,0,0,0.8)]"
                  role="group"
                  aria-label="Select historical metric to view"
                >
                  {historyMetrics.map(metric => (
                    <button
                      key={metric}
                      onClick={() => setActiveHistoryMetric(metric)}
                      aria-pressed={activeHistoryMetric === metric}
                      className={`px-3 py-1.5 rounded-lg text-[10px] sm:text-xs font-bold uppercase tracking-wider transition-all focus:outline-none focus:ring-2 focus:ring-emerald-500 ${
                        activeHistoryMetric === metric
                          ? 'physical-button text-zinc-50 shadow-[0_0_10px_rgba(16,185,129,0.3)]'
                          : 'bg-zinc-800 text-zinc-400 hover:bg-zinc-700 hover:text-zinc-200 shadow-[inset_0_1px_3px_rgba(0,0,0,0.4)] border border-zinc-700/50'
                      }`}
                    >
                      {metric}
                    </button>
                  ))}
                </div>
              </div>

              <div 
                className="relative z-10 h-[300px] w-full"
                role="img"
                aria-label={`Area chart showing historical evolution of ${activeHistoryMetric} across Hyperbike lineage`}
              >
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={historyData} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                    <defs>
                      <linearGradient id="colorEmerald" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#10b981" stopOpacity={0.6}/>
                        <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
                    <XAxis 
                      dataKey="year" 
                      stroke="#a1a1aa" 
                      tick={{ fill: '#a1a1aa', fontSize: 11, fontFamily: 'monospace' }} 
                      axisLine={{ stroke: '#3f3f46' }}
                      tickLine={{ stroke: '#3f3f46' }}
                    />
                    <YAxis 
                      stroke="#a1a1aa" 
                      tick={{ fill: '#a1a1aa', fontSize: 11, fontFamily: 'monospace' }}
                      axisLine={{ stroke: '#3f3f46' }}
                      tickLine={{ stroke: '#3f3f46' }}
                    />
                    <Tooltip content={<CustomHistoryTooltip />} cursor={{ stroke: '#3f3f46', strokeWidth: 1, strokeDasharray: '3 3' }} />
                    <Area 
                      type="monotone" 
                      dataKey={activeHistoryMetric} 
                      stroke="#10b981" 
                      strokeWidth={3}
                      fillOpacity={1} 
                      fill="url(#colorEmerald)" 
                      activeDot={{ r: 6, fill: '#10b981', stroke: '#064e3b', strokeWidth: 2 }}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
