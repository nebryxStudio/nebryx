// components/ServicesGrid.jsx
export default function ServicesGrid() {
  const services = [
    {
      title: "Premium Web Design",
      desc: "Modern, responsive websites tailored to your identity and audience."
    },
    {
      title: "Full-Stack Development",
      desc: "Robust, maintainable apps built for scale and speed."
    },
    {
      title: "Brand & UI Strategy",
      desc: "Visual systems and tone of voice that make brands feel cohesive."
    },
    {
      title: "Ecommerce & Funnels",
      desc: "Conversion-minded storefronts and checkout flows."
    },
    {
      title: "Custom PC Builds",
      desc: "High-performance workstations assembled for creators and teams."
    },
    {
      title: "Automation & Tools",
      desc: "Small, efficient tools that remove repetitive work."
    },
  ];

  return (
    <section id="services-grid" className="py-32">
      <div className="container mx-auto px-6 md:px-12 lg:px-24">
        <h2 className="text-2xl md:text-3xl font-extrabold text-white mb-4">Signature Services</h2>
        <p className="text-slate-300 max-w-2xl mb-8">
          Practical, premium services designed to move your business forward — intentionally priced and engineered for impact.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s) => (
            <article key={s.title} className="p-6 rounded-2xl premium-glass border border-white/6 backdrop-blur-md hover:shadow-lg transition">
              <h3 className="text-lg font-semibold text-purple-200">{s.title}</h3>
              <p className="mt-3 text-sm text-slate-300">{s.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
