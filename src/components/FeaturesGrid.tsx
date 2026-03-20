import React from 'react';
import { Zap, Palette, BarChart3, Shield } from 'lucide-react';

const features = [
  {
    icon: Zap,
    title: "Enterprise Velocity",
    description: "Launch market-ready solutions with speed that leaves competition behind."
  },
  {
    icon: Palette,
    title: "Conversion-First Design",
    description: "Interfaces engineered to turn visitors into long-term business assets."
  },
  {
    icon: BarChart3,
    title: "Scalable Architecture",
    description: "Web systems designed to grow with your user base without compromise."
  },
  {
    icon: Shield,
    title: "Ironclad Integrity",
    description: "Security and stability that meets the highest enterprise standards."
  }
];

export function FeaturesGrid() {
  return (
    <section id="services" className="py-24 px-6 md:px-16 lg:px-24 bg-black">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="liquid-glass rounded-full px-3.5 py-1 text-xs font-medium text-white mb-6 inline-block">
            Why Us
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading italic text-white/90 tracking-tight leading-[0.9]">
            The difference is everything.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, i) => (
            <div key={i} className="liquid-glass rounded-2xl p-6 flex flex-col gap-4">
              <div className="liquid-glass-strong rounded-full w-10 h-10 flex items-center justify-center border border-white/10">
                <feature.icon className="w-5 h-5 text-white" strokeWidth={1.5} />
              </div>
              <h3 className="text-lg font-heading italic text-white/90 mt-2">
                {feature.title}
              </h3>
              <p className="text-white/60 font-body font-light text-sm">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
