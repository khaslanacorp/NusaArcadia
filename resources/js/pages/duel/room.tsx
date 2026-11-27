import { Head, Link } from '@inertiajs/react';
import { Check, Clock, Flame, Heart, Sparkles, Trophy } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { toast } from 'sonner';
import { MascotIllustration } from '@/components/nusa/MascotIllustration';
import NusaLayout from '@/layouts/nusa-layout';
import { postJson } from '@/lib/csrf';

type DuelPlayer = {
    id?: number;
    name: string;
    level: number;
    accuracy: number;
    region: string;
    mascot_name: string;
    mascot_short: string;
    mascot_slug: string;
    mascot_tagline: string;
    mascot_stage: number;
    score: number;
    combo: number;
};

type DuelQuestion = {
    id: number;
    opk_category: string;
    region: string;
    question_text: string;
    options: Record<'A' | 'B' | 'C' | 'D', string>;
    correct_option: 'A' | 'B' | 'C' | 'D';
};

type DuelRoomState = {
    id: number;
    room_code: string;
    opk_category: string;
    status: 'waiting' | 'matched' | 'ongoing' | 'finished';
    is_bot_match: boolean;
    is_player_1: boolean;
    current_question_index: number;
    questions: DuelQuestion[];
    player_1: DuelPlayer;
    player_2: DuelPlayer | null;
    last_emote?: {
        sender_id: number;
        sender_name: string;
        emote: string;
        sent_at: string;
    } | null;
};

const OPTION_STYLES: Record<'A' | 'B' | 'C' | 'D', string> = {
    A: 'bg-[#EBF3FA] border-[#D4E4F4] hover:border-[#3B82F6]',
    B: 'bg-[#FDF0DF] border-[#F5DFC0] hover:border-[#D97706]',
    C: 'bg-[#F2EBFA] border-[#E2D4F5] hover:border-[#7C3AED]',
    D: 'bg-[#EBF6F2] border-[#D4EBE2] hover:border-[#136F5C]',
};

const EMOTES = [
    { label: 'Semangat', icon: '♨', cls: 'bg-[#FCE9E4] text-[#B94A2F]' },
    { label: 'Mantap', icon: '✓', cls: 'bg-[#EBF6F2] text-[#136F5C]' },
    { label: 'Makasih', icon: '♡', cls: 'bg-[#FCE9E4] text-[#B94A2F]' },
    { label: 'Kaget', icon: '!', cls: 'bg-[#F2EBFA] text-[#6D28D9]' },
] as const;

