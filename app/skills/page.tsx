export default function SkillsPage() {
  const coreTechStack = [
    { name: "HTML5 / Semantic CSS3", percentage: 95, color: "bg-orange-500" },
    { name: "JavaScript Fundamentals (ES6+)", percentage: 85, color: "bg-yellow-500" },
    { name: "Next.js & React Framework", percentage: 75, color: "bg-teal-400" },
    { name: "Tailwind CSS Architecture", percentage: 90, color: "bg-sky-400" },
    { name: "SQL & Relational Database (MySQL)", percentage: 70, color: "bg-blue-500" },
  ];

  const toolsAndMethods = [
    "Git & GitHub Version Control",
    "Figma UI/UX Translation",
    "RESTful API Integration Basics",
    "Object-Oriented Programming (OOP)",
    "Linux CLI Basics",
    "Responsive Web Design"
  ];

  return (
    <section className="animate-page space-y-12">
      {/* Header Sektor */}
      <div>
        <div className="inline-flex items-center space-x-2 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded-full mb-3">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
          <span className="text-[10px] font-bold tracking-widest text-emerald-400 uppercase">Capabilities</span>
        </div>
        <h2 className="text-4xl font-extrabold text-white tracking-tight">Keahlian & Kompetensi</h2>
      </div>

      {/* Grid Layout Kemahiran */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Sektor Kiri & Tengah: Visual Progress Bar Stack (2/3 width) */}
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 p-6 md:p-8 rounded-3xl shadow-xl space-y-6">
          <div>
            <h3 className="text-lg font-bold text-white">Technical Core Stack</h3>
            <p className="text-xs text-slate-400 mt-0.5">Metrik tingkat pemahaman praktis berdasarkan implementasi projek sekolah.</p>
          </div>
          
          <div className="space-y-6">
            {coreTechStack.map((tech, idx) => (
              <div key={idx} className="space-y-2">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-slate-200 font-semibold">{tech.name}</span>
                  <span className="text-xs font-mono font-bold text-slate-400 bg-slate-800 px-2 py-0.5 rounded-md">
                    {tech.percentage}%
                  </span>
                </div>
                {/* Track Bar */}
                <div className="w-full bg-slate-800 rounded-full h-3 overflow-hidden border border-slate-700/30">
                  {/* Fill Progress Bar */}
                  <div 
                    className={`${tech.color} h-full rounded-full transition-all duration-1000 ease-out`}
                    style={{ width: `${tech.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Sektor Kanan: Metodologi & Ekosistem Kerja (1/3 width) */}
        <div className="bg-slate-900 border border-slate-800 p-6 md:p-8 rounded-3xl shadow-xl flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div>
              <h3 className="text-lg font-bold text-white">Tools & Workflow</h3>
              <p className="text-xs text-slate-400 mt-0.5">Alat pendukung pengerjaan proyek sehari-hari.</p>
            </div>
            
            <div className="flex flex-wrap gap-2">
              {toolsAndMethods.map((tool, index) => (
                <span 
                  key={index} 
                  className="bg-slate-800/60 border border-slate-800 px-3 py-2 rounded-xl text-xs font-medium text-slate-300 hover:border-emerald-500/30 transition-colors duration-200 cursor-default"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>

          {/* Validasi Kompetensi Badge */}
          <div className="bg-gradient-to-br from-emerald-500/5 to-teal-500/5 border border-emerald-500/10 p-4 rounded-xl">
            <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider block mb-1">Standar Kejuruan</span>
            <p className="text-xs text-slate-400 leading-relaxed">
              Daftar kompetensi di atas divalidasi berdasarkan kriteria ketuntasan minimal (KKM) mata pelajaran produktif **RPL SMK** pada tahun ajaran aktif 2026.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}