"use client";

import { useState } from "react";

const ProfilePage = () => {
    // State profil utama
    const [profile, setProfile] = useState({
        nama: "Admin Travel",
        email: "admin@eksplorasi.id",
        peran: "Manajer Sistem",
        bergabung: "Januari 2022",
        status: "Aktif",
        terakhirMasuk: "06 November 2025, 10:00 WIB",
        telepon: "+62 812 3456 7890"
    });

    // State form edit profil
    const [formData, setFormData] = useState({
        nama: profile.nama,
        email: profile.email,
        telepon: profile.telepon
    });

    // Handle perubahan input
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { id, value } = e.target;
        setFormData({ ...formData, [id]: value });
    };

    // Simpan perubahan dari form
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setProfile({
            ...profile,
            nama: formData.nama,
            email: formData.email,
            telepon: formData.telepon
        });
        alert("✅ Profil berhasil diperbarui!");
    };

    // Perbarui status akun dan waktu terakhir login
    const handleUpdateStatus = () => {
        const newStatus = profile.status === "Aktif" ? "Nonaktif" : "Aktif";

        // Ambil waktu sekarang (WIB)
        const now = new Date();
        const options: Intl.DateTimeFormatOptions = {
            timeZone: "Asia/Jakarta",
            day: "2-digit",
            month: "long",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
        };
        const waktuWIB = now.toLocaleString("id-ID", options).replace(".", ":") + " WIB";

        setProfile({
            ...profile,
            status: newStatus,
            terakhirMasuk: waktuWIB
        });
    };

    return (
        <div className="p-6 bg-white shadow-lg rounded-lg">
            <h2 className="text-3xl font-bold text-teal-500 mb-4">Profil Admin</h2>
            <p className="text-gray-600 mb-6">
                Halaman ini menampilkan informasi profil Admin Eksplorasi Nusantara. Anda dapat melihat dan mengubah detail akun sesuai kebutuhan.
            </p>

            {/* Kartu Info Profil */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-blue-50 p-6 rounded-lg shadow-md border-l-4 border-blue-500">
                    <h3 className="text-xl font-semibold text-blue-800 mb-2">Informasi Akun</h3>
                    <p className="text-gray-600"><strong>Nama:</strong> {profile.nama}</p>
                    <p className="text-gray-600"><strong>Email:</strong> {profile.email}</p>
                    <p className="text-gray-600"><strong>Nomor Telepon:</strong> {profile.telepon}</p>
                    <p className="text-gray-600"><strong>Peran:</strong> {profile.peran}</p>
                    <p className="text-gray-600"><strong>Bergabung Sejak:</strong> {profile.bergabung}</p>
                </div>

                <div className="bg-green-50 p-6 rounded-lg shadow-md border-l-4 border-green-500">
                    <h3 className="text-xl font-semibold text-green-800 mb-2">Status Akun</h3>
                    <p className="text-gray-600 mb-4"><strong>Terakhir Masuk:</strong> {profile.terakhirMasuk}</p>
                    <button
                        onClick={handleUpdateStatus}
                        className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition"
                    >
                        Perbarui Status
                    </button>
                </div>
            </div>

            {/* Seksi Edit Profil */}
            <div className="mt-10">
                <h3 className="text-2xl font-semibold text-teal-500 mb-2">Edit Profil</h3>
                <p className="text-gray-600 mb-4">
                    Ubah informasi dasar akun Anda di bawah ini, lalu simpan perubahan untuk memperbarui profil.
                </p>

                <form onSubmit={handleSubmit} className="space-y-4 max-w-lg">
                    <div>
                        <label htmlFor="nama" className="block text-gray-700 font-medium mb-1">Nama Lengkap</label>
                        <input
                            id="nama"
                            type="text"
                            value={formData.nama}
                            onChange={handleChange}
                            placeholder="Masukkan nama lengkap"
                            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-teal-500"
                        />
                    </div>

                    <div>
                        <label htmlFor="email" className="block text-gray-700 font-medium mb-1">Email</label>
                        <input
                            id="email"
                            type="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="Masukkan alamat email"
                            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-teal-500"
                        />
                    </div>

                    <div>
                        <label htmlFor="telepon" className="block text-gray-700 font-medium mb-1">Nomor Telepon</label>
                        <input
                            id="telepon"
                            type="text"
                            value={formData.telepon}
                            onChange={handleChange}
                            placeholder="Masukkan nomor telepon"
                            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-teal-500"
                        />
                    </div>

                    <button
                        type="submit"
                        className="bg-teal-600 text-white px-6 py-2 rounded-lg hover:bg-teal-500 transition"
                    >
                        Simpan Perubahan
                    </button>
                </form>
            </div>
        </div>
    );
};

export default ProfilePage;
