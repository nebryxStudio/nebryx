"use client";

export default function Services() {
  return (
    <div className="min-h-screen bg-obsidian text-white antialiased">

      <section className="pt-28 md:pt-36">
        <div className="container mx-auto px-6 md:px-12 lg:px-24">
          
          <div className="max-w-2xl mb-14">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold bg-gradient-to-r from-purple-300 to-[#7b1cff] bg-clip-text text-transparent tracking-tight">
              Services That Elevate Your Digital Presence
            </h1>

            <p className="mt-6 text-lg text-slate-300 leading-relaxed">
              Nebryx blends premium design, smart engineering, and budget-conscious execution.  
              Every service is crafted with intention — refined visuals, strategic performance, and 
              solutions made for real-world impact.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

            {[
              {
                title: "Premium Web Design",
                desc: "Modern, responsive, luxury-grade websites tailored to your brand identity.",
              },
              {
                title: "Full-Stack Development",
                desc: "High-performance web apps built with clean architecture and efficient workflow.",
              },
              {
                title: "Brand UI/UX Strategy",
                desc: "Design systems and intuitive user flow crafted for engagement and retention.",
              },
              {
                title: "Ecommerce Solutions",
                desc: "Conversion-focused storefronts with analytics, automation, and growth tools.",
              },
              {
                title: "Custom PC Building",
                desc: "Workstations and rigs built with precision, optimized for your exact needs.",
              },
              {
                title: "Automation & Tools",
                desc: "Small-but-powerful tools, APIs, dashboards, and scripts for productivity.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="p-8 rounded-2xl bg-white/3 border border-white/6 backdrop-blur-lg shadow-xl hover:shadow-purple-900/20 transition"
              >
                <h3 className="text-xl font-semibold text-purple-200">{item.title}</h3>
                <p className="mt-4 text-slate-300 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}

          </div>

        </div>
      </section>

      <section className="mt-20 mb-20">
        <div className="container mx-auto px-6 md:px-12 lg:px-24">
          <div className="rounded-3xl bg-gradient-to-r from-[#7b1cff]/20 to-[#b86dff]/5 p-[1px]">
            <div className="rounded-3xl bg-black/40 backdrop-blur-xl p-10 md:p-14 text-center">
              <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-purple-200">
                Ready to craft something extraordinary?
              </h2>
              <p className="mt-4 text-slate-300 max-w-xl mx-auto">
                Let’s create an experience that looks premium, feels premium,  
                but stays within your budget — smart, elegant, Nebryx.
              </p>
              <a
                href="/contact"
                className="inline-flex mt-8 px-8 py-3 rounded-xl bg-gradient-to-r from-[#7b1cff] to-[#b86dff] text-black font-semibold shadow-lg hover:scale-[1.03] transition"
              >
                Start Your Project
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
