import { Head, router } from '@inertiajs/react';
import {
    CheckCircle2,
    Copy,
    ExternalLink,
    Play,
    Plus,
    Trophy,
    X,
} from 'lucide-react';
import React, { useState } from 'react';
import { toast } from 'sonner';
import { MascotIllustration } from '@/components/nusa/MascotIllustration';
import NusaLayout from '@/layouts/nusa-layout';
import { postJson } from '@/lib/csrf';

type Participant = {
    id: number;
    display_name: string;
    avatar_color: string;
    is_host: boolean;
    status: string;
    score: number;
};

type PartyQuestion = {
    id: number;
    opk_category: string;
    question_text: string;
    options: Record<'A' | 'B' | 'C' | 'D', string>;
    correct_option: 'A' | 'B' | 'C' | 'D';
};

type PartyRoomData = {
    id: number;
    room_code: string;
    host_id: number;
    host_name: string;
    is_host: boolean;
    opk_category: string;
    question_count: number;
    seconds_per_question: number;
    mode: string;
    status: 'waiting' | 'ongoing' | 'finished';
    participants: Participant[];
    questions: PartyQuestion[];
};

const PLAYER_CARD_BG = [
    'bg-[#EBF3FA]',
    'bg-[#EBF6F2]',
    'bg-[#F2EBFA]',
    'bg-[#F4F8F6]',
];

