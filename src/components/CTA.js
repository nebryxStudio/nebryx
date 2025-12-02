// components/CTASection.jsx
export default function CTASection() {
  return (
    <section id="cta" className="py-32">
      <div className="container mx-auto px-6 md:px-12 lg:px-24">
        <div className="rounded-3xl p-[1px] bg-gradient-to-r from-[#7b1cff]/20 to-[#b86dff]/5">
          <div className="rounded-3xl bg-black/40 backdrop-blur-xl p-10 md:p-14 text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-purple-200">Ready to begin?</h2>
            <p className="mt-4 text-slate-300 max-w-2xl md:max-w-3xl mx-auto">Reach out and we&rsquo;ll sketch a tailored plan for your project pragmatic, premium, and built to last.</p>
            <a href="/contact" className="inline-flex mt-8 px-8 py-3 rounded-xl bg-gradient-to-r from-[#7b1cff] to-[#b86dff] text-black font-semibold shadow-lg hover:scale-[1.03] transition">Start Your Project</a>
          </div>
        </div>
      </div>
    </section>
  );
}
