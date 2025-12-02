// app/about/page.jsx
"use client";

import Header from "../../components/Header";
import Footer from "../../components/Footer";

export default function About() {
  return (
    <div className="min-h-screen bg-obsidian text-white antialiased">

      <section className="pt-28 md:pt-36">
        <div className="container mx-auto px-6 md:px-12 lg:px-24 max-w-3xl">

          <div className="max-w-3xl mb-14">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold bg-gradient-to-r from-purple-300 to-[#7b1cff] bg-clip-text text-transparent tracking-tight">
              The Nebryx Philosophy
            </h1>

            <p className="mt-6 text-lg text-slate-300 leading-relaxed">
              Nebryx is a digital atmosphere lab shaping crafted visuals, high-performance 
              systems, and future-ready experiences.  
              Built on the belief that great design doesn’t need a billionaire’s budget.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

            <div className="space-y-6 text-slate-300 leading-relaxed">
              <p>
                Founded by <span className="text-purple-200 font-medium">SilentCosmo</span>, Nebryx blends 
                aesthetics with engineering creating work that feels elegant, intentional, and timeless.
              </p>

              <p>
                From premium websites to custom hardware builds, the studio’s approach stays 
                rooted in clarity, minimalism, and meaningful detail.  
                Every decision has a purpose. Every pixel has a reason to exist.
              </p>

              <p>
                Nebryx is built for clients who value refinement   
                without burning a hole through their galaxy.
              </p>
            </div>

            <div className="relative">
              <div className="absolute -top-20 md:-right-16 w-72 h-72 rounded-full blur-[160px] opacity-40 bg-gradient-to-r from-[#7b1cff]/40 to-transparent"></div>

              <div className="rounded-3xl border border-white/6 bg-white/3 backdrop-blur-xl p-10 shadow-2xl">
                <h3 className="text-xl font-semibold text-purple-200">Core Values</h3>
                <ul className="mt-4 space-y-3 text-slate-300 text-sm">
                  <li>• Elegance in execution</li>
                  <li>• Performance without compromise</li>
                  <li>• Clarity, minimalism, purpose</li>
                  <li>• Smart solutions, not bloated ones</li>
                  <li>• Future-driven, client-first thinking</li>
                </ul>
              </div>
            </div>

          </div>

        </div>
      </section>

    </div>
  );
}
