import { Link, router, usePage } from '@inertiajs/react';
import {
    Bell,
    Compass,
    Home,
    LayoutGrid,
    LogOut,
    Menu,
    Play,
    Settings,
    Sparkles,
    X,
    Zap,
} from 'lucide-react';
import React, { useState } from 'react';
import { ArcaAvatar } from '@/components/nusa/MascotIllustration';
import type { Auth } from '@/types';

type NusaLayoutProps = {
    children: React.ReactNode;
    breadcrumb?: string;
};

type NavItem = {
    label: string;
    href: string;
    matchPrefix: string;
    icon: React.ComponentType<{ className?: string }>;
};

const NAV_ITEMS: NavItem[] = [
    { label: 'Beranda', href: '/dashboard', matchPrefix: '/dashboard', icon: Home },
    { label: 'Direktori', href: '/directory', matchPrefix: '/directory', icon: Compass },
    { label: 'Duel', href: '/duel', matchPrefix: '/duel', icon: Zap },
    { label: 'Koleksi', href: '/collection', matchPrefix: '/collection', icon: LayoutGrid },
    { label: 'Arca AI', href: '/arca-ai', matchPrefix: '/arca-ai', icon: Sparkles },
    { label: 'Party quiz', href: '/party-quiz', matchPrefix: '/party-quiz', icon: Play },
];

