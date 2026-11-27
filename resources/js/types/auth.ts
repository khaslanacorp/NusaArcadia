export type ActivePusaka = {
    id: number;
    slug: string;
    name: string;
    short_name: string;
    region: string;
    title_tagline: string;
    current_stage: number;
    current_exp: number;
    next_stage_exp: number;
    accent_color: string;
};

export type User = {
    id: number;
    name: string;
    email: string;
    avatar?: string;
    role: string;
    province: string;
    level: number;
    exp: number;
    rank_points: number;
    token_artha: number;
    streak_count: number;
    streak_days: boolean[];
    accuracy_rate: number;
    arca_remaining_quota: number;
    email_verified_at: string | null;
    two_factor_enabled?: boolean;
    created_at: string;
    updated_at: string;
    active_pusaka?: ActivePusaka | null;
    [key: string]: unknown;
};

export type Auth = {
    user: User;
};

export type TwoFactorSetupData = {
    svg: string;
    url: string;
};

export type TwoFactorSecretKey = {
    secretKey: string;
};
