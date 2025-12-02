// components/Footer.jsx
export default function Footer() {
  return (
    <footer className="mt-20 pb-10 text-sm text-slate-400 border-t border-white/6">
      <div className="container mx-auto px-6 md:px-12 lg:px-24 pt-10 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="text-xs text-slate-500">© {new Date().getFullYear()} Nebryx - A SilentCosmo Creation</div>
        <div className="text-xs text-slate-500">Crafted with care.</div>
      </div>
    </footer>
  );
}
