import React from 'react';
import { HLSVideo } from './HLSVideo';

const stats = [
  { value: "200+", label: "Sites launched" },
  { value: "98%", label: "Client satisfaction" },
  { value: "3.2x", label: "More conversions" },
  { value: "10 days", label: "Average delivery" }
];

export function Stats() {
  return (
    <section className="relative w-full py-32 px-6 md:px-16 lg:px-24 flex items-center justify-center bg-black min-h-[600px] overflow-hidden">
      {/* Background HLS Video, Desaturated */}
      <HLSVideo
        src="https://stream.mux.com/NcU3HlHeF7CUL86azTTzpy3Tlb00d6iF3BmCdFslMJYM.m3u8"
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-0 opacity-40"
        style={{ filter: 'saturate(0)' }}
      />
      
      {/* Top and Bottom Fades */}
      <div className="absolute top-0 left-0 right-0 h-[200px] bg-gradient-to-b from-black to-transparent z-[1]" />
      <div className="absolute bottom-0 left-0 right-0 h-[200px] bg-gradient-to-t from-black to-transparent z-[1]" />

      <div className="relative z-10 w-full max-w-6xl mx-auto">
        <div className="liquid-glass rounded-3xl p-12 md:p-16 w-full backdrop-blur-md border border-white/10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 text-center items-center justify-center divide-x-0 lg:divide-x divide-white/10">
            {stats.map((stat, i) => (
              <div key={i} className="flex flex-col gap-2 p-4">
                <span className="text-4xl md:text-5xl lg:text-6xl font-heading italic text-white/90 tracking-tight">
                  {stat.value}
                </span>
                <span className="text-white/60 font-body font-light text-sm tracking-wide uppercase">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
