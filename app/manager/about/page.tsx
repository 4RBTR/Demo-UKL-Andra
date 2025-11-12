const AboutPage = () => {
    return (
        <div className="p-6 bg-white shadow-lg rounded-lg">
            <h2 className="text-3xl font-bold text-teal-500 mb-4">Tentang Eksplorasi Nusantara</h2>
            <p className="text-gray-600 mb-6">
                Eksplorasi Nusantara adalah platform perjalanan yang bertujuan untuk memperkenalkan keindahan dan
                kekayaan budaya Indonesia kepada masyarakat luas. Kami membantu wisatawan menemukan destinasi terbaik,
                melakukan reservasi dengan mudah, dan mendukung pengembangan pariwisata lokal.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Kartu 1 */}
                <div className="bg-blue-50 p-4 rounded-lg shadow-md border-l-4 border-blue-500">
                    <p className="text-sm text-gray-500">Didirikan Sejak</p>
                    <p className="text-lg font-semibold text-blue-800">2022</p>
                </div>

                {/* Kartu 2 */}
                <div className="bg-green-50 p-4 rounded-lg shadow-md border-l-4 border-green-500">
                    <p className="text-sm text-gray-500">Jumlah Destinasi</p>
                    <p className="text-lg font-semibold text-green-800">125+</p>
                </div>

                {/* Kartu 3 */}
                <div className="bg-yellow-50 p-4 rounded-lg shadow-md border-l-4 border-yellow-500">
                    <p className="text-sm text-gray-500">Pengguna Terdaftar</p>
                    <p className="text-lg font-semibold text-yellow-800">1.500+</p>
                </div>
            </div>

            <div className="mt-10">
                <h3 className="text-2xl font-semibold text-teal-500 mb-2">Visi & Misi</h3>
                <p className="text-gray-600 mb-2">
                    <strong>Visi:</strong> Menjadi platform perjalanan digital terdepan yang menghubungkan wisatawan dengan
                    destinasi terbaik di seluruh Nusantara.
                </p>
                <p className="text-gray-600 mb-4">
                    <strong>Misi:</strong>
                </p>
                <ul className="list-disc list-inside text-gray-600 space-y-2">
                    <li>Mendukung pengembangan pariwisata berkelanjutan di Indonesia.</li>
                    <li>Meningkatkan pengalaman wisata melalui teknologi dan layanan digital.</li>
                    <li>Memperkenalkan budaya dan keindahan alam Nusantara kepada dunia.</li>
                </ul>
            </div>
        </div>
    );
};

export default AboutPage;
