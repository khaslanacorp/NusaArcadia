import { Head, router, usePage } from '@inertiajs/react';
import {
    ArrowRight,
    Bookmark,
    CheckCircle2,
    ExternalLink,
    X,
    XCircle,
} from 'lucide-react';
import React, { useState } from 'react';
import { MascotIllustration } from '@/components/nusa/MascotIllustration';
import { OpkBadge } from '@/components/nusa/OpkBadge';
import NusaLayout from '@/layouts/nusa-layout';
import type { Auth } from '@/types';

type QuestionItem = {
    id: number;
    opk_category: string;
    region: string;
    question_text: string;
    options: {
        A: string;
        B: string;
        C: string;
        D: string;
    };
    correct_option: 'A' | 'B' | 'C' | 'D';
    explanation: string;
    reference_source: string;
};

type Props = {
    quiz: {
        id: number;
        slug: string;
        title: string;
        opk_category: string;
        estimated_minutes: number;
        base_exp: number;
    };
    questions: QuestionItem[];
};

const OPTION_KEYS: Array<'A' | 'B' | 'C' | 'D'> = ['A', 'B', 'C', 'D'];

export default function QuizPlay({ quiz, questions }: Props) {
    const page = usePage<{ auth: Auth }>();
    const activeSlug =
        page.props.auth.user?.active_pusaka?.slug ?? 'sembara-rimba';

    const [currentIdx, setCurrentIdx] = useState(0);
    const [answers, setAnswers] = useState<Record<number, 'A' | 'B' | 'C' | 'D'>>({});
    const [revealed, setRevealed] = useState<Record<number, boolean>>({});
    const [markedIds, setMarkedIds] = useState<number[]>([]);
    const [submitting, setSubmitting] = useState(false);
    const [showRefModal, setShowRefModal] = useState(false);

    const currentQuestion = questions[currentIdx];
    const total = questions.length;
    const selectedOption = currentQuestion ? answers[currentQuestion.id] : undefined;
    const isRevealed = currentQuestion ? Boolean(revealed[currentQuestion.id]) : false;
    const isMarked = currentQuestion ? markedIds.includes(currentQuestion.id) : false;

    const handleSelectOption = (opt: 'A' | 'B' | 'C' | 'D') => {
        if (!currentQuestion || isRevealed) return;
        setAnswers((prev) => ({ ...prev, [currentQuestion.id]: opt }));
    };

    const toggleMarkForArca = () => {
        if (!currentQuestion) return;
        setMarkedIds((prev) =>
            prev.includes(currentQuestion.id)
                ? prev.filter((id) => id !== currentQuestion.id)
                : [...prev, currentQuestion.id],
        );
    };

    const handleNextOrSubmit = () => {
        if (!currentQuestion || !selectedOption) return;

        // First click reveals immediate learning explanation; second click advances
        if (!isRevealed) {
            setRevealed((prev) => ({ ...prev, [currentQuestion.id]: true }));
            return;
        }

        if (currentIdx + 1 < total) {
            setCurrentIdx((prev) => prev + 1);
            return;
        }

        setSubmitting(true);
        router.post(
            `/quiz/${quiz.slug}/submit`,
            {
                question_ids: questions.map((q) => q.id),
                answers,
                marked_question_ids: markedIds,
            },
            {
                onFinish: () => setSubmitting(false),
            },
        );
    };

    if (!currentQuestion) {
        return (
            <NusaLayout breadcrumb="Kuis harian">
                <div className="p-8 text-center text-sm text-[#5C706B]">
                    Belum ada soal tersedia untuk kuis ini.
                </div>
            </NusaLayout>
        );
    }

    const progressWidth = Math.round(((currentIdx + 1) / total) * 100);
    const isCorrectSelection =
        isRevealed && selectedOption === currentQuestion.correct_option;

    return (
        <NusaLayout breadcrumb="Kuis harian">
            <Head title={`${quiz.title} - NusaArcadia`} />

            <div className="space-y-6">
                {/* Quiz Header */}
                <div>
                    <h1 className="text-2xl sm:text-3xl font-extrabold text-[#142622]">
                        {quiz.title}
                    </h1>
                    <p className="text-sm text-[#5C706B] mt-1">
                        Luangkan waktumu. Kenali makna di balik setiap jawaban.
                    </p>
                </div>

                {/* Progress Indicator */}
                <div className="flex items-center gap-4">
                    <span className="inline-flex items-center rounded-full bg-[#E6F4EF] px-3.5 py-1.5 text-xs font-bold text-[#136F5C] shrink-0">
                        Soal {currentIdx + 1} dari {total}
                    </span>
                    <div className="h-2 flex-1 rounded-full bg-[#E3ECE8] overflow-hidden">
                        <div
                            className="h-full rounded-full bg-[#136F5C] transition-all duration-500"
                            style={{ width: `${progressWidth}%` }}
                        />
                    </div>
                </div>

                {/* Main 12-Col Grid */}
                <div className="grid lg:grid-cols-12 gap-6 items-start">
                    {/* Question Card */}
                    <div className="lg:col-span-8 rounded-3xl bg-white border border-[#E5ECE9] p-6 sm:p-8 shadow-2xs space-y-6">
                        <div className="flex items-center justify-between gap-2">
                            <OpkBadge
                                label={currentQuestion.opk_category.toUpperCase()}
                            />
                            <span className="text-xs font-medium text-[#6B7F7A]">
                                {currentQuestion.region}
                            </span>
                        </div>

                        <div className="space-y-2">
                            <h2 className="text-xl sm:text-2xl font-bold text-[#142622] leading-snug">
                                {currentQuestion.question_text}
                            </h2>
                            <p className="text-xs text-[#6B7F7A]">
                                Pilih satu jawaban yang paling tepat.
                            </p>
                        </div>

                        {/* Options */}
                        <div className="space-y-3">
                            {OPTION_KEYS.map((key) => {
                                const text = currentQuestion.options[key];
                                const isSelected = selectedOption === key;
                                const isCorrect =
                                    currentQuestion.correct_option === key;

                                let cardClasses =
                                    'border-[#E5ECE9] bg-white hover:border-[#136F5C]/50 hover:bg-[#F8FAF9]';
                                let badgeClasses =
                                    'bg-[#F1F5F3] text-[#4B5E59]';

                                if (isRevealed) {
                                    if (isCorrect) {
                                        cardClasses =
                                            'border-[#136F5C] bg-[#EBF6F2]';
                                        badgeClasses =
                                            'bg-[#136F5C] text-white';
                                    } else if (isSelected && !isCorrect) {
                                        cardClasses =
                                            'border-rose-400 bg-rose-50';
                                        badgeClasses =
                                            'bg-rose-500 text-white';
                                    }
                                } else if (isSelected) {
                                    cardClasses =
                                        'border-[#136F5C] bg-[#EBF6F2] ring-1 ring-[#136F5C]';
                                    badgeClasses = 'bg-[#136F5C] text-white';
                                }

                                return (
                                    <button
                                        key={key}
                                        type="button"
                                        disabled={isRevealed}
                                        onClick={() => handleSelectOption(key)}
                                        className={`w-full flex items-center gap-4 p-4 rounded-2xl border text-left transition-all ${cardClasses}`}
                                    >
                                        <span
                                            className={`h-8 w-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0 transition ${badgeClasses}`}
                                        >
                                            {key}
                                        </span>
                                        <span className="text-sm sm:text-base font-medium text-[#142622] flex-1">
                                            {text}
                                        </span>
                                        {isRevealed && isCorrect && (
                                            <CheckCircle2 className="h-5 w-5 text-[#136F5C] shrink-0" />
                                        )}
                                        {isRevealed && isSelected && !isCorrect && (
                                            <XCircle className="h-5 w-5 text-rose-500 shrink-0" />
                                        )}
                                    </button>
                                );
                            })}
                        </div>

                        {/* Inline Learning Explanation when Revealed */}
                        {isRevealed && (
                            <div
                                className={`rounded-2xl p-4 border text-sm leading-relaxed ${
                                    isCorrectSelection
                                        ? 'bg-[#EBF6F2] border-[#BEE3D4] text-[#142622]'
                                        : 'bg-[#FDF0DF] border-[#F5DCB8] text-[#4E3516]'
                                }`}
                            >
                                <p className="font-bold mb-1">
                                    {isCorrectSelection
                                        ? 'Tepat sekali!'
                                        : `Jawaban yang tepat: ${currentQuestion.correct_option}`}
                                </p>
                                <p>{currentQuestion.explanation}</p>
                            </div>
                        )}

                        {/* Bottom Controls */}
                        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                            <button
                                type="button"
                                onClick={toggleMarkForArca}
                                className={`inline-flex items-center gap-2 text-sm font-semibold transition px-3 py-2 rounded-xl ${
                                    isMarked
                                        ? 'bg-[#F2EBFA] text-[#6D28D9]'
                                        : 'text-[#136F5C] hover:bg-[#EBF6F2]'
                                }`}
                            >
                                <Bookmark
                                    className={`h-4 w-4 ${
                                        isMarked ? 'fill-current' : ''
                                    }`}
                                />
                                {isMarked
                                    ? 'Ditandai untuk Arca'
                                    : 'Tandai untuk Arca'}
                            </button>

                            <button
                                type="button"
                                disabled={!selectedOption || submitting}
                                onClick={handleNextOrSubmit}
                                className="inline-flex items-center gap-2 rounded-xl bg-[#136F5C] px-7 py-3 text-sm font-semibold text-white hover:bg-[#0F5A4B] disabled:opacity-45 disabled:cursor-not-allowed transition shadow-xs"
                            >
                                {!isRevealed
                                    ? 'Periksa Jawaban'
                                    : currentIdx + 1 < total
                                      ? 'Lanjut'
                                      : submitting
                                        ? 'Menyimpan...'
                                        : 'Lihat Hasil'}
                                <ArrowRight className="h-4 w-4" />
                            </button>
                        </div>
                    </div>

                    {/* Right Column: Mascot Hint + Source Material */}
                    <div className="lg:col-span-4 space-y-5">
                        <div className="rounded-3xl bg-[#EBF6F2] border border-[#D4EBE2] p-6 space-y-4">
                            <div className="flex justify-center">
                                <MascotIllustration
                                    slug={activeSlug}
                                    stage={2}
                                    className="h-32 w-32"
                                />
                            </div>
                            <div className="space-y-1.5">
                                <h3 className="text-base font-bold text-[#142622]">
                                    Belajar, bukan terburu-buru.
                                </h3>
                                <p className="text-xs text-[#4F635E] leading-relaxed">
                                    {isRevealed
                                        ? 'Baca ringkasan di samping untuk memperkuat pemahamanmu sebelum lanjut.'
                                        : 'Jawabanmu belum dikirim. Pembahasan muncul setelah kamu menjawab.'}
                                </p>
                            </div>
                        </div>

                        <div className="rounded-3xl bg-white border border-[#E5ECE9] p-6 space-y-3 shadow-2xs">
                            <h3 className="text-sm font-bold text-[#142622]">
                                Sumber materi
                            </h3>
                            <p className="text-xs text-[#5C706B]">
                                {currentQuestion.reference_source}
                            </p>
                            <button
                                type="button"
                                onClick={() => setShowRefModal(true)}
                                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#136F5C] hover:underline"
                            >
                                Lihat rujukan
                                <ExternalLink className="h-3.5 w-3.5" />
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Reference Modal */}
            {showRefModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4">
                    <div className="w-full max-w-md rounded-3xl bg-white border border-[#E5ECE9] p-6 shadow-2xl space-y-4">
                        <div className="flex items-center justify-between">
                            <h3 className="text-base font-bold text-[#142622]">
                                Rujukan Materi Budaya
                            </h3>
                            <button
                                type="button"
                                onClick={() => setShowRefModal(false)}
                                className="p-1.5 rounded-xl hover:bg-[#F2F7F5]"
                            >
                                <X className="h-4 w-4" />
                            </button>
                        </div>
                        <div className="rounded-2xl bg-[#F8FAF9] border border-[#E5ECE9] p-4 space-y-2 text-sm">
                            <p className="font-bold text-[#136F5C]">
                                {currentQuestion.reference_source}
                            </p>
                            <p className="text-xs text-[#5C706B] leading-relaxed">
                                Materi soal ini mengacu pada Undang-Undang Nomor 5 Tahun 2017 tentang Pemajuan Kebudayaan serta dokumentasi resmi Kementerian Kebudayaan / Balai Pelestarian Kebudayaan.
                            </p>
                        </div>
                    </div>
                </div>
            )}
        </NusaLayout>
    );
}
