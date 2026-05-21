'use client';
export default function ContactPage() {
  return (
    <section className="animate-page space-y-12">
      <div>
        <div className="inline-flex items-center space-x-2 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded-full mb-3">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
          <span className="text-[10px] font-bold tracking-widest text-emerald-400 uppercase">Get In Touch</span>
        </div>
        <h2 className="text-4xl font-extrabold text-white tracking-tight">Hubungi Saya</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
        {/* Kolom Informasi Kontak Fisik & Sosmed (2/5) */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl space-y-6">
            <h3 className="text-lg font-bold text-white">Informasi Korespondensi</h3>
            
            <div className="space-y-4 text-sm">
              <div className="flex items-center space-x-3 bg-slate-800/40 p-3 rounded-xl border border-slate-800">
                <span className="text-lg">📍</span>
                <div>
                  <span className="block text-[10px] font-bold text-slate-500 uppercase">Lokasi Instansi</span>
                  <span className="text-slate-300 font-medium">Malang, Jawa Timur</span>
                </div>
              </div>

              <div className="flex items-center space-x-3 bg-slate-800/40 p-3 rounded-xl border border-slate-800">
                <span className="text-lg">✉️</span>
                <div>
                  <span className="block text-[10px] font-bold text-slate-500 uppercase">Email Korespondensi</span>
                  <span className="text-slate-300 font-medium">faddli.dev@example.com</span>
                </div>
              </div>

              <div className="flex items-center space-x-3 bg-slate-800/40 p-3 rounded-xl border border-slate-800">
                <span className="text-lg">🏫</span>
                <div>
                  <span className="block text-[10px] font-bold text-slate-500 uppercase">Afiliasi Studi</span>
                  <span className="text-slate-300 font-medium">Jurusan RPL - Kelas XI RPL 6</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Kolom Form Input Interaktif (3/5) */}
        <div className="lg:col-span-3 bg-slate-900 border border-slate-800 p-6 md:p-8 rounded-3xl shadow-xl">
          <h3 className="text-lg font-bold text-white mb-6">Kirim Pesan Langsung</h3>
          
          <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Nama Lengkap</label>
                <input 
                  type="text" 
                  placeholder="John Doe" 
                  className="w-full bg-slate-800 border border-slate-700/60 rounded-xl px-4 py-3 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-emerald-500/80 transition-colors"
                  required
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Alamat Email</label>
                <input 
                  type="email" 
                  placeholder="johndoe@email.com" 
                  className="w-full bg-slate-800 border border-slate-700/60 rounded-xl px-4 py-3 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-emerald-500/80 transition-colors"
                  required
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Subjek Pesan</label>
              <input 
                type="text" 
                placeholder="Penawaran Kolaborasi / Diskusi Projek" 
                className="w-full bg-slate-800 border border-slate-700/60 rounded-xl px-4 py-3 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-emerald-500/80 transition-colors"
                required
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Isi Pesan Formal</label>
              <textarea 
                rows={4}
                placeholder="Tuliskan maksud dan tujuan Anda secara detail..." 
                className="w-full bg-slate-800 border border-slate-700/60 rounded-xl p-4 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-emerald-500/80 transition-colors resize-none"
                required
              ></textarea>
            </div>

            <button 
              type="submit"
              className="w-full bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold text-sm py-3.5 px-4 rounded-xl shadow-lg shadow-emerald-500/10 transition-colors duration-200 mt-2"
            >
              Kirim Pesan Secure
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}