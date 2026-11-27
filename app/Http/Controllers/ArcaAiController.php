<?php

namespace App\Http\Controllers;

use App\Http\Requests\AskArcaRequest;
use App\Models\ArcaChatLog;
use App\Models\User;
use App\Services\ArcaAiService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ArcaAiController extends Controller
{
    public function __construct(
        private readonly ArcaAiService $arcaAiService,
    ) {}

    public function index(Request $request): Response
    {
        /** @var User $user */
        $user = $request->user();

        $logs = ArcaChatLog::query()
            ->where('user_id', $user->id)
            ->orderBy('created_at')
            ->get()
            ->map(fn (ArcaChatLog $log) => [
                'id' => $log->id,
                'user_message' => $log->user_message,
                'ai_response' => $log->ai_response,
                'references_cited' => $log->references_cited ?? [],
                'follow_up_topics' => $log->follow_up_topics ?? [],
                'created_at' => $log->created_at?->toIso8601String(),
            ]);

        return Inertia::render('arca-ai/index', [
            'logs' => $logs,
            'remainingQuota' => $user->remainingArcaQuota(),
            'initialPrompt' => $request->string('prompt')->toString(),
        ]);
    }

    public function ask(AskArcaRequest $request): JsonResponse
    {
        /** @var User $user */
        $user = $request->user();

        $today = now()->toDateString();
        if (! $user->arca_quota_reset_date || $user->arca_quota_reset_date->toDateString() !== $today) {
            $user->arca_daily_quota_used = 0;
            $user->arca_quota_reset_date = now();
        }

        if ($user->arca_daily_quota_used >= 5) {
            return response()->json([
                'message' => 'Kuota harian 5 pertanyaan Arca AI kamu sudah habis untuk hari ini. Kembali lagi besok ya!',
                'remaining_quota' => 0,
            ], 429);
        }

        $message = $request->validated()['message'];
        $result = $this->arcaAiService->answer($user, $message);

        $log = ArcaChatLog::create([
            'user_id' => $user->id,
            'user_message' => $message,
            'ai_response' => $result['answer'],
            'references_cited' => $result['references'],
            'follow_up_topics' => $result['follow_ups'],
            'context_type' => $result['context_type'],
        ]);

        $user->arca_daily_quota_used += 1;
        $user->save();

        return response()->json([
            'log' => [
                'id' => $log->id,
                'user_message' => $log->user_message,
                'ai_response' => $log->ai_response,
                'references_cited' => $log->references_cited,
                'follow_up_topics' => $log->follow_up_topics,
                'created_at' => $log->created_at?->toIso8601String(),
            ],
            'remaining_quota' => $user->remainingArcaQuota(),
        ]);
    }
}
