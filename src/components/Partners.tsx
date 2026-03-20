import React from 'react';

const partners = ["Stripe", "Vercel", "Linear", "Notion", "Figma"];

export function Partners() {
  return (
    <section className="py-24 bg-black flex flex-col items-center border-t border-white/5">
      <div className="liquid-glass rounded-full px-3.5 py-1 text-xs font-medium text-white mb-12">
        Trusted by the teams behind
      </div>
      
      <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20 px-6 opacity-60 hover:opacity-100 transition-opacity duration-500">
        {partners.map((partner) => (
          <div key={partner} className="text-2xl md:text-3xl font-heading italic text-white/80 select-none">
            {partner}
          </div>
        ))}
      </div>
    </section>
  );
}
