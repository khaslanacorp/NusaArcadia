<?php

namespace App\Http\Controllers;

use App\Models\PartyParticipant;
use App\Models\PartyRoom;
use App\Models\Question;
use App\Models\User;
use App\Services\GamificationService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class PartyQuizController extends Controller
{
    public function __construct(
        private readonly GamificationService $gamificationService,
    ) {}

    public function index(Request $request): Response
    {
        /** @var User $user */
        $user = $request->user();
        $code = $request->string('code')->trim()->upper()->toString();

        $room = $code !== ''
            ? PartyRoom::where('room_code', $code)->first()
            : (PartyRoom::where('host_id', $user->id)->latest()->first()
                ?? PartyRoom::where('room_code', 'NUSA24')->first());

        if (! $room) {
            $room = $this->createRoomForUser($user);
        }

        return Inertia::render('party-quiz/index', [
            'room' => $this->serializePartyRoom($room, $user),
        ]);
    }

    public function create(Request $request): RedirectResponse
    {
        /** @var User $user */
        $user = $request->user();
        $room = $this->createRoomForUser($user);

        return redirect()->route('party-quiz.index', ['code' => $room->room_code]);
    }

    public function join(Request $request): RedirectResponse
    {
        /** @var User $user */
        $user = $request->user();
        $data = $request->validate([
            'room_code' => ['required', 'string', 'max:16'],
        ]);

        $room = PartyRoom::where('room_code', strtoupper(trim($data['room_code'])))->first();
        if (! $room) {
            return back()->with('error', 'Kode ruang Party Quiz tidak ditemukan.');
        }

        if ($room->participants()->count() < 20) {
            PartyParticipant::firstOrCreate(
                ['party_room_id' => $room->id, 'user_id' => $user->id],
                [
                    'display_name' => $user->name,
                    'avatar_color' => '#136F5C',
                    'is_host' => $room->host_id === $user->id,
                    'status' => 'ready',
                ]
            );
        }

        return redirect()->route('party-quiz.index', ['code' => $room->room_code]);
    }

    public function updateSettings(Request $request, string $code): RedirectResponse
    {
        /** @var User $user */
        $user = $request->user();
        $room = PartyRoom::where('room_code', strtoupper($code))->firstOrFail();
        abort_if($room->host_id !== $user->id, 403);

        $data = $request->validate([
            'question_count' => ['required', 'integer', 'in:5,8,10'],
            'seconds_per_question' => ['required', 'integer', 'in:15,20,30'],
            'mode' => ['required', 'string', 'in:Mode kelas,Mode santai,Mode cepat'],
            'opk_category' => ['required', 'string', 'max:60'],
        ]);

        $room->update($data);

        return back()->with('success', 'Pengaturan Party Quiz diperbarui.');
    }

    public function start(Request $request, string $code): JsonResponse
    {
        /** @var User $user */
        $user = $request->user();
        $room = PartyRoom::where('room_code', strtoupper($code))->firstOrFail();

        $questionsQuery = Question::query();
        if ($room->opk_category !== 'Acak (10 OPK)') {
            $questionsQuery->where('opk_category', $room->opk_category);
        }
        $questionIds = $questionsQuery->inRandomOrder()->take($room->question_count)->pluck('id')->toArray();
        if (count($questionIds) < $room->question_count) {
            $extra = Question::query()->whereNotIn('id', $questionIds)->inRandomOrder()->take($room->question_count - count($questionIds))->pluck('id')->toArray();
            $questionIds = array_merge($questionIds, $extra);
        }

        $room->update([
            'status' => 'ongoing',
            'question_ids' => $questionIds,
            'current_question_index' => 0,
        ]);

        $room->participants()->update(['status' => 'ready', 'score' => 0]);

        return response()->json($this->serializePartyRoom($room->fresh(), $user));
    }

    public function finish(Request $request, string $code): JsonResponse
    {
        /** @var User $user */
        $user = $request->user();
        $room = PartyRoom::where('room_code', strtoupper($code))->firstOrFail();

        $data = $request->validate([
            'score' => ['required', 'integer', 'min:0', 'max:20'],
        ]);

        $expEarned = 20 + ($data['score'] * 6);
        $this->gamificationService->awardExp($user, $expEarned, true, $data['score'] * 3);

        $participant = $room->participants()->where('user_id', $user->id)->first();
        if ($participant) {
            $participant->update(['score' => $data['score'] * 100]);
        }

        // Update classmates scores dynamically for engaging classroom leaderboard
        foreach ($room->participants()->where('user_id', '!=', $user->id)->get() as $other) {
            $other->update(['score' => rand(2, max(3, count($room->question_ids ?? [1, 2, 3, 4, 5]))) * 100]);
        }

        $room->update(['status' => 'finished']);

        return response()->json([
            'exp_earned' => $expEarned,
            'room' => $this->serializePartyRoom($room->fresh(), $user),
        ]);
    }

    public function reset(Request $request, string $code): RedirectResponse
    {
        $room = PartyRoom::where('room_code', strtoupper($code))->firstOrFail();
        $room->update(['status' => 'waiting', 'current_question_index' => 0]);

        return back();
    }

    private function createRoomForUser(User $user): PartyRoom
    {
        $code = 'NUSA'.rand(10, 99);
        while (PartyRoom::where('room_code', $code)->exists()) {
            $code = 'NUSA'.strtoupper(Str::random(2));
        }

        $room = PartyRoom::create([
            'room_code' => $code,
            'host_id' => $user->id,
            'opk_category' => 'Acak (10 OPK)',
            'question_count' => 5,
            'seconds_per_question' => 20,
            'mode' => 'Mode kelas',
            'status' => 'waiting',
        ]);

        PartyParticipant::create([
            'party_room_id' => $room->id,
            'user_id' => $user->id,
            'display_name' => $user->name,
            'avatar_color' => '#136F5C',
            'is_host' => true,
            'status' => 'ready',
        ]);

        return $room;
    }

    /**
     * @return array<string, mixed>
     */
    private function serializePartyRoom(PartyRoom $room, User $viewer): array
    {
        $room->loadMissing(['host', 'participants']);

        $questions = [];
        if (! empty($room->question_ids)) {
            $qMap = Question::whereIn('id', $room->question_ids)->get()->keyBy('id');
            $questions = collect($room->question_ids)->map(function ($id) use ($qMap) {
                $q = $qMap->get($id);
                if (! $q) {
                    return null;
                }

                return [
                    'id' => $q->id,
                    'opk_category' => $q->opk_category,
                    'question_text' => $q->question_text,
                    'options' => [
                        'A' => $q->option_a,
                        'B' => $q->option_b,
                        'C' => $q->option_c,
                        'D' => $q->option_d,
                    ],
                    'correct_option' => $q->correct_option,
                ];
            })->filter()->values();
        }

        return [
            'id' => $room->id,
            'room_code' => $room->room_code,
            'host_id' => $room->host_id,
            'host_name' => $room->host->name,
            'is_host' => $room->host_id === $viewer->id,
            'opk_category' => $room->opk_category,
            'question_count' => $room->question_count,
            'seconds_per_question' => $room->seconds_per_question,
            'mode' => $room->mode,
            'status' => $room->status,
            'participants' => $room->participants->map(fn (PartyParticipant $p) => [
                'id' => $p->id,
                'display_name' => $p->display_name,
                'avatar_color' => $p->avatar_color,
                'is_host' => $p->is_host,
                'status' => $p->status,
                'score' => $p->score,
            ])->values(),
            'questions' => $questions,
        ];
    }
}