export default function NusaLayout({
    children,
    breadcrumb = 'Beranda',
}: NusaLayoutProps) {
    const page = usePage<{
        auth: Auth;
        flash?: { status?: string; success?: string; error?: string };
    }>();
    const user = page.props.auth.user;
    const currentUrl = page.url;

    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [notifOpen, setNotifOpen] = useState(false);
    const [userMenuOpen, setUserMenuOpen] = useState(false);

    const handleLogout = () => {
        router.post('/logout');
    };

    const isActive = (prefix: string) => currentUrl.startsWith(prefix);

    const initials = user?.name
        ? user.name
              .split(' ')
              .map((n) => n[0])
              .slice(0, 2)
              .join('')
              .toUpperCase()
        : 'NA';

    return (
        <div className="min-h-screen bg-[#F8FAF9] text-[#142622] flex">
            {/* Desktop Left Sidebar */}
            <aside className="hidden lg:flex lg:w-64 lg:flex-col lg:fixed lg:inset-y-0 bg-white border-r border-[#E6ECE9] z-30">
                <div className="px-6 pt-6 pb-5 border-b border-[#EEF2F0]">
                    <Link href="/dashboard" className="block group">
                        <span className="text-xl font-bold tracking-tight text-[#136F5C] group-hover:opacity-90 transition">
                            NusaArcadia
                        </span>
                        <p className="text-xs text-[#6B7F7A] mt-0.5">
                            Main. Kenal. Lestarikan.
                        </p>
                    </Link>
                </div>

                <div className="flex-1 px-4 py-5 overflow-y-auto">
                    <p className="px-3 mb-2.5 text-[11px] font-semibold tracking-wider uppercase text-[#8A9B96]">
                        Jelajah Nusantara
                    </p>
                    <nav className="space-y-1">
                        {NAV_ITEMS.map((item) => {
                            const Icon = item.icon;
                            const active = isActive(item.matchPrefix);
                            return (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm transition-all duration-150 ${
                                        active
                                            ? 'bg-[#E2F3EC] text-[#136F5C] font-semibold shadow-2xs'
                                            : 'text-[#4B5E59] hover:bg-[#F2F7F5] hover:text-[#142622]'
                                    }`}
                                >
                                    <Icon
                                        className={`h-4 w-4 ${
                                            active ? 'text-[#136F5C]' : 'text-[#6B7F7A]'
                                        }`}
                                    />
                                    <span>{item.label}</span>
                                </Link>
                            );
                        })}
                    </nav>
                </div>

                {/* Sidebar Bottom: Arca AI Widget + User Pill */}
                <div className="p-4 space-y-3 border-t border-[#EEF2F0]">
                    <Link
                        href="/arca-ai"
                        className="block rounded-2xl bg-[#F4F8F6] border border-[#E4ECE8] p-3.5 hover:border-[#136F5C]/40 hover:bg-[#EBF6F2] transition group"
                    >
                        <div className="flex items-center gap-2.5 mb-2">
                            <ArcaAvatar className="h-8 w-8 shrink-0" />
                            <div>
                                <p className="text-xs font-semibold text-[#142622]">
                                    Ada pertanyaan?
                                </p>
                                <p className="text-xs font-medium text-[#136F5C] group-hover:translate-x-0.5 transition-transform">
                                    Tanya Arca AI →
                                </p>
                            </div>
                        </div>
                    </Link>

                    {user && (
                        <div className="relative">
                            <button
                                type="button"
                                onClick={() => setUserMenuOpen((prev) => !prev)}
                                className="w-full flex items-center gap-3 p-2 rounded-xl hover:bg-[#F2F7F5] transition text-left"
                            >
                                {user.avatar ? (
                                    <img
                                        src={user.avatar}
                                        alt={user.name}
                                        className="h-9 w-9 rounded-full object-cover border border-[#D8E5E0]"
                                    />
                                ) : (
                                    <div className="h-9 w-9 rounded-full bg-[#136F5C] text-white flex items-center justify-center text-xs font-bold">
                                        {initials}
                                    </div>
                                )}
                                <div className="min-w-0 flex-1">
                                    <p className="text-sm font-semibold text-[#142622] truncate">
                                        {user.name}
                                    </p>
                                    <p className="text-xs text-[#6B7F7A]">
                                        Penjelajah · Lv {user.level}
                                    </p>
                                </div>
                            </button>

                            {userMenuOpen && (
                                <div className="absolute bottom-full left-0 right-0 mb-2 rounded-2xl bg-white border border-[#E5ECE9] shadow-lg p-1.5 z-50">
                                    <Link
                                        href="/settings/profile"
                                        className="flex items-center gap-2.5 px-3 py-2 text-sm text-[#142622] hover:bg-[#F2F7F5] rounded-xl"
                                    >
                                        <Settings className="h-4 w-4 text-[#5C706B]" />
                                        Pengaturan Akun
                                    </Link>
                                    <button
                                        type="button"
                                        onClick={handleLogout}
                                        className="w-full flex items-center gap-2.5 px-3 py-2 text-sm text-rose-600 hover:bg-rose-50 rounded-xl"
                                    >
                                        <LogOut className="h-4 w-4" />
                                        Keluar
                                    </button>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </aside>

            {/* Mobile Drawer */}
            {mobileMenuOpen && (
                <div className="fixed inset-0 z-50 lg:hidden flex">
                    <div
                        className="fixed inset-0 bg-black/30 backdrop-blur-xs"
                        onClick={() => setMobileMenuOpen(false)}
                    />
                    <div className="relative w-72 max-w-[80vw] bg-white h-full p-5 flex flex-col z-10 shadow-xl">
                        <div className="flex items-center justify-between mb-6">
                            <div>
                                <span className="text-lg font-bold text-[#136F5C]">
                                    NusaArcadia
                                </span>
                                <p className="text-xs text-[#6B7F7A]">
                                    Main. Kenal. Lestarikan.
                                </p>
                            </div>
                            <button
                                type="button"
                                onClick={() => setMobileMenuOpen(false)}
                                className="p-2 rounded-xl hover:bg-[#F2F7F5]"
                            >
                                <X className="h-5 w-5" />
                            </button>
                        </div>

                        <nav className="space-y-1 flex-1">
                            {NAV_ITEMS.map((item) => {
                                const Icon = item.icon;
                                const active = isActive(item.matchPrefix);
                                return (
                                    <Link
                                        key={item.href}
                                        href={item.href}
                                        onClick={() => setMobileMenuOpen(false)}
                                        className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm ${
                                            active
                                                ? 'bg-[#E2F3EC] text-[#136F5C] font-semibold'
                                                : 'text-[#4B5E59] hover:bg-[#F2F7F5]'
                                        }`}
                                    >
                                        <Icon className="h-4 w-4" />
                                        <span>{item.label}</span>
                                    </Link>
                                );
                            })}
                        </nav>

                        {user && (
                            <div className="pt-4 border-t border-[#E5ECE9] space-y-2">
                                <Link
                                    href="/settings/profile"
                                    className="flex items-center gap-2.5 px-3 py-2 text-sm text-[#142622] hover:bg-[#F2F7F5] rounded-xl"
                                >
                                    <Settings className="h-4 w-4" />
                                    Pengaturan
                                </Link>
                                <button
                                    type="button"
                                    onClick={handleLogout}
                                    className="w-full flex items-center gap-2.5 px-3 py-2 text-sm text-rose-600 hover:bg-rose-50 rounded-xl"
                                >
                                    <LogOut className="h-4 w-4" />
                                    Keluar
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            )}

            {/* Main Content Shell */}
            <div className="flex-1 lg:pl-64 flex flex-col min-w-0 pb-20 lg:pb-8">
                {/* Top Header */}
                <header className="sticky top-0 z-20 bg-[#F8FAF9]/90 backdrop-blur-md border-b border-[#E8EEEC] px-4 sm:px-8 h-16 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3 min-w-0">
                        <button
                            type="button"
                            onClick={() => setMobileMenuOpen(true)}
                            className="lg:hidden p-2 -ml-2 rounded-xl hover:bg-[#EBF2EF] text-[#142622]"
                            aria-label="Menu"
                        >
                            <Menu className="h-5 w-5" />
                        </button>
                        <div className="text-xs sm:text-sm text-[#6B7F7A] truncate">
                            <span>Ruang belajar</span>
                            <span className="mx-2 text-[#A3B3AE]">/</span>
                            <span className="font-medium text-[#142622]">
                                {breadcrumb}
                            </span>
                        </div>
                    </div>

                    {user && (
                        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
                            {/* Token Artha Pill */}
                            <div
                                title="Token Artha (Anti Pay-to-Win: didapat dari streak 7 hari)"
                                className="inline-flex items-center gap-1.5 rounded-full bg-[#FDF0DF] border border-[#F5DCB8] px-3 py-1.5 text-xs sm:text-sm font-bold text-[#8B5A18]"
                            >
                                <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#D9822B] ring-2 ring-[#F5C586]" />
                                <span>{user.token_artha}</span>
                            </div>

                            {/* Notifications Bell */}
                            <div className="relative">
                                <button
                                    type="button"
                                    onClick={() => setNotifOpen((prev) => !prev)}
                                    className="relative p-2 rounded-full hover:bg-white border border-transparent hover:border-[#E5ECE9] transition text-[#4B5E59]"
                                    aria-label="Notifikasi"
                                >
                                    <Bell className="h-5 w-5" />
                                    <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-[#136F5C]" />
                                </button>

                                {notifOpen && (
                                    <div className="absolute right-0 mt-2 w-72 sm:w-80 rounded-2xl bg-white border border-[#E5ECE9] shadow-xl p-4 z-40">
                                        <div className="flex items-center justify-between mb-3">
                                            <p className="text-sm font-bold text-[#142622]">
                                                Kabar Nusantara
                                            </p>
                                            <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-[#EBF6F2] text-[#136F5C]">
                                                Terbaru
                                            </span>
                                        </div>
                                        <div className="space-y-2.5 text-xs">
                                            <div className="p-2.5 rounded-xl bg-[#FDF0DF]/60">
                                                <p className="font-semibold text-[#142622]">
                                                    Jaga nyala kunang-kunangmu!
                                                </p>
                                                <p className="text-[#5C706B] mt-0.5">
                                                    Streak {user.streak_count} hari. Selesaikan 1 kuis hari ini untuk menuju hadiah Token Artha.
                                                </p>
                                            </div>
                                            <div className="p-2.5 rounded-xl bg-[#EBF6F2]/70">
                                                <p className="font-semibold text-[#142622]">
                                                    Prinsip Anti Pay-to-Win
                                                </p>
                                                <p className="text-[#5C706B] mt-0.5">
                                                    Semua poin peringkat dan evolusi Pusaka diraih murni dari belajarmu.
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* Avatar Badge */}
                            <Link
                                href="/settings/profile"
                                className="flex items-center gap-2 rounded-full p-0.5 hover:ring-2 hover:ring-[#136F5C]/30 transition"
                            >
                                {user.avatar ? (
                                    <img
                                        src={user.avatar}
                                        alt={user.name}
                                        className="h-8 w-8 rounded-full object-cover border border-[#D8E5E0]"
                                    />
                                ) : (
                                    <div className="h-8 w-8 rounded-full bg-[#136F5C] text-white flex items-center justify-center text-xs font-bold">
                                        {initials}
                                    </div>
                                )}
                            </Link>
                        </div>
                    )}
                </header>

                {/* Flash Banners */}
                {(page.props.flash?.success || page.props.flash?.error || page.props.flash?.status) && (
                    <div className="px-4 sm:px-8 pt-4 max-w-6xl w-full mx-auto">
                        {page.props.flash?.success && (
                            <div className="rounded-2xl bg-[#EBF6F2] border border-[#BEE3D4] px-4 py-3 text-sm font-medium text-[#136F5C]">
                                {page.props.flash.success}
                            </div>
                        )}
                        {page.props.flash?.error && (
                            <div className="rounded-2xl bg-rose-50 border border-rose-200 px-4 py-3 text-sm font-medium text-rose-700">
                                {page.props.flash.error}
                            </div>
                        )}
                        {page.props.flash?.status && (
                            <div className="rounded-2xl bg-[#FDF0DF] border border-[#F5DCB8] px-4 py-3 text-sm font-medium text-[#8B5A18]">
                                {page.props.flash.status}
                            </div>
                        )}
                    </div>
                )}

                {/* Main Page Content */}
                <main className="flex-1 px-4 sm:px-8 py-6 max-w-6xl w-full mx-auto">
                    {children}
                </main>
            </div>

            {/* Mobile Bottom Navigation */}
            <nav className="fixed bottom-0 inset-x-0 z-30 lg:hidden bg-white/95 backdrop-blur-md border-t border-[#E5ECE9] px-2 py-1.5 flex items-center justify-around">
                {NAV_ITEMS.slice(0, 5).map((item) => {
                    const Icon = item.icon;
                    const active = isActive(item.matchPrefix);
                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={`flex flex-col items-center gap-0.5 px-3 py-1 rounded-xl text-[11px] font-medium transition ${
                                active ? 'text-[#136F5C] font-semibold' : 'text-[#6B7F7A]'
                            }`}
                        >
                            <Icon className="h-5 w-5" />
                            <span>{item.label}</span>
                        </Link>
                    );
                })}
            </nav>
        </div>
    );
}
