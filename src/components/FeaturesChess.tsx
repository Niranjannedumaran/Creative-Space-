import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

export function FeaturesChess() {
  return (
    <section id="work" className="py-24 px-6 md:px-16 lg:px-24 bg-black">
      <div className="max-w-7xl mx-auto">
        <div className="mb-20 text-center md:text-left">
          <div className="liquid-glass rounded-full px-3.5 py-1 text-xs font-medium text-white mb-6 inline-block">
            Capabilities
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading italic text-white tracking-tight leading-[0.9]">
            Pro features. Zero complexity.
          </h2>
        </div>

        {/* Row 1 */}
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-24 mb-24">
          <div className="flex-1 space-y-6">
            <h3 className="text-3xl lg:text-4xl font-heading italic text-white mb-4">
              Designed to convert. Built to perform.
            </h3>
            <p className="text-white/60 font-body font-light text-lg mb-8 max-w-lg">
              Every pixel is intentional. Our AI studies what works across thousands of top sites—then builds yours to outperform them all.
            </p>
            <button className="liquid-glass-strong rounded-full px-6 py-3 flex items-center gap-2 text-white hover:bg-white/10 transition-colors font-medium">
              Learn more
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
          <div className="flex-1 w-full relative">
            <div className="liquid-glass rounded-2xl overflow-hidden aspect-[4/3] w-full border border-white/5 relative bg-white/5">
                <div className="absolute inset-0 p-6 flex flex-col gap-4">
                    <div className="h-6 w-32 bg-white/10 rounded-full mb-2" />
                    <div className="grid grid-cols-2 gap-4 flex-grow">
                        <div className="liquid-glass rounded-xl p-4 border border-white/5">
                            <div className="h-2 w-12 bg-white/20 rounded-full mb-3" />
                            <div className="h-4 w-20 bg-white/10 rounded-full" />
                        </div>
                        <div className="liquid-glass rounded-xl p-4 border border-white/5">
                            <div className="h-2 w-12 bg-white/20 rounded-full mb-3" />
                            <div className="h-4 w-20 bg-white/10 rounded-full" />
                        </div>
                        <div className="md:col-span-2 liquid-glass rounded-xl p-4 border border-white/5 flex items-center justify-between">
                            <div className="space-y-2">
                                <div className="h-2 w-16 bg-white/20 rounded-full" />
                                <div className="h-3 w-24 bg-white/10 rounded-full" />
                            </div>
                            <div className="w-10 h-10 rounded-full border-2 border-white/10 border-t-white/30 animate-spin" />
                        </div>
                    </div>
                </div>
            </div>
          </div>
        </div>

        {/* Row 2 */}
        <div className="flex flex-col lg:flex-row-reverse items-center gap-12 lg:gap-24">
          <div className="flex-1 space-y-6">
            <h3 className="text-3xl lg:text-4xl font-heading italic text-white mb-4">
              It gets smarter. Automatically.
            </h3>
            <p className="text-white/60 font-body font-light text-lg mb-8 max-w-lg">
              Your site evolves on its own. AI monitors every click, scroll, and conversion—then optimizes in real time. No manual updates. Ever.
            </p>
            <button className="liquid-glass-strong rounded-full px-6 py-3 flex items-center gap-2 text-white hover:bg-white/10 transition-colors font-medium">
              See how it works
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
          <div className="flex-1 w-full relative">
            <div className="liquid-glass rounded-2xl overflow-hidden aspect-[4/3] w-full border border-white/5 relative bg-white/5">
                <div className="absolute inset-0 p-8 flex flex-col">
                    <div className="flex justify-between items-end mb-8">
                        <div className="space-y-2">
                            <div className="h-2 w-12 bg-emerald-400/30 rounded-full" />
                            <div className="h-6 w-24 bg-white/5 rounded-full" />
                        </div>
                        <div className="flex gap-1 items-end h-16">
                            {[30, 60, 45, 90, 75, 40, 85].map((h, i) => (
                                <motion.div 
                                    key={i}
                                    initial={{ height: 0 }}
                                    whileInView={{ height: `${h}%` }}
                                    className="w-1.5 bg-white/10 rounded-t-sm"
                                />
                            ))}
                        </div>
                    </div>
                    <div className="grid grid-cols-3 gap-3 flex-grow">
                        {[1, 2, 3].map(i => (
                            <div key={i} className="liquid-glass rounded-lg p-3 border border-white/5">
                                <div className="h-1 w-6 bg-white/10 rounded-full mb-2" />
                                <div className="h-3 w-10 bg-white/5 rounded-full" />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
