import { Head, Link, router } from '@inertiajs/react';
import { Plus } from 'lucide-react';
import React from 'react';
import { CulturalIllustration } from '@/components/nusa/CulturalIllustration';
import NusaLayout from '@/layouts/nusa-layout';

type ManageEntry = {
    id: number;
    slug: string;
    business_name: string;
    category: string;
    opk_categories: string[];
    province: string;
    city: string;
    status: 'published' | 'draft';
    illustration_key: string;
    photos: string[];
};

type Props = {
    entries: ManageEntry[];
    stats: {
        views_count: number;
        contact_clicks_count: number;
    };
};

export default function DirectoryManage({ entries, stats }: Props) {
    const handleDelete = (id: number, name: string) => {
        if (confirm(`Hapus entri "${name}" dari direktori?`)) {
            router.delete(`/directory/manage/${id}`, { preserveScroll: true });
        }
    };

    const handleTogglePublish = (id: number) => {
        router.post(`/directory/manage/${id}/publish`, {}, { preserveScroll: true });
    };

    return (
        <NusaLayout breadcrumb="Kelola direktori">
            <Head title="Kelola Direktori Saya - NusaArcadia" />

            <div className="space-y-6">
                {/* Header */}
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#142622]">
                            Kelola Direktori Saya
                        </h1>
                        <p className="text-sm text-[#5C706B] mt-1">
                            Ruang pelaku budaya · Akun Pelaku Budaya
                        </p>
                    </div>

                    <Link
                        href="/directory/manage/create"
                        className="inline-flex items-center gap-2 rounded-xl bg-[#136F5C] px-5 py-3 text-sm font-semibold text-white hover:bg-[#0F5A4B] transition shadow-xs"
                    >
                        <Plus className="h-4 w-4" />
                        Tambah Entri Baru
                    </Link>
                </div>

                {/* Stats Row */}
                <div className="grid md:grid-cols-3 gap-5">
                    <div className="rounded-3xl bg-[#EBF6F2] border border-[#D4EBE2] p-6 space-y-2">
                        <p className="text-[11px] font-bold tracking-wider uppercase text-[#136F5C]">
                            DAMPAK BULAN INI
                        </p>
                        <p className="text-4xl font-extrabold text-[#142622]">
                            {stats.views_count}
                        </p>
                        <p className="text-xs text-[#4F635E]">
                            Kunjungan Profil
                        </p>
                    </div>

                    <div className="rounded-3xl bg-[#FDF0DF] border border-[#F5DFC0] p-6 space-y-2">
                        <p className="text-[11px] font-bold tracking-wider uppercase text-[#8B5A18]">
                            DAMPAK BULAN INI
                        </p>
                        <p className="text-4xl font-extrabold text-[#142622]">
                            {stats.contact_clicks_count}
                        </p>
                        <p className="text-xs text-[#705532]">
                            Klik Rujukan Kontak
                        </p>
                    </div>

                    <div className="rounded-3xl bg-[#F2EBFA] border border-[#E2D4F5] p-6 flex flex-col justify-between space-y-2">
                        <h2 className="text-base font-extrabold text-[#142622]">
                            Karyamu semakin dikenal.
                        </h2>
                        <p className="text-xs text-[#594773] leading-relaxed">
                            Apresiasi dari pembelajar NusaArcadia bulan ini.
                        </p>
                    </div>
                </div>

                {/* Entries List */}
                <div className="space-y-4">
                    <h2 className="text-lg font-extrabold text-[#142622]">
                        Etalase &amp; Profil Terdaftar ({entries.length})
                    </h2>

                    {entries.length === 0 ? (
                        <div className="rounded-3xl bg-white border border-dashed border-[#CBD7D3] p-10 text-center space-y-3">
                            <p className="text-sm font-bold text-[#142622]">
                                Kamu belum memiliki profil pelaku budaya
                            </p>
                            <Link
                                href="/directory/manage/create"
                                className="inline-flex items-center gap-2 rounded-xl bg-[#136F5C] px-5 py-2.5 text-xs font-semibold text-white"
                            >
                                + Daftarkan Sanggar atau Karya
                            </Link>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {entries.map((item) => (
                                <div
                                    key={item.id}
                                    className="rounded-3xl bg-white border border-[#E5ECE9] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-2xs"
                                >
                                    <div className="flex items-center gap-4 min-w-0">
                                        <div className="h-24 w-32 rounded-2xl overflow-hidden bg-[#FDF0DF] shrink-0">
                                            {item.photos?.length > 0 ? (
                                                <img
                                                    src={item.photos[0]}
                                                    alt={item.business_name}
                                                    className="h-full w-full object-cover"
                                                />
                                            ) : (
                                                <CulturalIllustration
                                                    variant={
                                                        item.illustration_key
                                                    }
                                                    className="h-full w-full"
                                                />
                                            )}
                                        </div>

                                        <div className="space-y-1.5 min-w-0">
                                            <span
                                                className={`inline-flex items-center rounded-full px-3 py-0.5 text-[11px] font-bold ${
                                                    item.status === 'published'
                                                        ? 'bg-[#E6F4EF] text-[#136F5C]'
                                                        : 'bg-[#FDF0DF] text-[#8B5A18]'
                                                }`}
                                            >
                                                {item.status === 'published'
                                                    ? 'Publik / Tayang'
                                                    : 'Draf'}
                                            </span>
                                            <h3 className="text-base sm:text-lg font-extrabold text-[#142622] truncate">
                                                {item.business_name}
                                            </h3>
                                            <p className="text-xs text-[#6B7F7A]">
                                                {item.opk_categories?.[0] ??
                                                    item.category}{' '}
                                                · {item.city}, {item.province}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex flex-wrap sm:flex-col items-end gap-2 shrink-0">
                                        <div className="flex items-center gap-2">
                                            <Link
                                                href={`/directory/manage/${item.id}/edit`}
                                                className="rounded-xl border border-[#DCE5E1] bg-white px-4 py-2 text-xs font-bold text-[#142622] hover:border-[#136F5C] transition"
                                            >
                                                Edit
                                            </Link>

                                            {item.status === 'published' ? (
                                                <Link
                                                    href={`/directory/${item.slug}`}
                                                    className="rounded-xl border border-[#DCE5E1] bg-white px-4 py-2 text-xs font-bold text-[#142622] hover:border-[#136F5C] transition"
                                                >
                                                    Pratinjau
                                                </Link>
                                            ) : (
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        handleTogglePublish(
                                                            item.id,
                                                        )
                                                    }
                                                    className="rounded-xl border border-[#136F5C] bg-[#EBF6F2] px-4 py-2 text-xs font-bold text-[#136F5C] hover:bg-[#D4EBE2] transition"
                                                >
                                                    Terbitkan
                                                </button>
                                            )}
                                        </div>

                                        <button
                                            type="button"
                                            onClick={() =>
                                                handleDelete(
                                                    item.id,
                                                    item.business_name,
                                                )
                                            }
                                            className="text-xs font-semibold text-rose-600 hover:underline px-2"
                                        >
                                            Hapus
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Copyright Notice */}
                <div className="rounded-2xl bg-[#EBF6F2] border border-[#D4EBE2] px-5 py-4 text-xs font-medium text-[#136F5C]">
                    Hak cipta tetap milik pelaku budaya. Kelola profil dan karya
                    sesuai persetujuan pemilik.
                </div>
            </div>
        </NusaLayout>
    );
}
