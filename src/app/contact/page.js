// app/contact/page.jsx
"use client";

import Header from "../../components/Header";
import Footer from "../../components/Footer";

export default function Contact() {
  return (
    <div className="min-h-screen bg-obsidian text-white antialiased">

      <section className="pt-28 md:pt-36 mb-20">
        <div className="container mx-auto px-6 md:px-12 lg:px-24 max-w-3xl">

          <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold bg-gradient-to-r from-purple-300 to-[#7b1cff] bg-clip-text text-transparent tracking-tight">
            Let’s Build Something Remarkable
          </h1>

          <p className="mt-6 text-lg text-slate-300 leading-relaxed">
            Whether it's a website, app, system, or custom PC —  
            Nebryx creates premium experiences that fit your vision and budget.
          </p>

          <form className="mt-12 space-y-6">

            {["Name", "Email", "Project Budget", "Message"].map((field) => (
              <div key={field}>
                <label className="block text-sm text-slate-400 mb-2">{field}</label>

                {field === "Message" ? (
                  <textarea
                    rows="5"
                    className="w-full px-4 py-3 text-sm rounded-xl bg-black/40 border border-white/10 focus:border-purple-400 focus:ring-0 outline-none transition"
                    placeholder="Tell me about your project..."
                  ></textarea>
                ) : (
                  <input
                    type="text"
                    className="w-full px-4 py-3 text-sm rounded-xl bg-black/40 border border-white/10 focus:border-purple-400 focus:ring-0 outline-none transition"
                    placeholder={`Enter your ${field.toLowerCase()}`}
                  />
                )}
              </div>
            ))}

            <button
              type="submit"
              className="mt-4 w-full py-3 rounded-xl bg-gradient-to-r from-[#7b1cff] to-[#b86dff] text-black font-semibold shadow-lg hover:scale-[1.02] transition"
            >
              Send Message
            </button>

          </form>

        </div>
      </section>
    </div>
  );
}
