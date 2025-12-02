// app/portfolio/page.jsx
"use client";

import Header from "../../components/Header";
import Footer from "../../components/Footer";

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-obsidian text-white antialiased">
      <Header />

      <section className="pt-28 md:pt-36">
        <div className="container mx-auto px-6 md:px-12 lg:px-24">

          <div className="max-w-2xl mb-14">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold bg-gradient-to-r from-purple-300 to-[#7b1cff] bg-clip-text text-transparent tracking-tight">
              Work That Speaks for Itself
            </h1>
            <p className="mt-6 text-lg text-slate-300 leading-relaxed">
              A curated selection of premium builds—websites, apps, and custom systems 
              crafted to elevate brands with refinement, clarity, and smart engineering.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <div
                key={item}
                className="group rounded-2xl overflow-hidden bg-white/3 border border-white/6 backdrop-blur-lg shadow-xl hover:shadow-purple-900/20 transition"
              >
                <div className="h-48 bg-[url('/placeholder-hero.png')] bg-center bg-cover opacity-70 group-hover:opacity-100 transition" />

                <div className="p-5">
                  <h3 className="text-lg font-semibold">Client Project {item}</h3>
                  <p className="mt-2 text-slate-400 text-sm">Design • Development • Strategy</p>

                  <div className="mt-4 text-xs text-purple-200 opacity-80 group-hover:opacity-100 transition">
                    View case study →
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      <section className="my-24">
        <div className="container mx-auto px-6 md:px-12 lg:px-24">
          <div className="rounded-3xl bg-gradient-to-r from-[#7b1cff]/20 to-[#b86dff]/5 p-[1px]">
            <div className="rounded-3xl bg-black/40 backdrop-blur-xl p-10 md:p-14 text-center">
              <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-purple-200">
                Your project could be the next showcase.
              </h2>
              <p className="mt-4 text-slate-300 max-w-xl mx-auto">
                Let’s design something timeless, fluid, and uniquely “Nebryx”.
              </p>
              <a
                href="/contact"
                className="inline-flex mt-8 px-8 py-3 rounded-xl bg-gradient-to-r from-[#7b1cff] to-[#b86dff] text-black font-semibold shadow-lg hover:scale-[1.03] transition"
              >
                Build With Nebryx
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
