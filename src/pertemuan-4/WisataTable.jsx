// Komponen: WisataTable - Tampilan Admin
export default function WisataTable({ data }) {
  const badgeColor = {
    Pantai:  "bg-cyan-100 text-cyan-700",
    Alam:    "bg-green-100 text-green-700",
    Budaya:  "bg-amber-100 text-amber-700",
    Bahari:  "bg-blue-100 text-blue-700",
    Edukasi: "bg-purple-100 text-purple-700",
  };

  return (
    <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm">
      <table className="w-full text-sm text-left">
        <thead>
          <tr className="bg-gradient-to-r from-indigo-600 to-violet-600 text-white text-xs uppercase tracking-wide">
            <th className="px-4 py-3.5 rounded-tl-2xl">No</th>
            <th className="px-4 py-3.5">Gambar</th>
            <th className="px-4 py-3.5">Nama Wisata</th>
            <th className="px-4 py-3.5">Kategori</th>
            <th className="px-4 py-3.5">Kota</th>
            <th className="px-4 py-3.5">Provinsi</th>
            <th className="px-4 py-3.5">Harga Tiket</th>
            <th className="px-4 py-3.5">Rating</th>
            <th className="px-4 py-3.5">Jam Buka</th>
            <th className="px-4 py-3.5">Hari</th>
            <th className="px-4 py-3.5">Telepon</th>
            <th className="px-4 py-3.5 rounded-tr-2xl">Website</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {data.length === 0 ? (
            <tr>
              <td colSpan={12} className="text-center py-16 text-gray-400">
                <div className="flex flex-col items-center gap-3">
                  <span className="text-4xl">🔍</span>
                  <p className="font-medium">Tidak ada data yang ditemukan</p>
                  <p className="text-sm">Coba ubah kata kunci atau filter</p>
                </div>
              </td>
            </tr>
          ) : (
            data.map((item, index) => (
              <tr
                key={item.id}
                className={`hover:bg-indigo-50/40 transition-colors ${index % 2 === 0 ? "bg-white" : "bg-gray-50/50"}`}
              >
                <td className="px-4 py-3 text-gray-400 font-medium">{index + 1}</td>
                <td className="px-4 py-3">
                  <img
                    src={item.gambar}
                    alt={item.nama}
                    className="w-16 h-11 object-cover rounded-lg shadow-sm"
                    onError={(e) => {
                      e.target.src = `https://placehold.co/100x70/e2e8f0/94a3b8?text=Foto`;
                    }}
                  />
                </td>
                <td className="px-4 py-3 font-semibold text-gray-800 whitespace-nowrap">{item.nama}</td>
                <td className="px-4 py-3">
                  <span className={`text-xs px-2.5 py-1 rounded-full font-medium whitespace-nowrap ${badgeColor[item.kategori] || "bg-gray-100 text-gray-700"}`}>
                    {item.kategori}
                  </span>
                </td>
                <td className="px-4 py-3 text-gray-600">{item.lokasi.kota}</td>
                <td className="px-4 py-3 text-gray-600 whitespace-nowrap">{item.lokasi.provinsi}</td>
                <td className="px-4 py-3 font-medium text-gray-800 whitespace-nowrap">
                  {item.harga_tiket === 0 ? (
                    <span className="text-green-600 font-semibold">Gratis</span>
                  ) : (
                    `Rp ${item.harga_tiket.toLocaleString("id-ID")}`
                  )}
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-1">
                    <svg className="w-4 h-4 text-yellow-400 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                    <span className="font-semibold text-gray-700">{item.rating}</span>
                  </div>
                </td>
                <td className="px-4 py-3 text-gray-600 whitespace-nowrap">{item.jadwal.buka} – {item.jadwal.tutup}</td>
                <td className="px-4 py-3 text-gray-600 text-xs whitespace-nowrap">{item.jadwal.hari}</td>
                <td className="px-4 py-3 text-gray-600 text-xs whitespace-nowrap">{item.kontak.telepon}</td>
                <td className="px-4 py-3">
                  <a
                    href={`https://${item.kontak.website}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-indigo-500 hover:text-indigo-700 hover:underline transition-colors"
                  >
                    {item.kontak.website}
                  </a>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
