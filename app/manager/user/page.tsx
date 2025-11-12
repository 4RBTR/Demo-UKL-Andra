const UserPage = () => {
    return (
        <div className="p-6 bg-white shadow-lg rounded-lg">
            <h2 className="text-3xl font-bold text-teal-500 mb-6">Manajemen Pengguna Sistem</h2>
            <p className="text-gray-600 mb-4">
                Mengelola hak akses dan data seluruh pengguna, baik pelanggan maupun staf internal (admin).
            </p>

            {/* Tombol Tambah Pengguna */}
            <div className="flex justify-end mb-4">
                <button className="bg-teal-500 hover:bg-teal-600 text-white font-bold py-2 px-4 rounded-lg shadow-md transition duration-300 flex items-center">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-5 mr-2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v6m3-3H9m12 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                    </svg>
                    Tambah Pengguna Baru
                </button>
            </div>

            {/* Contoh Daftar Pengguna (Mock-up) */}
            <div className="overflow-x-auto">
                <table className="min-w-full leading-normal">
                    <thead>
                        <tr className="bg-teal-50 border-b-2 border-teal-200 text-teal-800 text-left text-sm font-semibold uppercase tracking-wider">
                            <th className="px-5 py-3">Nama</th>
                            <th className="px-5 py-3">Email</th>
                            <th className="px-5 py-3">Peran</th>
                            <th className="px-5 py-3">Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr className="border-b hover:bg-teal-100">
                            <td className="px-5 py-3 text-sm">Budi Santoso</td>
                            <td className="px-5 py-3 text-sm">budi.s@mail.com</td>
                            <td className="px-5 py-3 text-sm">Administrator</td>
                            <td className="px-5 py-3 text-sm"><span className="bg-teal-100 text-teal-800 p-1 rounded-full text-xs">Aktif</span></td>
                        </tr>
                        <tr className="border-b hover:bg-teal-100">
                            <td className="px-5 py-3 text-sm">Siti Dewi</td>
                            <td className="px-5 py-3 text-sm">siti.dewi@mail.com</td>
                            <td className="px-5 py-3 text-sm">Travel Agent</td>
                            <td className="px-5 py-3 text-sm"><span className="bg-teal-100 text-teal-800 p-1 rounded-full text-xs">Aktif</span></td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    )
}

export default UserPage