// components/Process.jsx
const steps = [
  { title: "Discovery", desc: "We listen to your goals and pin down the essentials." },
  { title: "Concept", desc: "Rapid sketches and wireframes to align on direction." },
  { title: "Build", desc: "Polished UI, solid engineering, tested for performance." },
  { title: "Launch & Support", desc: "We ship, monitor, and iterate based on data." },
];

export default function Process() {
  return (
    <section id="process" className="py-32">
      <div className="container mx-auto px-6 md:px-12 lg:px-24">
        <h3 className="text-2xl font-extrabold text-white mb-6">How we work</h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((s, i) => (
            <div key={s.title} className="p-6 rounded-2xl premium-glass border border-white/6">
              <div className="w-10 h-10 rounded-md flex items-center justify-center bg-gradient-to-b from-[#2a0055] to-[#5b00c6] text-white font-semibold">
                {i + 1}
              </div>
              <h4 className="mt-4 text-lg font-semibold text-white">{s.title}</h4>
              <p className="mt-2 text-sm text-slate-300">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
