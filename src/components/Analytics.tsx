import React from 'react';
import { motion } from 'framer-motion';
import { Activity, BarChart3, CloudRain, Cpu, Globe, Rocket, ShieldCheck, Zap } from 'lucide-react';

const stats = [
  {
    title: "Conversion Engine",
    value: "84.2%",
    trend: "+12.4%",
    description: "Precision-tuned user pathways.",
    icon: Zap,
    size: "large"
  },
  {
    title: "Traffic Precision",
    value: "99.9%",
    trend: "Live",
    description: "Clean data streams only.",
    icon: Globe,
    size: "small"
  },
  {
    title: "Load Velocity",
    value: "1.2s",
    trend: "Optimal",
    description: "Zero friction delivery.",
    icon: Rocket,
    size: "small"
  },
  {
    title: "User Retention",
    value: "72%",
    trend: "+8%",
    description: "Built for sticky engagement.",
    icon: Activity,
    size: "medium"
  },
  {
    title: "System Integrity",
    value: "100%",
    trend: "Encrypted",
    description: "Enterprise-grade security.",
    icon: ShieldCheck,
    size: "medium"
  }
];

export function Analytics() {
  return (
    <section id="analytics" className="py-32 px-6 md:px-16 lg:px-24 bg-[#0a0a0a] relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="mb-20">
          <div className="liquid-glass rounded-full px-4 py-1.5 text-xs font-mono tracking-widest text-white/40 mb-8 inline-block uppercase">
            // Intelligence.01
          </div>
          <h2 className="text-4xl md:text-6xl font-heading italic text-white/90 tracking-tight leading-[0.9] mb-8">
            Advanced <span className="text-white/50">Performance</span> <br />Analytics
          </h2>
          <p className="text-white/40 max-w-xl font-body text-lg leading-relaxed">
            Every interaction is captured, measured, and optimized. We don't just build websites; we build precision instruments.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {/* Big Feature Card */}
          <div className="md:col-span-2 md:row-span-2 liquid-glass rounded-[2rem] p-10 border border-white/5 relative group overflow-hidden">
            <div className="absolute top-0 right-0 p-8">
              <Zap className="w-8 h-8 text-white/20 group-hover:text-white/40 transition-colors" />
            </div>
            <div className="relative z-10 flex flex-col h-full justify-between">
              <div>
                <h3 className="text-xl font-mono text-white/30 uppercase tracking-widest mb-4">Conversion Engine</h3>
                <div className="text-7xl font-heading italic text-white mb-4">84.2%</div>
                <div className="flex items-center gap-2 text-emerald-400 font-mono text-sm mb-8">
                  <Activity className="w-4 h-4" />
                  +12.4% vs Previous Period
                </div>
              </div>
              <div className="space-y-6">
                <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: "84.2%" }}
                    transition={{ duration: 1.5, ease: "circOut" }}
                    className="h-full bg-white/30" 
                  />
                </div>
                <p className="text-white/40 font-body text-sm max-w-xs">
                  A high-velocity conversion pipeline optimized for enterprise lead generation.
                </p>
              </div>
            </div>
          </div>

          {/* Small Cards */}
          <div className="liquid-glass rounded-[2rem] p-8 border border-white/5 flex flex-col justify-between group">
             <div className="flex justify-between items-start mb-12">
               <Globe className="w-6 h-6 text-white/20" />
               <span className="text-[10px] font-mono text-emerald-400 uppercase tracking-tighter ring-1 ring-emerald-400/20 px-2 py-0.5 rounded-full">Live</span>
             </div>
             <div>
               <div className="text-3xl font-heading italic text-white mb-1">99.9%</div>
               <div className="text-[10px] font-mono text-white/30 uppercase tracking-widest">Traffic Precision</div>
             </div>
          </div>

          <div className="liquid-glass rounded-[2rem] p-8 border border-white/5 flex flex-col justify-between group">
             <div className="flex justify-between items-start mb-12">
               <Rocket className="w-6 h-6 text-white/20" />
               <span className="text-[10px] font-mono text-white/30 uppercase tracking-tighter px-2 py-0.5 rounded-full bg-white/5">Auto</span>
             </div>
             <div>
               <div className="text-3xl font-heading italic text-white mb-1">1.2s</div>
               <div className="text-[10px] font-mono text-white/30 uppercase tracking-widest">Load Velocity</div>
             </div>
          </div>

          {/* Medium Cards */}
          <div className="md:col-span-2 liquid-glass rounded-[2rem] p-8 border border-white/5 flex items-center justify-between group overflow-hidden relative">
            <div className="relative z-10">
              <h3 className="text-lg font-heading italic text-white/80 mb-1">User Retention</h3>
              <div className="text-4xl font-heading italic text-white mb-4">72% <span className="text-emerald-400 text-sm font-mono">+8%</span></div>
              <p className="text-white/30 text-xs font-body max-w-[180px]">Built for sticky engagement and long-term brand loyalty.</p>
            </div>
            <div className="relative z-10">
              <div className="flex gap-2 items-end">
                {[40, 70, 45, 90, 65, 80, 50].map((h, i) => (
                  <motion.div 
                    key={i}
                    initial={{ height: 0 }}
                    whileInView={{ height: h }}
                    transition={{ delay: i * 0.1 }}
                    className="w-2 bg-white/10 rounded-t-sm"
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
