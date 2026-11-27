import { Head, Link, router, useForm } from '@inertiajs/react';
import { ArrowLeft, Plus, Trash2, Upload } from 'lucide-react';
import React from 'react';
import { CulturalIllustration } from '@/components/nusa/CulturalIllustration';
import NusaLayout from '@/layouts/nusa-layout';

type ExistingEntry = {
    id: number;
    business_name: string;
    maestro_name: string;
    category: string;
    opk_categories: string[];
    province: string;
    city: string;
    lore_story: string;
    quote: string | null;
    contact_link: string;
    status: 'draft' | 'published';
    photos: string[];
    illustration_key: string;
    products: Array<{ name: string; price_range: string }>;
};

const ALL_OPK = [
    'Tradisi Lisan',
    'Manuskrip',
    'Adat Istiadat',
    'Ritus',
    'Pengetahuan Tradisional',
    'Teknologi Tradisional',
    'Seni',
    'Bahasa',
    'Permainan Rakyat',
    'Olahraga Tradisional',
    'Kriya',
];

const MAIN_CATEGORIES = [
    'Kriya',
    'Seni Rupa',
    'Sastra',
    'Kuliner',
    'Pertunjukan',
];

export default function DirectoryForm({
    entry,
}: {
    entry: ExistingEntry | null;
}) {
    const isEditing = Boolean(entry);

    const { data, setData, post, processing, errors } = useForm<{
        _method?: string;
        business_name: string;
        maestro_name: string;
        category: string;
        opk_categories: string[];
        province: string;
        city: string;
        lore_story: string;
        quote: string;
        contact_link: string;
        status: 'draft' | 'published';
        consent_agreed: boolean;
        products: Array<{ name: string; price_range: string }>;
        photos: File[];
        existing_photos: string[];
    }>({
        ...(isEditing ? { _method: 'put' } : {}),
        business_name: entry?.business_name ?? '',
        maestro_name: entry?.maestro_name ?? '',
        category: entry?.category ?? 'Kriya',
        opk_categories: entry?.opk_categories ?? [
            'Kriya',
            'Pengetahuan Tradisional',
        ],
        province: entry?.province ?? 'Jawa Barat',
        city: entry?.city ?? 'Garut',
        lore_story: entry?.lore_story ?? '',
        quote: entry?.quote ?? '',
        contact_link: entry?.contact_link ?? 'wa.me/628123456789',
        status: entry?.status ?? 'published',
        consent_agreed: true,
        products:
            entry?.products && entry.products.length > 0
                ? entry.products
                : [{ name: '', price_range: '' }],
        photos: [],
        existing_photos: entry?.photos ?? [],
    });

    const toggleOpk = (opk: string) => {
        if (data.opk_categories.includes(opk)) {
            if (data.opk_categories.length > 1) {
                setData(
                    'opk_categories',
                    data.opk_categories.filter((c) => c !== opk),
                );
            }
        } else {
            setData('opk_categories', [...data.opk_categories, opk]);
        }
    };

    const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = Array.from(e.target.files ?? []);
        const totalAllowed = Math.max(0, 5 - data.existing_photos.length);
        setData('photos', [...data.photos, ...files].slice(0, totalAllowed));
    };

    const handleSubmit = (targetStatus: 'published' | 'draft') => {
        setData('status', targetStatus);
        const cleanedProducts = data.products.filter(
            (p) => p.name.trim() !== '' && p.price_range.trim() !== '',
        );

        const url = isEditing
            ? `/directory/manage/${entry!.id}`
            : '/directory/manage';

        router.post(
            url,
            {
                ...data,
                status: targetStatus,
                products: cleanedProducts,
            },
            { forceFormData: true },
        );
    };

    const handleDelete = () => {
        if (entry && confirm(`Hapus "${entry.business_name}"?`)) {
            router.delete(`/directory/manage/${entry.id}`);
        }
    };

    const uploadedCount = data.existing_photos.length + data.photos.length;

    return (
        <NusaLayout breadcrumb="Edit profil & karya">
            <Head
                title={`${isEditing ? 'Edit' : 'Tambah'} Profil & Karya Budaya - NusaArcadia`}
            />

            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <div>
                        <Link
                            href="/directory/manage"
                            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#136F5C] hover:underline mb-2"
                        >
                            <ArrowLeft className="h-3.5 w-3.5" />
                            Kembali ke Kelola Direktori
                        </Link>
                        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#142622]">
                            {isEditing
                                ? 'Edit Profil & Karya Budaya'
                                : 'Tambah Profil & Karya Budaya'}
                        </h1>
                        <p className="text-sm text-[#5C706B] mt-1">
                            Perbarui kisah, karya, dan cara pembelajar
                            menghubungimu.
                        </p>
                    </div>
                </div>

                <div className="grid lg:grid-cols-12 gap-6 items-start">
                    {/* Left Main Form */}
                    <div className="lg:col-span-8 rounded-3xl bg-white border border-[#E5ECE9] p-6 sm:p-8 shadow-2xs space-y-5">
                        <div className="grid sm:grid-cols-2 gap-4">
                            <div className="space-y-1.5">
                                <label className="text-xs font-bold text-[#142622]">
                                    Nama Usaha / Sanggar / Maestro
                                </label>
                                <input
                                    type="text"
                                    value={data.business_name}
                                    onChange={(e) =>
                                        setData('business_name', e.target.value)
                                    }
                                    placeholder="Sanggar Tenun Gedogan Ibu Ratna"
                                    className="w-full rounded-xl border border-[#DCE5E1] px-4 py-2.5 text-sm focus:border-[#136F5C] focus:outline-hidden"
                                />
                                {errors.business_name && (
                                    <p className="text-xs text-rose-600">
                                        {errors.business_name}
                                    </p>
                                )}
                            </div>

                            <div className="space-y-1.5">
                                <label className="text-xs font-bold text-[#142622]">
                                    Nama Maestro / Penanggung Jawab
                                </label>
                                <input
                                    type="text"
                                    value={data.maestro_name}
                                    onChange={(e) =>
                                        setData('maestro_name', e.target.value)
                                    }
                                    placeholder="Ibu Ratna Ningsih"
                                    className="w-full rounded-xl border border-[#DCE5E1] px-4 py-2.5 text-sm focus:border-[#136F5C] focus:outline-hidden"
                                />
                                {errors.maestro_name && (
                                    <p className="text-xs text-rose-600">
                                        {errors.maestro_name}
                                    </p>
                                )}
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs font-bold text-[#142622]">
                                Kategori Utama &amp; Objek Pemajuan Kebudayaan
                                (OPK)
                            </label>
                            <select
                                value={data.category}
                                onChange={(e) =>
                                    setData('category', e.target.value)
                                }
                                className="w-full rounded-xl border border-[#DCE5E1] px-4 py-2.5 text-sm focus:border-[#136F5C] focus:outline-hidden"
                            >
                                {MAIN_CATEGORIES.map((c) => (
                                    <option key={c} value={c}>
                                        {c}
                                    </option>
                                ))}
                            </select>

                            <div className="flex flex-wrap gap-1.5 pt-1">
                                {ALL_OPK.map((opk) => {
                                    const active =
                                        data.opk_categories.includes(opk);
                                    return (
                                        <button
                                            key={opk}
                                            type="button"
                                            onClick={() => toggleOpk(opk)}
                                            className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                                                active
                                                    ? 'bg-[#136F5C] text-white'
                                                    : 'bg-[#F1F5F3] text-[#5C706B] hover:bg-[#E2ECE8]'
                                            }`}
                                        >
                                            {opk}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>

                        <div className="grid sm:grid-cols-2 gap-4">
                            <div className="space-y-1.5">
                                <label className="text-xs font-bold text-[#142622]">
                                    Provinsi
                                </label>
                                <input
                                    type="text"
                                    value={data.province}
                                    onChange={(e) =>
                                        setData('province', e.target.value)
                                    }
                                    className="w-full rounded-xl border border-[#DCE5E1] px-4 py-2.5 text-sm focus:border-[#136F5C] focus:outline-hidden"
                                />
                            </div>
                            <div className="space-y-1.5">
                                <label className="text-xs font-bold text-[#142622]">
                                    Kota / Kabupaten
                                </label>
                                <input
                                    type="text"
                                    value={data.city}
                                    onChange={(e) =>
                                        setData('city', e.target.value)
                                    }
                                    className="w-full rounded-xl border border-[#DCE5E1] px-4 py-2.5 text-sm focus:border-[#136F5C] focus:outline-hidden"
                                />
                            </div>
                        </div>

                        <div className="space-y-1.5">
                            <label className="text-xs font-bold text-[#142622]">
                                Cerita &amp; Sejarah di Balik Karya (Lore)
                            </label>
                            <textarea
                                rows={4}
                                maxLength={500}
                                value={data.lore_story}
                                onChange={(e) =>
                                    setData('lore_story', e.target.value)
                                }
                                placeholder="Sejak 1985, sanggar kami merawat..."
                                className="w-full rounded-xl border border-[#DCE5E1] px-4 py-3 text-sm focus:border-[#136F5C] focus:outline-hidden"
                            />
                            <div className="flex justify-between text-xs text-[#6B7F7A]">
                                {errors.lore_story ? (
                                    <span className="text-rose-600">
                                        {errors.lore_story}
                                    </span>
                                ) : (
                                    <span />
                                )}
                                <span>{data.lore_story.length}/500 karakter</span>
                            </div>
                        </div>

                        <div className="space-y-1.5">
                            <label className="text-xs font-bold text-[#142622]">
                                Nomor WhatsApp / Tautan Lokapasar Resmi
                            </label>
                            <input
                                type="text"
                                value={data.contact_link}
                                onChange={(e) =>
                                    setData('contact_link', e.target.value)
                                }
                                placeholder="wa.me/628123456789"
                                className="w-full rounded-xl border border-[#DCE5E1] px-4 py-2.5 text-sm focus:border-[#136F5C] focus:outline-hidden"
                            />
                            {errors.contact_link && (
                                <p className="text-xs text-rose-600">
                                    {errors.contact_link}
                                </p>
                            )}
                        </div>

                        {/* Products Showcase */}
                        <div className="space-y-2.5 pt-2 border-t border-[#EEF2F0]">
                            <div className="flex items-center justify-between">
                                <label className="text-xs font-bold text-[#142622]">
                                    Etalase Karya Unggulan (Opsional)
                                </label>
                                <button
                                    type="button"
                                    onClick={() =>
                                        setData('products', [
                                            ...data.products,
                                            { name: '', price_range: '' },
                                        ])
                                    }
                                    className="inline-flex items-center gap-1 text-xs font-bold text-[#136F5C] hover:underline"
                                >
                                    <Plus className="h-3.5 w-3.5" />
                                    Tambah karya
                                </button>
                            </div>
                            {data.products.map((prod, idx) => (
                                <div
                                    key={idx}
                                    className="flex items-center gap-2"
                                >
                                    <input
                                        type="text"
                                        placeholder="Nama karya (mis. Kain Tenun)"
                                        value={prod.name}
                                        onChange={(e) => {
                                            const copy = [...data.products];
                                            copy[idx] = {
                                                ...copy[idx],
                                                name: e.target.value,
                                            };
                                            setData('products', copy);
                                        }}
                                        className="flex-1 rounded-xl border border-[#DCE5E1] px-3 py-2 text-xs"
                                    />
                                    <input
                                        type="text"
                                        placeholder="Kisaran harga (Rp175.000–Rp300.000)"
                                        value={prod.price_range}
                                        onChange={(e) => {
                                            const copy = [...data.products];
                                            copy[idx] = {
                                                ...copy[idx],
                                                price_range: e.target.value,
                                            };
                                            setData('products', copy);
                                        }}
                                        className="flex-1 rounded-xl border border-[#DCE5E1] px-3 py-2 text-xs"
                                    />
                                    {data.products.length > 1 && (
                                        <button
                                            type="button"
                                            onClick={() =>
                                                setData(
                                                    'products',
                                                    data.products.filter(
                                                        (_, i) => i !== idx,
                                                    ),
                                                )
                                            }
                                            className="p-2 text-rose-500 hover:bg-rose-50 rounded-lg"
                                        >
                                            <Trash2 className="h-4 w-4" />
                                        </button>
                                    )}
                                </div>
                            ))}
                        </div>

                        {/* Consent Checkbox */}
                        <label className="flex items-start gap-3 rounded-2xl bg-[#EBF6F2] border border-[#D4EBE2] p-4 cursor-pointer">
                            <input
                                type="checkbox"
                                checked={data.consent_agreed}
                                onChange={(e) =>
                                    setData('consent_agreed', e.target.checked)
                                }
                                className="mt-1 h-4 w-4 accent-[#136F5C] rounded"
                            />
                            <span className="text-xs text-[#142622] leading-relaxed font-medium">
                                Saya menyatakan karya ini autentik dan
                                menyetujui penayangan profil di Direktori Niaga
                                Budaya NusaArcadia (Hak cipta tetap milik pelaku
                                budaya)
                            </span>
                        </label>
                    </div>

                    {/* Right Column: Photos + Submit */}
                    <div className="lg:col-span-4 space-y-5">
                        <div className="rounded-3xl bg-white border border-[#E5ECE9] p-6 shadow-2xs space-y-4">
                            <div>
                                <h2 className="text-base font-extrabold text-[#142622]">
                                    Foto Karya atau Sanggar
                                </h2>
                                <p className="text-xs text-[#6B7F7A]">
                                    Maks. 5 foto · {uploadedCount} terunggah
                                </p>
                            </div>

                            <div className="grid grid-cols-2 gap-3">
                                {data.existing_photos.length === 0 &&
                                data.photos.length === 0 ? (
                                    <>
                                        <div className="rounded-2xl overflow-hidden bg-[#FDF0DF] p-1">
                                            <CulturalIllustration
                                                variant={
                                                    entry?.illustration_key ??
                                                    'tenun-gedogan'
                                                }
                                                className="h-24 w-full"
                                            />
                                        </div>
                                        <div className="rounded-2xl overflow-hidden bg-[#FDF0DF] p-1">
                                            <CulturalIllustration
                                                variant={
                                                    entry?.illustration_key ??
                                                    'tenun-gedogan'
                                                }
                                                className="h-24 w-full"
                                            />
                                        </div>
                                    </>
                                ) : (
                                    <>
                                        {data.existing_photos.map((url, i) => (
                                            <div
                                                key={url}
                                                className="relative rounded-2xl overflow-hidden border border-[#E5ECE9]"
                                            >
                                                <img
                                                    src={url}
                                                    alt={`Foto ${i + 1}`}
                                                    className="h-24 w-full object-cover"
                                                />
                                            </div>
                                        ))}
                                        {data.photos.map((file, i) => (
                                            <div
                                                key={i}
                                                className="relative rounded-2xl overflow-hidden border border-[#136F5C]"
                                            >
                                                <img
                                                    src={URL.createObjectURL(
                                                        file,
                                                    )}
                                                    alt={file.name}
                                                    className="h-24 w-full object-cover"
                                                />
                                            </div>
                                        ))}
                                    </>
                                )}
                            </div>

                            <label className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-[#DCE5E1] bg-white px-4 py-2.5 text-xs font-bold text-[#142622] hover:border-[#136F5C] cursor-pointer transition">
                                <Upload className="h-4 w-4 text-[#136F5C]" />
                                + Unggah foto
                                <input
                                    type="file"
                                    accept="image/*"
                                    multiple
                                    onChange={handleFileSelect}
                                    className="hidden"
                                />
                            </label>

                            <p className="text-[11px] text-[#6B7F7A] leading-relaxed">
                                Pastikan foto menampilkan karya asli dan tidak
                                melanggar hak cipta.
                            </p>
                        </div>

                        <div className="rounded-3xl bg-[#EBF6F2] border border-[#D4EBE2] p-6 space-y-4">
                            <div>
                                <h3 className="text-base font-extrabold text-[#142622]">
                                    Siap ditampilkan?
                                </h3>
                                <p className="text-xs text-[#4F635E]">
                                    Perubahan tampil setelah disimpan.
                                </p>
                            </div>

                            <button
                                type="button"
                                disabled={processing || !data.consent_agreed}
                                onClick={() => handleSubmit('published')}
                                className="w-full rounded-xl bg-[#136F5C] px-5 py-3 text-sm font-semibold text-white hover:bg-[#0F5A4B] disabled:opacity-50 transition shadow-xs"
                            >
                                Simpan &amp; Publikasikan
                            </button>

                            <button
                                type="button"
                                disabled={processing || !data.consent_agreed}
                                onClick={() => handleSubmit('draft')}
                                className="w-full rounded-xl border border-[#DCE5E1] bg-white px-5 py-2.5 text-xs font-bold text-[#142622] hover:border-[#136F5C] transition"
                            >
                                Simpan sebagai Draf
                            </button>

                            {isEditing && (
                                <button
                                    type="button"
                                    onClick={handleDelete}
                                    className="text-xs font-semibold text-rose-600 hover:underline pt-1"
                                >
                                    Hapus Entri Ini
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </NusaLayout>
    );
}
