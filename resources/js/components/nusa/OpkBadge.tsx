import React from 'react';

const OPK_STYLES: Record<string, string> = {
    'Tradisi Lisan': 'bg-[#E6F4EF] text-[#136F5C]',
    Manuskrip: 'bg-[#EBF3FA] text-[#1D5B9B]',
    'Adat Istiadat': 'bg-[#FDF0DF] text-[#9A5B13]',
    Ritus: 'bg-[#F2EBFA] text-[#6D28D9]',
    'Pengetahuan Tradisional': 'bg-[#FDF0DF] text-[#9A5B13]',
    'Teknologi Tradisional': 'bg-[#EBF3FA] text-[#1D5B9B]',
    Seni: 'bg-[#FCE9E4] text-[#B94A2F]',
    Bahasa: 'bg-[#E6F4EF] text-[#136F5C]',
    'Permainan Rakyat': 'bg-[#F2EBFA] text-[#6D28D9]',
    'Olahraga Tradisional': 'bg-[#FCE9E4] text-[#B94A2F]',
    Kriya: 'bg-[#E6F4EF] text-[#136F5C]',
};

export function OpkBadge({
    label,
    className = '',
}: {
    label: string;
    className?: string;
}) {
    const colorClass = OPK_STYLES[label] ?? 'bg-[#E6F4EF] text-[#136F5C]';

    return (
        <span
            className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold tracking-tight ${colorClass} ${className}`}
        >
            {label}
        </span>
    );
}
