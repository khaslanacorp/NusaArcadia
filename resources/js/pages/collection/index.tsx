import { Head, Link, router, usePage } from '@inertiajs/react';
import { ArrowRight, CheckCircle2, Lock, Sparkles } from 'lucide-react';
import React, { useMemo, useState } from 'react';
import { MascotIllustration } from '@/components/nusa/MascotIllustration';
import NusaLayout from '@/layouts/nusa-layout';
import type { Auth } from '@/types';

type SatwaItem = {
    id: number;
    slug: string;
    name: string;
    species_name: string;
    region: string;
    region_filter: string;
    opk_category: string;
    rarity: 'pusaka' | 'langka' | 'umum';
    title_tagline: string;
    description: string;
    accent_color: string;
    is_unlocked: boolean;
    is_active: boolean;
    current_stage: number;
    current_exp: number;
    next_stage_exp: number;
    unlock_token_cost: number;
    unlock_requirement_text: string;
    lore_count: number;
};

type Props = {
    satwas: SatwaItem[];
    latestLore: {
        satwa_slug: string;
        satwa_short_name: string;
        region: string;
        opk_category: string;
        title: string;
        remaining_count: number;
    } | null;
    unlockedCount: number;
    totalCount: number;
};

const REGION_FILTERS = ['Semua', 'Jawa', 'Sulawesi', 'NTT'];
const RARITY_FILTERS = ['Semua', 'Pusaka', 'Langka', 'Umum'];

const CARD_BG: Record<string, string> = {
    'sembara-rimba': 'bg-[#F2EBFA]',
    'anoa-zirah': 'bg-[#FDF0DF]',
    'ora-sebae': 'bg-[#FCE9E4]',
    'enggang-gading': 'bg-[#EBF6F2]',
    'harimau-andalas': 'bg-[#FCE9E4]',
    'kasuari-surya': 'bg-[#EBF3FA]',
};

const RARITY_BADGE: Record<string, string> = {
    pusaka: 'bg-white text-[#6D28D9]',
    langka: 'bg-white text-[#B94A2F]',
    umum: 'bg-white text-[#4B5E59]',
};

