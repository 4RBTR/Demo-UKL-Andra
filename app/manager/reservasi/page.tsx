const ReservasiPage = () => {
    return (
        <div className="p-6 bg-white shadow-lg rounded-lg">
            <h2 className="text-3xl font-bold text-teal-500 mb-6">Daftar Reservasi Terbaru</h2>
            <p className="text-gray-600 mb-4">
                Pantau status semua reservasi yang masuk. Pastikan setiap pesanan diproses dengan cepat dan akurat.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
                <div className="bg-teal-50 p-4 rounded-lg shadow-sm">
                    <p className="text-sm text-gray-500">Menunggu Pembayaran</p>
                    <p className="text-xl font-bold text-red-600">5</p>
                </div>
                <div className="bg-teal-50 p-4 rounded-lg shadow-sm">
                    <p className="text-sm text-gray-500">Sudah Dikonfirmasi</p>
                    <p className="text-xl font-bold text-green-600">32</p>
                </div>
                <div className="bg-teal-50 p-4 rounded-lg shadow-sm">
                    <p className="text-sm text-gray-500">Reservasi Hari Ini</p>
                    <p className="text-xl font-bold text-teal-500">8</p>
                </div>
                <div className="bg-teal-50 p-4 rounded-lg shadow-sm">
                    <p className="text-sm text-gray-500">Total Transaksi</p>
                    <p className="text-xl font-bold text-blue-600">Rp 450 Juta</p>
                </div>
            </div>

        </div>
    )
}

export default ReservasiPage