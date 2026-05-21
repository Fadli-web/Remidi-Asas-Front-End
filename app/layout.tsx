import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import Link from "next/link";
import "./globals.css";

// Menggunakan font modern Jakarta Sans untuk impresi korporat/profesional
const jakartaSans = Plus_Jakarta_Sans({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Mohammad Faddli | Enterprise Portfolio",
  description: "Portofolio Resmi Mohammad Faddli - Siswa Rekayasa Perangkat Lunak XI RPL 6",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className="scroll-smooth">
      <body className={`${jakartaSans.className} flex h-screen w-screen overflow-hidden bg-[#0b1329]`}>

        {/* SIDEBAR COMPONENT (DESKTOP) */}
        <aside className="hidden md:flex w-72 bg-slate-900/80 backdrop-blur-md border-r border-slate-800 flex-col justify-between p-8">
          <div className="space-y-12">
            {/* Brand/Identity */}
            <div>
              <div className="flex items-center space-x-2">
                <div className="h-3 w-3 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-xs font-bold tracking-widest text-slate-400 uppercase">Developer Space</span>
              </div>
              <h1 className="text-2xl font-black text-white mt-1 tracking-tight">FADDLI.<span className="text-emerald-400">DEV</span></h1>
            </div>

            {/* Navigation Registry */}
            <nav className="flex flex-col space-y-2">
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest px-4 mb-2">Main Menu</span>

              <Link href="/" className="group flex items-center justify-between px-4 py-3.5 rounded-xl text-slate-400 hover:bg-slate-800 hover:text-emerald-400 transition-all duration-200">
                <div className="flex items-center space-x-3">
                  <span className="text-lg">👤</span>
                  <span className="text-sm font-semibold">Profile Personal</span>
                </div>
                <span className="text-xs opacity-0 group-hover:opacity-100 transition-opacity">→</span>
              </Link>

              <Link href="/education" className="group flex items-center justify-between px-4 py-3.5 rounded-xl text-slate-400 hover:bg-slate-800 hover:text-emerald-400 transition-all duration-200">
                <div className="flex items-center space-x-3">
                  <span className="text-lg">🎓</span>
                  <span className="text-sm font-semibold">Riwayat Edukasi</span>
                </div>
                <span className="text-xs opacity-0 group-hover:opacity-100 transition-opacity">→</span>
              </Link>

              <Link href="/skills" className="group flex items-center justify-between px-4 py-3.5 rounded-xl text-slate-400 hover:bg-slate-800 hover:text-emerald-400 transition-all duration-200">
                <div className="flex items-center space-x-3">
                  <span className="text-lg">💡</span>
                  <span className="text-sm font-semibold">Spesialisasi Skill</span>
                </div>
                <span className="text-xs opacity-0 group-hover:opacity-100 transition-opacity">→</span>
              </Link>

              <Link href="/experience" className="group flex items-center justify-between px-4 py-3.5 rounded-xl text-slate-400 hover:bg-slate-800 hover:text-emerald-400 transition-all duration-200">
                <div className="flex items-center space-x-3">
                  <span className="text-lg">💼</span>
                  <span className="text-sm font-semibold">Experience</span>
                </div>
                <span className="text-xs opacity-0 group-hover:opacity-100 transition-opacity">→</span>
              </Link>

               <Link href="/contact" className="group flex items-center justify-between px-4 py-3.5 rounded-xl text-slate-400 hover:bg-slate-800 hover:text-emerald-400 transition-all duration-200">
                <div className="flex items-center space-x-3">
                  <span className="text-lg">💢 </span>
                  <span className="text-sm font-semibold">Contact</span>
                </div>
                <span className="text-xs opacity-0 group-hover:opacity-100 transition-opacity">→</span>
              </Link>

            </nav>
          </div>


          {/* Sidebar Footer Metadata */}
          <div className="border-t border-slate-800/60 pt-6">
            <div className="bg-slate-800/40 rounded-xl p-4 border border-slate-800">
              <p className="text-[11px] text-slate-400 font-medium">Sistem Entri Data</p>
              <p className="text-xs font-bold text-emerald-400 mt-0.5">XI RPL 6 — Aktif</p>
            </div>
            <p className="text-[10px] text-slate-600 mt-4 text-center">© 2026 Mohammad Faddli. All Rights Reserved.</p>
          </div>
        </aside>

        {/* VIEWPORT WRAPPER */}
        <div className="flex-1 flex flex-col overflow-hidden">

          {/* RESPONSIVE HEADER (MOBILE ONLY) */}
          <header className="md:hidden bg-slate-900/90 backdrop-blur-md border-b border-slate-800 p-5 flex justify-between items-center z-50">
            <h1 className="text-lg font-black text-white">FADDLI.<span className="text-emerald-400">DEV</span></h1>
            <nav className="flex space-x-4 text-xs font-bold uppercase tracking-wider">
              <Link href="/" className="text-slate-300 hover:text-emerald-400">Profil</Link>
              <Link href="/education" className="text-slate-300 hover:text-emerald-400">Edukasi</Link>
              <Link href="/skills" className="text-slate-300 hover:text-emerald-400">Skill</Link>
            </nav>
          </header>

          {/* DYNAMIC SCROLLABLE CANVAS */}
          <main className="flex-1 overflow-y-auto p-6 md:p-16 lg:p-20 bg-gradient-to-br from-[#0b1329] to-[#0f172a]">
            <div className="max-w-4xl mx-auto w-full">
              {children}
            </div>
          </main>
        </div>

      </body>
    </html>
  );
}