    export default function ExperiencePage() {
  const projects = [
    {
      title: "Sistem Informasi Manajemen Sekolah",
      role: "Full-Stack Developer (Tugas Kelompok)",
      period: "Januari - Maret 2026",
      tech: ["Next.js", "Tailwind CSS", "MySQL"],
      description: "Membangun purwarupa aplikasi manajemen data inventaris kelas dan absensi siswa untuk optimalisasi administrasi internal di lingkup XI RPL 6."
    },
    {
      title: "E-Commerce Landing Page 'Faddli Tech'",
      role: "Frontend Developer (Projek Mandiri)",
      period: "November 2025",
      tech: ["React.js", "JavaScript ES6", "CSS Modules"],
      description: "Mengembangkan antarmuka toko online responsif yang berfokus pada kecepatan rendering, transisi mikro yang halus, dan arsitektur kode yang modular."
    }
  ];

  return (
    <section className="animate-page space-y-12">
      <div>
        <div className="inline-flex items-center space-x-2 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded-full mb-3">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
          <span className="text-[10px] font-bold tracking-widest text-emerald-400 uppercase">Track Record</span>
        </div>
        <h2 className="text-4xl font-extrabold text-white tracking-tight">Pengalaman & Projek</h2>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {projects.map((proj, idx) => (
          <div key={idx} className="bg-slate-900 border border-slate-800 p-6 md:p-8 rounded-3xl shadow-xl hover:border-slate-700/60 transition-all duration-300">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-4">
              <div>
                <h3 className="text-xl font-bold text-white tracking-tight">{proj.title}</h3>
                <p className="text-sm text-emerald-400 font-medium mt-0.5">{proj.role}</p>
              </div>
              <span className="text-xs font-mono font-bold text-slate-500 bg-slate-800 px-3 py-1 rounded-full self-start md:self-center">
                {proj.period}
              </span>
            </div>

            <p className="text-slate-300 text-sm leading-relaxed mb-6">
              {proj.description}
            </p>

            {/* Tech Stack Used Tags */}
            <div className="flex flex-wrap gap-2 border-t border-slate-800/80 pt-4">
              {proj.tech.map((t, tIdx) => (
                <span key={tIdx} className="bg-slate-800 border border-slate-700/50 text-slate-400 text-xs font-semibold px-2.5 py-1 rounded-md">
                  {t}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}