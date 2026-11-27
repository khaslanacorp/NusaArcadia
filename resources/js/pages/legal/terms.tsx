import { Head, Link } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';
import React from 'react';

export default function Terms() {
    return (
        <>
            <Head title="Ketentuan Layanan - NusaArcadia" />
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
                        Ketentuan Layanan NusaArcadia
                    </h1>
                    <p className="text-sm text-[#5C706B] leading-relaxed">
                        Selamat datang di NusaArcadia. Platform edukasi budaya ini beroperasi dengan prinsip Anti Pay-to-Win dan penghormatan penuh terhadap 10 Objek Pemajuan Kebudayaan (UU No. 5/2017).
                    </p>
                    <div className="space-y-3 text-sm text-[#4B5E59] leading-relaxed">
                        <p>
                            1. <strong>Anti Pay-to-Win:</strong> Token Artha tidak diperjualbelikan dan hanya diperoleh melalui konsistensi belajar (streak mingguan).
                        </p>
                        <p>
                            2. <strong>Etika Konten:</strong> Pelaku budaya yang mendaftarkan karyanya wajib menjamin keaslian karya serta tidak melanggar hak cipta pihak lain.
                        </p>
                        <p>
                            3. <strong>Asisten Arca AI:</strong> Jawaban Arca AI merupakan pendamping belajar dengan rujukan resmi; pengguna dianjurkan tetap memverifikasi sumber rujukan.
                        </p>
                    </div>
                </div>
            </div>
        </>
    );
}
