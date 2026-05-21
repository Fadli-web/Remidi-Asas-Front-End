import Image from "next/image";

export default function ProfilePage() {
  return (
    <section className="animate-page space-y-12">
      {/* Header Sektor */}
      <div>
        <div className="inline-flex items-center space-x-2 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded-full mb-3">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
          <span className="text-[10px] font-bold tracking-widest text-emerald-400 uppercase">Main Identity</span>
        </div>
        <h2 className="text-4xl font-extrabold text-white tracking-tight md:text-5xl">Curriculum Vitae</h2>
      </div>

      {/* Hero Showcase Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* Kolor Kiri: Media Visual */}
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl flex flex-col items-center text-center space-y-4 shadow-xl shadow-black/20">
          <div className="relative w-44 h-44 rounded-2xl overflow-hidden border-2 border-emerald-400/20 shadow-inner group">
            {/* Gambar Menggunakan Placeholder Studio HD Terkurasi */}
            <Image
              src="/profile.jpeg"
              alt="Mohammad Faddli"
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              priority
            />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white">Mohammad Faddli</h3>
            <p className="text-xs text-slate-400 font-medium mt-0.5">Siswa Rekayasa Perangkat Lunak</p>
          </div>
          <div className="w-full pt-4 border-t border-slate-800/80 grid grid-cols-2 gap-2 text-left">
            <div className="bg-slate-800/40 p-2.5 rounded-xl">
              <span className="block text-[9px] font-bold text-slate-500 uppercase">Kelas</span>
              <span className="text-xs font-bold text-slate-200">XI RPL 6</span>
            </div>
            <div className="bg-slate-800/40 p-2.5 rounded-xl">
              <span className="block text-[9px] font-bold text-slate-500 uppercase">Status</span>
              <span className="text-xs font-bold text-emerald-400">Pelajar Aktif</span>
            </div>
          </div>
        </div>

        {/* Kolom Kanan: Narasi & Deskripsi Karir */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-xl shadow-black/20 space-y-6">
            <h4 className="text-xl font-bold text-white">Executive Summary</h4>
            <p className="text-slate-300 text-sm leading-relaxed font-normal">
              Saya adalah seorang siswa bersertifikasi akademik di kompetensi keahlian **Rekayasa Perangkat Lunak (RPL)**. Berada di kelas **XI RPL 6**, saya mendedikasikan waktu studi saya untuk menguasai arsitektur pengembangan perangkat lunak, manajemen basis data relasional, dan pemecahan masalah melalui pemrograman prosedural maupun berorientasi objek.
            </p>
            <p className="text-slate-300 text-sm leading-relaxed font-normal">
              Fokus mendalam saya mencakup ekosistem pemrograman modern web, optimasi performa *front-end*, serta pembentukan struktur data logis yang bersih. Saya didorong oleh rasa ingin tahu yang tinggi untuk memecahkan masalah nyata melalui baris kode yang efisien.
            </p>
            
            {/* Core Values / Nilai Tambah */}
            <div className="border-t border-slate-800/80 pt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-start space-x-3">
                <span className="text-xl">⚡</span>
                <div>
                  <h5 className="text-xs font-bold text-white uppercase tracking-wider">Agile & Adaptif</h5>
                  <p className="text-xs text-slate-400 mt-1">Mampu beradaptasi dengan perubahan teknologi mutakhir secara cepat.</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <span className="text-xl">🎯</span>
                <div>
                  <h5 className="text-xs font-bold text-white uppercase tracking-wider">Berorientasi Solusi</h5>
                  <p className="text-xs text-slate-400 mt-1">Fokus pada penyelesaian tugas rumit dengan logika algoritma yang bersih.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}