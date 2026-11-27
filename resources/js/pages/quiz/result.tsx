import { Head, Link, usePage } from '@inertiajs/react';
import {
    ArrowRight,
    Check,
    ChevronDown,
    Sparkles,
    X,
} from 'lucide-react';
import React, { useState } from 'react';
import { MascotIllustration } from '@/components/nusa/MascotIllustration';
import NusaLayout from '@/layouts/nusa-layout';
import type { Auth } from '@/types';

type ReviewItem = {
    id: number;
    topic_summary: string;
    opk_category: string;
    region: string;
    question_text: string;
    options: Record<'A' | 'B' | 'C' | 'D', string>;
    selected_option: string | null;
    correct_option: string;
    is_correct: boolean;
    explanation: string;
    reference_source: string;
    is_marked: boolean;
};

type Props = {
    session: {
        id: number;
        quiz_title: string;
        opk_category: string;
        score: number;
        total_questions: number;
        exp_earned: number;
    };
    activePusaka: {
        slug: string;
        name: string;
        short_name: string;
        current_stage: number;
        current_exp: number;
        next_stage_exp: number;
    } | null;
    reviewItems: ReviewItem[];
};

export default function QuizResult({
    session,
    activePusaka,
    reviewItems,
}: Props) {
    const page = usePage<{ auth: Auth }>();
    const user = page.props.auth.user;
    const [showReviewModal, setShowReviewModal] = useState(false);
    const [expandedTopicId, setExpandedTopicId] = useState<number | null>(null);

    const progressPct = activePusaka
        ? Math.min(
              100,
              Math.round(
                  (activePusaka.current_exp /
                      Math.max(1, activePusaka.next_stage_exp)) *
                      100,
              ),
          )
        : 52;

    const streakDots = user.streak_days?.length === 7
        ? user.streak_days
        : [true, true, true, true, true, true, false];

    const markedQuestions = reviewItems.filter((item) => item.is_marked);

    return (
        <NusaLayout breadcrumb="Hasil kuis">
            <Head title="Hasil Kuis - NusaArcadia" />

            <div className="space-y-6">
                <div>
                    <h1 className="text-2xl sm:text-3xl font-extrabold text-[#142622]">
                        Kuis selesai. Hebat, {user.name}!
                    </h1>
                    <p className="text-sm text-[#5C706B] mt-1">
                        Satu langkah kecil untuk mengenal warisan yang besar.
                    </p>
                </div>

                <div className="grid lg:grid-cols-12 gap-6 items-start">
                    {/* Left 8 Cols */}
                    <div className="lg:col-span-8 space-y-6">
                        {/* Score Hero Card */}
                        <div className="rounded-3xl bg-[#EBF6F2] border border-[#D4EBE2] p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
                            <div className="space-y-3">
                                <span className="inline-flex items-center rounded-full bg-white px-3.5 py-1 text-[11px] font-bold tracking-wider uppercase text-[#136F5C]">
                                    {session.quiz_title.replace('Kuis: ', '')}
                                </span>

                                <div className="flex items-baseline gap-2">
                                    <span className="text-5xl font-extrabold text-[#136F5C]">
                                        {session.score}/{session.total_questions}
                                    </span>
                                </div>
                                <p className="text-base font-bold text-[#142622]">
                                    jawaban benar
                                </p>
                                <p className="text-sm text-[#4F635E] max-w-sm">
                                    {session.score >= 4
                                        ? 'Kamu sudah memahami cerita dan warisan budaya Nusantara dengan sangat baik.'
                                        : 'Langkah awal yang bagus! Baca pembahasan atau tanya Arca untuk memperdalam pemahaman.'}
                                </p>
                            </div>

                            <MascotIllustration
                                slug={activePusaka?.slug ?? 'sembara-rimba'}
                                stage={activePusaka?.current_stage ?? 2}
                                className="h-40 w-40 shrink-0"
                            />
                        </div>

                        {/* What You Learned Card */}
                        <div className="rounded-3xl bg-white border border-[#E5ECE9] p-6 sm:p-7 space-y-4 shadow-2xs">
                            <h2 className="text-lg font-bold text-[#142622]">
                                Yang kamu pelajari
                            </h2>

                            <div className="space-y-2.5">
                                {reviewItems.slice(0, 4).map((item) => {
                                    const open = expandedTopicId === item.id;
                                    return (
                                        <div
                                            key={item.id}
                                            className="rounded-2xl bg-[#F8FAF9] border border-[#E8EEEC] overflow-hidden"
                                        >
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    setExpandedTopicId(
                                                        open ? null : item.id,
                                                    )
                                                }
                                                className="w-full flex items-center justify-between gap-3 p-4 text-left hover:bg-[#F1F7F4] transition"
                                            >
                                                <div className="flex items-center gap-3 min-w-0">
                                                    <span
                                                        className={`h-6 w-6 rounded-full flex items-center justify-center shrink-0 ${
                                                            item.is_correct
                                                                ? 'bg-[#E6F4EF] text-[#136F5C]'
                                                                : 'bg-[#FDF0DF] text-[#B45309]'
                                                        }`}
                                                    >
                                                        <Check className="h-3.5 w-3.5" />
                                                    </span>
                                                    <div className="min-w-0">
                                                        <p className="text-sm font-bold text-[#142622] truncate">
                                                            {item.topic_summary}
                                                        </p>
                                                        <p className="text-xs text-[#6B7F7A]">
                                                            OPK · {item.opk_category}
                                                        </p>
                                                    </div>
                                                </div>
                                                <ChevronDown
                                                    className={`h-4 w-4 text-[#5C706B] transition-transform shrink-0 ${
                                                        open ? 'rotate-180' : ''
                                                    }`}
                                                />
                                            </button>

                                            {open && (
                                                <div className="px-4 pb-4 pt-1 text-xs text-[#4B5E59] space-y-2 border-t border-[#E8EEEC]">
                                                    <p className="leading-relaxed">
                                                        {item.explanation}
                                                    </p>
                                                    <div className="flex items-center justify-between pt-1">
                                                        <span className="font-medium text-[#136F5C]">
                                                            {item.reference_source}
                                                        </span>
                                                        <Link
                                                            href={`/arca-ai?prompt=${encodeURIComponent(`Jelaskan lebih dalam tentang ${item.topic_summary}`)}`}
                                                            className="inline-flex items-center gap-1 font-bold text-[#136F5C] hover:underline"
                                                        >
                                                            <Sparkles className="h-3 w-3" />
                                                            Tanya Arca
                                                        </Link>
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    );
                                })}
                            </div>

                            <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                                <p className="text-xs text-[#6B7F7A]">
                                    Sumber: UU No. 5/2017, Kemenbud, dan rujukan terkait.
                                </p>
                                <div className="flex items-center gap-4">
                                    {markedQuestions.length > 0 && (
                                        <Link
                                            href={`/arca-ai?prompt=${encodeURIComponent(`Jelaskan soal ini: ${markedQuestions[0].question_text}`)}`}
                                            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#6D28D9] hover:underline"
                                        >
                                            <Sparkles className="h-3.5 w-3.5" />
                                            Tanya soal bertanda ({markedQuestions.length})
                                        </Link>
                                    )}
                                    <button
                                        type="button"
                                        onClick={() => setShowReviewModal(true)}
                                        className="text-sm font-bold text-[#136F5C] hover:underline"
                                    >
                                        Lihat pembahasan
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right 4 Cols */}
                    <div className="lg:col-span-4 space-y-5">
                        {/* EXP Earned */}
                        <div className="rounded-3xl bg-[#FDF0DF] border border-[#F5DFC0] p-6 space-y-3">
                            <p className="text-[11px] font-bold tracking-wider uppercase text-[#8B5A18]">
                                EXP DIDAPAT
                            </p>
                            <p className="text-3xl font-extrabold text-[#142622]">
                                +{session.exp_earned} EXP
                            </p>
                            {activePusaka && (
                                <>
                                    <p className="text-xs text-[#705532]">
                                        Menuju Tahap{' '}
                                        {Math.min(3, activePusaka.current_stage + 1)} ·{' '}
                                        {activePusaka.current_exp} /{' '}
                                        {activePusaka.next_stage_exp}
                                    </p>
                                    <div className="h-2 w-full rounded-full bg-white/80 overflow-hidden">
                                        <div
                                            className="h-full rounded-full bg-[#D9822B] transition-all duration-700"
                                            style={{ width: `${progressPct}%` }}
                                        />
                                    </div>
                                </>
                            )}
                        </div>

                        {/* Streak */}
                        <div className="rounded-3xl bg-white border border-[#E5ECE9] p-6 space-y-3 shadow-2xs">
                            <h3 className="text-base font-extrabold text-[#142622]">
                                Streak {user.streak_count} hari
                            </h3>
                            <p className="text-xs text-[#5C706B]">
                                Besok jangan sampai padam ya!
                            </p>
                            <div className="flex items-center gap-2 pt-1">
                                {streakDots.map((on, i) => (
                                    <span
                                        key={i}
                                        className={`h-3.5 w-3.5 rounded-full ${
                                            on
                                                ? i === user.streak_count - 1
                                                    ? 'bg-[#8B5A18]'
                                                    : 'bg-[#136F5C]'
                                                : 'border border-[#94A3B8]'
                                        }`}
                                    />
                                ))}
                            </div>
                        </div>

                        {/* Lore CTA Card */}
                        <div className="rounded-3xl bg-[#F2EBFA] border border-[#E2D4F5] p-6 space-y-4">
                            <h3 className="text-base font-bold text-[#142622]">
                                Cerita tak berhenti di sini.
                            </h3>
                            <p className="text-xs text-[#594773] leading-relaxed">
                                Temukan kisah{' '}
                                {activePusaka?.short_name ?? 'Sembara'} dan warisan
                                yang ia jaga.
                            </p>
                            <Link
                                href="/collection"
                                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-bold text-[#136F5C] hover:bg-[#F8FAF9] transition shadow-2xs"
                            >
                                Buka koleksi
                                <ArrowRight className="h-4 w-4" />
                            </Link>
                        </div>

                        <Link
                            href="/dashboard"
                            className="w-full inline-flex items-center justify-center rounded-xl bg-[#136F5C] px-5 py-3.5 text-sm font-semibold text-white hover:bg-[#0F5A4B] transition shadow-xs"
                        >
                            Kembali ke Beranda
                        </Link>
                    </div>
                </div>
            </div>

            {/* Full Review Modal */}
            {showReviewModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4">
                    <div className="w-full max-w-2xl rounded-3xl bg-white border border-[#E5ECE9] p-6 shadow-2xl space-y-4 max-h-[85vh] flex flex-col">
                        <div className="flex items-center justify-between">
                            <h3 className="text-lg font-extrabold text-[#142622]">
                                Pembahasan Lengkap
                            </h3>
                            <button
                                type="button"
                                onClick={() => setShowReviewModal(false)}
                                className="p-2 rounded-xl hover:bg-[#F2F7F5]"
                            >
                                <X className="h-5 w-5" />
                            </button>
                        </div>

                        <div className="overflow-y-auto space-y-4 pr-1">
                            {reviewItems.map((item, idx) => (
                                <div
                                    key={item.id}
                                    className="rounded-2xl border border-[#E5ECE9] p-4 space-y-2"
                                >
                                    <div className="flex items-center justify-between gap-2">
                                        <span className="text-xs font-bold text-[#136F5C]">
                                            Soal {idx + 1} · {item.opk_category}
                                        </span>
                                        <span
                                            className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${
                                                item.is_correct
                                                    ? 'bg-[#E6F4EF] text-[#136F5C]'
                                                    : 'bg-rose-50 text-rose-600'
                                            }`}
                                        >
                                            {item.is_correct ? 'Benar' : 'Perlu ditinjau'}
                                        </span>
                                    </div>
                                    <p className="text-sm font-bold text-[#142622]">
                                        {item.question_text}
                                    </p>
                                    <p className="text-xs text-[#5C706B]">
                                        Jawabanmu:{' '}
                                        <strong>
                                            {item.selected_option ?? '-'}
                                        </strong>{' '}
                                        · Kunci:{' '}
                                        <strong className="text-[#136F5C]">
                                            {item.correct_option} (
                                            {item.options[item.correct_option as 'A' | 'B' | 'C' | 'D']}
                                            )
                                        </strong>
                                    </p>
                                    <p className="text-xs text-[#4B5E59] bg-[#F8FAF9] p-3 rounded-xl leading-relaxed">
                                        {item.explanation}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </NusaLayout>
    );
}