export default function CollectionIndex({
    satwas,
    latestLore,
    unlockedCount,
    totalCount,
}: Props) {
    const page = usePage<{ auth: Auth }>();
    const user = page.props.auth.user;

    const [regionFilter, setRegionFilter] = useState('Semua');
    const [rarityFilter, setRarityFilter] = useState('Semua');

    const filteredSatwas = useMemo(() => {
        return satwas.filter((s) => {
            const matchRegion =
                regionFilter === 'Semua' || s.region_filter === regionFilter;
            const matchRarity =
                rarityFilter === 'Semua' ||
                s.rarity.toLowerCase() === rarityFilter.toLowerCase();
            return matchRegion && matchRarity;
        });
    }, [satwas, regionFilter, rarityFilter]);

    const handleActivate = (slug: string) => {
        router.post(`/collection/${slug}/activate`, {}, { preserveScroll: true });
    };

    const handleUnlockWithToken = (slug: string) => {
        router.post(`/collection/${slug}/unlock`, {}, { preserveScroll: true });
    };

    return (
        <NusaLayout breadcrumb="Koleksi Pusaka">
            <Head title="Koleksi Pusaka - NusaArcadia" />

            <div className="space-y-6">
                <div>
                    <h1 className="text-2xl sm:text-3xl font-extrabold text-[#142622]">
                        Koleksi Pusaka
                    </h1>
                    <p className="text-sm text-[#5C706B] mt-1">
                        {unlockedCount} dari {totalCount} Pusaka terbuka. Setiap
                        karakter membawa cerita Nusantara.
                    </p>
                </div>

                {/* Filters */}
                <div className="space-y-2.5">
                    <div className="flex flex-wrap items-center gap-2">
                        {REGION_FILTERS.map((rf) => (
                            <button
                                key={rf}
                                type="button"
                                onClick={() => setRegionFilter(rf)}
                                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                                    regionFilter === rf
                                        ? 'bg-[#E2F3EC] text-[#136F5C]'
                                        : 'bg-white border border-[#E5ECE9] text-[#5C706B] hover:border-[#136F5C]/40'
                                }`}
                            >
                                {rf}
                            </button>
                        ))}
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                        {RARITY_FILTERS.map((raf) => (
                            <button
                                key={raf}
                                type="button"
                                onClick={() => setRarityFilter(raf)}
                                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                                    rarityFilter === raf
                                        ? 'bg-[#136F5C] text-white'
                                        : 'bg-white border border-[#E5ECE9] text-[#5C706B] hover:border-[#136F5C]/40'
                                }`}
                            >
                                {raf === 'Semua' ? 'Semua Kelangkaan' : raf}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Satwa Grid */}
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
                    {filteredSatwas.map((satwa) => {
                        if (!satwa.is_unlocked) {
                            return (
                                <div
                                    key={satwa.id}
                                    className="rounded-3xl bg-white border border-dashed border-[#CBD7D3] p-5 flex flex-col justify-between text-center min-h-[300px]"
                                >
                                    <div className="flex-1 flex flex-col items-center justify-center space-y-3 py-4">
                                        <span className="text-4xl font-extrabold text-[#94A3B8]">
                                            ?
                                        </span>
                                        <div>
                                            <h3 className="text-base font-bold text-[#142622]">
                                                Tersegel · {satwa.name}
                                            </h3>
                                            <p className="text-xs text-[#6B7F7A] mt-1 leading-relaxed px-2">
                                                {satwa.unlock_requirement_text}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="space-y-2 pt-2">
                                        {satwa.unlock_token_cost > 0 && (
                                            <button
                                                type="button"
                                                disabled={
                                                    user.token_artha <
                                                    satwa.unlock_token_cost
                                                }
                                                onClick={() =>
                                                    handleUnlockWithToken(
                                                        satwa.slug,
                                                    )
                                                }
                                                className="w-full rounded-xl bg-[#FDF0DF] border border-[#F5DCB8] px-3 py-2 text-xs font-bold text-[#8B5A18] hover:bg-[#FCE4C4] disabled:opacity-50 transition"
                                            >
                                                Buka dengan {satwa.unlock_token_cost}{' '}
                                                Token Artha
                                            </button>
                                        )}
                                        <Link
                                            href="/quiz/daily"
                                            className="w-full inline-flex items-center justify-center rounded-xl border border-[#DCE5E1] px-3 py-2 text-xs font-semibold text-[#136F5C] hover:bg-[#EBF6F2] transition"
                                        >
                                            Lanjut belajar
                                        </Link>
                                    </div>
                                </div>
                            );
                        }

                        const bg = CARD_BG[satwa.slug] ?? 'bg-[#EBF6F2]';
                        const rarityBadge =
                            RARITY_BADGE[satwa.rarity] ?? RARITY_BADGE.umum;
                        const stagePct = Math.min(
                            100,
                            Math.round((satwa.current_stage / 3) * 100),
                        );

                        return (
                            <div
                                key={satwa.id}
                                className="rounded-3xl bg-white border border-[#E5ECE9] p-3.5 shadow-2xs hover:-translate-y-1 hover:shadow-md transition flex flex-col justify-between"
                            >
                                <div>
                                    <div
                                        className={`relative rounded-2xl ${bg} p-4 flex items-center justify-center min-h-[168px]`}
                                    >
                                        <span
                                            className={`absolute top-3 right-3 rounded-full px-2.5 py-0.5 text-[11px] font-bold capitalize shadow-2xs ${rarityBadge}`}
                                        >
                                            {satwa.rarity}
                                        </span>
                                        {satwa.is_active && (
                                            <span className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-full bg-[#136F5C] text-white px-2.5 py-0.5 text-[10px] font-bold">
                                                <CheckCircle2 className="h-3 w-3" />
                                                Aktif
                                            </span>
                                        )}
                                        <MascotIllustration
                                            slug={satwa.slug}
                                            stage={satwa.current_stage}
                                            className="h-32 w-32"
                                        />
                                    </div>

                                    <div className="px-1.5 pt-3.5 space-y-2">
                                        <div>
                                            <h3 className="text-base font-bold text-[#142622]">
                                                {satwa.name}
                                            </h3>
                                            <p className="text-xs text-[#6B7F7A]">
                                                {satwa.region}
                                            </p>
                                        </div>

                                        <div className="space-y-1">
                                            <div className="h-1.5 w-full rounded-full bg-[#E5ECE9] overflow-hidden">
                                                <div
                                                    className="h-full rounded-full bg-[#136F5C]"
                                                    style={{
                                                        width: `${stagePct}%`,
                                                    }}
                                                />
                                            </div>
                                            <p className="text-xs text-[#5C706B]">
                                                Tahap {satwa.current_stage} dari 3
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                <div className="px-1.5 pt-3 flex items-center justify-between gap-2">
                                    <Link
                                        href={`/collection/${satwa.slug}/lore`}
                                        className="inline-flex items-center gap-1 text-xs font-bold text-[#136F5C] hover:underline"
                                    >
                                        Lihat kisah
                                        <ArrowRight className="h-3.5 w-3.5" />
                                    </Link>
                                    {!satwa.is_active && (
                                        <button
                                            type="button"
                                            onClick={() =>
                                                handleActivate(satwa.slug)
                                            }
                                            className="text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-[#EBF6F2] text-[#136F5C] hover:bg-[#D4EBE2] transition"
                                        >
                                            Aktifkan
                                        </button>
                                    )}
                                </div>
                            </div>
                        );
                    })}

                    {/* Extra sealed teaser slot if filtered all */}
                    {regionFilter === 'Semua' && rarityFilter === 'Semua' && (
                        <div className="rounded-3xl bg-[#F8FAF9] border border-dashed border-[#DCE5E1] p-5 flex flex-col items-center justify-center text-center min-h-[300px] space-y-3">
                            <Lock className="h-7 w-7 text-[#94A3B8]" />
                            <div>
                                <h3 className="text-sm font-bold text-[#142622]">
                                    Pusaka Nusantara Lainnya
                                </h3>
                                <p className="text-xs text-[#6B7F7A] mt-1">
                                    Hadir bertahap mengikuti eksplorasi 10 OPK di seluruh provinsi Indonesia.
                                </p>
                            </div>
                        </div>
                    )}
                </div>

                {/* Latest Lore Highlight */}
                {latestLore && (
                    <div className="rounded-3xl bg-white border border-[#E5ECE9] p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-2xs">
                        <div className="space-y-2">
                            <span className="inline-flex items-center rounded-full bg-[#F2EBFA] px-3 py-1 text-[11px] font-bold tracking-wider uppercase text-[#6D28D9]">
                                LORE TERBARU
                            </span>
                            <h2 className="text-xl font-bold text-[#142622]">
                                {latestLore.title}
                            </h2>
                            <p className="text-xs text-[#5C706B]">
                                {latestLore.satwa_short_name} · {latestLore.region}{' '}
                                · {latestLore.opk_category}
                            </p>
                        </div>

                        <div className="flex flex-col sm:items-end gap-1.5">
                            <Link
                                href={`/collection/${latestLore.satwa_slug}/lore`}
                                className="inline-flex items-center gap-2 rounded-xl bg-[#136F5C] px-6 py-3 text-sm font-semibold text-white hover:bg-[#0F5A4B] transition shadow-xs"
                            >
                                <Sparkles className="h-4 w-4" />
                                Baca cerita →
                            </Link>
                            {latestLore.remaining_count > 0 && (
                                <span className="text-xs text-[#6B7F7A]">
                                    {latestLore.remaining_count} lore lain menunggu
                                    dibuka
                                </span>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </NusaLayout>
    );
}
