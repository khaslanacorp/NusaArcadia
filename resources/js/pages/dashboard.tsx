import { Head, Link, usePage } from '@inertiajs/react';
import {
    ArrowRight,
    Check,
    ChevronRight,
    Play,
    Sparkles,
    Trophy,
    X,
} from 'lucide-react';
import React, { useState } from 'react';
import {
    ArcaAvatar,
    MascotIllustration,
} from '@/components/nusa/MascotIllustration';
import { OpkBadge } from '@/components/nusa/OpkBadge';
import NusaLayout from '@/layouts/nusa-layout';
import type { Auth } from '@/types';

type QuizItem = {
    id: number;
    slug: string;
    title: string;
    opk_category: string;
    estimated_minutes: number;
    base_exp: number;
    questions_count: number;
    is_daily: boolean;
};

type LeaderboardRow = {
    rank: number;
    id: number;
    name: string;
    level: number;
    rank_points: number;
    province: string;
    is_me: boolean;
};

type Props = {
    activePusaka: {
        id: number;
        slug: string;
        name: string;
        short_name: string;
        region: string;
        title_tagline: string;
        current_stage: number;
        current_exp: number;
        next_stage_exp: number;
    } | null;
    dailyQuiz: QuizItem | null;
    topicQuizzes: QuizItem[];
    leaderboard: LeaderboardRow[];
    collectionProgress: {
        unlocked: number;
        total: number;
        available: number;
    };
};

const DAY_LABELS = ['S', 'S', 'R', 'K', 'J', 'S', 'M'];

