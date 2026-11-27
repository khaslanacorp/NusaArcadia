import { Head, Link, router } from '@inertiajs/react';
import {
    ArrowLeft,
    CheckCircle2,
    Lock,
    Share2,
    Sparkles,
} from 'lucide-react';
import React, { useState } from 'react';
import { toast } from 'sonner';
import { MascotIllustration } from '@/components/nusa/MascotIllustration';
import { OpkBadge } from '@/components/nusa/OpkBadge';
import NusaLayout from '@/layouts/nusa-layout';

type LoreItem = {
    id: number;
    order_number: number;
    title: string;
    opk_tags: string[];
    narrative: string;
    quote: string;
    reference_source: string;
    unlock_stage_required: number;
    is_unlocked: boolean;
};

type Props = {
    satwa: {
        id: number;
        slug: string;
        name: string;
        short_name: string;
        species_name: string;
        region: string;
        opk_category: string;
        rarity: string;
        title_tagline: string;
        current_stage: number;
        current_exp: number;
        next_stage_exp: number;
        is_active: boolean;
        is_unlocked: boolean;
    };
    lores: LoreItem[];
};

export default function CollectionLore({ satwa, lores }: Props) {
    const defaultLore =
        lores.find((l) => l.order_number === 2 && l.is_unlocked) ??
        lores.find((l) => l.is_unlocked) ??
        lores[0];

    const [selectedLoreId, setSelectedLoreId] = useState<number>(
        defaultLore?.id ?? 0,
    );
    const [previewStage, setPreviewStage] = useState<number>(
        satwa.current_stage || 2,
    );

    const activeLore =
        lores.find((l) => l.id === selectedLoreId) ?? defaultLore;

    const handleShare = () => {
        void navigator.clipboard?.writeText(window.location.href);
        toast.success('Tautan Lore disalin ke papan klip!');
    };

    const handleActivate = () => {
        router.post(`/collection/${satwa.slug}/activate`, {}, { preserveScroll: true });
    };

    return (
        <NusaLayout breadcrumb={`Lore ${satwa.short_name}`}>
            <Head title={`Lore ${satwa.name} - NusaArcadia`} />

            <div className="space-y-6">
                <div className="flex items-center justify-between gap-4">
                    <Link
                        href="/collection"
                        className="inline-flex items-center gap-2 text-sm font-semibold text-[#136F5C] hover:underline"
                    >
                        <ArrowLeft className="h-4 w-4" />
                        Kembali ke koleksi
                    </Link>

                    <div className="flex items-center gap-2">
                        {satwa.is_unlocked && !satwa.is_active && (
                            <button
                                type="button"
                                onClick={handleActivate}
                                className="rounded-xl bg-[#EBF6F2] px-3.5 py-2 text-xs font-bold text-[#136F5C] hover:bg-[#D4EBE2] transition"
                            >
                                Jadikan Maskot Aktif
                            </button>
                        )}
                        {satwa.is_active && (
                            <span className="inline-flex items-center gap-1 rounded-xl bg-[#E6F4EF] px-3 py-1.5 text-xs font-bold text-[#136F5C]">
                                <CheckCircle2 className="h-3.5 w-3.5" />
                                Maskot Aktif
                            </span>
                        )}
                        <button
                            type="button"
                            onClick={handleShare}
                            className="p-2 rounded-xl border border-[#E5ECE9] bg-white hover:bg-[#F2F7F5] transition text-[#4B5E59]"
                            aria-label="Bagikan"
                        >
                            <Share2 className="h-4 w-4" />
                        </button>
                    </div>
                </div>

                <div className="grid lg:grid-cols-12 gap-6 items-start">
                    {/* Left Mascot Visual Card */}
                    <div className="lg:col-span-5 rounded-3xl bg-[#EBF6F2] border border-[#D4EBE2] p-6 sm:p-7 space-y-6">
                        <span className="inline-flex items-center rounded-full bg-white px-3.5 py-1 text-[11px] font-bold tracking-wider uppercase text-[#136F5C]">
                            {satwa.region.toUpperCase()} · TAHAP {previewStage}
                        </span>

                        <div className="flex justify-center py-2">
                            <MascotIllustration
                                slug={satwa.slug}
                                stage={previewStage}
                                className="h-52 w-52"
                            />
                        </div>

                        <div className="space-y-1">
                            <h1 className="text-2xl font-extrabold tracking-tight text-[#142622]">
                                {satwa.short_name}
                            </h1>
                            <p className="text-sm font-bold text-[#136F5C]">
                                {satwa.title_tagline}
                            </p>
                            <p className="text-xs text-[#5C706B]">
                                Pusaka {satwa.opk_category} ·{' '}
                                <span className="italic">{satwa.species_name}</span>
                            </p>
                        </div>

                        {/* Interactive Stage Stepper */}
                        <div className="rounded-2xl bg-white p-3 flex items-center justify-between gap-2 border border-[#D7ECE4]">
                            {[1, 2, 3].map((st) => (
                                <button
                                    key={st}
                                    type="button"
                                    onClick={() => setPreviewStage(st)}
                                    className={`flex-1 py-1.5 rounded-xl text-xs font-bold transition ${
                                        previewStage === st
                                            ? 'bg-[#136F5C] text-white'
                                            : 'text-[#5C706B] hover:bg-[#F2F7F5]'
                                    }`}
                                >
                                    Tahap {st}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Right Narrative Card */}
                    <div className="lg:col-span-7 rounded-3xl bg-white border border-[#E5ECE9] p-6 sm:p-8 shadow-2xs space-y-6">
                        {activeLore && (
                            <>
                                <div className="flex flex-wrap items-center justify-between gap-3">
                                    <span className="inline-flex items-center rounded-full bg-[#F2EBFA] px-3.5 py-1 text-[11px] font-bold tracking-wider uppercase text-[#6D28D9]">
                                        LORE {activeLore.order_number} DARI{' '}
                                        {lores.length}
                                    </span>

                                    <div className="flex items-center gap-1.5">
                                        {lores.map((l) => (
                                            <button
                                                key={l.id}
                                                type="button"
                                                onClick={() => setSelectedLoreId(l.id)}
                                                className={`h-7 px-2.5 rounded-full text-xs font-bold transition inline-flex items-center gap-1 ${
                                                    l.id === activeLore.id
                                                        ? 'bg-[#136F5C] text-white'
                                                        : l.is_unlocked
                                                          ? 'bg-[#F1F5F3] text-[#4B5E59] hover:bg-[#E2ECE8]'
                                                          : 'bg-[#F8FAF9] text-[#94A3B8]'
                                                }`}
                                            >
                                                {!l.is_unlocked && (
                                                    <Lock className="h-3 w-3" />
                                                )}
                                                {l.order_number}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div className="space-y-3">
                                    <h2 className="text-2xl sm:text-3xl font-extrabold text-[#142622]">
                                        {activeLore.title}
                                    </h2>
                                    <div className="flex flex-wrap gap-2">
                                        {activeLore.opk_tags.map((tag) => (
                                            <OpkBadge key={tag} label={tag} />
                                        ))}
                                    </div>
                                </div>

                                {activeLore.is_unlocked ? (
                                    <>
                                        <p className="text-base text-[#364743] leading-relaxed">
                                            {activeLore.narrative}
                                        </p>

                                        <div className="rounded-2xl bg-[#FDF0DF] border border-[#F5DFC0] p-5">
                                            <p className="text-base font-bold text-[#142622] leading-snug">
                                                “{activeLore.quote}”
                                            </p>
                                        </div>

                                        <div className="rounded-2xl bg-[#EBF6F2] border border-[#D4EBE2] p-4 space-y-1">
                                            <p className="text-xs font-bold text-[#142622]">
                                                Sumber: {activeLore.reference_source}
                                            </p>
                                            <p className="text-xs text-[#5C706B]">
                                                Diverifikasi tim kurasi NusaArcadia
                                            </p>
                                        </div>

                                        <Link
                                            href={`/arca-ai?prompt=${encodeURIComponent(`Ceritakan lebih lanjut tentang ${satwa.name} dan kisah "${activeLore.title}"`)}`}
                                            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#136F5C] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#0F5A4B] transition shadow-xs"
                                        >
                                            <Sparkles className="h-4 w-4" />
                                            Baca dengan Arca
                                        </Link>
                                    </>
                                ) : (
                                    <div className="rounded-2xl bg-[#F8FAF9] border border-dashed border-[#CBD7D3] p-8 text-center space-y-3">
                                        <Lock className="h-8 w-8 text-[#94A3B8] mx-auto" />
                                        <p className="text-sm font-bold text-[#142622]">
                                            Lore ini terbuka pada Tahap{' '}
                                            {activeLore.unlock_stage_required}
                                        </p>
                                        <p className="text-xs text-[#5C706B]">
                                            Kumpulkan EXP lewat Kuis Harian dan Duel 1v1 untuk mengevolusikan {satwa.short_name}.
                                        </p>
                                        <Link
                                            href="/quiz/daily"
                                            className="inline-flex items-center gap-2 rounded-xl bg-[#136F5C] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#0F5A4B]"
                                        >
                                            Mulai Kuis Harian →
                                        </Link>
                                    </div>
                                )}
                            </>
                        )}
                    </div>
                </div>
            </div>
        </NusaLayout>
    );
}
