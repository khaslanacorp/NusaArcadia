import { Head, Link } from '@inertiajs/react';
import { ArrowLeft, ExternalLink, Sparkles } from 'lucide-react';
import React from 'react';
import { CulturalIllustration } from '@/components/nusa/CulturalIllustration';
import { OpkBadge } from '@/components/nusa/OpkBadge';
import NusaLayout from '@/layouts/nusa-layout';
import { postJson } from '@/lib/csrf';

type Props = {
    entry: {
        id: number;
        slug: string;
        business_name: string;
        maestro_name: string;
        province: string;
        city: string;
        category: string;
        opk_categories: string[];
        lore_story: string;
        quote?: string | null;
        contact_link: string;
        photos: string[];
        illustration_key: string;
        is_verified: boolean;
        registered_year: string;
        products: Array<{
            id: number;
            name: string;
            price_range: string;
        }>;
    };
};

export default function DirectoryShow({ entry }: Props) {
    const handleContactClick = async () => {
        try {
            await postJson(`/directory/${entry.slug}/click`);
        } catch {
            // Non-blocking analytics
        }
        window.open(entry.contact_link, '_blank', 'noopener,noreferrer');
    };

    return (
        <NusaLayout breadcrumb="Profil pelaku budaya">
            <Head title={`${entry.business_name} - NusaArcadia`} />

            <div className="space-y-6">
                <Link
                    href="/directory"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#136F5C] hover:underline"
                >
                    <ArrowLeft className="h-4 w-4" />
                    Kembali ke direktori
                </Link>

                {/* Top Profile Banner */}
                <div className="grid lg:grid-cols-12 gap-6 items-stretch">
                    <div className="lg:col-span-5 relative rounded-3xl overflow-hidden bg-[#FDF0DF] border border-[#F5DFC0] p-4 flex items-center justify-center">
                        <span className="absolute top-5 left-5 z-10 inline-flex items-center rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold tracking-wider uppercase text-[#136F5C] shadow-2xs">
                            {entry.province.toUpperCase()}
                        </span>
                        {entry.photos?.length > 0 ? (
                            <img
                                src={entry.photos[0]}
                                alt={entry.business_name}
                                className="h-56 w-full object-cover rounded-2xl"
                            />
                        ) : (
                            <CulturalIllustration
                                variant={entry.illustration_key}
                                className="h-56 w-full rounded-2xl"
                            />
                        )}
                    </div>

                    <div className="lg:col-span-7 rounded-3xl bg-white border border-[#E5ECE9] p-6 sm:p-8 shadow-2xs flex flex-col justify-between space-y-4">
                        <div className="space-y-4">
                            <div className="flex flex-wrap gap-2">
                                {entry.opk_categories.map((tag) => (
                                    <OpkBadge key={tag} label={tag} />
                                ))}
                            </div>

                            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#142622] leading-tight">
                                {entry.business_name}
                            </h1>

                            <p className="text-sm text-[#5C706B]">
                                Oleh {entry.maestro_name} · Terdaftar Sejak{' '}
                                {entry.registered_year}
                            </p>
                        </div>

                        <p className="text-sm font-bold text-[#136F5C]">
                            {entry.city}, {entry.province}
                        </p>
                    </div>
                </div>

                {/* Bottom Grid: Lore + Products */}
                <div className="grid lg:grid-cols-12 gap-6 items-start">
                    {/* Left Lore & Copyright */}
                    <div className="lg:col-span-8 space-y-5">
                        <div className="rounded-3xl bg-white border border-[#E5ECE9] p-6 sm:p-8 shadow-2xs space-y-5">
                            <h2 className="text-lg font-extrabold text-[#142622]">
                                Kisah &amp; Nilai Budaya
                            </h2>
                            <p className="text-sm sm:text-base text-[#364743] leading-relaxed">
                                {entry.lore_story}
                            </p>

                            {entry.quote && (
                                <div className="rounded-2xl bg-[#FDF0DF] border border-[#F5DFC0] p-5">
                                    <p className="text-base font-bold text-[#142622] leading-snug">
                                        “{entry.quote}”
                                    </p>
                                </div>
                            )}

                            <div className="rounded-2xl bg-[#EBF6F2] border border-[#D4EBE2] p-4 space-y-1">
                                <p className="text-xs font-bold text-[#142622]">
                                    Atribusi &amp; Hak Cipta
                                </p>
                                <p className="text-xs text-[#5C706B]">
                                    Konten ditampilkan atas persetujuan pemilik
                                    karya
                                </p>
                            </div>
                        </div>

                        <Link
                            href={`/arca-ai?prompt=${encodeURIComponent(`Ceritakan lebih jauh tentang ${entry.business_name} dari ${entry.city}, ${entry.province}`)}`}
                            className="w-full inline-flex items-center justify-center gap-2 rounded-2xl border border-[#DCE5E1] bg-white px-5 py-3.5 text-sm font-bold text-[#142622] hover:border-[#136F5C] hover:text-[#136F5C] transition shadow-2xs"
                        >
                            <Sparkles className="h-4 w-4 text-[#136F5C]" />
                            Tanya Arca AI tentang Karya Ini
                        </Link>
                    </div>

                    {/* Right Etalase Karya Unggulan */}
                    <div className="lg:col-span-4 rounded-3xl bg-white border border-[#E5ECE9] p-6 shadow-2xs space-y-4">
                        <div>
                            <h2 className="text-base font-extrabold text-[#142622]">
                                Etalase Karya Unggulan
                            </h2>
                            <p className="text-xs text-[#6B7F7A]">
                                {entry.products.length} karya
                            </p>
                        </div>

                        <div className="space-y-3">
                            {entry.products.length === 0 ? (
                                <p className="text-xs text-[#6B7F7A] py-2">
                                    Hubungi pelaku budaya untuk melihat katalog lengkap karya mereka.
                                </p>
                            ) : (
                                entry.products.map((p) => (
                                    <div
                                        key={p.id}
                                        className="flex items-center gap-3 rounded-2xl border border-[#E8EEEC] bg-[#F8FAF9] p-3"
                                    >
                                        <div className="h-14 w-16 rounded-xl overflow-hidden shrink-0 bg-[#FDF0DF]">
                                            <CulturalIllustration
                                                variant={entry.illustration_key}
                                                className="h-full w-full"
                                            />
                                        </div>
                                        <div className="min-w-0">
                                            <p className="text-sm font-bold text-[#142622] truncate">
                                                {p.name}
                                            </p>
                                            <p className="text-xs text-[#5C706B] mt-0.5">
                                                {p.price_range}
                                            </p>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>

                        <button
                            type="button"
                            onClick={() => void handleContactClick()}
                            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#136F5C] px-4 py-3.5 text-sm font-semibold text-white hover:bg-[#0F5A4B] transition shadow-xs"
                        >
                            Hubungi via WhatsApp / Toko
                            <ExternalLink className="h-4 w-4" />
                        </button>
                    </div>
                </div>
            </div>
        </NusaLayout>
    );
}
