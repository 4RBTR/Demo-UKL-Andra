"use client";
import { useState } from "react";

const DashboardPage = () => {
const [showToast] = useState(false);


    const [data] = useState({
        destinasi: 125,
        reservasi: 48,
        pengguna: 1500,
        rating: 5.0,
        pendapatan: 87000000,
        feedback: 23,
        partner: 12,
        kunjunganHariIni: 320,
    });

    return (
        <div className="relative p-6 bg-white shadow-lg rounded-lg">
            {/* Toast */}
            {showToast && (
                <div className="fixed top-5 right-5 bg-teal-600 text-white px-4 py-2 rounded-lg shadow-lg animate-fadeInOut z-50">
                    ✅ Data berhasil diperbarui!
                </div>
            )}

            {/* Header */}
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-3xl font-bold text-teal-600">Dashboard Admin</h2>
            </div>

            <p className="text-gray-600">
                Selamat datang kembali! Berikut ringkasan aktivitas dan performa sistem
                Eksplorasi Nusantara hari ini.
            </p>

            {/* Statistik utama */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-blue-50 p-4 rounded-lg shadow-md border-l-4 border-blue-500">
                    <p className="text-sm text-gray-500">Total Destinasi</p>
                    <p className="text-3xl font-bold text-blue-800">{data.destinasi}</p>
                </div>
                <div className="bg-green-50 p-4 rounded-lg shadow-md border-l-4 border-green-500">
                    <p className="text-sm text-gray-500">Reservasi Bulan Ini</p>
                    <p className="text-3xl font-bold text-green-800">{data.reservasi}</p>
                </div>
                <div className="bg-yellow-50 p-4 rounded-lg shadow-md border-l-4 border-yellow-500">
                    <p className="text-sm text-gray-500">Pengguna Aktif</p>
                    <p className="text-3xl font-bold text-yellow-800">{data.pengguna}</p>
                </div>
                <div className="bg-purple-50 p-4 rounded-lg shadow-md border-l-4 border-purple-500">
                    <p className="text-sm text-gray-500">Rating Rata-rata</p>
                    <p className="text-3xl font-bold text-purple-800">{data.rating}⭐</p>
                </div>
            </div>

            {/* Statistik tambahan */}
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-red-50 p-4 rounded-lg shadow-md border-l-4 border-red-500">
                    <p className="text-sm text-gray-500">Feedback Baru</p>
                    <p className="text-3xl font-bold text-red-700">{data.feedback}</p>
                </div>
                <div className="bg-indigo-50 p-4 rounded-lg shadow-md border-l-4 border-indigo-500">
                    <p className="text-sm text-gray-500">Mitra Terdaftar</p>
                    <p className="text-3xl font-bold text-indigo-700">{data.partner}</p>
                </div>
                <div className="bg-orange-50 p-4 rounded-lg shadow-md border-l-4 border-orange-500">
                    <p className="text-sm text-gray-500">Kunjungan Hari Ini</p>
                    <p className="text-3xl font-bold text-orange-700">{data.kunjunganHariIni}</p>
                </div>
                <div className="bg-emerald-50 p-4 rounded-lg shadow-md border-l-4 border-emerald-500">
                    <p className="text-sm text-gray-500">Pendapatan Bulan Ini</p>
                    <p className="text-2xl font-bold text-emerald-700">
                        Rp {data.pendapatan.toLocaleString("id-ID")}
                    </p>
                </div>
            </div>

            {/* Progress */}
            <div className="mt-10">
                <h3 className="text-lg font-semibold text-gray-700 mb-2">
                    Progress Target Peningkatan
                </h3>
                <div className="w-full bg-gray-200 rounded-full h-4">
                    <div
                        className="bg-teal-500 h-4 rounded-full progress-bar"
                    ></div>
                </div>
                <p className="text-sm text-gray-500 mt-1">75% dari target tercapai</p>
            </div>

            {/* Tabel mini aktivitas */}
            <div className="mt-10">
                <h3 className="text-lg font-semibold text-gray-700 mb-3">
                    Aktivitas Terbaru
                </h3>
                <div className="overflow-x-auto">
                    <table className="w-full border text-sm text-left text-gray-600">
                        <thead className="bg-gray-100 text-gray-700">
                            <tr>
                                <th className="px-4 py-2">Tanggal</th>
                                <th className="px-4 py-2">Aktivitas</th>
                                <th className="px-4 py-2">Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr className="border-b hover:bg-gray-50">
                                <td className="px-4 py-2">06/11/2025</td>
                                <td className="px-4 py-2">Menambah destinasi baru di Bali</td>
                                <td className="px-4 py-2 text-green-600 font-medium">Sukses</td>
                            </tr>
                            <tr className="border-b hover:bg-gray-50">
                                <td className="px-4 py-2">05/11/2025</td>
                                <td className="px-4 py-2">Update data reservasi pelanggan</td>
                                <td className="px-4 py-2 text-green-600 font-medium">Sukses</td>
                            </tr>
                            <tr className="border-b hover:bg-gray-50">
                                <td className="px-4 py-2">03/11/2025</td>
                                <td className="px-4 py-2">Laporan keuangan bulanan</td>
                                <td className="px-4 py-2 text-yellow-600 font-medium">Dalam Proses</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>

        </div>
    );
};

export default DashboardPage;