export default function Dashboard({
    activePusaka,
    dailyQuiz,
    topicQuizzes,
    leaderboard,
    collectionProgress,
}: Props) {
    const page = usePage<{ auth: Auth }>();
    const user = page.props.auth.user;
    const [showLeaderboardModal, setShowLeaderboardModal] = useState(false);
    const [showTopicPicker, setShowTopicPicker] = useState(false);

    const expPercent = activePusaka
        ? Math.min(
              100,
              Math.round(
                  (activePusaka.current_exp /
                      Math.max(1, activePusaka.next_stage_exp)) *
                      100,
              ),
          )
        : 38;

    const streakDays = user.streak_days?.length === 7
        ? user.streak_days
        : [true, true, true, true, true, false, false];

    return (
        <NusaLayout breadcrumb="Beranda">
            <Head title="Beranda - NusaArcadia" />

            <div className="space-y-6">
                {/* Page Greeting */}
                <div>
                    <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#142622]">
                        Selamat datang kembali, {user.name}!
                    </h1>
                    <p className="text-sm text-[#5C706B] mt-1">
                        Sedikit belajar hari ini, semakin dekat dengan budaya kita.
                    </p>
                </div>

                {/* Main 12-Col Grid */}
                <div className="grid lg:grid-cols-12 gap-6 items-start">
                    {/* Left 8 Cols */}
                    <div className="lg:col-span-8 space-y-6">
                        {/* Active Mascot Hero Card */}
                        {activePusaka && (
                            <div className="rounded-3xl bg-[#EBF6F2] border border-[#D4EBE2] p-6 sm:p-7 relative overflow-hidden">
                                <div className="flex items-center justify-between gap-2 mb-4">
                                    <Link
                                        href={`/collection/${activePusaka.slug}/lore`}
                                        className="inline-flex items-center rounded-full bg-white px-3.5 py-1 text-xs font-bold text-[#136F5C] shadow-2xs hover:bg-[#F4FAF7] transition"
                                    >
                                        {activePusaka.short_name} · Tahap{' '}
                                        {activePusaka.current_stage}
                                    </Link>
                                    <span className="inline-flex items-center rounded-full bg-white px-3 py-1 text-xs font-bold text-[#142622] shadow-2xs">
                                        Lv {user.level}
                                    </span>
                                </div>

                                <div className="grid sm:grid-cols-12 gap-4 items-center">
                                    <div className="sm:col-span-7 space-y-2.5">
                                        <h2 className="text-2xl sm:text-3xl font-extrabold text-[#142622] leading-tight">
                                            Teman kecil,
                                            <br />
                                            petualangan besar.
                                        </h2>
                                        <p className="text-sm text-[#4F635E] leading-relaxed">
                                            Rawat Pusakamu dengan belajar budaya dan
                                            menyelesaikan kuis harian.
                                        </p>
                                    </div>
                                    <div className="sm:col-span-5 flex justify-center">
                                        <Link
                                            href={`/collection/${activePusaka.slug}/lore`}
                                            className="hover:scale-105 transition-transform"
                                        >
                                            <MascotIllustration
                                                slug={activePusaka.slug}
                                                stage={activePusaka.current_stage}
                                                className="h-36 w-36 sm:h-40 sm:w-40"
                                            />
                                        </Link>
                                    </div>
                                </div>

                                {/* EXP Bar */}
                                <div className="mt-4 space-y-2">
                                    <div className="flex items-center justify-between text-xs font-bold">
                                        <span className="text-[#136F5C]">
                                            Menuju Pusaka
                                        </span>
                                        <span className="text-[#142622]">
                                            {activePusaka.current_exp} /{' '}
                                            {activePusaka.next_stage_exp} EXP
                                        </span>
                                    </div>
                                    <div className="h-2.5 w-full rounded-full bg-white/80 overflow-hidden">
                                        <div
                                            className="h-full rounded-full bg-[#136F5C] transition-all duration-700"
                                            style={{ width: `${expPercent}%` }}
                                        />
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Daily Mission Card */}
                        {dailyQuiz && (
                            <div className="rounded-3xl bg-white border border-[#E5ECE9] p-6 sm:p-7 shadow-2xs space-y-4">
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                    <span className="inline-flex items-center rounded-full bg-[#E6F4EF] px-3 py-1 text-[11px] font-bold tracking-wider uppercase text-[#136F5C]">
                                        MISI HARI INI
                                    </span>
                                    <OpkBadge label={dailyQuiz.opk_category} />
                                </div>

                                <div>
                                    <h3 className="text-xl sm:text-2xl font-bold text-[#142622]">
                                        {dailyQuiz.title}
                                    </h3>
                                    <p className="text-sm text-[#5C706B] mt-1">
                                        {dailyQuiz.questions_count} soal · ±
                                        {dailyQuiz.estimated_minutes} menit · +
                                        {dailyQuiz.base_exp} EXP
                                    </p>
                                </div>

                                <div className="flex flex-wrap items-center gap-3 pt-1">
                                    <Link
                                        href={`/quiz/${dailyQuiz.slug}`}
                                        className="inline-flex items-center gap-2 rounded-xl bg-[#136F5C] px-6 py-3 text-sm font-semibold text-white hover:bg-[#0F5A4B] hover:-translate-y-0.5 transition shadow-xs"
                                    >
                                        <Play className="h-4 w-4 fill-current" />
                                        Mulai kuis
                                    </Link>
                                    <button
                                        type="button"
                                        onClick={() => setShowTopicPicker((p) => !p)}
                                        className="inline-flex items-center gap-1.5 rounded-xl border border-[#DCE5E1] bg-white px-4 py-3 text-sm font-semibold text-[#4B5E59] hover:border-[#136F5C] hover:text-[#136F5C] transition"
                                    >
                                        Pilih topik lain
                                        <ChevronRight
                                            className={`h-4 w-4 transition-transform ${
                                                showTopicPicker ? 'rotate-90' : ''
                                            }`}
                                        />
                                    </button>
                                </div>

                                {showTopicPicker && (
                                    <div className="pt-3 border-t border-[#EEF2F0] grid sm:grid-cols-2 gap-2.5">
                                        {topicQuizzes.map((q) => (
                                            <Link
                                                key={q.id}
                                                href={`/quiz/${q.slug}`}
                                                className="flex items-center justify-between p-3 rounded-2xl bg-[#F8FAF9] border border-[#E5ECE9] hover:border-[#136F5C] hover:bg-[#EBF6F2]/60 transition"
                                            >
                                                <div className="min-w-0 pr-2">
                                                    <p className="text-xs font-bold text-[#136F5C]">
                                                        {q.opk_category}
                                                    </p>
                                                    <p className="text-sm font-semibold text-[#142622] truncate">
                                                        {q.title.replace('Kuis: ', '')}
                                                    </p>
                                                </div>
                                                <ArrowRight className="h-4 w-4 text-[#136F5C] shrink-0" />
                                            </Link>
                                        ))}
                                    </div>
                                )}
                            </div>
                        )}

                        {/* Quick Access Section */}
                        <div className="space-y-3">
                            <h3 className="text-base font-bold text-[#142622]">
                                Mau menjelajah yang mana?
                            </h3>
                            <div className="grid sm:grid-cols-3 gap-4">
                                <Link
                                    href="/duel"
                                    className="rounded-2xl bg-[#FCE9E4] border border-[#F6D5CC] p-5 hover:-translate-y-0.5 transition group"
                                >
                                    <p className="text-sm font-bold text-[#142622] flex items-center justify-between">
                                        <span>Duel 1v1</span>
                                        <ArrowRight className="h-4 w-4 text-[#B94A2F] group-hover:translate-x-1 transition-transform" />
                                    </p>
                                    <p className="text-xs text-[#7B4B3E] mt-1">
                                        Tantang teman
                                    </p>
                                </Link>

                                <Link
                                    href="/collection"
                                    className="rounded-2xl bg-[#F2EBFA] border border-[#E2D4F5] p-5 hover:-translate-y-0.5 transition group"
                                >
                                    <p className="text-sm font-bold text-[#142622] flex items-center justify-between">
                                        <span>Koleksi Pusaka</span>
                                        <ArrowRight className="h-4 w-4 text-[#6D28D9] group-hover:translate-x-1 transition-transform" />
                                    </p>
                                    <p className="text-xs text-[#5E4978] mt-1">
                                        {collectionProgress.unlocked} dari{' '}
                                        {collectionProgress.total} terbuka
                                    </p>
                                </Link>

                                <Link
                                    href="/directory"
                                    className="rounded-2xl bg-[#EBF3FA] border border-[#D4E4F4] p-5 hover:-translate-y-0.5 transition group"
                                >
                                    <p className="text-sm font-bold text-[#142622] flex items-center justify-between">
                                        <span>Direktori</span>
                                        <ArrowRight className="h-4 w-4 text-[#1D5B9B] group-hover:translate-x-1 transition-transform" />
                                    </p>
                                    <p className="text-xs text-[#436180] mt-1">
                                        Temui pelaku budaya
                                    </p>
                                </Link>
                            </div>
                        </div>
                    </div>

                    {/* Right 4 Cols */}
                    <div className="lg:col-span-4 space-y-6">
                        {/* Streak Card */}
                        <div className="rounded-3xl bg-[#FDF0DF] border border-[#F5DFC0] p-6 space-y-4">
                            <div>
                                <h3 className="text-lg font-extrabold text-[#142622]">
                                    Streak {user.streak_count} hari
                                </h3>
                                <p className="text-xs text-[#705532] mt-0.5">
                                    Kunang makin terang. Jaga nyalanya!
                                </p>
                            </div>

                            <div className="flex items-center justify-between gap-1.5">
                                {DAY_LABELS.map((label, idx) => {
                                    const active = streakDays[idx];
                                    return (
                                        <div
                                            key={idx}
                                            className={`h-8 w-8 rounded-full flex items-center justify-center text-xs font-bold transition ${
                                                active
                                                    ? 'bg-[#136F5C] text-white animate-firefly'
                                                    : 'bg-white text-[#5C706B] border border-[#E9D9C3]'
                                            }`}
                                        >
                                            {active ? (
                                                <Check className="h-4 w-4 stroke-[2.8]" />
                                            ) : (
                                                label
                                            )}
                                        </div>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Weekly Leaderboard Card */}
                        <div className="rounded-3xl bg-white border border-[#E5ECE9] p-6 space-y-4 shadow-2xs">
                            <div className="flex items-center justify-between">
                                <h3 className="text-base font-bold text-[#142622]">
                                    Peringkat minggu ini
                                </h3>
                                <Trophy className="h-4 w-4 text-[#D9822B]" />
                            </div>

                            <div className="space-y-3">
                                {leaderboard.slice(0, 3).map((row) => (
                                    <div
                                        key={row.id}
                                        className="flex items-center justify-between text-sm"
                                    >
                                        <div className="flex items-center gap-3">
                                            <span className="text-xs font-bold text-[#8A9B96] w-5">
                                                {String(row.rank).padStart(2, '0')}
                                            </span>
                                            <span
                                                className={`font-semibold ${
                                                    row.is_me
                                                        ? 'text-[#136F5C]'
                                                        : 'text-[#142622]'
                                                }`}
                                            >
                                                {row.name}
                                            </span>
                                        </div>
                                        <span className="font-bold text-[#142622]">
                                            {row.rank_points.toLocaleString('id-ID')}
                                        </span>
                                    </div>
                                ))}
                            </div>

                            <button
                                type="button"
                                onClick={() => setShowLeaderboardModal(true)}
                                className="text-xs font-bold text-[#136F5C] hover:underline pt-1"
                            >
                                Lihat semua →
                            </button>
                        </div>

                        {/* Arca AI Card */}
                        <div className="rounded-3xl bg-[#F2EBFA] border border-[#E2D4F5] p-6 space-y-3">
                            <ArcaAvatar className="h-11 w-11" />
                            <h3 className="text-base font-bold text-[#142622]">
                                Kenali cerita di balik tradisi
                            </h3>
                            <p className="text-xs text-[#594773] leading-relaxed">
                                Tanya Arca untuk menjelajahi pengetahuan Nusantara
                                lebih dalam.
                            </p>
                            <Link
                                href="/arca-ai"
                                className="inline-flex items-center gap-1 text-xs font-bold text-[#136F5C] hover:underline pt-1"
                            >
                                <Sparkles className="h-3.5 w-3.5" />
                                Mulai percakapan →
                            </Link>
                        </div>
                    </div>
                </div>
            </div>

            {/* Full Leaderboard Modal */}
            {showLeaderboardModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4">
                    <div className="w-full max-w-md rounded-3xl bg-white border border-[#E5ECE9] p-6 shadow-2xl space-y-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <h3 className="text-lg font-extrabold text-[#142622]">
                                    Peringkat Nusantara
                                </h3>
                                <p className="text-xs text-[#5C706B]">
                                    Anti Pay-to-Win · Murni dari akurasi belajar &amp; duel
                                </p>
                            </div>
                            <button
                                type="button"
                                onClick={() => setShowLeaderboardModal(false)}
                                className="p-2 rounded-xl hover:bg-[#F2F7F5]"
                            >
                                <X className="h-5 w-5" />
                            </button>
                        </div>

                        <div className="divide-y divide-[#EEF2F0] max-h-80 overflow-y-auto">
                            {leaderboard.map((row) => (
                                <div
                                    key={row.id}
                                    className={`flex items-center justify-between py-3 px-2 rounded-xl ${
                                        row.is_me ? 'bg-[#EBF6F2]' : ''
                                    }`}
                                >
                                    <div className="flex items-center gap-3">
                                        <span className="text-xs font-extrabold text-[#136F5C] w-6">
                                            #{row.rank}
                                        </span>
                                        <div>
                                            <p className="text-sm font-bold text-[#142622]">
                                                {row.name}{' '}
                                                {row.is_me && (
                                                    <span className="text-[11px] text-[#136F5C]">
                                                        (Kamu)
                                                    </span>
                                                )}
                                            </p>
                                            <p className="text-[11px] text-[#6B7F7A]">
                                                Lv {row.level} · {row.province}
                                            </p>
                                        </div>
                                    </div>
                                    <span className="text-sm font-extrabold text-[#142622]">
                                        {row.rank_points.toLocaleString('id-ID')} poin
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </NusaLayout>
    );
}
