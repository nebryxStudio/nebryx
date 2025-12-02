// app/page.jsx
"use client";
import { useEffect, useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { Typewriter } from "react-simple-typewriter";
import WhyNebryx from "@/components/home/WhyNebryx";
import Process from "@/components/home/Process";
import Testimonials from "@/components/home/Testimonials";
import CTASection from "@/components/CTA";
import ServicesGrid from "@/components/home/Service";
import Portfolio from "@/components/home/Portfolio";

export default function Home() {
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setEntered(true), 120);
    return () => clearTimeout(t);
  }, []);



  return (
  <div className="min-h-screen bg-obsidian text-white antialiased">

    {/* HERO */}
    <header className="relative overflow-hidden pt-28 md:pt-36">
      <div className="fog"></div>

      <div className="relative z-20 container mx-auto px-6 md:px-12 lg:px-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          {/* Left — Text */}
          <div className="space-y-6 max-w-2xl">
            <div className={`transform transition-all duration-800 ${entered ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>

              {/* Tag */}
              <div className="inline-flex items-center gap-3 px-3 py-1 rounded-full bg-gradient-to-r from-[#3b0070]/30 to-[#7b1cff]/15 border border-white/6 text-sm text-purple-200">
                Nebryx — Digital Atmosphere Lab
              </div>

              {/* Headline */}
              <h1 className="mt-6 text-3xl md:text-4xl lg:text-5xl font-extrabold leading-tight tracking-tight min-h-[5rem] bg-gradient-to-r from-purple-400 to-[#5b00c6] text-transparent bg-clip-text">
                <Typewriter
                  words={[
                    "Refined webcraft, tailored to your brand and budget.",
                    "Where premium design meets smart investment.",
                    "Thoughtful digital & hardware solutions.",
                    "Luxury websites, made accessible."
                  ]}
                  loop={0}
                  cursor
                  cursorStyle="|"
                  typeSpeed={50}
                  deleteSpeed={10}
                  delaySpeed={2000}
                />
              </h1>

              {/* Subline */}
              <p className="mt-6 text-lg md:text-xl text-slate-300 max-w-xl leading-relaxed">
                Nebryx delivers client-focused, premium solutions that balance luxury and affordability. From web experiences to custom PC builds, design, development, and strategy are thoughtfully executed to elevate your brand and workflow.
              </p>

              {/* Buttons */}
              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-3 px-6 py-3 rounded-2xl bg-gradient-to-r from-[#7b1cff] to-[#b86dff] text-black font-semibold shadow-lg shadow-[#7b1cff]/25 transform hover:scale-[1.02] transition"
                >
                  Start a Project
                </a>

                <a
                  href="#portfolio"
                  className="inline-flex items-center gap-3 px-6 py-3 rounded-2xl border border-white/10 text-purple-200 hover:text-purple-100 transition"
                >
                  View Portfolio
                </a>
              </div>

            </div>
          </div>

          {/* Right — Visual */}
          <div className={`relative w-full flex items-center justify-center ${entered ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"} transition-all duration-900`}>
            <div className="relative w-full max-w-2xl">

              {/* Glow */}
              <div className="absolute -right-28 -top-36 w-[360px] h-[360px] rounded-full blur-[160px] opacity-60" 
                style={{ background: "linear-gradient(135deg, rgba(123,28,255,0.26), rgba(20,255,240,0.06))" }} />

              {/* Device mock */}
              <div className="relative rounded-3xl overflow-hidden border border-white/6 bg-gradient-to-b from-white/3 to-black/10 shadow-2xl">
                <div className="p-8 md:p-10 lg:p-12">
                  <div className="rounded-2xl overflow-hidden bg-gradient-to-b from-[#08060a] to-[#0f0d10] border border-white/4">
                    <div className="w-full h-[320px] md:h-[420px] flex items-center justify-center">
                      <div className="text-center text-slate-400">
                        <div className="text-sm uppercase tracking-wider">Portfolio Preview</div>
                        <div className="mt-4 text-xs text-slate-500 max-w-xs">
                          Drop a hi-res screenshot here — or attach a carousel.
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 flex items-center justify-between text-sm text-slate-300">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-lg bg-gradient-to-b from-[#2a0055] to-[#5b00c6] flex items-center justify-center text-xs font-semibold">Nx</div>
                      <div>
                        <div className="text-sm font-medium">Nebryx Studio</div>
                        <div className="text-xs text-slate-400">Design • Frontend • Strategy</div>
                      </div>
                    </div>
                    <div className="text-xs text-slate-400">Crafted — <span className="text-slate-300">2025</span></div>
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </header>

    {/* FEATURES */}
    <section id="services" className="relative z-10 py-20">
      <div className="container mx-auto px-6 md:px-12 lg:px-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { t: "Client-Focused", d: "We prioritize your goals and deliver tangible value." },
            { t: "Affordable Luxury", d: "Premium websites, software, and custom hardware within your budget." },
            { t: "Thoughtful Execution", d: "Every detail designed with intention and care." }
          ].map((s) => (
            <div key={s.t} className="p-6 rounded-2xl bg-white/3 border border-white/6 premium-glass">
              <h4 className="text-lg font-semibold text-white">{s.t}</h4>
              <p className="mt-3 text-sm text-slate-300">{s.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* MAIN SECTIONS */}
    <WhyNebryx />
    <Process />
    <ServicesGrid />
    <Portfolio />
    <Testimonials />
    <CTASection />
  </div>
);

}
