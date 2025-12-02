// components/Testimonials.jsx
export default function Testimonials() {
  const quotes = [
    { name: "Client A", text: "Nebryx delivered an elegant website that increased conversions." },
    { name: "Client B", text: "Fast, communicative, and the end result felt premium." },
  ];

  return (
    <section id="testimonials" className="py-32 border-t border-white/1">
      <div className="container mx-auto px-6 md:px-12 lg:px-24">
        <h3 className="text-2xl font-extrabold text-white mb-6">Words from collaborators</h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {quotes.map((q, i) => (
            <blockquote key={i} className="p-6 rounded-2xl premium-glass border border-white/6">
              <p className="text-slate-300 text-sm">“{q.text}”</p>
              <div className="mt-4 text-xs text-purple-200 font-medium">{q.name}</div>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
