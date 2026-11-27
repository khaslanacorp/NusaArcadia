<?php

use App\Models\CulturalDirectory;
use App\Models\PusakaSatwa;
use App\Models\Quiz;
use App\Models\User;
use Database\Seeders\NusaArcadiaSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Laravel\Socialite\Contracts\User as SocialiteUser;
use Laravel\Socialite\Facades\Socialite;

uses(RefreshDatabase::class);

beforeEach(function () {
    $this->seed(NusaArcadiaSeeder::class);
});

test('landing page renders nusaarcadia content', function () {
    $this->get('/')
        ->assertOk()
        ->assertSee('welcome')
        ->assertSee('Sembara Rimba');
});

test('google oauth callback creates user and assigns starter pusaka', function () {
    $socialiteUser = Mockery::mock(SocialiteUser::class);
    $socialiteUser->shouldReceive('getId')->andReturn('google-123456');
    $socialiteUser->shouldReceive('getName')->andReturn('Sari Pertiwi');
    $socialiteUser->shouldReceive('getNickname')->andReturn('Sari');
    $socialiteUser->shouldReceive('getEmail')->andReturn('sari.pertiwi@example.com');
    $socialiteUser->shouldReceive('getAvatar')->andReturn('https://example.com/avatar.png');

    $provider = Mockery::mock();
    $provider->shouldReceive('redirectUrl')->andReturnSelf();
    $provider->shouldReceive('user')->andReturn($socialiteUser);

    Socialite::shouldReceive('driver')->with('google')->andReturn($provider);

    $response = $this->get('/auth/google/callback');
    $response->assertRedirect(route('dashboard'));

    $user = User::where('email', 'sari.pertiwi@example.com')->first();
    expect($user)->not->toBeNull();
    expect($user->google_id)->toBe('google-123456');
    expect($user->userPusakaSatwas()->count())->toBe(3);
    $this->assertAuthenticatedAs($user);
});

test('authenticated learner can complete daily quiz and earn exp', function () {
    $user = User::where('email', 'dita@nusaarcadia.id')->firstOrFail();
    $quiz = Quiz::where('slug', 'asal-usul-cerita')->firstOrFail();
    $questions = $quiz->questions()->take(5)->get();

    $answers = [];
    foreach ($questions as $q) {
        $answers[$q->id] = $q->correct_option;
    }

    $initialExp = $user->exp;

    $response = $this->actingAs($user)
        ->post("/quiz/{$quiz->slug}/submit", [
            'question_ids' => $questions->pluck('id')->all(),
            'answers' => $answers,
            'marked_question_ids' => [$questions->first()->id],
        ]);

    $response->assertRedirect();
    $user->refresh();
    expect($user->exp)->toBeGreaterThan($initialExp);
});

test('collection and lore pages render and allow switching active pusaka', function () {
    $user = User::where('email', 'dita@nusaarcadia.id')->firstOrFail();

    $this->actingAs($user)->get('/collection')->assertOk();
    $this->actingAs($user)->get('/collection/sembara-rimba/lore')->assertOk();

    $this->actingAs($user)
        ->post('/collection/anoa-zirah/activate')
        ->assertRedirect();

    $anoa = PusakaSatwa::where('slug', 'anoa-zirah')->firstOrFail();
    $active = $user->activePusaka()->first();
    expect($active?->pusaka_satwa_id)->toBe($anoa->id);
});

test('directory browsing, detail click tracking, and merchant creation work', function () {
    $user = User::where('email', 'dita@nusaarcadia.id')->firstOrFail();

    $this->actingAs($user)->get('/directory')->assertOk();
    $this->actingAs($user)->get('/directory/sanggar-tenun-gedogan-ibu-ratna')->assertOk();
    $this->actingAs($user)->get('/directory/manage')->assertOk();

    $this->actingAs($user)
        ->post('/directory/sanggar-tenun-gedogan-ibu-ratna/click')
        ->assertOk()
        ->assertJsonStructure(['contact_clicks_count', 'contact_link']);

    $this->actingAs($user)
        ->post('/directory/manage', [
            'business_name' => 'Sanggar Batik Sekar Garut',
            'maestro_name' => 'Pak Hendra',
            'category' => 'Kriya',
            'opk_categories' => ['Kriya', 'Seni'],
            'province' => 'Jawa Barat',
            'city' => 'Garut',
            'lore_story' => 'Merawat motif batik Garutan dengan pewarna alami sejak tahun 1998.',
            'contact_link' => 'wa.me/628111222333',
            'status' => 'published',
            'consent_agreed' => '1',
        ])
        ->assertRedirect(route('directory.manage'));

    expect(CulturalDirectory::where('business_name', 'Sanggar Batik Sekar Garut')->exists())->toBeTrue();
});

test('duel matchmaking, bot matching, and answering questions work end to end', function () {
    $user = User::where('email', 'dita@nusaarcadia.id')->firstOrFail();

    $createResp = $this->actingAs($user)->post('/duel/matchmaking', [
        'opk_category' => 'Acak (10 OPK)',
        'mode' => 'random',
    ]);
    $createResp->assertRedirect();

    $location = $createResp->headers->get('Location');
    $code = basename(parse_url($location, PHP_URL_PATH));

    $this->actingAs($user)->post("/duel/room/{$code}/match")->assertOk();
    $this->actingAs($user)->post("/duel/room/{$code}/begin")->assertOk();

    $state = $this->actingAs($user)->get("/duel/room/{$code}/state")->assertOk()->json();
    foreach ($state['questions'] as $idx => $q) {
        $this->actingAs($user)
            ->post("/duel/room/{$code}/answer", [
                'question_index' => $idx,
                'option' => $q['correct_option'],
            ])
            ->assertOk();
    }

    $finalState = $this->actingAs($user)->get("/duel/room/{$code}/state")->assertOk()->json();
    expect($finalState['status'])->toBe('finished');
    expect($finalState['player_1']['score'])->toBe(5);
});

test('arca ai answers cultural questions with references and tracks quota', function () {
    $user = User::where('email', 'dita@nusaarcadia.id')->firstOrFail();
    $initialQuota = $user->remainingArcaQuota();

    $response = $this->actingAs($user)
        ->postJson('/arca-ai/ask', [
            'message' => 'Apa fungsi pantun dalam tradisi lisan?',
        ])
        ->assertOk()
        ->assertJsonStructure([
            'log' => ['id', 'user_message', 'ai_response', 'references_cited', 'follow_up_topics'],
            'remaining_quota',
        ]);

    expect($response->json('remaining_quota'))->toBe($initialQuota - 1);
    expect($response->json('log.references_cited'))->not->toBeEmpty();
});

test('party quiz lobby and start flow work', function () {
    $user = User::where('email', 'dita@nusaarcadia.id')->firstOrFail();

    $this->actingAs($user)->get('/party-quiz')->assertOk();

    $this->actingAs($user)
        ->post('/party-quiz/NUSA24/start')
        ->assertOk()
        ->assertJsonPath('status', 'ongoing');
});
