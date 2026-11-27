import { Head, Link, router } from '@inertiajs/react';
import { ArrowRight, Search, Sparkles } from 'lucide-react';
import React, { useMemo, useState } from 'react';
import { CulturalIllustration } from '@/components/nusa/CulturalIllustration';
import NusaLayout from '@/layouts/nusa-layout';

type DirectoryEntry = {
    id: number;
    slug: string;
    business_name: string;
    maestro_name: string;
    province: string;
    city: string;
    category: string;
    opk_categories: string[];
    lore_story: string;
    illustration_key: string;
    photos: string[];
    is_verified: boolean;
};

type Props = {
    entries: DirectoryEntry[];
    provinces: string[];
    filters: {
        q: string;
        category: string;
        province: string;
    };
    lastQuizTopic: string;
    recommendedSlug?: string | null;
};

const CATEGORIES = [
    'Semua',
    'Kriya',
    'Seni Rupa',
    'Sastra',
    'Kuliner',
    'Pertunjukan',
];

export default function DirectoryIndex({
    entries,
    provinces,
    filters,
    lastQuizTopic,
    recommendedSlug,
}: Props) {
    const [search, setSearch] = useState(filters.q || '');
    const [category, setCategory] = useState(filters.category || 'Semua');
    const [province, setProvince] = useState(filters.province || 'Semua');

    const filteredEntries = useMemo(() => {
        return entries.filter((entry) => {
            const q = search.trim().toLowerCase();
            const matchSearch =
                !q ||
                entry.business_name.toLowerCase().includes(q) ||
                entry.maestro_name.toLowerCase().includes(q) ||
                entry.province.toLowerCase().includes(q) ||
                entry.city.toLowerCase().includes(q) ||
                entry.lore_story.toLowerCase().includes(q);
            const matchCategory =
                category === 'Semua' || entry.category === category;
            const matchProvince =
                province === 'Semua' || entry.province === province;
            return matchSearch && matchCategory && matchProvince;
        });
    }, [entries, search, category, province]);

    const handleServerSearch = (e: React.FormEvent) => {
        e.preventDefault();
        router.get(
            '/directory',
            { q: search, category, province },
            { preserveState: true, preserveScroll: true },
        );
    };

    return (
        <NusaLayout breadcrumb="Direktori budaya">
            <Head title="Direktori Budaya - NusaArcadia" />

            <div className="space-y-6">
                {/* Header */}
                <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#142622]">
                            Direktori Budaya
                        </h1>
                        <p className="text-sm text-[#5C706B] mt-1">
                            Dukung perajin &amp; sanggar Nusantara. Kenali kisah di
                            balik setiap karya.
                        </p>
                    </div>

                    <Link
                        href="/directory/manage"
                        className="inline-flex items-center rounded-xl border border-[#DCE5E1] bg-white px-4 py-2.5 text-xs sm:text-sm font-bold text-[#142622] hover:border-[#136F5C] hover:text-[#136F5C] transition shadow-2xs"
                    >
                        Kelola direktori saya
                    </Link>
                </div>

                {/* Search & Province Filter */}
                <form
                    onSubmit={handleServerSearch}
                    className="grid sm:grid-cols-12 gap-3"
                >
                    <div className="sm:col-span-9 relative">
                        <Search className="h-4 w-4 text-[#8A9B96] absolute left-4 top-1/2 -translate-y-1/2" />
                        <input
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Cari kriya, sanggar, atau daerah..."
                            className="w-full rounded-2xl border border-[#DCE5E1] bg-white pl-11 pr-4 py-3 text-sm text-[#142622] placeholder:text-[#8A9B96] focus:border-[#136F5C] focus:outline-hidden"
                        />
                    </div>
                    <div className="sm:col-span-3">
                        <select
                            value={province}
                            onChange={(e) => setProvince(e.target.value)}
                            className="w-full rounded-2xl border border-[#DCE5E1] bg-white px-4 py-3 text-sm font-semibold text-[#142622] focus:border-[#136F5C] focus:outline-hidden"
                        >
                            <option value="Semua">Filter daerah (Semua)</option>
                            {provinces.map((p) => (
                                <option key={p} value={p}>
                                    {p}
                                </option>
                            ))}
                        </select>
                    </div>
                </form>

                {/* Category Chips */}
                <div className="flex flex-wrap items-center gap-2">
                    {CATEGORIES.map((cat) => (
                        <button
                            key={cat}
                            type="button"
                            onClick={() => setCategory(cat)}
                            className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                                category === cat
                                    ? 'bg-[#E2F3EC] text-[#136F5C]'
                                    : 'bg-white border border-[#E5ECE9] text-[#5C706B] hover:border-[#136F5C]/40'
                            }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                {/* Contextual Recommendation Banner */}
                <Link
                    href={
                        recommendedSlug
                            ? `/directory/${recommendedSlug}`
                            : '/directory'
                    }
                    className="block rounded-2xl bg-[#EBF6F2] border border-[#D4EBE2] p-5 hover:border-[#136F5C]/50 transition"
                >
                    <div className="flex items-start justify-between gap-4">
                        <div className="space-y-1">
                            <p className="inline-flex items-center gap-1.5 text-sm font-bold text-[#136F5C]">
                                <Sparkles className="h-4 w-4" />
                                Rekomendasi dari Kuis {lastQuizTopic}
                            </p>
                            <p className="text-xs text-[#4F635E]">
                                Pelaku budaya terkait materi yang baru kamu
                                pelajari
                            </p>
                        </div>
                        <ArrowRight className="h-4 w-4 text-[#136F5C] shrink-0 mt-1" />
                    </div>
                </Link>

                {/* Directory Grid */}
                <div className="space-y-4">
                    <div className="flex items-center justify-between">
                        <h2 className="text-base font-bold text-[#142622]">
                            Jelajahi pelaku budaya
                        </h2>
                        <span className="text-xs font-bold text-[#136F5C]">
                            Pilihan untukmu
                        </span>
                    </div>

                    {filteredEntries.length === 0 ? (
                        <div className="rounded-3xl bg-white border border-[#E5ECE9] p-10 text-center space-y-2">
                            <p className="text-sm font-bold text-[#142622]">
                                Tidak ada pelaku budaya yang cocok dengan filter
                            </p>
                            <button
                                type="button"
                                onClick={() => {
                                    setSearch('');
                                    setCategory('Semua');
                                    setProvince('Semua');
                                }}
                                className="text-xs font-bold text-[#136F5C] hover:underline"
                            >
                                Atur ulang filter
                            </button>
                        </div>
                    ) : (
                        <div className="grid md:grid-cols-2 gap-6">
                            {filteredEntries.map((entry) => (
                                <div
                                    key={entry.id}
                                    className="rounded-3xl bg-white border border-[#E5ECE9] p-4 shadow-2xs hover:-translate-y-1 hover:shadow-md transition flex flex-col justify-between space-y-4"
                                >
                                    <div className="space-y-4">
                                        {entry.photos?.length > 0 ? (
                                            <img
                                                src={entry.photos[0]}
                                                alt={entry.business_name}
                                                className="h-44 w-full object-cover rounded-2xl"
                                            />
                                        ) : (
                                            <CulturalIllustration
                                                variant={entry.illustration_key}
                                                className="h-44 w-full rounded-2xl"
                                            />
                                        )}

                                        <div className="px-2 space-y-2.5">
                                            <div className="flex flex-wrap items-center justify-between gap-2">
                                                <span className="inline-flex items-center rounded-full bg-[#E6F4EF] px-3 py-1 text-[11px] font-bold text-[#136F5C]">
                                                    {entry.category} ·{' '}
                                                    {entry.province}
                                                </span>
                                                {entry.is_verified && (
                                                    <span className="inline-flex items-center rounded-full bg-[#EBF6F2] px-2.5 py-0.5 text-[11px] font-bold text-[#136F5C]">
                                                        Terverifikasi
                                                    </span>
                                                )}
                                            </div>

                                            <div>
                                                <h3 className="text-lg font-extrabold text-[#142622]">
                                                    {entry.business_name}
                                                </h3>
                                                <p className="text-xs text-[#6B7F7A]">
                                                    {entry.city},{' '}
                                                    {entry.province}
                                                </p>
                                            </div>

                                            <p className="text-xs sm:text-sm text-[#4B5E59] line-clamp-2 leading-relaxed">
                                                {entry.lore_story}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="px-2 pb-1">
                                        <Link
                                            href={`/directory/${entry.slug}`}
                                            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#136F5C] px-4 py-3 text-xs sm:text-sm font-semibold text-white hover:bg-[#0F5A4B] transition"
                                        >
                                            Lihat Kisah &amp; Kontak
                                            <ArrowRight className="h-4 w-4" />
                                        </Link>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </NusaLayout>
    );
}
