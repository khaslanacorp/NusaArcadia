import { Head, Link } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';
import React from 'react';

export default function Privacy() {
    return (
        <>
            <Head title="Kebijakan Privasi - NusaArcadia" />
            <div className="min-h-screen bg-[#FDFBF7] py-12 px-4 sm:px-6">
                <div className="max-w-3xl mx-auto bg-white rounded-3xl border border-[#E5ECE9] p-6 sm:p-10 space-y-6">
                    <Link
                        href="/"
                        className="inline-flex items-center gap-2 text-sm font-medium text-[#136F5C] hover:underline"
                    >
                        <ArrowLeft className="h-4 w-4" />
                        Kembali ke beranda
                    </Link>
                    <h1 className="text-3xl font-extrabold text-[#142622]">
                        Kebijakan Privasi NusaArcadia
                    </h1>
                    <p className="text-sm text-[#5C706B] leading-relaxed">
                        NusaArcadia berkomitmen mematuhi UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP) dengan prinsip minimalisasi data. Kami hanya menyimpan nama, alamat surel Google, dan progres belajar budaya kamu.
                    </p>
                    <div className="space-y-3 text-sm text-[#4B5E59] leading-relaxed">
                        <p>
                            1. <strong>Autentikasi Google:</strong> Digunakan semata-mata untuk mengidentifikasi akun tanpa menyimpan kata sandi.
                        </p>
                        <p>
                            2. <strong>Direktori Niaga Budaya:</strong> Profil perajin dan sanggar hanya ditayangkan berdasarkan persetujuan eksplisit pemilik karya, dengan hak cipta penuh tetap berada pada pelaku budaya.
                        </p>
                        <p>
                            3. <strong>Perlindungan Pelajar (13–17 Tahun):</strong> Penggunaan platform oleh remaja dianjurkan dengan pendampingan orang tua/wali atau guru.
                        </p>
                    </div>
                </div>
            </div>
        </>
    );
}
