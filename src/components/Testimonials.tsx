import React from 'react';

const testimonials = [
  {
    quote: "A complete rebuild in five days that feels like five months of careful consideration. The subtle animations and performance are unparalleled.",
    name: "Sarah Chen",
    role: "CEO, Luminary"
  },
  {
    quote: "Conversions up 4x since launch. It's rare to find an agency that understands aesthetic beauty and hardcore data performance equally.",
    name: "Marcus Webb",
    role: "Head of Growth, Arcline"
  },
  {
    quote: "They didn't just design our site, they defined our digital presence. The AI implementation allowed for iteration speeds I've never seen before.",
    name: "Elena Voss",
    role: "Brand Director, Helix"
  }
];

export function Testimonials() {
  return (
    <section className="py-24 px-6 md:px-16 lg:px-24 bg-black">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="liquid-glass rounded-full px-3.5 py-1 text-xs font-medium text-white mb-6 inline-block">
            What They Say
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading italic text-white tracking-tight leading-[0.9]">
            Don't take our word for it.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, i) => (
            <div key={i} className="liquid-glass rounded-2xl p-8 flex flex-col justify-between border border-white/5 gap-8">
              <p className="text-white/80 font-body font-light text-sm italic leading-relaxed">
                "{testimonial.quote}"
              </p>
              <div>
                <p className="text-white font-body font-medium text-sm">
                  {testimonial.name}
                </p>
                <p className="text-white/50 font-body font-light text-xs">
                  {testimonial.role}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
