export default function EducationPage() {
  const educationHistory = [
    {
      year: "2024 - Sekarang",
      institution: "SMK Telkom Malang",
      spec: "Rekayasa Perangkat Lunak (RPL) Front End - Tingkat XI",
      classGroup: "Rombongan Belajar: XI RPL 6",
      details: [
        "Mendalami konsep lanjut algoritma dan Pemrograman Berorientasi Objek",
        "Mempelajari pemodelan perangkat lunak sistematis menggunakan Diagram UML.",
        "Implementasi basis data relasional dan integrasi sistem client-server pada platform web."
      ]
    },
    {
      year: "2021 - 2024",
      institution: "MTsN 4 Madiun",
      spec: "Pendidikan Dasar Formal & Logika Dasar",
      classGroup: "Alumni Terintegrasi",
      details: [
        "Membangun landasan berpikir analitis melalui matematika logika formal.",
        "Aktif dalam pengenalan dasar teknologi informasi, perangkat keras, dan otomatisasi perkantoran.",
        "Mengikuti program penguatan karakter kepemimpinan siswa."
      ]
    },
    {
      year: "2015 - 2021",
      institution: "MI PLUS AL ISLAM DAGANGAN",
      spec: "Belajar Agama",
      classGroup: "Kelas 1 - 6",
      details: [
        "Pendidikan agama Islam yang mendalam dengan kurikulum terpadu.",
        "Pengembangan karakter melalui pembelajaran nilai-nilai keislaman dan akhlak mulia.",
        "Aktif dalam kegiatan keagamaan dan pengembangan spiritual siswa."  
      ]
    },
    
  ];

  return (
    <section className="animate-page space-y-12">
      {/* Header Sektor */}
      <div>
        <div className="inline-flex items-center space-x-2 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded-full mb-3">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
          <span className="text-[10px] font-bold tracking-widest text-emerald-400 uppercase">Milestones</span>
        </div>
        <h2 className="text-4xl font-extrabold text-white tracking-tight">Riwayat Pendidikan</h2>
      </div>

      {/* Visual Timeline Component */}
      <div className="relative border-l-2 border-slate-800 ml-4 pl-2 md:pl-8 space-y-12">
        {educationHistory.map((edu, index) => (
          <div key={index} className="relative group">
            {/* Timeline Node Bullet Indicator */}
            <span className="absolute -left-[11px] md:-left-[35px] top-1.5 bg-slate-900 border-2 border-emerald-400 h-5 w-5 rounded-full z-10 group-hover:bg-emerald-400 transition-colors duration-300" />
            
            {/* Card Content Container */}
            <div className="bg-slate-900/60 border border-slate-800 p-6 md:p-8 rounded-2xl shadow-lg hover:border-slate-700/80 transition-all duration-300 backdrop-blur-sm">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                <div>
                  <span className="inline-block text-xs font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-md mb-2">
                    {edu.year}
                  </span>
                  <h3 className="text-2xl font-bold text-white tracking-tight">{edu.institution}</h3>
                </div>
                <div className="text-left sm:text-right">
                  <span className="text-xs text-slate-400 block font-medium">{edu.spec}</span>
                  <span className="text-[11px] font-bold text-slate-500 tracking-wider uppercase block mt-0.5">{edu.classGroup}</span>
                </div>
              </div>
              
              {/* Kurikulum Deskriptif */}
              <div className="border-t border-slate-800/80 pt-4 mt-4">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Fokus Silabus & Capaian:</p>
                <ul className="space-y-2.5">
                  {edu.details.map((bullet, idx) => (
                    <li key={idx} className="flex items-start text-sm text-slate-300 leading-relaxed">
                      <span className="text-emerald-400 mr-2.5 mt-1 text-xs">✔</span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}