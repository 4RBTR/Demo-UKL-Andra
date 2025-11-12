const DestinasiPage = () => {
    return (
        <div className="p-6 bg-white shadow-lg rounded-lg">
            <h2 className="text-3xl font-bold text-teal-500 mb-6">Manajemen Destinasi</h2>
            <p className="text-gray-600 mb-4">
                Halaman ini menampilkan daftar lengkap destinasi wisata Nusantara yang tersedia. Anda dapat menambah, mengedit, atau menghapus data destinasi.
            </p>

            <div className="overflow-x-auto">
                <table className="min-w-full leading-normal">
                    <thead>
                        <tr className="bg-teal-50 border-b-2 border-teal-200 text-teal-800 text-left text-sm font-semibold uppercase tracking-wider">
                            <th className="px-5 py-3">Nama Destinasi</th>
                            <th className="px-5 py-3">Lokasi</th>
                            <th className="px-5 py-3">Kategori</th>
                            <th className="px-5 py-3">Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr className="border-b hover:bg-teal-100">
                            <td className="px-5 py-3 text-sm">Raja Ampat</td>
                            <td className="px-5 py-3 text-sm">Papua Barat</td>
                            <td className="px-5 py-3 text-sm">Bahari</td>
                            <td className="px-5 py-3 text-sm"><span className="bg-green-100 text-green-800 p-1 rounded-full text-xs">Aktif</span></td>
                        </tr>
                        <tr className="border-b hover:bg-teal-100">
                            <td className="px-5 py-3 text-sm">Gunung Bromo</td>
                            <td className="px-5 py-3 text-sm">Jawa Timur</td>
                            <td className="px-5 py-3 text-sm">Pegunungan</td>
                            <td className="px-5 py-3 text-sm"><span className="bg-green-100 text-green-800 p-1 rounded-full text-xs">Aktif</span></td>
                        </tr>
                        <tr className="border-b hover:bg-teal-100">
                            <td className="px-5 py-3 text-sm">Candi Borobudur</td>
                            <td className="px-5 py-3 text-sm">Jawa Tengah</td>
                            <td className="px-5 py-3 text-sm">Budaya</td>
                            <td className="px-5 py-3 text-sm"><span className="bg-yellow-100 text-yellow-800 p-1 rounded-full text-xs">Revisi</span></td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    )
}

export default DestinasiPage