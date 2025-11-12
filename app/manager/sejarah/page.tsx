const SejarahPage = () => {
    return (
        <div className="p-6 bg-white shadow-lg rounded-lg">
            <h2 className="text-3xl font-bold text-teal-500 mb-4">Sejarah Eksplorasi Nusantara</h2>
            <p className="text-gray-600 mb-6">
                Eksplorasi Nusantara berawal dari ide sederhana untuk memperkenalkan keindahan dan kekayaan alam Indonesia
                kepada masyarakat luas melalui teknologi digital. Didirikan oleh sekelompok penggiat pariwisata dan teknologi,
                platform ini terus berkembang menjadi sistem manajemen perjalanan yang modern dan efisien.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Kartu 1 */}
                <div className="bg-blue-50 p-4 rounded-lg shadow-md border-l-4 border-blue-500">
                    <p className="text-sm text-gray-500">Tahun Berdiri</p>
                    <p className="text-lg font-semibold text-blue-800">2022</p>
                </div>

                {/* Kartu 2 */}
                <div className="bg-green-50 p-4 rounded-lg shadow-md border-l-4 border-green-500">
                    <p className="text-sm text-gray-500">Kantor Pertama</p>
                    <p className="text-lg font-semibold text-green-800">Surabaya, Jawa Timur</p>
                </div>

                {/* Kartu 3 */}
                <div className="bg-yellow-50 p-4 rounded-lg shadow-md border-l-4 border-yellow-500">
                    <p className="text-sm text-gray-500">Pendiri</p>
                    <p className="text-lg font-semibold text-yellow-800">Tim Eksplorasi Nusantara</p>
                </div>
            </div>

            <div className="mt-10">
                <h3 className="text-2xl font-semibold text-teal-500 mb-2">Perjalanan Kami</h3>
                <ul className="list-disc list-inside text-gray-600 space-y-2">
                    <li><strong>2022:</strong> Peluncuran versi pertama Eksplorasi Nusantara sebagai portal informasi destinasi.</li>
                    <li><strong>2023:</strong> Penambahan fitur reservasi online dan sistem manajemen destinasi.</li>
                    <li><strong>2024:</strong> Integrasi dengan AI untuk rekomendasi perjalanan dan peluncuran aplikasi mobile.</li>
                    <li><strong>2025:</strong> Ekspansi ke seluruh wilayah Indonesia dengan lebih dari 100+ destinasi aktif.</li>
                </ul>
            </div>

            <div className="mt-10">
                <h3 className="text-2xl font-semibold text-teal-500 mb-2">Tujuan Kami</h3>
                <p className="text-gray-600">
                    Eksplorasi Nusantara berkomitmen untuk terus berinovasi dan mendukung pertumbuhan pariwisata Indonesia
                    melalui teknologi yang ramah pengguna dan berkelanjutan.
                </p>
            </div>
        </div>
    );
};

export default SejarahPage;
