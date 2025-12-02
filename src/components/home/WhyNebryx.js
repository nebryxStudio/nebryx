// components/WhyNebryx.jsx
export default function WhyNebryx() {
  return (
    <section id="why" className="py-32 border-t border-white/1">
      <div className="container mx-auto px-6 md:px-12 lg:px-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-2xl md:text-3xl font-extrabold text-white">Why Nebryx</h2>
            <p className="mt-4 text-slate-300 max-w-xl">
              We combine thoughtful design, pragmatic engineering and clear process so you get a product that looks intentional and works reliably — all within sensible budgets.
            </p>

            <ul className="mt-6 space-y-3 text-sm text-slate-300">
              <li>• Client-first approach — we prioritize your goals</li>
              <li>• Practical luxury — high-quality without unnecessary costs</li>
              <li>• Long-term thinking — maintainable systems and sensible choices</li>
            </ul>
          </div>

          <div className="premium-glass rounded-2xl p-8 border border-white/6 backdrop-blur-md">
            <h4 className="text-purple-200 font-semibold">Small team. Big impact.</h4>
            <p className="mt-3 text-slate-300 text-sm">
              Nebryx works like a tight studio — fast coordination, direct communication, and focused delivery. You work with experienced hands, not layers of account managers.
            </p>
            <div className="mt-6">
              <a href="/contact" className="inline-flex px-5 py-2 rounded-lg bg-gradient-to-r from-[#7b1cff] to-[#b86dff] text-black font-semibold shadow">Get in touch</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
