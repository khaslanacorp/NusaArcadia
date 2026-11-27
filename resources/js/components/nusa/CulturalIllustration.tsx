import React from 'react';

type CulturalProps = {
    variant?: string;
    className?: string;
};

export function CulturalIllustration({
    variant = 'tenun-gedogan',
    className = 'h-44 w-full',
}: CulturalProps) {
    if (variant === 'ukiran-toraja') {
        return (
            <svg viewBox="0 0 320 180" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
                <rect width="320" height="180" rx="16" fill="#F2EBFA" />
                {/* Carved wooden panel */}
                <rect x="92" y="22" width="136" height="96" rx="8" fill="#5D3A29" stroke="#3E2519" strokeWidth="3" />
                <rect x="104" y="34" width="112" height="72" rx="4" fill="#7C4D36" stroke="#F59E0B" strokeWidth="2" />
                {/* Toraja geometric Pa'ssura motifs */}
                <circle cx="160" cy="70" r="24" fill="#D97706" fillOpacity="0.25" stroke="#FDE68A" strokeWidth="2" />
                <path d="M160 40L170 60L190 70L170 80L160 100L150 80L130 70L150 60Z" fill="#DC2626" stroke="#FEF3C7" strokeWidth="2" />
                <circle cx="160" cy="70" r="6" fill="#FEF3C7" />
                {/* Wooden bowl in front */}
                <path d="M108 118H212C206 146 184 156 160 156C136 156 114 146 108 118Z" fill="#9A6B47" stroke="#5D3A29" strokeWidth="2.5" />
                <ellipse cx="160" cy="118" rx="52" ry="9" fill="#B8845B" stroke="#5D3A29" strokeWidth="2" />
            </svg>
        );
    }

    if (variant === 'sastra-lontara') {
        return (
            <svg viewBox="0 0 320 180" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
                <rect width="320" height="180" rx="16" fill="#EBF3FA" />
                {/* Lontar manuscript strips */}
                <rect x="56" y="54" width="208" height="32" rx="6" fill="#F3E2B3" stroke="#C29B57" strokeWidth="2" />
                <rect x="64" y="92" width="192" height="32" rx="6" fill="#EAD396" stroke="#C29B57" strokeWidth="2" />
                <circle cx="160" cy="70" r="4" fill="#9A6B32" />
                <circle cx="160" cy="108" r="4" fill="#9A6B32" />
                <path d="M80 70H142M178 70H240M86 108H142M178 108H234" stroke="#785021" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="8 6" />
                {/* Quill / Knife */}
                <path d="M238 34L258 46L220 132L210 128Z" fill="#0F766E" />
            </svg>
        );
    }

    if (variant === 'kuliner-jamu') {
        return (
            <svg viewBox="0 0 320 180" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
                <rect width="320" height="180" rx="16" fill="#EBF6F2" />
                {/* Mortar & Pestle + Clay Bottle */}
                <path d="M168 58C168 48 182 42 192 42C202 42 216 48 216 58L224 128C224 140 160 140 160 128Z" fill="#B45309" />
                <ellipse cx="192" cy="42" rx="14" ry="5" fill="#78350F" />
                <path d="M88 104H148C144 134 132 142 118 142C104 142 92 134 88 104Z" fill="#57534E" />
                <ellipse cx="118" cy="104" rx="30" ry="7" fill="#78716C" />
                {/* Herbal leaves */}
                <ellipse cx="246" cy="126" rx="18" ry="8" transform="rotate(-20 246 126)" fill="#15803D" />
                <ellipse cx="256" cy="134" rx="16" ry="7" transform="rotate(15 256 134)" fill="#22C55E" />
            </svg>
        );
    }

    if (variant === 'pertunjukan-angklung') {
        return (
            <svg viewBox="0 0 320 180" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
                <rect width="320" height="180" rx="16" fill="#FCE9E4" />
                {/* Bamboo Angklung frame */}
                <rect x="92" y="34" width="136" height="8" rx="4" fill="#92400E" />
                <rect x="86" y="132" width="148" height="10" rx="5" fill="#78350F" />
                <rect x="108" y="28" width="10" height="114" rx="4" fill="#B45309" />
                <rect x="155" y="28" width="10" height="114" rx="4" fill="#B45309" />
                <rect x="202" y="28" width="10" height="114" rx="4" fill="#B45309" />
                {/* Resonance tubes */}
                <rect x="126" y="48" width="18" height="84" rx="6" fill="#D97706" />
                <rect x="174" y="62" width="18" height="70" rx="6" fill="#F59E0B" />
                <circle cx="248" cy="52" r="6" fill="#136F5C" opacity="0.5" />
                <circle cx="72" cy="70" r="5" fill="#136F5C" opacity="0.4" />
            </svg>
        );
    }

    // Default: Sanggar Tenun Gedogan (matches Page 1, 7, 12, 13, 14!)
    return (
        <svg viewBox="0 0 320 180" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
            <rect width="320" height="180" rx="16" fill="#FDF0DF" />
            {/* Potted plant left */}
            <path d="M52 114H78L73 144H57L52 114Z" fill="#D97757" />
            <ellipse cx="56" cy="96" rx="10" ry="16" transform="rotate(-24 56 96)" fill="#529E7D" />
            <ellipse cx="70" cy="92" rx="9" ry="18" transform="rotate(14 70 92)" fill="#136F5C" />
            <ellipse cx="78" cy="102" rx="8" ry="12" transform="rotate(35 78 102)" fill="#6CB896" />

            {/* Wooden Gedogan Loom */}
            <rect x="100" y="34" width="10" height="112" rx="3" fill="#B47A4B" />
            <rect x="198" y="34" width="10" height="112" rx="3" fill="#B47A4B" />
            <rect x="92" y="42" width="124" height="10" rx="4" fill="#9A6338" />
            <rect x="92" y="106" width="124" height="9" rx="4" fill="#9A6338" />
            {/* Warp threads */}
            <path d="M118 52V106M130 52V106M142 52V106M154 52V106M166 52V106M178 52V106M190 52V106" stroke="#E5D3B3" strokeWidth="2" />
            {/* Emerald Woven Cloth */}
            <path d="M112 96H196L208 144H100L112 96Z" fill="#187763" />
            {/* Diamond pattern */}
            <polygon points="128,118 136,110 144,118 136,126" stroke="#A7F3D0" strokeWidth="2" fill="none" />
            <polygon points="154,118 162,110 170,118 162,126" stroke="#A7F3D0" strokeWidth="2" fill="none" />
            <polygon points="180,118 188,110 196,118 188,126" stroke="#A7F3D0" strokeWidth="2" fill="none" />

            {/* Yarn rolls right */}
            <ellipse cx="246" cy="116" rx="18" ry="9" fill="#3B82F6" />
            <rect x="228" y="116" width="36" height="16" rx="6" fill="#2563EB" />
            <ellipse cx="238" cy="138" rx="20" ry="8" fill="#64748B" />
            <rect x="218" y="138" width="40" height="12" rx="5" fill="#475569" />
            <circle cx="274" cy="134" r="10" fill="#B45309" />
        </svg>
    );
}
