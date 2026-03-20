import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, ArrowRight, X } from 'lucide-react';

const plans = [
  {
    name: "Standard",
    price: "₹11,999",
    description: "Perfect for startups and simple landing pages.",
    features: ["5 Page Website", "AI Content Assistant", "Standard Performance", "Email Support", "1 Round of Revisions"]
  },
  {
    name: "Premium",
    price: "₹19,999",
    description: "Advanced features for growing brands.",
    features: ["15 Page Website", "Custom AI Workflows", "Blazing Performance", "Priority Support", "Unlimited Revisions", "Analytics Integration"]
  },
  {
    name: "Creative",
    price: "Custom",
    description: "The ultimate digital experience.",
    features: ["Unlimited Pages", "Custom 3D Animations", "Bespoke AI Architecture", "24/7 Dedicated Support", "White-glove Service", "Enterprise Security"]
  }
];

const comparisonData = {
  features: [
    "Page Count",
    "AI Content Assistant",
    "Performance Optimization",
    "Revisions",
    "Support Tier",
    "Analytics",
    "3D/Motion Design",
    "Custom AI Workflows"
  ],
  standard: ["5", "Basic", "Standard", "1 Round", "Email", "No", "No", "No"],
  premium: ["15", "Advanced", "High", "Unlimited", "Priority", "Yes", "Basic", "Yes"],
  creative: ["Unlimited", "Custom", "Ultra", "Unlimited", "VIP", "Yes", "Advanced", "Dedicated"]
};

export function Pricing() {
  const [showDifference, setShowDifference] = useState(false);

  return (
    <section id="pricing" className="py-24 px-6 md:px-16 lg:px-24 bg-black relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <div className="liquid-glass rounded-full px-3.5 py-1 text-xs font-medium text-white mb-6 inline-block">
            Pricing
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading italic text-white/90 tracking-tight leading-[0.9] mb-6">
            Simple plans. Powerful results.
          </h2>
          <button
            onClick={() => setShowDifference(true)}
            className="text-white/60 hover:text-white transition-colors text-sm font-body flex items-center gap-2 mx-auto"
          >
            See difference <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, i) => (
            <div
              key={i}
              className={`liquid-glass rounded-3xl p-8 border border-white/5 flex flex-col gap-8 hover:border-white/20 transition-colors relative overflow-hidden group ${plan.name === "Premium" ? "ring-1 ring-white/20 shadow-[0_0_50px_-12px_rgba(255,255,255,0.1)]" : ""
                }`}
            >
              {plan.name === "Premium" && (
                <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-transparent opacity-50 group-hover:opacity-100 transition-opacity" />
              )}

              <div>
                <h3 className="text-2xl font-heading italic text-white/90 mb-2">{plan.name}</h3>
                <div className="text-4xl font-heading italic text-white/90 mb-4">{plan.price}</div>
                <p className="text-white/60 text-sm font-body font-light leading-relaxed">
                  {plan.description}
                </p>
              </div>

              <div className="space-y-4 flex-grow">
                {plan.features.map((feature, j) => (
                  <div key={j} className="flex items-center gap-3 text-sm text-white/80 font-body">
                    <Check className="w-4 h-4 text-white/40" />
                    {feature}
                  </div>
                ))}
              </div>

              <a
                href="tel:+919342044778"
                className={`rounded-full py-4 text-center font-medium transition-all ${plan.name === "Premium"
                  ? "bg-white text-black hover:bg-white/90"
                  : "liquid-glass-strong text-white border border-white/10 hover:bg-white/5"
                  }`}
              >
                Choose Plan
              </a>
            </div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {showDifference && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-xl flex items-center justify-center p-4 md:p-8"
          >
            <div className="liquid-glass rounded-3xl w-full max-w-5xl max-h-[90vh] overflow-hidden flex flex-col border border-white/10">
              <div className="p-8 border-b border-white/10 flex justify-between items-center bg-black/20">
                <h3 className="text-3xl font-heading italic text-white">Compare Plans</h3>
                <button
                  onClick={() => setShowDifference(false)}
                  className="p-2 hover:bg-white/10 rounded-full transition-colors"
                >
                  <X className="w-6 h-6 text-white" />
                </button>
              </div>

              <div className="overflow-auto p-8 flex-grow">
                <table className="w-full text-left font-body">
                  <thead>
                    <tr className="text-white font-heading italic text-xl border-b border-white/5">
                      <th className="py-4 font-normal">Feature</th>
                      <th className="py-4 font-normal">Standard</th>
                      <th className="py-4 font-normal">Premium</th>
                      <th className="py-4 font-normal">Creative</th>
                    </tr>
                  </thead>
                  <tbody className="text-sm text-white/60">
                    {comparisonData.features.map((feature, idx) => (
                      <tr key={idx} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                        <td className="py-5 text-white pr-4">{feature}</td>
                        <td className="py-5">{comparisonData.standard[idx]}</td>
                        <td className="py-5">{comparisonData.premium[idx]}</td>
                        <td className="py-5">{comparisonData.creative[idx]}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
