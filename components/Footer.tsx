export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 bg-[#05080e] border-t border-slate-900 text-slate-400 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        
        {/* Brand Copyright */}
        <div className="flex items-center gap-3">
          <div className="w-7 h-7 rounded-md bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center font-bold text-emerald-400 text-xs">
            TN
          </div>
          <div>
            <p className="font-semibold text-slate-200">
              © {currentYear} Theodore Neumann. All Rights Reserved.
            </p>
            <p className="text-[11px] text-slate-400">
              Chief Executive Officer · Tremor Vibration Services, LLC
            </p>
          </div>
        </div>

        {/* Quick Footer Links */}
        <div className="flex items-center gap-6 text-slate-400">
          <a href="#about" className="hover:text-emerald-400 transition-colors">About</a>
          <a href="#experience" className="hover:text-emerald-400 transition-colors">Experience</a>
          <a href="#projects" className="hover:text-emerald-400 transition-colors">Case Studies</a>
          <a href="#expertise" className="hover:text-emerald-400 transition-colors">Expertise</a>
          <a href="#contact" className="hover:text-emerald-400 transition-colors">Contact</a>
        </div>

      </div>
    </footer>
  );
}
