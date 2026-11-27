import { Head, router, usePage } from '@inertiajs/react';
import { Plus, Share2, Zap } from 'lucide-react';
import React, { useState } from 'react';
import { toast } from 'sonner';
import { MascotIllustration } from '@/components/nusa/MascotIllustration';
import NusaLayout from '@/layouts/nusa-layout';
import type { Auth } from '@/types';

type FriendItem = {
    id: number;
    name: string;
    level: number;
    accuracy_rate: number;
    province: string;
    mascot_name: string;
    mascot_full: string;
    mascot_slug: string;
    status: string;
};

type Props = {
    friends: FriendItem[];
    existingChallengeCode?: string | null;
};

const DUEL_TOPICS = [
    'Acak (10 OPK)',
    'Tradisi Lisan',
    'Seni',
    'Teknologi Tradisional',
    'Adat Istiadat',
    'Bahasa',
];

export default function DuelLobby({ friends, existingChallengeCode }: Props) {
    const page = usePage<{ auth: Auth }>();
    const user = page.props.auth.user;
    const activePusaka = user.active_pusaka;

    const [selectedTopic, setSelectedTopic] = useState('Acak (10 OPK)');
    const [friendCode, setFriendCode] = useState('');
    const [challengeCode, setChallengeCode] = useState(
        existingChallengeCode || 'DUEL89',
    );
    const [loading, setLoading] = useState(false);

    const startDuel = (
        mode: 'random' | 'challenge' | 'friend',
        friendId?: number,
    ) => {
        setLoading(true);
        router.post(
            '/duel/matchmaking',
            {
                opk_category: selectedTopic,
                mode,
                friend_id: friendId,
            },
            { onFinish: () => setLoading(false) },
        );
    };

    const handleJoinCode = (e: React.FormEvent) => {
        e.preventDefault();
        if (!friendCode.trim()) return;
        router.post('/duel/join', { room_code: friendCode.trim() });
    };

    const handleCopyChallenge = () => {
        void navigator.clipboard?.writeText(challengeCode);
        toast.success(`Kode tantangan ${challengeCode} disalin!`);
    };

    const initials = user.name
        .split(' ')
        .map((n) => n[0])
        .slice(0, 2)
        .join('')
        .toUpperCase();

    return (
        <NusaLayout breadcrumb="Lobi duel">
            <Head title="Duel 1v1 - NusaArcadia" />

            <div className="space-y-6">
                {/* Header */}
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#142622]">
                            Duel 1v1
                        </h1>
                        <p className="text-sm text-[#5C706B] mt-1">
                            Uji pengetahuan 10 OPK secara real-time. Pilih
                            lawan, lalu mulai tantangan.
                        </p>
                    </div>

                    <span className="inline-flex items-center rounded-full bg-[#FDF0DF] border border-[#F5DCB8] px-4 py-1.5 text-xs font-extrabold text-[#8B5A18]">
                        {user.rank_points.toLocaleString('id-ID')} Poin
                    </span>
                </div>

                {/* Main 12-Col Grid */}
                <div className="grid lg:grid-cols-12 gap-6 items-start">
                    {/* Left 8 Cols */}
                    <div className="lg:col-span-8 space-y-6">
                        {/* Player Banner Card */}
                        <div className="rounded-3xl bg-[#EBF6F2] border border-[#D4EBE2] p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                            <div className="space-y-3">
                                <div className="flex items-center gap-3">
                                    <div className="h-12 w-12 rounded-full bg-[#136F5C] text-white flex items-center justify-center text-sm font-bold">
                                        {initials}
                                    </div>
                                    <div>
                                        <h2 className="text-xl font-extrabold text-[#142622]">
                                            Kamu
                                        </h2>
                                        <span className="inline-flex items-center rounded-full bg-white px-2.5 py-0.5 text-xs font-bold text-[#142622]">
                                            Lv {user.level}
                                        </span>
                                    </div>
                                </div>

                                <p className="text-sm font-bold text-[#136F5C]">
                                    {activePusaka?.short_name ?? 'Sembara'} ·
                                    Tahap {activePusaka?.current_stage ?? 2}
                                </p>
                                <p className="text-xs font-semibold text-[#136F5C]">
                                    Menang +50 EXP &amp; +25 Poin Peringkat
                                </p>
                            </div>

                            <MascotIllustration
                                slug={activePusaka?.slug ?? 'sembara-rimba'}
                                stage={activePusaka?.current_stage ?? 2}
                                className="h-32 w-32 self-center sm:self-auto"
                            />
                        </div>

                        {/* Topic Selector + Random Matchmaking */}
                        <div className="rounded-3xl bg-white border border-[#E5ECE9] p-6 sm:p-7 shadow-2xs space-y-5">
                            <h2 className="text-lg font-extrabold text-[#142622]">
                                Pilih topik kuis
                            </h2>

                            <div className="flex flex-wrap gap-2.5">
                                {DUEL_TOPICS.map((topic) => (
                                    <button
                                        key={topic}
                                        type="button"
                                        onClick={() => setSelectedTopic(topic)}
                                        className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                                            selectedTopic === topic
                                                ? 'bg-[#E2F3EC] text-[#136F5C] ring-1 ring-[#136F5C]/30'
                                                : 'bg-white border border-[#DCE5E1] text-[#4B5E59] hover:border-[#136F5C]'
                                        }`}
                                    >
                                        {topic}
                                    </button>
                                ))}
                            </div>

                            <div className="space-y-2 pt-1">
                                <button
                                    type="button"
                                    disabled={loading}
                                    onClick={() => startDuel('random')}
                                    className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#136F5C] px-6 py-4 text-sm font-bold text-white hover:bg-[#0F5A4B] disabled:opacity-50 transition shadow-xs"
                                >
                                    <Zap className="h-4 w-4" />
                                    Cari Lawan Acak
                                </button>
                                <p className="text-xs text-[#6B7F7A]">
                                    Matchmaking otomatis sesuai peringkat
                                </p>
                            </div>
                        </div>

                        {/* Challenge a Friend */}
                        <div className="rounded-3xl bg-white border border-[#E5ECE9] p-6 sm:p-7 shadow-2xs space-y-4">
                            <div>
                                <h2 className="text-lg font-extrabold text-[#142622]">
                                    Tantang Teman
                                </h2>
                                <p className="text-xs text-[#5C706B] mt-0.5">
                                    Main bareng dengan kode atau undang langsung.
                                </p>
                            </div>

                            <div className="grid sm:grid-cols-2 gap-3">
                                <button
                                    type="button"
                                    disabled={loading}
                                    onClick={() => startDuel('challenge')}
                                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#DCE5E1] bg-white px-4 py-3 text-sm font-bold text-[#142622] hover:border-[#136F5C] transition"
                                >
                                    <Plus className="h-4 w-4 text-[#136F5C]" />
                                    Buat Kode Tantangan
                                </button>

                                <div className="flex items-center justify-between rounded-xl bg-[#EBF6F2] px-4 py-3">
                                    <span className="text-sm font-extrabold tracking-wider text-[#136F5C]">
                                        {challengeCode}
                                    </span>
                                    <div className="flex items-center gap-2 text-xs font-bold text-[#136F5C]">
                                        <button
                                            type="button"
                                            onClick={handleCopyChallenge}
                                            className="hover:underline"
                                        >
                                            Salin
                                        </button>
                                        <span>·</span>
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setChallengeCode(challengeCode);
                                                handleCopyChallenge();
                                            }}
                                            className="inline-flex items-center gap-1 hover:underline"
                                        >
                                            Bagikan
                                            <Share2 className="h-3 w-3" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right 4 Cols */}
                    <div className="lg:col-span-4 space-y-5">
                        {/* Anti Pay-to-Win */}
                        <div className="rounded-3xl bg-[#FDF0DF] border border-[#F5DFC0] p-6 space-y-2">
                            <h3 className="text-base font-extrabold text-[#142622]">
                                Anti Pay-to-Win
                            </h3>
                            <p className="text-xs text-[#705532] leading-relaxed">
                                Pengetahuan adalah kekuatanmu. Bertanding sesuai
                                peringkat.
                            </p>
                        </div>

                        {/* Online Friends */}
                        <div className="rounded-3xl bg-white border border-[#E5ECE9] p-6 shadow-2xs space-y-4">
                            <div>
                                <h3 className="text-base font-extrabold text-[#142622]">
                                    Teman online
                                </h3>
                                <p className="text-xs text-[#6B7F7A]">
                                    2 siap ditantang
                                </p>
                            </div>

                            <div className="space-y-3">
                                {friends.map((friend) => (
                                    <div
                                        key={friend.id}
                                        className="flex items-center justify-between gap-3 rounded-2xl bg-[#F8FAF9] border border-[#EEF2F0] p-3"
                                    >
                                        <div className="flex items-center gap-2.5 min-w-0">
                                            <div className="h-9 w-9 rounded-full bg-[#136F5C]/15 text-[#136F5C] flex items-center justify-center text-xs font-extrabold shrink-0">
                                                {friend.name[0]}
                                            </div>
                                            <div className="min-w-0">
                                                <p className="text-sm font-bold text-[#142622] truncate">
                                                    {friend.name}
                                                </p>
                                                <p className="text-[11px] text-[#6B7F7A] truncate">
                                                    {friend.mascot_name}
                                                </p>
                                            </div>
                                        </div>

                                        {friend.status === 'Siap' ? (
                                            <button
                                                type="button"
                                                disabled={loading}
                                                onClick={() =>
                                                    startDuel(
                                                        'friend',
                                                        friend.id,
                                                    )
                                                }
                                                className="text-xs font-bold text-[#136F5C] hover:underline shrink-0"
                                            >
                                                Tantang
                                            </button>
                                        ) : (
                                            <span className="text-[11px] font-medium text-[#8A9B96] shrink-0">
                                                {friend.status}
                                            </span>
                                        )}
                                    </div>
                                ))}
                            </div>

                            {/* Join by code */}
                            <form
                                onSubmit={handleJoinCode}
                                className="pt-2 space-y-2.5"
                            >
                                <input
                                    type="text"
                                    value={friendCode}
                                    onChange={(e) =>
                                        setFriendCode(
                                            e.target.value.toUpperCase(),
                                        )
                                    }
                                    placeholder="Masukkan kode teman..."
                                    className="w-full rounded-xl border border-[#DCE5E1] px-4 py-2.5 text-sm uppercase focus:border-[#136F5C] focus:outline-hidden"
                                />
                                <button
                                    type="submit"
                                    disabled={!friendCode.trim()}
                                    className="w-full rounded-xl bg-[#136F5C] px-4 py-3 text-sm font-semibold text-white hover:bg-[#0F5A4B] disabled:opacity-50 transition"
                                >
                                    Gabung
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </NusaLayout>
    );
}
