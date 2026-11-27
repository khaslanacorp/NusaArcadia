import React from 'react';

type MascotProps = {
    slug: string;
    stage?: number;
    className?: string;
    animate?: boolean;
};

export function MascotIllustration({
    slug,
    stage = 2,
    className = 'h-32 w-32',
    animate = true,
}: MascotProps) {
    const animClass = animate ? 'animate-float-gentle' : '';

    if (slug === 'anoa-zirah') {
        return (
            <svg
                viewBox="0 0 180 180"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className={`${className} ${animClass}`}
                aria-label="Anoa Zirah"
            >
                {/* Ground shadow */}
                <ellipse cx="90" cy="166" rx="44" ry="7" fill="#0F172A" fillOpacity="0.08" />

                {/* Stage 3 golden aura */}
                {stage >= 3 && (
                    <circle cx="90" cy="92" r="72" stroke="#F59E0B" strokeWidth="2.5" strokeDasharray="6 6" opacity="0.5" />
                )}

                {/* Legs */}
                <rect x="64" y="132" width="16" height="28" rx="8" fill="#5D3E2B" />
                <rect x="100" y="132" width="16" height="28" rx="8" fill="#5D3E2B" />
                <rect x="62" y="152" width="20" height="10" rx="5" fill="#3B261A" />
                <rect x="98" y="152" width="20" height="10" rx="5" fill="#3B261A" />

                {/* Body */}
                <ellipse cx="90" cy="112" rx="34" ry="32" fill="#8B5E3C" />
                <ellipse cx="90" cy="116" rx="22" ry="22" fill="#B88B68" />

                {/* Golden Armor / Zirah */}
                <path
                    d="M52 94C52 84 65 82 74 90L72 118C59 116 49 106 52 94Z"
                    fill="#F3B749"
                    stroke="#D99426"
                    strokeWidth="2"
                />
                <path
                    d="M128 94C128 84 115 82 106 90L108 118C121 116 131 106 128 94Z"
                    fill="#F3B749"
                    stroke="#D99426"
                    strokeWidth="2"
                />
                <path d="M72 95H108L102 126C95 131 85 131 78 126L72 95Z" fill="#704B32" />
                <circle cx="90" cy="108" r="5" fill="#FDE68A" />
                {stage >= 2 && (
                    <>
                        <circle cx="62" cy="100" r="3" fill="#FEF3C7" />
                        <circle cx="118" cy="100" r="3" fill="#FEF3C7" />
                    </>
                )}

                {/* Horns */}
                <path d="M62 46C55 30 62 18 70 20C67 30 69 38 74 44Z" fill="#7C5338" />
                <path d="M118 46C125 30 118 18 110 20C113 30 111 38 106 44Z" fill="#7C5338" />

                {/* Ears */}
                <ellipse cx="53" cy="60" rx="11" ry="6" transform="rotate(-18 53 60)" fill="#704B32" />
                <ellipse cx="127" cy="60" rx="11" ry="6" transform="rotate(18 127 60)" fill="#704B32" />

                {/* Head */}
                <circle cx="90" cy="64" r="29" fill="#8B5E3C" />
                {/* Eyes */}
                <circle cx="77" cy="58" r="8" fill="#FFFFFF" />
                <circle cx="103" cy="58" r="8" fill="#FFFFFF" />
                <circle cx="78" cy="58" r="4.5" fill="#1E293B" />
                <circle cx="102" cy="58" r="4.5" fill="#1E293B" />
                <circle cx="79.5" cy="56.5" r="1.5" fill="#FFFFFF" />
                <circle cx="103.5" cy="56.5" r="1.5" fill="#FFFFFF" />

                {/* Snout */}
                <ellipse cx="90" cy="76" rx="16" ry="11" fill="#C49A78" />
                <circle cx="84" cy="74" r="2.5" fill="#4A2F20" />
                <circle cx="96" cy="74" r="2.5" fill="#4A2F20" />
                <path d="M84 81C87 84 93 84 96 81" stroke="#4A2F20" strokeWidth="2" strokeLinecap="round" />

                {stage >= 3 && (
                    <path d="M78 35L84 26L90 34L96 26L102 35H78Z" fill="#FBBF24" stroke="#B45309" strokeWidth="1.5" />
                )}
            </svg>
        );
    }

    if (slug === 'ora-sebae') {
        return (
            <svg
                viewBox="0 0 180 180"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className={`${className} ${animClass}`}
                aria-label="Ora Sebae"
            >
                <ellipse cx="90" cy="166" rx="44" ry="7" fill="#0F172A" fillOpacity="0.08" />

                {stage >= 3 && (
                    <circle cx="90" cy="92" r="72" stroke="#EA580C" strokeWidth="2.5" strokeDasharray="6 6" opacity="0.45" />
                )}

                {/* Tail */}
                <path
                    d="M114 134C138 134 150 116 146 96C142 95 137 98 136 105C134 116 125 123 112 123Z"
                    fill="#D9704A"
                />
                <circle cx="141" cy="108" r="2.5" fill="#FDE047" />
                <circle cx="136" cy="120" r="2.5" fill="#FDE047" />

                {/* Legs */}
                <rect x="64" y="132" width="17" height="28" rx="8" fill="#BD5532" />
                <rect x="99" y="132" width="17" height="28" rx="8" fill="#BD5532" />
                <path d="M62 158H83L79 162H66L62 158Z" fill="#8C381C" />
                <path d="M97 158H118L114 162H101L97 158Z" fill="#8C381C" />

                {/* Arms */}
                <ellipse cx="54" cy="112" rx="10" ry="7" transform="rotate(-25 54 112)" fill="#D9704A" />
                <ellipse cx="126" cy="112" rx="10" ry="7" transform="rotate(25 126 112)" fill="#D9704A" />

                {/* Body */}
                <ellipse cx="90" cy="113" rx="31" ry="30" fill="#D9704A" />
                <ellipse cx="90" cy="116" rx="20" ry="22" fill="#F3B391" />

                {/* Head */}
                <ellipse cx="90" cy="68" rx="31" ry="25" fill="#D9704A" />
                {/* Green headband */}
                <path d="M60 54C75 48 105 48 120 54L118 62C102 57 78 57 62 62Z" fill="#22C55E" />
                {stage >= 2 && (
                    <circle cx="90" cy="54" r="4" fill="#FEF08A" />
                )}

                {/* Eyes */}
                <circle cx="77" cy="68" r="8.5" fill="#FFFFFF" />
                <circle cx="103" cy="68" r="8.5" fill="#FFFFFF" />
                <circle cx="78" cy="68" r="5" fill="#16A34A" />
                <circle cx="102" cy="68" r="5" fill="#16A34A" />
                <circle cx="78" cy="68" r="2.5" fill="#0F172A" />
                <circle cx="102" cy="68" r="2.5" fill="#0F172A" />

                {/* Smile */}
                <path d="M79 81C84 85 96 85 101 81" stroke="#7C2D12" strokeWidth="2.5" strokeLinecap="round" />

                {/* Tribal dots */}
                <path d="M67 156L70 151L73 156H67Z" fill="#FDE68A" />
                <path d="M105 156L108 151L111 156H105Z" fill="#FDE68A" />
            </svg>
        );
    }

    if (slug === 'enggang-gading') {
        return (
            <svg viewBox="0 0 180 180" fill="none" xmlns="http://www.w3.org/2000/svg" className={`${className} ${animClass}`} aria-label="Enggang Gading">
                <ellipse cx="90" cy="166" rx="42" ry="7" fill="#0F172A" fillOpacity="0.08" />
                <ellipse cx="90" cy="112" rx="34" ry="33" fill="#0F766E" />
                <ellipse cx="90" cy="116" rx="22" ry="24" fill="#F8FAFC" />
                <path d="M44 98C38 112 46 130 58 132L64 102Z" fill="#115E59" />
                <path d="M136 98C142 112 134 130 122 132L116 102Z" fill="#115E59" />
                <circle cx="90" cy="64" r="28" fill="#134E4A" />
                {/* Casque & Beak */}
                <path d="M84 36C96 32 106 38 104 48H84V36Z" fill="#EF4444" />
                <path d="M86 64L126 70L86 78Z" fill="#FBBF24" />
                <circle cx="77" cy="60" r="7" fill="#FFFFFF" />
                <circle cx="78" cy="60" r="3.5" fill="#0F172A" />
                <rect x="70" y="142" width="12" height="18" rx="6" fill="#F59E0B" />
                <rect x="98" y="142" width="12" height="18" rx="6" fill="#F59E0B" />
            </svg>
        );
    }

    if (slug === 'harimau-andalas') {
        return (
            <svg viewBox="0 0 180 180" fill="none" xmlns="http://www.w3.org/2000/svg" className={`${className} ${animClass}`} aria-label="Harimau Andalas">
                <ellipse cx="90" cy="166" rx="44" ry="7" fill="#0F172A" fillOpacity="0.08" />
                <ellipse cx="90" cy="114" rx="34" ry="32" fill="#EA580C" />
                <ellipse cx="90" cy="118" rx="20" ry="22" fill="#FFF7ED" />
                <circle cx="64" cy="44" r="10" fill="#C2410C" />
                <circle cx="116" cy="44" r="10" fill="#C2410C" />
                <circle cx="90" cy="64" r="30" fill="#EA580C" />
                <path d="M72 48L80 54M108 48L100 54" stroke="#431407" strokeWidth="3" strokeLinecap="round" />
                <circle cx="77" cy="62" r="7" fill="#FFFFFF" />
                <circle cx="103" cy="62" r="7" fill="#FFFFFF" />
                <circle cx="78" cy="62" r="4" fill="#1E293B" />
                <circle cx="102" cy="62" r="4" fill="#1E293B" />
                <ellipse cx="90" cy="75" rx="13" ry="9" fill="#FFEDD5" />
                <polygon points="86,72 94,72 90,77" fill="#431407" />
                <rect x="66" y="138" width="15" height="22" rx="7.5" fill="#C2410C" />
                <rect x="99" y="138" width="15" height="22" rx="7.5" fill="#C2410C" />
            </svg>
        );
    }

    if (slug === 'kasuari-surya') {
        return (
            <svg viewBox="0 0 180 180" fill="none" xmlns="http://www.w3.org/2000/svg" className={`${className} ${animClass}`} aria-label="Kasuari Surya">
                <ellipse cx="90" cy="166" rx="44" ry="7" fill="#0F172A" fillOpacity="0.08" />
                <ellipse cx="90" cy="114" rx="35" ry="32" fill="#1E293B" />
                <path d="M72 88C76 74 104 74 108 88V104C98 110 82 110 72 104Z" fill="#0284C7" />
                <circle cx="90" cy="58" r="24" fill="#0284C7" />
                <path d="M80 36C85 20 97 20 100 36Z" fill="#D97706" />
                <circle cx="80" cy="56" r="6.5" fill="#FFFFFF" />
                <circle cx="100" cy="56" r="6.5" fill="#FFFFFF" />
                <circle cx="81" cy="56" r="3.5" fill="#0F172A" />
                <circle cx="99" cy="56" r="3.5" fill="#0F172A" />
                <path d="M84 68L90 77L96 68Z" fill="#EF4444" />
                <rect x="70" y="140" width="12" height="20" rx="6" fill="#64748B" />
                <rect x="98" y="140" width="12" height="20" rx="6" fill="#64748B" />
            </svg>
        );
    }

    // Default: Sembara Rimba (matches Page 1, 2, 3, 4, 5, 6, 8, 15, 16, 17!)
    return (
        <svg
            viewBox="0 0 180 180"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={`${className} ${animClass}`}
            aria-label="Sembara Rimba"
        >
            {/* Ground shadow */}
            <ellipse cx="90" cy="166" rx="44" ry="7" fill="#0F172A" fillOpacity="0.08" />

            {/* Stage 3 Aura */}
            {stage >= 3 && (
                <circle cx="90" cy="92" r="74" stroke="#8B5CF6" strokeWidth="2.5" strokeDasharray="6 6" opacity="0.45" />
            )}

            {/* Curly Tail */}
            <path
                d="M118 128C144 128 156 105 148 84C144 76 135 80 137 89C141 103 134 117 118 117Z"
                fill="#7B66C6"
            />

            {/* Ears */}
            <circle cx="58" cy="40" r="14" fill="#7B66C6" />
            <circle cx="58" cy="40" r="8" fill="#DDD6FE" />
            <circle cx="122" cy="40" r="14" fill="#7B66C6" />
            <circle cx="122" cy="40" r="8" fill="#DDD6FE" />

            {/* Feet */}
            <ellipse cx="70" cy="154" rx="14" ry="8" fill="#5D4A9E" />
            <ellipse cx="110" cy="154" rx="14" ry="8" fill="#5D4A9E" />

            {/* Arms */}
            <ellipse cx="52" cy="112" rx="11" ry="7" transform="rotate(-24 52 112)" fill="#7B66C6" />
            <ellipse cx="128" cy="112" rx="11" ry="7" transform="rotate(24 128 112)" fill="#7B66C6" />

            {/* Body */}
            <ellipse cx="90" cy="116" rx="34" ry="34" fill="#7B66C6" />
            <ellipse cx="90" cy="120" rx="22" ry="24" fill="#CBC3EE" />

            {/* Teal Scarf (Stage 1+ iconic Sembara look) */}
            <path
                d="M58 84C72 92 108 92 122 84L126 95C108 103 72 103 54 95Z"
                fill="#22B89B"
            />
            <rect x="96" y="88" width="16" height="8" rx="4" fill="#16927A" />
            {/* Moon clasp */}
            <circle cx="75" cy="92" r="7" fill="#1E293B" />
            <path d="M76 88C73 89 72 93 75 96C73 96 70 94 70 92C70 89.5 73 88 76 88Z" fill="#67E8F9" />

            {/* Head */}
            <ellipse cx="90" cy="60" rx="34" ry="30" fill="#8A74D6" />
            {/* Forehead tuft */}
            <ellipse cx="90" cy="36" rx="10" ry="6" fill="#A594E6" />

            {/* Big expressive eyes */}
            <circle cx="74" cy="56" r="11" fill="#FFFFFF" />
            <circle cx="106" cy="56" r="11" fill="#FFFFFF" />
            <circle cx="75" cy="56" r="6.5" fill="#14B8A6" />
            <circle cx="105" cy="56" r="6.5" fill="#14B8A6" />
            <circle cx="75" cy="56" r="3.2" fill="#0F172A" />
            <circle cx="105" cy="56" r="3.2" fill="#0F172A" />
            <circle cx="77" cy="54" r="1.8" fill="#FFFFFF" />
            <circle cx="107" cy="54" r="1.8" fill="#FFFFFF" />

            {/* Nose & Smile */}
            <ellipse cx="90" cy="67" rx="4.5" ry="3.2" fill="#312E81" />
            <path d="M84 74C87 77 93 77 96 74" stroke="#312E81" strokeWidth="2.2" strokeLinecap="round" />

            {/* Whiskers */}
            <path d="M52 64L63 66M51 70L63 70" stroke="#DDD6FE" strokeWidth="2" strokeLinecap="round" />
            <path d="M128 64L117 66M129 70L117 70" stroke="#DDD6FE" strokeWidth="2" strokeLinecap="round" />

            {/* Stage 2+ star badge */}
            {stage >= 2 && (
                <circle cx="114" cy="112" r="5" fill="#FDE68A" opacity="0.9" />
            )}
            {/* Stage 3 golden crown */}
            {stage >= 3 && (
                <path d="M77 31L83 21L90 29L97 21L103 31H77Z" fill="#FBBF24" stroke="#B45309" strokeWidth="1.5" />
            )}
        </svg>
    );
}

export function ArcaAvatar({ className = 'h-12 w-12' }: { className?: string }) {
    return (
        <svg
            viewBox="0 0 80 80"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={className}
            aria-label="Arca AI"
        >
            <circle cx="40" cy="40" r="36" fill="#E6F2EE" />
            {/* Stone statue body */}
            <rect x="23" y="48" width="34" height="22" rx="10" fill="#B6C2C9" />
            <rect x="27" y="18" width="26" height="32" rx="12" fill="#CBD5DB" />
            {/* Headband */}
            <rect x="26" y="25" width="28" height="6" rx="3" fill="#E2E8F0" />
            {/* Glowing visor & eyes */}
            <rect x="31" y="34" width="18" height="7" rx="3.5" fill="#1E293B" />
            <circle cx="36" cy="37.5" r="2.2" fill="#38BDF8" />
            <circle cx="44" cy="37.5" r="2.2" fill="#38BDF8" />
        </svg>
    );
}