export default function DuelRoom({
    initialRoom,
}: {
    initialRoom: DuelRoomState;
}) {
    const [room, setRoom] = useState<DuelRoomState>(initialRoom);
    const [vsCountdown, setVsCountdown] = useState(3);
    const [questionTimer, setQuestionTimer] = useState(10);
    const [questionIndex, setQuestionIndex] = useState(
        initialRoom.current_question_index || 0,
    );
    const [selectedOption, setSelectedOption] = useState<string | null>(null);
    const [answering, setAnswering] = useState(false);

    // Phase 1: Waiting -> Auto-match balanced challenger after 2.2s
    useEffect(() => {
        if (room.status !== 'waiting') return;

        const timer = setTimeout(async () => {
            const { ok, data } = await postJson<DuelRoomState>(
                `/duel/room/${room.room_code}/match`,
            );
            if (ok) {
                setRoom(data);
                setVsCountdown(3);
            }
        }, 2200);

        return () => clearTimeout(timer);
    }, [room.status, room.room_code]);

    // Phase 2: Matched -> 3..2..1 countdown then start duel
    useEffect(() => {
        if (room.status !== 'matched') return;

        if (vsCountdown <= 0) {
            void postJson<DuelRoomState>(
                `/duel/room/${room.room_code}/begin`,
            ).then(({ ok, data }) => {
                if (ok) {
                    setRoom(data);
                    setQuestionIndex(0);
                    setQuestionTimer(10);
                }
            });
            return;
        }

        const t = setTimeout(() => setVsCountdown((c) => c - 1), 900);
        return () => clearTimeout(t);
    }, [room.status, vsCountdown, room.room_code]);

    // Phase 3: Ongoing -> 10s per question countdown
    useEffect(() => {
        if (room.status !== 'ongoing' || answering || selectedOption) return;

        if (questionTimer <= 0) {
            void submitAnswer(null);
            return;
        }

        const t = setTimeout(() => setQuestionTimer((s) => s - 1), 1000);
        return () => clearTimeout(t);
    }, [room.status, questionTimer, answering, selectedOption, questionIndex]);

    const submitAnswer = async (opt: 'A' | 'B' | 'C' | 'D' | null) => {
        if (answering || room.status !== 'ongoing') return;

        setAnswering(true);
        setSelectedOption(opt ?? 'TIMEOUT');

        try {
            const { ok, data } = await postJson<{
                is_correct: boolean;
                correct_option: string;
                room: DuelRoomState;
            }>(`/duel/room/${room.room_code}/answer`, {
                question_index: questionIndex,
                option: opt,
            });

            if (ok) {
                if (opt) {
                    if (data.is_correct) {
                        toast.success('Benar! Poin bertambah!');
                    } else {
                        toast.error(
                            `Kurang tepat — jawaban benar: ${data.correct_option}`,
                        );
                    }
                }

                setTimeout(() => {
                    setRoom(data.room);
                    setSelectedOption(null);
                    setAnswering(false);
                    if (data.room.status === 'ongoing') {
                        setQuestionIndex((prev) =>
                            Math.min(
                                data.room.questions.length - 1,
                                prev + 1,
                            ),
                        );
                        setQuestionTimer(10);
                    }
                }, 750);
            } else {
                setAnswering(false);
            }
        } catch {
            setAnswering(false);
        }
    };

    const sendEmote = async (emote: string) => {
        const { ok, data } = await postJson<{
            last_emote: DuelRoomState['last_emote'];
        }>(`/duel/room/${room.room_code}/emote`, { emote });
        if (ok) {
            setRoom((prev) => ({ ...prev, last_emote: data.last_emote }));
            toast(`Kamu mengirim emote: ${emote}`);
        }
    };

    const me = room.is_player_1 ? room.player_1 : room.player_2 ?? room.player_1;
    const opponent = room.is_player_1 ? room.player_2 : room.player_1;

    // PHASE 1: WAITING / MATCHMAKING (Page 16)
    if (room.status === 'waiting') {
        return (
            <NusaLayout breadcrumb="Mencari lawan">
                <Head title="Mencari Lawan - NusaArcadia" />
                <div className="max-w-4xl mx-auto text-center space-y-6 py-4">
                    <div className="space-y-2">
                        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#142622]">
                            Mencari Lawan
                        </h1>
                        <p className="text-[11px] font-bold tracking-widest uppercase text-[#6B7F7A]">
                            MENYIAPKAN TANTANGAN BUDAYAMU
                        </p>
                        <span className="inline-flex items-center rounded-full bg-[#E6F4EF] px-4 py-1 text-xs font-bold text-[#136F5C]">
                            {room.opk_category} · Kode {room.room_code}
                        </span>
                    </div>

                    {/* Radar Matchmaking Box */}
                    <div className="relative rounded-3xl bg-white border border-[#E5ECE9] p-6 sm:p-10 shadow-2xs overflow-hidden">
                        {/* Concentric radar rings */}
                        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                            <div className="h-56 w-56 rounded-full border border-[#136F5C]/10 animate-ping" />
                        </div>

                        <div className="relative grid sm:grid-cols-11 gap-4 items-center">
                            <div className="sm:col-span-5 rounded-3xl bg-[#EBF6F2] p-5 flex items-center justify-between text-left">
                                <div className="space-y-2">
                                    <p className="text-xs text-[#5C706B]">Kamu</p>
                                    <h2 className="text-xl font-extrabold text-[#142622]">
                                        {me.name}
                                    </h2>
                                    <p className="text-xs font-bold text-[#136F5C]">
                                        {me.mascot_short} · Tahap{' '}
                                        {me.mascot_stage}
                                    </p>
                                    <span className="inline-flex rounded-full bg-white px-3 py-0.5 text-[11px] font-bold text-[#136F5C]">
                                        Siap
                                    </span>
                                </div>
                                <MascotIllustration
                                    slug={me.mascot_slug}
                                    stage={me.mascot_stage}
                                    className="h-24 w-24 shrink-0"
                                />
                            </div>

                            <div className="sm:col-span-1 flex justify-center">
                                <span className="h-12 w-12 rounded-full border border-[#DCE5E1] bg-white flex items-center justify-center text-xs font-extrabold text-[#136F5C] shadow-xs">
                                    VS
                                </span>
                            </div>

                            <div className="sm:col-span-5 rounded-3xl bg-[#F8FAF9] border border-[#E8EEEC] p-5 flex flex-col items-center justify-center min-h-[140px] space-y-2">
                                <div className="flex items-center gap-1.5">
                                    <span className="h-2.5 w-2.5 rounded-full bg-[#136F5C] animate-bounce" />
                                    <span className="h-2.5 w-2.5 rounded-full bg-[#136F5C] animate-bounce [animation-delay:150ms]" />
                                    <span className="h-2.5 w-2.5 rounded-full bg-[#136F5C] animate-bounce [animation-delay:300ms]" />
                                </div>
                                <p className="text-sm font-bold text-[#142622]">
                                    Mencari penantang seimbang...
                                </p>
                                <p className="text-xs text-[#6B7F7A]">
                                    Estimasi waktu: 00:08
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="rounded-2xl bg-[#FDF0DF] border border-[#F5DFC0] p-5 text-left max-w-xl mx-auto space-y-1">
                        <p className="text-sm font-extrabold text-[#142622]">
                            Tahukah Kamu?
                        </p>
                        <p className="text-xs text-[#705532] leading-relaxed">
                            UU No. 5 Tahun 2017 menetapkan 10 Objek Pemajuan
                            Kebudayaan Nusantara sebagai dasar materi duel ini.
                        </p>
                    </div>

                    <Link
                        href="/duel"
                        className="inline-flex items-center justify-center rounded-xl border border-[#DCE5E1] bg-white px-6 py-2.5 text-xs font-bold text-rose-600 hover:bg-rose-50 transition"
                    >
                        Batalkan Pencarian
                    </Link>
                </div>
            </NusaLayout>
        );
    }

    // PHASE 2: MATCHED / VS COUNTDOWN (Page 17)
    if (room.status === 'matched' && opponent) {
        return (
            <NusaLayout breadcrumb="Lawan ditemukan">
                <Head title="Lawan Ditemukan - NusaArcadia" />
                <div className="max-w-4xl mx-auto text-center space-y-6 py-4">
                    <div className="space-y-2">
                        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#142622]">
                            Lawan Ditemukan!
                        </h1>
                        <span className="inline-flex items-center rounded-full bg-[#E6F4EF] px-4 py-1 text-xs font-bold text-[#136F5C]">
                            OPK · {room.opk_category}
                        </span>
                    </div>

                    <div className="relative grid sm:grid-cols-2 gap-6 items-stretch">
                        {/* Player 1 */}
                        <div className="rounded-3xl bg-[#EBF6F2] border border-[#D4EBE2] p-6 text-left flex flex-col justify-between space-y-4">
                            <div className="space-y-2">
                                <h2 className="text-xl font-extrabold text-[#142622]">
                                    {me.name} (Kamu)
                                </h2>
                                <p className="text-xs text-[#5C706B]">
                                    {me.region}
                                </p>
                                <div className="flex items-center gap-2 pt-1">
                                    <span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-[#142622]">
                                        Lv {me.level}
                                    </span>
                                    <span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-[#136F5C]">
                                        {me.accuracy}% Akurasi
                                    </span>
                                </div>
                            </div>

                            <div className="flex justify-center py-2">
                                <MascotIllustration
                                    slug={me.mascot_slug}
                                    stage={me.mascot_stage}
                                    className="h-36 w-36"
                                />
                            </div>

                            <div>
                                <p className="text-lg font-extrabold text-[#142622]">
                                    {me.mascot_short}
                                </p>
                                <p className="text-xs text-[#5C706B]">
                                    Tahap {me.mascot_stage} ·{' '}
                                    {me.mascot_tagline}
                                </p>
                            </div>
                        </div>

                        {/* Floating Center VS Badge */}
                        <div className="hidden sm:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 h-12 w-12 rounded-full bg-[#FDF0DF] border-2 border-white items-center justify-center text-sm font-extrabold text-[#8B5A18] shadow-md">
                            VS
                        </div>

                        {/* Player 2 */}
                        <div className="rounded-3xl bg-[#FCE9E4] border border-[#F6D5CC] p-6 text-left flex flex-col justify-between space-y-4">
                            <div className="space-y-2">
                                <h2 className="text-xl font-extrabold text-[#142622]">
                                    {opponent.name}
                                </h2>
                                <p className="text-xs text-[#7B4B3E]">
                                    {opponent.region}
                                </p>
                                <div className="flex items-center gap-2 pt-1">
                                    <span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-[#142622]">
                                        Lv {opponent.level}
                                    </span>
                                    <span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-[#B94A2F]">
                                        {opponent.accuracy}% Akurasi
                                    </span>
                                </div>
                            </div>

                            <div className="flex justify-center py-2">
                                <MascotIllustration
                                    slug={opponent.mascot_slug}
                                    stage={opponent.mascot_stage}
                                    className="h-36 w-36"
                                />
                            </div>

                            <div>
                                <p className="text-lg font-extrabold text-[#142622]">
                                    {opponent.mascot_short}
                                </p>
                                <p className="text-xs text-[#7B4B3E]">
                                    Tahap {opponent.mascot_stage} ·{' '}
                                    {opponent.mascot_tagline}
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="rounded-2xl bg-white border border-[#E5ECE9] py-3 px-6 max-w-md mx-auto">
                        <p className="text-sm font-bold text-[#142622]">
                            5 Soal · 10 Detik/Soal
                        </p>
                        <p className="text-xs text-[#6B7F7A]">
                            Bonus Combo Beruntun
                        </p>
                    </div>

                    <div className="space-y-1">
                        <p className="text-xs font-medium text-[#5C706B]">
                            Pertandingan dimulai dalam
                        </p>
                        <p className="text-4xl font-extrabold text-[#136F5C]">
                            {Math.max(1, vsCountdown)}...
                        </p>
                    </div>
                </div>
            </NusaLayout>
        );
    }

    // PHASE 4: FINISHED
    if (room.status === 'finished') {
        const oppScore = opponent?.score ?? 0;
        const won = me.score > oppScore;
        const draw = me.score === oppScore;

        return (
            <NusaLayout breadcrumb="Hasil duel">
                <Head title="Hasil Duel 1v1 - NusaArcadia" />
                <div className="max-w-2xl mx-auto py-6 space-y-6 text-center">
                    <div className="rounded-3xl bg-[#EBF6F2] border border-[#D4EBE2] p-8 space-y-5">
                        <div className="mx-auto h-14 w-14 rounded-2xl bg-white flex items-center justify-center text-[#136F5C] shadow-xs">
                            <Trophy className="h-7 w-7" />
                        </div>

                        <div className="space-y-1">
                            <h1 className="text-3xl font-extrabold text-[#142622]">
                                {won
                                    ? 'Selamat, Kamu Menang!'
                                    : draw
                                      ? 'Pertandingan Seri!'
                                      : 'Pertandingan Sengit!'}
                            </h1>
                            <p className="text-sm text-[#4F635E]">
                                {won
                                    ? 'Kamu meraih +50 EXP & +25 Poin Peringkat!'
                                    : 'Kamu tetap mendapatkan EXP dari setiap jawaban benar.'}
                            </p>
                        </div>

                        <div className="grid grid-cols-2 gap-4 pt-2">
                            <div className="rounded-2xl bg-white p-4">
                                <p className="text-xs text-[#5C706B]">
                                    {me.name} (Kamu)
                                </p>
                                <p className="text-4xl font-extrabold text-[#136F5C] mt-1">
                                    {me.score}
                                </p>
                            </div>
                            <div className="rounded-2xl bg-white p-4">
                                <p className="text-xs text-[#5C706B]">
                                    {opponent?.name ?? 'Lawan'}
                                </p>
                                <p className="text-4xl font-extrabold text-[#B94A2F] mt-1">
                                    {oppScore}
                                </p>
                            </div>
                        </div>

                        <div className="flex flex-wrap justify-center gap-3 pt-2">
                            <Link
                                href="/duel"
                                className="rounded-xl bg-[#136F5C] px-6 py-3 text-sm font-semibold text-white hover:bg-[#0F5A4B] transition"
                            >
                                Main Duel Lagi
                            </Link>
                            <Link
                                href="/dashboard"
                                className="rounded-xl border border-[#DCE5E1] bg-white px-6 py-3 text-sm font-semibold text-[#142622] hover:bg-[#F8FAF9] transition"
                            >
                                Kembali ke Beranda
                            </Link>
                        </div>
                    </div>
                </div>
            </NusaLayout>
        );
    }

    // PHASE 3: ONGOING ARENA (Page 9)
    const currentQ = room.questions[questionIndex];
    const progressPct = Math.round(
        ((questionIndex + 1) / Math.max(1, room.questions.length)) * 100,
    );

    return (
        <NusaLayout breadcrumb="Duel 1v1">
            <Head title="Arena Duel 1v1 - NusaArcadia" />

            <div className="space-y-5">
                {/* Header + Timer */}
                <div className="flex items-center justify-between gap-4">
                    <div>
                        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#142622]">
                            Duel 1v1
                        </h1>
                        <p className="text-xs sm:text-sm text-[#5C706B]">
                            Jawab cepat sebelum waktumu habis.
                        </p>
                    </div>

                    <div className="inline-flex items-center gap-2 rounded-full bg-[#FCE9E4] border border-[#F6D5CC] px-4 py-1.5 text-sm font-extrabold text-[#B94A2F]">
                        <Clock className="h-4 w-4" />
                        <span>0:{String(questionTimer).padStart(2, '0')}</span>
                    </div>
                </div>

                {/* Live Scoreboard */}
                <div className="relative grid grid-cols-2 gap-4 items-center">
                    <div className="rounded-2xl bg-[#EBF6F2] border border-[#D4EBE2] p-4 flex items-center justify-between">
                        <div>
                            <p className="text-sm font-extrabold text-[#142622]">
                                Kamu
                            </p>
                            <p className="text-xs text-[#5C706B]">
                                {me.mascot_short}
                            </p>
                        </div>
                        <span className="text-3xl font-extrabold text-[#136F5C]">
                            {me.score}
                        </span>
                    </div>

                    <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 rounded-full bg-white border border-[#E5ECE9] px-3 py-1 text-xs font-extrabold text-[#142622] shadow-2xs">
                        VS
                    </span>

                    <div className="rounded-2xl bg-[#FCE9E4] border border-[#F6D5CC] p-4 flex items-center justify-between">
                        <div className="pl-2">
                            <p className="text-sm font-extrabold text-[#142622]">
                                {opponent?.name ?? 'Raka'}
                            </p>
                            <p className="text-xs text-[#7B4B3E]">
                                {opponent?.mascot_short ?? 'Anoa Zirah'}
                            </p>
                        </div>
                        <span className="text-3xl font-extrabold text-[#B94A2F]">
                            {opponent?.score ?? 0}
                        </span>
                    </div>
                </div>

                {/* Question Progress */}
                <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs font-semibold text-[#5C706B]">
                        <span>
                            Soal {questionIndex + 1} dari{' '}
                            {room.questions.length}
                        </span>
                        <span>10 detik / soal</span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-[#E5ECE9] overflow-hidden">
                        <div
                            className="h-full rounded-full bg-[#D9704A] transition-all duration-300"
                            style={{ width: `${progressPct}%` }}
                        />
                    </div>
                </div>

                {/* Arena 12-Col Grid */}
                {currentQ && (
                    <div className="grid lg:grid-cols-12 gap-6 items-start">
                        {/* Question + 2x2 Options */}
                        <div className="lg:col-span-8 rounded-3xl bg-white border border-[#E5ECE9] p-6 sm:p-8 shadow-2xs space-y-6">
                            <div className="space-y-2">
                                <h2 className="text-2xl font-extrabold text-[#142622] leading-snug">
                                    {currentQ.question_text}
                                </h2>
                                <p className="text-xs text-[#6B7F7A]">
                                    Pilih jawaban terbaikmu.
                                </p>
                            </div>

                            <div className="grid sm:grid-cols-2 gap-3.5">
                                {(['A', 'B', 'C', 'D'] as const).map((key) => {
                                    const isPicked = selectedOption === key;
                                    return (
                                        <button
                                            key={key}
                                            type="button"
                                            disabled={answering}
                                            onClick={() => void submitAnswer(key)}
                                            className={`rounded-2xl border p-5 text-left transition-all ${OPTION_STYLES[key]} ${
                                                isPicked
                                                    ? 'ring-2 ring-[#136F5C] scale-[0.99]'
                                                    : ''
                                            }`}
                                        >
                                            <span className="text-[11px] font-extrabold text-[#6B7F7A] block mb-1">
                                                {key}
                                            </span>
                                            <span className="text-sm sm:text-base font-bold text-[#142622]">
                                                {currentQ.options[key]}
                                            </span>
                                        </button>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Right Column: Combo & Quick Emotes */}
                        <div className="lg:col-span-4 space-y-5">
                            <div className="rounded-3xl bg-[#FDF0DF] border border-[#F5DFC0] p-6 space-y-2">
                                <span className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-0.5 text-[11px] font-extrabold text-[#8B5A18]">
                                    <Flame className="h-3.5 w-3.5" />
                                    COMBO x{Math.max(1, me.combo)}
                                </span>
                                <h3 className="text-base font-extrabold text-[#142622] pt-1">
                                    Combo {me.combo} benar
                                </h3>
                                <p className="text-xs text-[#705532]">
                                    Pertahankan untuk bonus +10 EXP
                                </p>
                            </div>

                            <div className="rounded-3xl bg-white border border-[#E5ECE9] p-6 shadow-2xs space-y-3">
                                <div>
                                    <h3 className="text-base font-bold text-[#142622]">
                                        Kirim semangat
                                    </h3>
                                    <p className="text-xs text-[#6B7F7A]">
                                        Gunakan emote
                                    </p>
                                </div>

                                <div className="grid grid-cols-2 gap-2.5">
                                    {EMOTES.map((em) => (
                                        <button
                                            key={em.label}
                                            type="button"
                                            onClick={() =>
                                                void sendEmote(em.label)
                                            }
                                            className={`rounded-xl px-3 py-2.5 text-xs font-bold flex items-center justify-center gap-1.5 hover:opacity-90 active:scale-95 transition ${em.cls}`}
                                        >
                                            <span>{em.icon}</span>
                                            <span>{em.label}</span>
                                        </button>
                                    ))}
                                </div>

                                {room.last_emote && (
                                    <div className="rounded-xl bg-[#F8FAF9] px-3 py-2 text-[11px] text-[#5C706B] flex items-center gap-1.5">
                                        <Sparkles className="h-3.5 w-3.5 text-[#136F5C]" />
                                        <span>
                                            <strong>
                                                {room.last_emote.sender_name}
                                            </strong>
                                            : {room.last_emote.emote}
                                        </span>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                )}

                <div className="space-y-0.5 text-xs">
                    <p className="font-semibold text-[#136F5C]">
                        Menang dapat +50 EXP. Kalah tetap dapat EXP dari
                        jawaban benar.
                    </p>
                    <p className="text-[#6B7F7A]">
                        Duel selesai otomatis jika waktu habis
                    </p>
                </div>
            </div>
        </NusaLayout>
    );
}
