const SettingsPage = () => {
    return (
        <div className="p-6 bg-white shadow-lg rounded-lg">
            <h2 className="text-3xl font-bold text-teal-500 mb-4">Pengaturan Sistem</h2>
            <p className="text-gray-600">
                Di halaman ini, Anda dapat mengelola preferensi aplikasi, akun admin, serta pengaturan sistem lainnya untuk Eksplorasi Nusantara.
            </p>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-blue-50 p-4 rounded-lg shadow-md border-l-4 border-blue-500">
                    <p className="text-sm text-gray-500">Tema Aplikasi</p>
                    <p className="text-lg font-semibold text-blue-800">Mode Terang</p>
                </div>

                <div className="bg-green-50 p-4 rounded-lg shadow-md border-l-4 border-green-500">
                    <p className="text-sm text-gray-500">Notifikasi Email</p>
                    <p className="text-lg font-semibold text-green-600">Aktif</p>
                </div>

                <div className="bg-yellow-50 p-4 rounded-lg shadow-md border-l-4 border-yellow-500">
                    <p className="text-sm text-gray-500">Versi Sistem</p>
                    <p className="text-lg font-semibold text-yellow-800">v2.5.1</p>
                </div>
            </div>

            <div className="mt-10">
                <h3 className="text-2xl font-semibold text-teal-500 mb-2">Pengaturan Akun</h3>
                <p className="text-gray-600 mb-4">
                    Kelola data akun admin dan ubah kata sandi dengan aman.
                </p>
                <button className="bg-teal-500 text-white px-4 py-2 rounded-lg hover:bg-teal-600 transition">
                    Kelola Akun
                </button>
            </div>
        </div>
    );
};

export default SettingsPage;