export default function PartyQuizIndex({
    room: initialRoom,
}: {
    room: PartyRoomData;
}) {
    const [room, setRoom] = useState<PartyRoomData>(initialRoom);
    const [showSettingsModal, setShowSettingsModal] = useState(false);
    const [joinCode, setJoinCode] = useState('');
    const [qCount, setQCount] = useState(room.question_count);
    const [seconds, setSeconds] = useState(room.seconds_per_question);
    const [mode, setMode] = useState(room.mode);

    // Live classroom play state
    const [currentIdx, setCurrentIdx] = useState(0);
    const [myScore, setMyScore] = useState(0);
    const [pickedOption, setPickedOption] = useState<string | null>(null);
    const [earnedExp, setEarnedExp] = useState<number | null>(null);

    const handleCopyCode = () => {
        void navigator.clipboard?.writeText(room.room_code);
        toast.success(`Kode ruang ${room.room_code} disalin!`);
    };

    const handleSaveSettings = (e: React.FormEvent) => {
        e.preventDefault();
        router.post(
            `/party-quiz/${room.room_code}/settings`,
            {
                question_count: qCount,
                seconds_per_question: seconds,
                mode,
                opk_category: room.opk_category,
            },
            {
                onSuccess: () => {
                    setShowSettingsModal(false);
                    setRoom((prev) => ({
                        ...prev,
                        question_count: qCount,
                        seconds_per_question: seconds,
                        mode,
                    }));
                },
            },
        );
    };

    const handleStartParty = async () => {
        const { ok, data } = await postJson<PartyRoomData>(
            `/party-quiz/${room.room_code}/start`,
        );
        if (ok) {
            setRoom(data);
            setCurrentIdx(0);
            setMyScore(0);
            setPickedOption(null);
            setEarnedExp(null);
        }
    };

    const handleAnswerParty = async (opt: 'A' | 'B' | 'C' | 'D') => {
        if (pickedOption) return;
        const q = room.questions[currentIdx];
        if (!q) return;

        setPickedOption(opt);
        const isCorrect = opt === q.correct_option;
        const updatedScore = isCorrect ? myScore + 1 : myScore;
        setMyScore(updatedScore);

        setTimeout(async () => {
            if (currentIdx + 1 < room.questions.length) {
                setCurrentIdx((i) => i + 1);
                setPickedOption(null);
            } else {
                const { ok, data } = await postJson<{
                    exp_earned: number;
                    room: PartyRoomData;
                }>(`/party-quiz/${room.room_code}/finish`, {
                    score: updatedScore,
                });
                if (ok) {
                    setEarnedExp(data.exp_earned);
                    setRoom(data.room);
                }
            }
        }, 700);
    };

    const seatsLeft = Math.max(0, 20 - room.participants.length);

    return (
        <NusaLayout breadcrumb="Party quiz">
            <Head title="Party Quiz - NusaArcadia" />

            <div className="space-y-6">
                {/* Header */}
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#142622]">
                            Party Quiz
                        </h1>
                        <p className="text-sm text-[#5C706B] mt-1">
                            Ayo main bersama teman sekelas! Kuis grup · host:{' '}
                            {room.host_name}
                        </p>
                    </div>

                    <div className="flex items-center gap-2">
                        <form
                            onSubmit={(e) => {
                                e.preventDefault();
                                if (joinCode.trim()) {
                                    router.post('/party-quiz/join', {
                                        room_code: joinCode.trim(),
                                    });
                                }
                            }}
                            className="flex items-center gap-2"
                        >
                            <input
                                type="text"
                                value={joinCode}
                                onChange={(e) =>
                                    setJoinCode(e.target.value.toUpperCase())
                                }
                                placeholder="Kode ruang..."
                                className="w-28 rounded-xl border border-[#DCE5E1] bg-white px-3 py-2 text-xs uppercase"
                            />
                            <button
                                type="submit"
                                className="rounded-xl border border-[#DCE5E1] bg-white px-3 py-2 text-xs font-bold text-[#142622] hover:border-[#136F5C]"
                            >
                                Gabung
                            </button>
                        </form>
                        <button
                            type="button"
                            onClick={() => router.post('/party-quiz/create')}
                            className="rounded-xl bg-[#EBF6F2] px-3.5 py-2 text-xs font-bold text-[#136F5C] hover:bg-[#D4EBE2]"
                        >
                            + Buat Ruang
                        </button>
                    </div>
                </div>

                {/* Ongoing Live Party Quiz */}
                {room.status === 'ongoing' && room.questions[currentIdx] && (
                    <div className="rounded-3xl bg-white border border-[#E5ECE9] p-6 sm:p-8 shadow-2xs space-y-6 max-w-3xl">
                        <div className="flex items-center justify-between">
                            <span className="rounded-full bg-[#E6F4EF] px-3.5 py-1 text-xs font-bold text-[#136F5C]">
                                Soal {currentIdx + 1} dari{' '}
                                {room.questions.length} ·{' '}
                                {room.questions[currentIdx].opk_category}
                            </span>
                            <span className="text-xs font-bold text-[#142622]">
                                Skormu: {myScore * 100}
                            </span>
                        </div>

                        <h2 className="text-xl sm:text-2xl font-extrabold text-[#142622]">
                            {room.questions[currentIdx].question_text}
                        </h2>

                        <div className="grid sm:grid-cols-2 gap-3">
                            {(['A', 'B', 'C', 'D'] as const).map((key) => {
                                const q = room.questions[currentIdx];
                                const isPicked = pickedOption === key;
                                const isCorrect = q.correct_option === key;
                                return (
                                    <button
                                        key={key}
                                        type="button"
                                        disabled={Boolean(pickedOption)}
                                        onClick={() =>
                                            void handleAnswerParty(key)
                                        }
                                        className={`rounded-2xl border p-4 text-left transition ${
                                            pickedOption && isCorrect
                                                ? 'border-[#136F5C] bg-[#EBF6F2]'
                                                : isPicked && !isCorrect
                                                  ? 'border-rose-400 bg-rose-50'
                                                  : 'border-[#E5ECE9] bg-[#F8FAF9] hover:border-[#136F5C]'
                                        }`}
                                    >
                                        <span className="text-xs font-bold text-[#136F5C] block mb-1">
                                            {key}
                                        </span>
                                        <span className="text-sm font-semibold text-[#142622]">
                                            {q.options[key]}
                                        </span>
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                )}

                {/* Finished Party Leaderboard */}
                {room.status === 'finished' && (
                    <div className="rounded-3xl bg-white border border-[#E5ECE9] p-6 sm:p-8 shadow-2xs space-y-5 max-w-3xl">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className="h-12 w-12 rounded-2xl bg-[#EBF6F2] text-[#136F5C] flex items-center justify-center">
                                    <Trophy className="h-6 w-6" />
                                </div>
                                <div>
                                    <h2 className="text-xl font-extrabold text-[#142622]">
                                        Party Quiz Selesai!
                                    </h2>
                                    <p className="text-xs text-[#5C706B]">
                                        Kamu menjawab {myScore} benar
                                        {earnedExp ? ` · +${earnedExp} EXP` : ''}
                                    </p>
                                </div>
                            </div>
                            <button
                                type="button"
                                onClick={() =>
                                    router.post(
                                        `/party-quiz/${room.room_code}/reset`,
                                        {},
                                        {
                                            onSuccess: () =>
                                                setRoom((prev) => ({
                                                    ...prev,
                                                    status: 'waiting',
                                                })),
                                        },
                                    )
                                }
                                className="rounded-xl bg-[#136F5C] px-4 py-2.5 text-xs font-semibold text-white"
                            >
                                Kembali ke Lobi
                            </button>
                        </div>

                        <div className="divide-y divide-[#EEF2F0]">
                            {[...room.participants]
                                .sort((a, b) => b.score - a.score)
                                .map((p, idx) => (
                                    <div
                                        key={p.id}
                                        className="flex items-center justify-between py-3"
                                    >
                                        <div className="flex items-center gap-3">
                                            <span className="text-xs font-extrabold text-[#136F5C] w-5">
                                                #{idx + 1}
                                            </span>
                                            <span className="text-sm font-bold text-[#142622]">
                                                {p.display_name}
                                            </span>
                                        </div>
                                        <span className="text-sm font-extrabold text-[#142622]">
                                            {p.score} poin
                                        </span>
                                    </div>
                                ))}
                        </div>
                    </div>
                )}

                {/* Waiting Lobby (Matches Page 11) */}
                {room.status === 'waiting' && (
                    <div className="grid lg:grid-cols-12 gap-6 items-start">
                        {/* Left 8 Cols */}
                        <div className="lg:col-span-8 space-y-5">
                            {/* Room Code Banner */}
                            <div className="rounded-3xl bg-[#EBF6F2] border border-[#D4EBE2] p-6 sm:p-7 flex flex-wrap items-center justify-between gap-4">
                                <div className="space-y-1">
                                    <p className="text-[11px] font-bold tracking-wider uppercase text-[#136F5C]">
                                        KODE RUANG
                                    </p>
                                    <p className="text-4xl font-extrabold tracking-tight text-[#136F5C]">
                                        {room.room_code}
                                    </p>
                                    <p className="text-xs text-[#4F635E]">
                                        {room.participants.length} pemain ·
                                        maksimal 20
                                    </p>
                                </div>

                                <div className="flex flex-col items-end gap-3">
                                    <button
                                        type="button"
                                        onClick={handleCopyCode}
                                        className="rounded-xl bg-white border border-[#DCE5E1] px-5 py-2.5 text-xs font-bold text-[#142622] hover:border-[#136F5C] transition shadow-2xs"
                                    >
                                        Salin kode
                                    </button>
                                    <button
                                        type="button"
                                        onClick={handleCopyCode}
                                        className="text-[#136F5C] hover:opacity-75"
                                        aria-label="Salin"
                                    >
                                        <Copy className="h-4 w-4" />
                                    </button>
                                </div>
                            </div>

                            {/* Players Card */}
                            <div className="rounded-3xl bg-white border border-[#E5ECE9] p-6 shadow-2xs space-y-4">
                                <div className="flex items-center justify-between">
                                    <h2 className="text-lg font-extrabold text-[#142622]">
                                        Pemain
                                    </h2>
                                    <span className="text-xs text-[#6B7F7A]">
                                        {seatsLeft} tempat tersedia
                                    </span>
                                </div>

                                <div className="grid sm:grid-cols-2 gap-3.5">
                                    {room.participants.map((p, idx) => (
                                        <div
                                            key={p.id}
                                            className={`rounded-2xl p-4 flex items-center gap-3 ${
                                                PLAYER_CARD_BG[
                                                    idx % PLAYER_CARD_BG.length
                                                ]
                                            }`}
                                        >
                                            <div
                                                className="h-10 w-10 rounded-full text-white flex items-center justify-center text-xs font-bold shrink-0"
                                                style={{
                                                    backgroundColor:
                                                        p.avatar_color ||
                                                        '#136F5C',
                                                }}
                                            >
                                                {p.display_name[0]}
                                            </div>
                                            <div>
                                                <p className="text-sm font-bold text-[#142622]">
                                                    {p.display_name}
                                                </p>
                                                <p className="text-xs text-[#5C706B] inline-flex items-center gap-1">
                                                    {p.status === 'ready' && (
                                                        <CheckCircle2 className="h-3 w-3 text-[#136F5C]" />
                                                    )}
                                                    {p.is_host
                                                        ? 'Host'
                                                        : p.status === 'ready'
                                                          ? 'Siap'
                                                          : 'Menunggu'}
                                                </p>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                {/* Settings Summary Bar */}
                                <div className="rounded-2xl bg-[#F8FAF9] border border-[#EEF2F0] px-4 py-3 flex items-center justify-between text-xs">
                                    <span className="text-[#5C706B] font-medium">
                                        {room.question_count} soal ·{' '}
                                        {room.seconds_per_question} detik ·{' '}
                                        {room.mode}
                                    </span>
                                    {room.is_host && (
                                        <button
                                            type="button"
                                            onClick={() =>
                                                setShowSettingsModal(true)
                                            }
                                            className="font-bold text-[#136F5C] hover:underline"
                                        >
                                            Ubah
                                        </button>
                                    )}
                                </div>
                            </div>

                            <div className="space-y-2">
                                <button
                                    type="button"
                                    onClick={() => void handleStartParty()}
                                    className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#136F5C] px-6 py-4 text-sm font-bold text-white hover:bg-[#0F5A4B] transition shadow-xs"
                                >
                                    <Play className="h-4 w-4 fill-current" />
                                    Mulai kuis
                                </button>
                                <p className="text-xs text-[#6B7F7A]">
                                    {room.is_host
                                        ? 'Kamu host ruang ini — klik Mulai kuis saat kelas siap'
                                        : 'Hanya host yang bisa memulai'}
                                </p>
                            </div>
                        </div>

                        {/* Right 4 Cols */}
                        <div className="lg:col-span-4 rounded-3xl bg-[#FDF0DF] border border-[#F5DFC0] p-6 space-y-5">
                            <div className="flex justify-center">
                                <MascotIllustration
                                    slug="ora-sebae"
                                    stage={2}
                                    className="h-40 w-40"
                                />
                            </div>

                            <div className="space-y-2">
                                <h3 className="text-xl font-extrabold text-[#142622] leading-snug">
                                    Belajar lebih seru kalau bersama.
                                </h3>
                                <p className="text-xs text-[#705532] leading-relaxed">
                                    Bagikan kode ke temanmu. Mereka bisa
                                    bergabung dari HP tanpa memasang aplikasi.
                                </p>
                            </div>

                            <button
                                type="button"
                                onClick={handleCopyCode}
                                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-white border border-[#E5D2B5] px-4 py-3 text-xs font-bold text-[#136F5C] hover:bg-[#FFF9F0] transition"
                            >
                                Bagikan kode
                                <ExternalLink className="h-3.5 w-3.5" />
                            </button>
                        </div>
                    </div>
                )}
            </div>

            {/* Settings Modal */}
            {showSettingsModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4">
                    <form
                        onSubmit={handleSaveSettings}
                        className="w-full max-w-md rounded-3xl bg-white border border-[#E5ECE9] p-6 shadow-2xl space-y-4"
                    >
                        <div className="flex items-center justify-between">
                            <h3 className="text-base font-extrabold text-[#142622]">
                                Pengaturan Party Quiz
                            </h3>
                            <button
                                type="button"
                                onClick={() => setShowSettingsModal(false)}
                                className="p-1.5 rounded-xl hover:bg-[#F2F7F5]"
                            >
                                <X className="h-4 w-4" />
                            </button>
                        </div>

                        <div className="space-y-3 text-sm">
                            <div>
                                <label className="text-xs font-bold block mb-1">
                                    Jumlah Soal
                                </label>
                                <select
                                    value={qCount}
                                    onChange={(e) =>
                                        setQCount(Number(e.target.value))
                                    }
                                    className="w-full rounded-xl border border-[#DCE5E1] px-3 py-2"
                                >
                                    <option value={5}>5 soal</option>
                                    <option value={8}>8 soal</option>
                                    <option value={10}>10 soal</option>
                                </select>
                            </div>
                            <div>
                                <label className="text-xs font-bold block mb-1">
                                    Waktu per Soal
                                </label>
                                <select
                                    value={seconds}
                                    onChange={(e) =>
                                        setSeconds(Number(e.target.value))
                                    }
                                    className="w-full rounded-xl border border-[#DCE5E1] px-3 py-2"
                                >
                                    <option value={15}>15 detik</option>
                                    <option value={20}>20 detik</option>
                                    <option value={30}>30 detik</option>
                                </select>
                            </div>
                            <div>
                                <label className="text-xs font-bold block mb-1">
                                    Mode
                                </label>
                                <select
                                    value={mode}
                                    onChange={(e) => setMode(e.target.value)}
                                    className="w-full rounded-xl border border-[#DCE5E1] px-3 py-2"
                                >
                                    <option value="Mode kelas">Mode kelas</option>
                                    <option value="Mode santai">Mode santai</option>
                                    <option value="Mode cepat">Mode cepat</option>
                                </select>
                            </div>
                        </div>

                        <button
                            type="submit"
                            className="w-full rounded-xl bg-[#136F5C] px-4 py-3 text-sm font-semibold text-white hover:bg-[#0F5A4B]"
                        >
                            Simpan Pengaturan
                        </button>
                    </form>
                </div>
            )}
        </NusaLayout>
    );
}
