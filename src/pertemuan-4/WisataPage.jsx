import { useState, useMemo } from "react";
import "./tailwind.css";
import wisataData from "./wisata.json";
import WisataCard from "./WisataCard";
import WisataTable from "./WisataTable";

// Daftar kategori & provinsi untuk filter
const KATEGORI_LIST = ["Semua", "Pantai", "Alam", "Budaya", "Bahari", "Edukasi"];
const PROVINSI_LIST = [
  "Semua",
  ...Array.from(new Set(wisataData.map((w) => w.lokasi.provinsi))).sort(),
];

export default function WisataPage() {
  const [mode, setMode]       = useState("guest"); // "guest" | "admin"
  const [search, setSearch]   = useState("");
  const [kategori, setKategori] = useState("Semua");
  const [provinsi, setProvinsi] = useState("Semua");

  // Filter data berdasarkan search + 2 filter
  const filtered = useMemo(() => {
    return wisataData.filter((w) => {
      const q = search.toLowerCase();
      const matchSearch   = w.nama.toLowerCase().includes(q) || w.deskripsi.toLowerCase().includes(q);
      const matchKategori = kategori === "Semua" || w.kategori === kategori;
      const matchProvinsi = provinsi === "Semua" || w.lokasi.provinsi === provinsi;
      return matchSearch && matchKategori && matchProvinsi;
    });
  }, [search, kategori, provinsi]);

  const resetFilter = () => { setSearch(""); setKategori("Semua"); setProvinsi("Semua"); };
  const hasFilter = search !== "" || kategori !== "Semua" || provinsi !== "Semua";

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50/20 to-violet-50/20 font-sans">

      {/* ── HEADER ── */}
      <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          {/* Logo */}
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-base shadow">
              🏝️
            </div>
            <div className="leading-tight">
              <p className="font-extrabold text-gray-900 text-[15px]">WisataKu</p>
              <p className="text-[10px] text-gray-400 hidden sm:block">Destinasi Wisata Nusantara</p>
            </div>
          </div>

          {/* Toggle Guest / Admin */}
          <div className="flex items-center bg-gray-100 rounded-xl p-1 gap-1">
            {[
              { key: "guest", label: "🌍 Guest" },
              { key: "admin", label: "🛠️ Admin" },
            ].map(({ key, label }) => (
              <button
                key={key}
                onClick={() => setMode(key)}
                className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                  mode === key
                    ? "bg-white text-indigo-700 shadow-sm font-semibold"
                    : "text-gray-500 hover:text-gray-700"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

        {/* ── HERO (Guest) ── */}
        {mode === "guest" && (
          <div className="relative rounded-3xl overflow-hidden mb-8 bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-600 text-white px-8 py-10 shadow-xl">
            <div className="relative z-10">
              <span className="inline-block text-xs font-semibold bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full mb-4">
                🗺️ Explore Indonesia
              </span>
              <h1 className="text-2xl sm:text-3xl font-extrabold mb-2 leading-tight">
                Temukan Keindahan<br />Destinasi Nusantara
              </h1>
              <p className="text-indigo-100 text-sm max-w-md">
                Dari pantai eksotis, candi bersejarah, hingga taman laut spektakuler — semuanya ada di sini.
              </p>
            </div>
            <div className="absolute -right-8 -top-8 w-48 h-48 bg-white/10 rounded-full" />
            <div className="absolute right-24 -bottom-10 w-32 h-32 bg-white/10 rounded-full" />
          </div>
        )}

        {/* ── ADMIN TITLE ── */}
        {mode === "admin" && (
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-xl shadow">
              🛠️
            </div>
            <div>
              <h1 className="text-2xl font-extrabold text-gray-900 leading-tight">Panel Admin</h1>
              <p className="text-sm text-gray-400">Kelola seluruh data destinasi wisata</p>
            </div>
          </div>
        )}

        {/* ── SEARCH & 2 FILTER ── */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 sm:p-5 mb-5 flex flex-col sm:flex-row gap-3">

          {/* Search */}
          <div className="relative flex-1">
            <svg className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              placeholder="Cari nama atau deskripsi wisata..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition"
            />
          </div>

          {/* Filter 1: Kategori */}
          <div className="relative sm:min-w-[180px]">
            <svg className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2a1 1 0 01-.293.707L13 13.414V19a1 1 0 01-.553.894l-4 2A1 1 0 017 21v-7.586L3.293 6.707A1 1 0 013 6V4z" />
            </svg>
            <select
              value={kategori}
              onChange={(e) => setKategori(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 text-sm bg-white appearance-none focus:outline-none focus:ring-2 focus:ring-indigo-400 transition"
            >
              {KATEGORI_LIST.map((k) => (
                <option key={k} value={k}>{k === "Semua" ? "🏷️  Semua Kategori" : k}</option>
              ))}
            </select>
          </div>

          {/* Filter 2: Provinsi */}
          <div className="relative sm:min-w-[200px]">
            <svg className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <select
              value={provinsi}
              onChange={(e) => setProvinsi(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 text-sm bg-white appearance-none focus:outline-none focus:ring-2 focus:ring-indigo-400 transition"
            >
              {PROVINSI_LIST.map((p) => (
                <option key={p} value={p}>{p === "Semua" ? "📍  Semua Provinsi" : p}</option>
              ))}
            </select>
          </div>
        </div>

        {/* ── INFO HASIL ── */}
        <div className="flex items-center justify-between mb-5">
          <p className="text-sm text-gray-500">
            Menampilkan{" "}
            <span className="font-semibold text-indigo-600">{filtered.length}</span>
            {" "}dari {wisataData.length} destinasi
          </p>
          {hasFilter && (
            <button
              onClick={resetFilter}
              className="flex items-center gap-1 text-xs text-red-400 hover:text-red-600 font-medium transition-colors"
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
              Reset Filter
            </button>
          )}
        </div>

        {/* ── TAMPILAN GUEST: CARD GRID ── */}
        {mode === "guest" && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filtered.map((w) => (
              <WisataCard key={w.id} wisata={w} />
            ))}
            {filtered.length === 0 && (
              <div className="col-span-full py-24 flex flex-col items-center gap-3 text-gray-400">
                <span className="text-5xl">🗺️</span>
                <p className="font-semibold text-gray-500">Tidak ada destinasi ditemukan</p>
                <p className="text-sm">Coba ubah kata kunci atau reset filter</p>
              </div>
            )}
          </div>
        )}

        {/* ── TAMPILAN ADMIN: TABEL ── */}
        {mode === "admin" && (
          <WisataTable data={filtered} />
        )}
      </main>

      {/* ── FOOTER ── */}
      <footer className="mt-16 border-t border-gray-100 bg-white/60 py-6 text-center text-xs text-gray-400">
        © 2025 <span className="text-indigo-600 font-semibold">WisataKu</span> · Eksplorasi Nusantara Tanpa Batas
      </footer>
    </div>
  );
}
