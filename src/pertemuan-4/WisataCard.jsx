// Komponen: WisataCard - Tampilan Guest
export default function WisataCard({ wisata }) {
  const badgeColor = {
    Pantai:  "bg-cyan-100 text-cyan-700 border border-cyan-200",
    Alam:    "bg-green-100 text-green-700 border border-green-200",
    Budaya:  "bg-amber-100 text-amber-700 border border-amber-200",
    Bahari:  "bg-blue-100 text-blue-700 border border-blue-200",
    Edukasi: "bg-purple-100 text-purple-700 border border-purple-200",
  };

  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden flex flex-col hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
      {/* Gambar */}
      <div className="relative h-48 overflow-hidden bg-gray-100">
        <img
          src={wisata.gambar}
          alt={wisata.nama}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
          onError={(e) => {
            e.target.src = `https://placehold.co/600x400/e2e8f0/64748b?text=${encodeURIComponent(wisata.nama)}`;
          }}
        />
        {/* Badge Kategori */}
        <span className={`absolute top-3 left-3 text-xs font-semibold px-2.5 py-1 rounded-full backdrop-blur-sm ${badgeColor[wisata.kategori] || "bg-gray-100 text-gray-700"}`}>
          {wisata.kategori}
        </span>
        {/* Harga */}
        <span className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm text-gray-800 text-xs font-bold px-2.5 py-1 rounded-full shadow-sm">
          {wisata.harga_tiket === 0 ? "✓ Gratis" : `Rp ${wisata.harga_tiket.toLocaleString("id-ID")}`}
        </span>
      </div>

      {/* Konten */}
      <div className="p-4 flex flex-col flex-1">
        {/* Judul & Rating */}
        <div className="flex items-start justify-between gap-2 mb-1">
          <h3 className="font-bold text-gray-800 text-[15px] leading-snug">{wisata.nama}</h3>
          <div className="flex items-center gap-0.5 shrink-0 mt-0.5">
            <svg className="w-3.5 h-3.5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
            <span className="text-xs font-semibold text-gray-700">{wisata.rating}</span>
          </div>
        </div>

        {/* Lokasi (nested: lokasi.kota + lokasi.provinsi) */}
        <div className="flex items-center gap-1 text-gray-500 text-xs mb-2">
          <svg className="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          <span>{wisata.lokasi.kota}, {wisata.lokasi.provinsi}</span>
        </div>

        {/* Deskripsi */}
        <p className="text-gray-500 text-sm leading-relaxed line-clamp-2 mb-3 flex-1">{wisata.deskripsi}</p>

        {/* Jadwal (nested: jadwal.hari, jadwal.buka, jadwal.tutup) */}
        <div className="flex items-center gap-2 bg-indigo-50 rounded-xl px-3 py-2 mb-3 text-xs text-indigo-700">
          <svg className="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span>{wisata.jadwal.hari} · {wisata.jadwal.buka}–{wisata.jadwal.tutup}</span>
        </div>

        {/* Fasilitas */}
        <div className="flex flex-wrap gap-1 mb-3">
          {wisata.fasilitas.slice(0, 3).map((f, i) => (
            <span key={i} className="bg-gray-100 text-gray-600 text-[11px] px-2 py-0.5 rounded-full">{f}</span>
          ))}
          {wisata.fasilitas.length > 3 && (
            <span className="bg-gray-100 text-gray-400 text-[11px] px-2 py-0.5 rounded-full">+{wisata.fasilitas.length - 3}</span>
          )}
        </div>

        {/* Kontak (nested: kontak.telepon, kontak.website) */}
        <div className="border-t border-gray-100 pt-3 flex items-center justify-between">
          <span className="text-xs text-gray-400">📞 {wisata.kontak.telepon}</span>
          <a
            href={`https://${wisata.kontak.website}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-semibold text-indigo-500 hover:text-indigo-700 transition-colors"
          >
            Kunjungi →
          </a>
        </div>
      </div>
    </div>
  );
}
