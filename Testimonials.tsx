import React from 'react';
import { REVIEWS } from '../data';
import { Star } from 'lucide-react';

export default function Testimonials() {
  return (
    <section 
      className="bg-[#030303] text-white py-24 px-4 md:px-8 border-t border-white/5 relative overflow-hidden"
      id="testimonials-section"
    >
      {/* Immersive UI ambient layout glow */}
      <div className="absolute top-[30%] left-[-10%] w-[400px] h-[400px] bg-purple-600/5 rounded-full blur-[110px] pointer-events-none" />

      <div className="max-w-7xl mx-auto space-y-16 relative z-10">
        
        {/* Voices Section Title matching the Mockup */}
        <div className="flex flex-col items-start gap-2">
          <h2 
            className="text-2xl md:text-3xl font-black tracking-widest uppercase bg-gradient-to-r from-white to-white/60 bg-clip-text text-transparent border-b-2 border-white/10 pb-3"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            VOICES OF THE WAVE
          </h2>
          <span className="text-[10px] text-zinc-500 font-mono tracking-widest uppercase mt-1">REAL REVIEWS FROM THE TRIBE</span>
        </div>

        {/* 3-Card Grid layout following mockup layout perfectly */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {REVIEWS.map((review) => (
            <div 
              key={review.id}
              className="bg-white/5 p-8 rounded-3xl border border-white/10 hover:border-white/20 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between space-y-8 shadow-2xl relative overflow-hidden group hover:shadow-[0_0_30px_rgba(168,85,247,0.1)]"
              id={`review-card-${review.id}`}
            >
              <div className="space-y-4">
                {/* 5-Star Rating indicators */}
                <div className="flex gap-1 text-amber-500">
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current text-white shrink-0" />
                  ))}
                </div>

                {/* Testimonial Quote */}
                <p className="text-sm text-zinc-300 font-normal leading-relaxed italic">
                  {review.text}
                </p>
              </div>

              {/* Author Attribution Meta */}
              <div className="space-y-1 pt-6 border-t border-white/5">
                <span className="text-xs font-black tracking-wider text-white uppercase block">
                  {review.author}
                </span>
                <span className="text-[9px] text-zinc-550 font-mono tracking-widest uppercase block">
                  {review.role}
                </span>
              </div>
              
              {/* Subtle top-corner wave pattern badge */}
              <div className="absolute top-0 right-0 w-16 h-16 pointer-events-none opacity-5 group-hover:opacity-10 transition-opacity">
                <svg viewBox="0 0 100 100" fill="currentColor" className="text-white w-full h-full">
                  <path d="M0,50 C30,40 70,60 100,50 L100,100 L0,100 Z" />
                </svg>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
