// components/Portfolio.jsx
import portfolio from "../../data/portfolio.json";

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-20 border-t border-white/6">
      <div className="container mx-auto px-6 md:px-12 lg:px-24">
        <h2 className="text-2xl md:text-3xl font-extrabold text-white mb-4">Portfolio</h2>
        <p className="text-slate-300 max-w-2xl mb-10">
          A curated selection of work crafted with intention — from web apps to platforms and brand systems.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {portfolio.map((project, index) => (
            <a
              key={index}
              href={project.url}
              target="_blank"
              className="block rounded-2xl premium-glass border border-white/6 overflow-hidden hover:scale-[1.02] transition shadow-lg group"
            >
              <div className="w-full h-48 bg-black/20 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition"
                />
              </div>

              <div className="p-6">
                <h3 className="text-lg font-semibold text-white">{project.title}</h3>
                <p className="mt-2 text-sm text-slate-300">{project.description}</p>

                <div className="flex flex-wrap gap-2 mt-4">
                  {project.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="px-3 py-[2px] rounded-full text-xs bg-white/5 border border-white/10 text-purple-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
