import { Head, Link, usePage } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';
import React from 'react';
import { MascotIllustration } from '@/components/nusa/MascotIllustration';

export default function Login({ status }: { status?: string }) {
    const page = usePage<{ flash?: { status?: string; error?: string } }>();
    const bannerMessage =
        status || page.props.flash?.status || page.props.flash?.error;

    return (
        <>
            <Head title="Masuk - NusaArcadia" />

            <div className="min-h-screen grid lg:grid-cols-2 bg-white text-[#142622]">
                {/* Left Cultural Mint Showcase */}
                <div className="bg-[#EBF6F2] p-6 sm:p-12 flex flex-col justify-between">
                    <div>
                        <Link
                            href="/"
                            className="text-xl font-extrabold tracking-tight text-[#136F5C]"
                        >
                            NusaArcadia
                        </Link>
                    </div>

                    <div className="my-10 space-y-6 max-w-md">
                        <span className="inline-flex items-center rounded-full bg-white px-3.5 py-1.5 text-[11px] font-bold tracking-wider uppercase text-[#136F5C] shadow-2xs">
                            MAIN. KENAL. LESTARIKAN.
                        </span>

                        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight text-[#142622]">
                            Cerita Nusantara
                            <br />
                            menunggumu.
                        </h1>

                        <p className="text-sm sm:text-base text-[#51645F] leading-relaxed">
                            Masuk untuk menyimpan progres belajar, mengoleksi
                            Pusaka, dan bermain bersama.
                        </p>

                        <div className="rounded-3xl bg-white/90 border border-[#D7ECE4] p-6 shadow-xs">
                            <div className="flex items-end justify-center gap-2">
                                <MascotIllustration
                                    slug="anoa-zirah"
                                    stage={2}
                                    className="h-24 w-24 sm:h-28 sm:w-28"
                                />
                                <MascotIllustration
                                    slug="sembara-rimba"
                                    stage={2}
                                    className="h-32 w-32 sm:h-36 sm:w-36"
                                />
                                <MascotIllustration
                                    slug="ora-sebae"
                                    stage={2}
                                    className="h-24 w-24 sm:h-28 sm:w-28"
                                />
                            </div>
                            <div className="mt-4 flex justify-center">
                                <span className="inline-flex items-center rounded-full bg-[#F4F8F6] px-4 py-1.5 text-xs font-semibold text-[#142622] border border-[#E4ECE8]">
                                    Petualangan kecil. Makna besar.
                                </span>
                            </div>
                        </div>
                    </div>

                    <p className="text-xs font-semibold text-[#136F5C]">
                        Belajar budaya, dengan rasa ingin tahu.
                    </p>
                </div>

                {/* Right Google Login Panel */}
                <div className="p-6 sm:p-12 flex flex-col justify-between bg-white">
                    <div>
                        <Link
                            href="/"
                            className="inline-flex items-center gap-2 text-sm font-medium text-[#5C706B] hover:text-[#136F5C] transition"
                        >
                            <ArrowLeft className="h-4 w-4" />
                            Kembali menjelajah
                        </Link>
                    </div>

                    <div className="max-w-md w-full mx-auto my-12 space-y-6">
                        <span className="inline-flex items-center rounded-full bg-[#E6F4EF] px-3.5 py-1.5 text-[11px] font-bold tracking-wider uppercase text-[#136F5C]">
                            SELAMAT DATANG
                        </span>

                        <div className="space-y-2">
                            <h2 className="text-3xl font-extrabold tracking-tight text-[#142622]">
                                Petualanganmu
                                <br />
                                dimulai di sini.
                            </h2>
                            <p className="text-sm text-[#5C706B] leading-relaxed">
                                Satu akun Google untuk seluruh perjalananmu di
                                web dan mobile.
                            </p>
                        </div>

                        {bannerMessage && (
                            <div className="rounded-2xl bg-[#FDF0DF] border border-[#F5DCB8] px-4 py-3 text-sm text-[#8B5A18]">
                                {bannerMessage}
                            </div>
                        )}

                        {/* Full browser navigation to Google OAuth redirect */}
                        <a
                            href="/auth/google/redirect"
                            className="w-full flex items-center justify-center gap-3 rounded-2xl border border-[#DCE5E1] bg-white px-5 py-4 text-sm font-bold text-[#142622] shadow-xs hover:bg-[#F8FAF9] hover:border-[#136F5C]/40 hover:-translate-y-0.5 transition-all"
                        >
                            <svg
                                className="h-5 w-5 shrink-0"
                                viewBox="0 0 24 24"
                                aria-hidden="true"
                            >
                                <path
                                    fill="#4285F4"
                                    d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
                                />
                                <path
                                    fill="#34A853"
                                    d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
                                />
                                <path
                                    fill="#FBBC05"
                                    d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
                                />
                                <path
                                    fill="#EA4335"
                                    d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
                                />
                            </svg>
                            <span>Lanjutkan dengan Google</span>
                        </a>

                        <p className="text-center text-xs text-[#6B7F7A] leading-relaxed">
                            Belum pernah masuk? Akunmu akan dibuat otomatis.
                            <br />
                            Tidak perlu membuat kata sandi baru.
                        </p>

                        <div className="rounded-2xl bg-[#F8FAF9] border border-[#E8EEEC] p-4 text-center text-xs text-[#6B7F7A] leading-relaxed">
                            Dengan melanjutkan, kamu menyetujui{' '}
                            <Link
                                href="/ketentuan"
                                className="font-semibold text-[#136F5C] hover:underline"
                            >
                                Ketentuan Layanan
                            </Link>{' '}
                            dan{' '}
                            <Link
                                href="/privasi"
                                className="font-semibold text-[#136F5C] hover:underline"
                            >
                                Kebijakan Privasi
                            </Link>{' '}
                            NusaArcadia.
                        </div>
                    </div>

                    <div className="flex items-center justify-center gap-4 text-xs text-[#8A9B96]">
                        <Link href="/ketentuan" className="hover:text-[#136F5C]">
                            Ketentuan Layanan
                        </Link>
                        <span>·</span>
                        <Link href="/privasi" className="hover:text-[#136F5C]">
                            Kebijakan Privasi
                        </Link>
                    </div>
                </div>
            </div>
        </>
    );
}
