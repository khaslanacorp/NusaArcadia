import { Head, Link, usePage } from '@inertiajs/react';
import { ArrowDown, ArrowRight, ChevronDown, Sparkles } from 'lucide-react';
import React, { useState } from 'react';
import { CulturalIllustration } from '@/components/nusa/CulturalIllustration';
import {
    ArcaAvatar,
    MascotIllustration,
} from '@/components/nusa/MascotIllustration';
import type { Auth } from '@/types';

type MascotPreview = {
    slug: string;
    name: string;
    region: string;
    opk_category: string;
    rarity: string;
    accent_color: string;
};

type Props = {
    mascots: MascotPreview[];
    featuredDirectory?: {
        slug: string;
        business_name: string;
        city: string;
        province: string;
    } | null;
};

const MASCOT_BG: Record<string, string> = {
    'sembara-rimba': 'bg-[#F2EBFA]',
    'anoa-zirah': 'bg-[#FDF0DF]',
    'ora-sebae': 'bg-[#FCE9E4]',
};

export default function Welcome({ mascots, featuredDirectory }: Props) {
    const page = usePage<{ auth?: Auth }>();
    const isAuthenticated = Boolean(page.props.auth?.user);
    const [openFaq, setOpenFaq] = useState<number | null>(0);
    const [hoveredMascot, setHoveredMascot] = useState<string | null>(null);

    const faqs = [
        {
            q: 'Harus memasang aplikasi?',
            a: 'Tidak. Kamu bisa menjelajah melalui website atau mobile secara langsung lewat browser tanpa perlu mengunduh aplikasi tambahan.',
        },
        {
            q: 'Bagaimana cara masuk?',
            a: 'Cukup gunakan akun Google. Tidak perlu membuat kata sandi baru — progres belajarmu akan tersimpan otomatis.',
        },
        {
            q: 'Apakah sistem gamifikasinya berbayar (pay-to-win)?',
            a: 'Tidak. Poin peringkat, level, dan evolusi Pusaka Satwa murni ditentukan oleh keaktifan dan ketepatan jawaban kuismu.',
        },
    ];

    const ctaHref = isAuthenticated ? '/dashboard' : '/login';

    return (
        <>
            <Head title="NusaArcadia · Budaya kita, petualanganmu" />

            <div className="min-h-screen bg-[#FDFBF7] text-[#142622]">
                {/* Top Navbar */}
                <header className="sticky top-0 z-30 bg-[#FDFBF7]/90 backdrop-blur-md border-b border-[#EAEFEA]">
                    <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
                        <Link
                            href="/"
                            className="text-lg font-extrabold tracking-tight text-[#136F5C]"
                        >
                            NusaArcadia
                        </Link>

                        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#4B5E59]">
                            <a
                                href="#direktori"
                                className="hover:text-[#136F5C] transition"
                            >
                                Jelajahi budaya
                            </a>
                            <a
                                href="#cara-bermain"
                                className="hover:text-[#136F5C] transition"
                            >
                                Cara bermain
                            </a>
                        </nav>

                        <div className="flex items-center gap-3">
                            {isAuthenticated ? (
                                <Link
                                    href="/dashboard"
                                    className="inline-flex items-center gap-2 rounded-xl bg-[#136F5C] px-4 py-2 text-sm font-semibold text-white hover:bg-[#0F5A4B] transition shadow-xs"
                                >
                                    Buka Beranda →
                                </Link>
                            ) : (
                                <>
                                    <Link
                                        href="/login"
                                        className="text-sm font-semibold text-[#136F5C] px-3 py-2 rounded-xl hover:bg-[#EBF6F2] transition"
                                    >
                                        Masuk
                                    </Link>
                                    <Link
                                        href="/login"
                                        className="inline-flex items-center rounded-xl bg-[#136F5C] px-4 py-2 text-sm font-semibold text-white hover:bg-[#0F5A4B] transition shadow-xs"
                                    >
                                        Mulai sekarang
                                    </Link>
                                </>
                            )}
                        </div>
                    </div>
                </header>

                {/* Hero Section */}
                <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-12 pb-16">
                    <div className="grid lg:grid-cols-12 gap-10 items-center">
                        <div className="lg:col-span-6 space-y-6">
                            <span className="inline-flex items-center rounded-full bg-[#E6F4EF] px-3.5 py-1.5 text-[11px] font-bold tracking-wider uppercase text-[#136F5C]">
                                MAIN. KENAL. LESTARIKAN.
                            </span>

                            <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight leading-[1.1] text-[#142622]">
                                Budaya kita,
                                <br />
                                petualanganmu.
                            </h1>

                            <p className="text-base sm:text-lg text-[#556964] max-w-lg leading-relaxed">
                                Kenali cerita Nusantara lewat kuis singkat, kumpulkan
                                Pusaka, dan temui para penjaga warisan budaya.
                            </p>

                            <div className="flex flex-wrap items-center gap-4 pt-1">
                                <Link
                                    href={ctaHref}
                                    className="inline-flex items-center gap-2 rounded-xl bg-[#136F5C] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#0F5A4B] hover:-translate-y-0.5 transition shadow-sm"
                                >
                                    Mulai petualangan
                                    <ArrowRight className="h-4 w-4" />
                                </Link>
                                <a
                                    href="#fitur"
                                    className="inline-flex items-center gap-1.5 px-4 py-3 text-sm font-semibold text-[#136F5C] hover:underline"
                                >
                                    Jelajahi dulu
                                    <ArrowDown className="h-4 w-4" />
                                </a>
                            </div>

                            <p className="text-xs font-medium text-[#7A8C87] pt-1">
                                Kuis singkat · 10 OPK · Bisa lewat web &amp; mobile
                            </p>
                        </div>

                        {/* Hero Trio Mascot Stage */}
                        <div className="lg:col-span-6">
                            <div className="relative rounded-3xl bg-[#EBF6F2] border border-[#D4EBE2] p-6 sm:p-8 shadow-sm overflow-hidden">
                                {/* Top Floating Chip */}
                                <div className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold text-[#136F5C] shadow-xs border border-[#E3ECE8]">
                                    <Sparkles className="h-3.5 w-3.5" />
                                    Temukan cerita baru
                                </div>

                                <div className="mt-4 mb-3 flex items-end justify-center gap-1 sm:gap-4 min-h-[220px]">
                                    <div className="w-24 sm:w-32 transition-transform hover:scale-105 cursor-pointer">
                                        <MascotIllustration
                                            slug="anoa-zirah"
                                            stage={2}
                                            className="w-full h-auto"
                                        />
                                    </div>
                                    <div className="w-32 sm:w-44 -mt-4 transition-transform hover:scale-105 cursor-pointer">
                                        <MascotIllustration
                                            slug="sembara-rimba"
                                            stage={2}
                                            className="w-full h-auto"
                                        />
                                    </div>
                                    <div className="w-24 sm:w-32 transition-transform hover:scale-105 cursor-pointer">
                                        <MascotIllustration
                                            slug="ora-sebae"
                                            stage={2}
                                            className="w-full h-auto"
                                        />
                                    </div>
                                </div>

                                <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
                                    <span className="text-[11px] font-bold tracking-wider uppercase text-[#136F5C]">
                                        SEMBARA &amp; SAHABAT NUSANTARA
                                    </span>
                                    <span className="inline-flex items-center rounded-full bg-white px-3.5 py-1.5 text-xs font-bold text-[#136F5C] shadow-xs border border-[#DCEAE4]">
                                        + EXP dari setiap kuis
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Feature Highlights: Belajar terasa seperti bermain */}
                <section id="fitur" className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
                    <h2 className="text-2xl sm:text-3xl font-bold text-[#142622] mb-7">
                        Belajar terasa seperti bermain.
                    </h2>
                    <div className="grid md:grid-cols-3 gap-5">
                        <div className="rounded-3xl bg-[#EBF6F2] border border-[#D7ECE4] p-6 hover:-translate-y-1 transition">
                            <span className="text-xs font-bold text-[#136F5C]">01</span>
                            <h3 className="text-lg font-bold text-[#142622] mt-1">
                                Kuis harian
                            </h3>
                            <p className="text-sm text-[#536661] mt-2 leading-relaxed">
                                Satu topik, lima soal. Sedikit demi sedikit, makin kenal.
                            </p>
                        </div>

                        <div className="rounded-3xl bg-[#FDF0DF] border border-[#F5DFC0] p-6 hover:-translate-y-1 transition">
                            <span className="text-xs font-bold text-[#A16207]">02</span>
                            <h3 className="text-lg font-bold text-[#142622] mt-1">
                                Duel &amp; Party Quiz
                            </h3>
                            <p className="text-sm text-[#6E5636] mt-2 leading-relaxed">
                                Uji pengetahuan bersama teman tanpa kehilangan serunya belajar.
                            </p>
                        </div>

                        <div className="rounded-3xl bg-[#F2EBFA] border border-[#E2D4F5] p-6 hover:-translate-y-1 transition">
                            <span className="text-xs font-bold text-[#6D28D9]">03</span>
                            <h3 className="text-lg font-bold text-[#142622] mt-1">
                                Cerita &amp; koleksi
                            </h3>
                            <p className="text-sm text-[#584870] mt-2 leading-relaxed">
                                Buka karakter Pusaka dan lore yang terhubung dengan budaya.
                            </p>
                        </div>
                    </div>
                </section>

                {/* How it works: Mulai dari rasa ingin tahu */}
                <section id="cara-bermain" className="max-w-6xl mx-auto px-4 sm:px-6 py-10 border-t border-[#E9EFEC]">
                    <div className="grid md:grid-cols-12 gap-8 items-center">
                        <div className="md:col-span-4">
                            <h2 className="text-xl sm:text-2xl font-bold text-[#142622]">
                                Mulai dari rasa ingin tahu.
                            </h2>
                            <p className="text-sm text-[#5C706B] mt-1.5">
                                Tiga langkah untuk petualangan pertamamu.
                            </p>
                        </div>
                        <div className="md:col-span-8 grid sm:grid-cols-3 gap-5">
                            {[
                                { num: '1', label: 'Masuk dengan Google' },
                                { num: '2', label: 'Pilih kuis singkat' },
                                { num: '3', label: 'Buka Pusaka & cerita' },
                            ].map((step) => (
                                <div key={step.num} className="rounded-2xl bg-white border border-[#E5ECE9] p-4 shadow-2xs">
                                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-[#E6F4EF] text-xs font-bold text-[#136F5C]">
                                        {step.num}
                                    </span>
                                    <p className="text-sm font-semibold text-[#142622] mt-2.5">
                                        {step.label}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Meet the Mascots */}
                <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
                    <div className="flex items-end justify-between gap-4 mb-6">
                        <div>
                            <h2 className="text-2xl sm:text-3xl font-bold text-[#142622]">
                                Kenalan dengan Pusakamu.
                            </h2>
                            <p className="text-sm text-[#5C706B] mt-1">
                                Karakter yang tumbuh bersama perjalanan belajarmu.
                            </p>
                        </div>
                        <Link
                            href={isAuthenticated ? '/collection' : '/login'}
                            className="text-sm font-semibold text-[#136F5C] hover:underline shrink-0"
                        >
                            Lihat koleksi →
                        </Link>
                    </div>

                    <div className="grid md:grid-cols-3 gap-5">
                        {mascots.map((m) => {
                            const bg = MASCOT_BG[m.slug] ?? 'bg-[#EBF6F2]';
                            const isHovered = hoveredMascot === m.slug;
                            return (
                                <Link
                                    key={m.slug}
                                    href={isAuthenticated ? `/collection/${m.slug}/lore` : '/login'}
                                    onMouseEnter={() => setHoveredMascot(m.slug)}
                                    onMouseLeave={() => setHoveredMascot(null)}
                                    className={`rounded-3xl ${bg} border border-black/5 p-5 flex items-center gap-4 transition-all duration-200 hover:-translate-y-1 hover:shadow-md`}
                                >
                                    <MascotIllustration
                                        slug={m.slug}
                                        stage={isHovered ? 3 : 2}
                                        className="h-24 w-24 shrink-0"
                                        animate={false}
                                    />
                                    <div>
                                        <h3 className="text-lg font-bold text-[#142622]">
                                            {m.name}
                                        </h3>
                                        <p className="text-sm text-[#5C706B]">
                                            {m.region}
                                        </p>
                                        <span className="inline-block mt-2 text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-white/80 text-[#136F5C]">
                                            {m.opk_category}
                                        </span>
                                    </div>
                                </Link>
                            );
                        })}
                    </div>
                </section>

                {/* Directory Spotlight */}
                <section id="direktori" className="max-w-6xl mx-auto px-4 sm:px-6 py-6">
                    <div className="rounded-3xl bg-[#FDF0DF] border border-[#F5DFC0] p-6 sm:p-10 grid md:grid-cols-12 gap-8 items-center">
                        <div className="md:col-span-5">
                            <CulturalIllustration
                                variant="tenun-gedogan"
                                className="w-full h-auto rounded-2xl shadow-2xs"
                            />
                        </div>
                        <div className="md:col-span-7 space-y-4">
                            <h2 className="text-2xl sm:text-3xl font-bold text-[#142622] leading-snug">
                                Bukan sekadar cerita.
                                <br />
                                Ada yang terus menjaganya.
                            </h2>
                            <p className="text-sm sm:text-base text-[#5E4A2E] leading-relaxed">
                                Kenali perajin dan sanggar Nusantara, mulai dari{' '}
                                <strong>
                                    {featuredDirectory?.business_name ??
                                        'Sanggar Tenun Gedogan Ibu Ratna'}
                                </strong>{' '}
                                di {featuredDirectory?.city ?? 'Garut'}.
                            </p>
                            <Link
                                href={isAuthenticated ? '/directory' : '/login'}
                                className="inline-flex items-center gap-2 text-sm font-bold text-[#136F5C] hover:underline"
                            >
                                Jelajahi Direktori Budaya →
                            </Link>
                        </div>
                    </div>
                </section>

                {/* Arca AI Preview */}
                <section className="max-w-6xl mx-auto px-4 sm:px-6 py-6">
                    <div className="rounded-3xl bg-[#EBF6F2] border border-[#D4EBE2] p-6 sm:p-10 grid md:grid-cols-12 gap-8 items-center">
                        <div className="md:col-span-7 flex items-start gap-4">
                            <ArcaAvatar className="h-14 w-14 shrink-0" />
                            <div className="space-y-2">
                                <h2 className="text-2xl font-bold text-[#142622]">
                                    Penasaran? Tanya Arca.
                                </h2>
                                <p className="text-sm sm:text-base text-[#4B5E59]">
                                    Asisten budaya untuk menemani eksplorasimu.
                                    Jawaban dilengkapi rujukan agar bisa kamu telusuri.
                                </p>
                                <p className="text-xs text-[#70837E]">
                                    Arca bisa keliru. Selalu cek sumbernya.
                                </p>
                            </div>
                        </div>

                        <div className="md:col-span-5">
                            <div className="rounded-2xl bg-white border border-[#DCEAE4] p-5 shadow-xs space-y-2.5">
                                <p className="text-sm font-bold text-[#142622]">
                                    “Apa itu tradisi lisan?”
                                </p>
                                <p className="text-sm text-[#4B5E59] leading-relaxed">
                                    Cerita, pantun, dan pengetahuan yang diwariskan
                                    lewat tutur.
                                </p>
                                <p className="text-xs font-semibold text-[#136F5C] pt-1">
                                    Sumber: UU No. 5/2017
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* FAQ */}
                <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
                    <div className="grid md:grid-cols-12 gap-8">
                        <div className="md:col-span-4">
                            <h2 className="text-2xl font-bold text-[#142622]">
                                Sebelum mulai
                            </h2>
                            <p className="text-sm text-[#5C706B] mt-1.5">
                                Hal kecil yang mungkin ingin kamu tahu.
                            </p>
                        </div>
                        <div className="md:col-span-8 space-y-3">
                            {faqs.map((item, idx) => {
                                const open = openFaq === idx;
                                return (
                                    <button
                                        key={item.q}
                                        type="button"
                                        onClick={() => setOpenFaq(open ? null : idx)}
                                        className="w-full text-left rounded-2xl bg-white border border-[#E5ECE9] p-5 hover:border-[#136F5C]/40 transition"
                                    >
                                        <div className="flex items-center justify-between gap-4">
                                            <p className="text-sm sm:text-base font-bold text-[#142622]">
                                                {item.q}
                                            </p>
                                            <ChevronDown
                                                className={`h-4 w-4 text-[#5C706B] transition-transform ${
                                                    open ? 'rotate-180' : ''
                                                }`}
                                            />
                                        </div>
                                        {open && (
                                            <p className="text-sm text-[#5C706B] mt-2 leading-relaxed">
                                                {item.a}
                                            </p>
                                        )}
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                </section>

                {/* Bottom Emerald CTA Banner */}
                <section className="max-w-6xl mx-auto px-4 sm:px-6 py-6">
                    <div className="rounded-3xl bg-[#136F5C] p-8 sm:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 text-white shadow-md">
                        <div>
                            <h2 className="text-2xl sm:text-3xl font-bold leading-snug">
                                Satu kuis hari ini.
                                <br />
                                Satu cerita untuk dibawa pulang.
                            </h2>
                        </div>
                        <div className="flex flex-col items-start md:items-center gap-2">
                            <Link
                                href={ctaHref}
                                className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-[#136F5C] hover:bg-[#EBF6F2] transition shadow-sm"
                            >
                                Mulai petualangan →
                            </Link>
                            <span className="text-xs text-white/80">
                                Masuk dengan akun Google
                            </span>
                        </div>
                    </div>
                </section>

                {/* Footer */}
                <footer className="max-w-6xl mx-auto px-4 sm:px-6 py-10 border-t border-[#E8EEEC] mt-8">
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                        <div>
                            <p className="text-base font-bold text-[#136F5C]">
                                NusaArcadia
                            </p>
                            <p className="text-xs text-[#6B7F7A] mt-0.5">
                                Main. Kenal. Lestarikan.
                            </p>
                        </div>
                        <div className="flex items-center gap-6 text-xs font-medium text-[#5C706B]">
                            <a href="#direktori" className="hover:text-[#136F5C]">
                                Jelajahi budaya
                            </a>
                            <Link href="/privasi" className="hover:text-[#136F5C]">
                                Privasi
                            </Link>
                            <Link href="/ketentuan" className="hover:text-[#136F5C]">
                                Ketentuan
                            </Link>
                        </div>
                    </div>
                    <p className="text-xs text-[#8A9B96] mt-6">
                        © 2026 NusaArcadia · Merawat rasa ingin tahu tentang Nusantara.
                    </p>
                </footer>
            </div>
        </>
    );
}
