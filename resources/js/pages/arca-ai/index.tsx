import { Head } from '@inertiajs/react';
import { ArrowRight, ExternalLink, Send, Sparkles, X } from 'lucide-react';
import React, { useEffect, useRef, useState } from 'react';
import { toast } from 'sonner';
import { ArcaAvatar } from '@/components/nusa/MascotIllustration';
import NusaLayout from '@/layouts/nusa-layout';
import { postJson } from '@/lib/csrf';

type ChatLog = {
    id: number;
    user_message: string;
    ai_response: string;
    references_cited: string[];
    follow_up_topics: string[];
    created_at?: string;
};

type Props = {
    logs: ChatLog[];
    remainingQuota: number;
    initialPrompt?: string;
};

const STARTER_PROMPTS = [
    { title: 'Apa fungsi pantun?', opk: 'OPK · Tradisi lisan' },
    { title: 'Mengapa bahasa daerah penting?', opk: 'OPK · Bahasa' },
    { title: 'Contoh teknologi tradisional', opk: 'OPK · Teknologi' },
];

export default function ArcaAiIndex({
    logs: initialLogs,
    remainingQuota: initialQuota,
    initialPrompt = '',
}: Props) {
    const [logs, setLogs] = useState<ChatLog[]>(initialLogs);
    const [quota, setQuota] = useState<number>(initialQuota);
    const [input, setInput] = useState<string>(initialPrompt);
    const [loading, setLoading] = useState<boolean>(false);
    const [refModalText, setRefModalText] = useState<string | null>(null);
    const endRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        endRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [logs]);

    const sendMessage = async (text: string) => {
        const trimmed = text.trim();
        if (!trimmed || loading) return;

        if (quota <= 0) {
            toast.error('Kuota harian 5 pertanyaan Arca AI kamu sudah habis.');
            return;
        }

        setLoading(true);
        setInput('');

        try {
            const { ok, status, data } = await postJson<{
                log?: ChatLog;
                remaining_quota?: number;
                message?: string;
            }>('/arca-ai/ask', { message: trimmed });

            if (!ok) {
                toast.error(
                    data.message ||
                        (status === 429
                            ? 'Kuota harian habis.'
                            : 'Gagal menghubungi Arca AI.'),
                );
                return;
            }

            if (data.log) {
                setLogs((prev) => [...prev, data.log!]);
            }
            if (typeof data.remaining_quota === 'number') {
                setQuota(data.remaining_quota);
            }
        } catch {
            toast.error('Terjadi gangguan jaringan saat menghubungi Arca.');
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        void sendMessage(input);
    };

    return (
        <NusaLayout breadcrumb="Arca AI">
            <Head title="Arca AI - NusaArcadia" />

            <div className="space-y-6">
                {/* Header */}
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#142622]">
                            Arca AI
                        </h1>
                        <p className="text-sm text-[#5C706B] mt-1">
                            Asisten budaya Nusantara. Bertanya, memahami, lalu cek
                            sumbernya.
                        </p>
                    </div>

                    <span className="inline-flex items-center rounded-full bg-[#FDF0DF] border border-[#F5DCB8] px-4 py-1.5 text-xs font-bold text-[#8B5A18]">
                        {quota} / 5 pertanyaan
                    </span>
                </div>

                {/* Main 12-Col Grid */}
                <div className="grid lg:grid-cols-12 gap-6 items-start">
                    {/* Chat Container */}
                    <div className="lg:col-span-8 rounded-3xl bg-white border border-[#E5ECE9] p-5 sm:p-6 shadow-2xs flex flex-col min-h-[520px]">
                        {/* Arca Header inside Chat */}
                        <div className="flex items-center gap-3 pb-4 border-b border-[#EEF2F0]">
                            <ArcaAvatar className="h-10 w-10" />
                            <div>
                                <p className="text-sm font-bold text-[#142622]">
                                    Arca
                                </p>
                                <p className="text-xs text-[#6B7F7A]">
                                    Asisten budaya Nusantara
                                </p>
                            </div>
                        </div>

                        {/* Message History */}
                        <div className="flex-1 py-5 space-y-6 overflow-y-auto max-h-[420px] pr-1">
                            {logs.length === 0 && (
                                <div className="rounded-2xl bg-[#F8FAF9] border border-[#E5ECE9] p-5 text-sm text-[#4B5E59]">
                                    Halo! Aku Arca. Tanyakan apa saja seputar 10 Objek Pemajuan Kebudayaan Nusantara, kisah Pusaka Satwa, atau karya perajin di Direktori.
                                </div>
                            )}

                            {logs.map((log) => (
                                <div key={log.id} className="space-y-4">
                                    {/* User Message Bubble */}
                                    <div className="flex justify-end">
                                        <div className="max-w-[85%] rounded-2xl rounded-tr-sm bg-[#136F5C] text-white px-5 py-3.5 text-sm font-medium shadow-2xs">
                                            {log.user_message}
                                        </div>
                                    </div>

                                    {/* Arca Reply Card */}
                                    <div className="rounded-2xl bg-white border border-[#E5ECE9] p-5 space-y-4 shadow-2xs">
                                        <div className="flex items-center gap-1.5 text-xs font-bold text-[#136F5C]">
                                            <Sparkles className="h-3.5 w-3.5" />
                                            <span>Arca</span>
                                        </div>

                                        <p className="text-sm sm:text-base text-[#142622] leading-relaxed">
                                            {log.ai_response}
                                        </p>

                                        {log.references_cited?.length > 0 && (
                                            <div className="rounded-xl bg-[#EBF6F2] border border-[#D4EBE2] p-3.5 space-y-1">
                                                <p className="text-xs font-bold text-[#142622]">
                                                    Sumber:{' '}
                                                    {log.references_cited.join(
                                                        ' · ',
                                                    )}
                                                </p>
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        setRefModalText(
                                                            log.references_cited.join(
                                                                ' · ',
                                                            ),
                                                        )
                                                    }
                                                    className="inline-flex items-center gap-1 text-xs font-bold text-[#136F5C] hover:underline"
                                                >
                                                    Lihat rujukan →
                                                </button>
                                            </div>
                                        )}

                                        {log.follow_up_topics?.length > 0 && (
                                            <div className="space-y-2 pt-1">
                                                <p className="text-[11px] font-semibold text-[#6B7F7A]">
                                                    Topik lanjutan
                                                </p>
                                                <div className="flex flex-wrap gap-2">
                                                    {log.follow_up_topics.map(
                                                        (topic) => (
                                                            <button
                                                                key={topic}
                                                                type="button"
                                                                disabled={
                                                                    loading ||
                                                                    quota <= 0
                                                                }
                                                                onClick={() =>
                                                                    void sendMessage(
                                                                        topic,
                                                                    )
                                                                }
                                                                className="rounded-full border border-[#DCE5E1] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#142622] hover:border-[#136F5C] hover:bg-[#EBF6F2] transition disabled:opacity-50"
                                                            >
                                                                {topic}
                                                            </button>
                                                        ),
                                                    )}
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            ))}

                            {loading && (
                                <div className="rounded-2xl bg-[#EBF6F2] p-4 text-xs font-semibold text-[#136F5C] animate-pulse">
                                    Arca sedang menelusuri rujukan budaya Nusantara...
                                </div>
                            )}

                            <div ref={endRef} />
                        </div>

                        {/* Chat Input */}
                        <form
                            onSubmit={handleSubmit}
                            className="pt-4 border-t border-[#EEF2F0] flex items-center gap-2.5"
                        >
                            <input
                                type="text"
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                placeholder={
                                    quota > 0
                                        ? 'Tanya Arca...'
                                        : 'Kuota harian habis — kembali lagi besok'
                                }
                                disabled={loading || quota <= 0}
                                className="flex-1 rounded-2xl border border-[#DCE5E1] bg-[#F8FAF9] px-4 py-3 text-sm text-[#142622] placeholder:text-[#8A9B96] focus:border-[#136F5C] focus:bg-white focus:outline-hidden"
                            />
                            <button
                                type="submit"
                                disabled={!input.trim() || loading || quota <= 0}
                                className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#136F5C] text-white hover:bg-[#0F5A4B] disabled:opacity-45 transition shrink-0"
                                aria-label="Kirim pertanyaan"
                            >
                                {loading ? (
                                    <Send className="h-4 w-4 animate-pulse" />
                                ) : (
                                    <ArrowRight className="h-4 w-4" />
                                )}
                            </button>
                        </form>
                    </div>

                    {/* Right Sidebar */}
                    <div className="lg:col-span-4 space-y-5">
                        <div className="rounded-3xl bg-white border border-[#E5ECE9] p-6 space-y-4 shadow-2xs">
                            <h2 className="text-base font-bold text-[#142622]">
                                Mulai dari rasa ingin tahu
                            </h2>
                            <div className="space-y-2.5">
                                {STARTER_PROMPTS.map((item) => (
                                    <button
                                        key={item.title}
                                        type="button"
                                        disabled={loading || quota <= 0}
                                        onClick={() =>
                                            void sendMessage(item.title)
                                        }
                                        className="w-full text-left rounded-2xl bg-[#F8FAF9] border border-[#E8EEEC] p-4 hover:border-[#136F5C] hover:bg-[#EBF6F2]/60 transition disabled:opacity-50"
                                    >
                                        <p className="text-sm font-bold text-[#142622]">
                                            {item.title}
                                        </p>
                                        <p className="text-xs text-[#6B7F7A] mt-0.5">
                                            {item.opk}
                                        </p>
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="rounded-3xl bg-[#FDF0DF] border border-[#F5DFC0] p-6 space-y-3">
                            <h3 className="text-base font-extrabold text-[#142622]">
                                Tetap kritis, tetap penasaran.
                            </h3>
                            <p className="text-xs text-[#705532] leading-relaxed">
                                Arca bisa keliru. Selalu cek sumbernya.
                            </p>
                            <p className="text-xs font-bold text-[#136F5C] pt-1">
                                {quota} pertanyaan tersisa hari ini
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {refModalText && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4">
                    <div className="w-full max-w-md rounded-3xl bg-white border border-[#E5ECE9] p-6 shadow-2xl space-y-4">
                        <div className="flex items-center justify-between">
                            <h3 className="text-base font-bold text-[#142622]">
                                Detail Sumber Rujukan
                            </h3>
                            <button
                                type="button"
                                onClick={() => setRefModalText(null)}
                                className="p-1.5 rounded-xl hover:bg-[#F2F7F5]"
                            >
                                <X className="h-4 w-4" />
                            </button>
                        </div>
                        <div className="rounded-2xl bg-[#EBF6F2] p-4 space-y-2">
                            <p className="text-sm font-bold text-[#136F5C]">
                                {refModalText}
                            </p>
                            <p className="text-xs text-[#4B5E59] leading-relaxed">
                                Jawaban Arca dirangkum dari basis pengetahuan kurasi 10 Objek Pemajuan Kebudayaan berdasarkan Undang-Undang Nomor 5 Tahun 2017 tentang Pemajuan Kebudayaan.
                            </p>
                        </div>
                        <a
                            href="https://kebudayaan.kemdikbud.go.id/"
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#136F5C] hover:underline"
                        >
                            Telusuri portal resmi Kemenbud
                            <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                    </div>
                </div>
            )}
        </NusaLayout>
    );
}
