<?php

namespace App\Http\Controllers;

use App\Models\LoreCard;
use App\Models\PusakaSatwa;
use App\Models\User;
use App\Models\UserPusakaSatwa;
use App\Services\GamificationService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class CollectionController extends Controller
{
    public function __construct(
        private readonly GamificationService $gamificationService,
    ) {}

    public function index(Request $request): Response
    {
        /** @var User $user */
        $user = $request->user();
        $this->gamificationService->ensureStarterPusaka($user);

        $userEntries = $user->userPusakaSatwas()
            ->get()
            ->keyBy('pusaka_satwa_id');

        $completedQuizzes = $user->quizSessions()->whereNotNull('completed_at')->count();

        $satwas = PusakaSatwa::query()
            ->with('loreCards')
            ->get()
            ->map(function (PusakaSatwa $satwa) use ($userEntries, $completedQuizzes) {
                $entry = $userEntries->get($satwa->id);
                $remainingQuizzes = max(0, $satwa->unlock_quizzes_required - $completedQuizzes);

                return [
                    'id' => $satwa->id,
                    'slug' => $satwa->slug,
                    'name' => $satwa->name,
                    'species_name' => $satwa->species_name,
                    'region' => $satwa->region,
                    'region_filter' => $satwa->region_filter,
                    'opk_category' => $satwa->opk_category,
                    'rarity' => $satwa->rarity,
                    'title_tagline' => $satwa->title_tagline,
                    'description' => $satwa->description,
                    'accent_color' => $satwa->accent_color,
                    'is_unlocked' => $entry !== null,
                    'is_active' => $entry !== null ? $entry->is_active : false,
                    'current_stage' => $entry !== null ? $entry->current_stage : 0,
                    'current_exp' => $entry !== null ? $entry->current_exp : 0,
                    'next_stage_exp' => $entry !== null ? $entry->next_stage_exp : 450,
                    'unlock_token_cost' => $satwa->unlock_token_cost,
                    'unlock_requirement_text' => $remainingQuizzes > 0
                        ? "Selesaikan {$remainingQuizzes} kuis lagi untuk membuka Pusaka baru."
                        : $satwa->unlock_requirement_text,
                    'lore_count' => $satwa->loreCards->count(),
                ];
            });

        // Featured latest lore
        $activeEntry = $user->activePusaka()->with('pusakaSatwa.loreCards')->first();
        $latestLore = null;
        if ($activeEntry && $activeEntry->pusakaSatwa->loreCards->isNotEmpty()) {
            $lore = $activeEntry->pusakaSatwa->loreCards
                ->where('unlock_stage_required', '<=', $activeEntry->current_stage)
                ->sortByDesc('order_number')
                ->first() ?? $activeEntry->pusakaSatwa->loreCards->first();

            $latestLore = [
                'satwa_slug' => $activeEntry->pusakaSatwa->slug,
                'satwa_short_name' => explode(' ', $activeEntry->pusakaSatwa->name)[0],
                'region' => $activeEntry->pusakaSatwa->region,
                'opk_category' => $activeEntry->pusakaSatwa->opk_category,
                'title' => $lore->title,
                'remaining_count' => max(0, $activeEntry->pusakaSatwa->loreCards->count() - $lore->order_number),
            ];
        }

        return Inertia::render('collection/index', [
            'satwas' => $satwas,
            'latestLore' => $latestLore,
            'unlockedCount' => $userEntries->count(),
            'totalCount' => max(12, $satwas->count()),
        ]);
    }

    public function lore(Request $request, PusakaSatwa $pusakaSatwa): Response
    {
        /** @var User $user */
        $user = $request->user();
        $this->gamificationService->ensureStarterPusaka($user);

        $entry = $user->userPusakaSatwas()
            ->where('pusaka_satwa_id', $pusakaSatwa->id)
            ->first();

        $lores = $pusakaSatwa->loreCards()->get()->map(fn (LoreCard $lore) => [
            'id' => $lore->id,
            'order_number' => $lore->order_number,
            'title' => $lore->title,
            'opk_tags' => $lore->opk_tags,
            'narrative' => $lore->narrative,
            'quote' => $lore->quote,
            'reference_source' => $lore->reference_source,
            'unlock_stage_required' => $lore->unlock_stage_required,
            'is_unlocked' => $entry ? ($lore->unlock_stage_required <= $entry->current_stage) : false,
        ]);

        return Inertia::render('collection/lore', [
            'satwa' => [
                'id' => $pusakaSatwa->id,
                'slug' => $pusakaSatwa->slug,
                'name' => $pusakaSatwa->name,
                'short_name' => strtoupper(explode(' ', $pusakaSatwa->name)[0]),
                'species_name' => $pusakaSatwa->species_name,
                'region' => $pusakaSatwa->region,
                'opk_category' => $pusakaSatwa->opk_category,
                'rarity' => $pusakaSatwa->rarity,
                'title_tagline' => $pusakaSatwa->title_tagline,
                'current_stage' => $entry !== null ? $entry->current_stage : 1,
                'current_exp' => $entry !== null ? $entry->current_exp : 0,
                'next_stage_exp' => $entry !== null ? $entry->next_stage_exp : 450,
                'is_active' => $entry !== null ? $entry->is_active : false,
                'is_unlocked' => $entry !== null,
            ],
            'lores' => $lores,
        ]);
    }

    public function activate(Request $request, PusakaSatwa $pusakaSatwa): RedirectResponse
    {
        /** @var User $user */
        $user = $request->user();
        $entry = $user->userPusakaSatwas()->where('pusaka_satwa_id', $pusakaSatwa->id)->firstOrFail();

        $user->userPusakaSatwas()->update(['is_active' => false]);
        $entry->update(['is_active' => true]);

        return back()->with('success', "{$pusakaSatwa->name} kini menjadi Pusaka aktifmu!");
    }

    public function unlock(Request $request, PusakaSatwa $pusakaSatwa): RedirectResponse
    {
        /** @var User $user */
        $user = $request->user();

        if ($user->userPusakaSatwas()->where('pusaka_satwa_id', $pusakaSatwa->id)->exists()) {
            return back();
        }

        if ($user->token_artha < $pusakaSatwa->unlock_token_cost) {
            return back()->with('error', 'Token Artha belum cukup. Selesaikan streak 7 hari untuk mendapatkan +1 Token Artha!');
        }

        $user->decrement('token_artha', $pusakaSatwa->unlock_token_cost);

        UserPusakaSatwa::create([
            'user_id' => $user->id,
            'pusaka_satwa_id' => $pusakaSatwa->id,
            'current_stage' => 1,
            'current_exp' => 0,
            'next_stage_exp' => 450,
            'is_active' => false,
            'unlocked_at' => now(),
        ]);

        return back()->with('success', "Selamat! {$pusakaSatwa->name} berhasil dibuka!");
    }
}
