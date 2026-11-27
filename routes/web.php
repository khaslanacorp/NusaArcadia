<?php

use App\Http\Controllers\ArcaAiController;
use App\Http\Controllers\Auth\GoogleAuthController;
use App\Http\Controllers\CollectionController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\DirectoryController;
use App\Http\Controllers\DuelController;
use App\Http\Controllers\HomeController;
use App\Http\Controllers\PartyQuizController;
use App\Http\Controllers\QuizController;
use Illuminate\Support\Facades\Route;

// Public Landing & Legal pages
Route::get('/', [HomeController::class, 'index'])->name('home');
Route::inertia('/privasi', 'legal/privacy')->name('privacy');
Route::inertia('/ketentuan', 'legal/terms')->name('terms');

// Google OAuth Routes
Route::get('/auth/google/redirect', [GoogleAuthController::class, 'redirect'])->name('auth.google.redirect');
Route::get('/auth/google/callback', [GoogleAuthController::class, 'callback'])->name('auth.google.callback');

// Redirect /register to Google-first login
Route::redirect('/register', '/login');

// Authenticated Learning Space
Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', [DashboardController::class, 'index'])->name('dashboard');

    // Daily & Topic Quizzes
    Route::get('quiz/daily', [QuizController::class, 'daily'])->name('quiz.daily');
    Route::get('quiz/{quiz:slug}', [QuizController::class, 'show'])->name('quiz.show');
    Route::post('quiz/{quiz:slug}/submit', [QuizController::class, 'submit'])->name('quiz.submit');
    Route::get('quiz/result/{session}', [QuizController::class, 'result'])->name('quiz.result');

    // Pusaka Satwa Collection & Lore Cards
    Route::get('collection', [CollectionController::class, 'index'])->name('collection.index');
    Route::get('collection/{pusakaSatwa:slug}/lore', [CollectionController::class, 'lore'])->name('collection.lore');
    Route::post('collection/{pusakaSatwa:slug}/activate', [CollectionController::class, 'activate'])->name('collection.activate');
    Route::post('collection/{pusakaSatwa:slug}/unlock', [CollectionController::class, 'unlock'])->name('collection.unlock');

    // Direktori Niaga Budaya & Merchant Dashboard
    Route::get('directory', [DirectoryController::class, 'index'])->name('directory.index');
    Route::get('directory/manage', [DirectoryController::class, 'manage'])->name('directory.manage');
    Route::get('directory/manage/create', [DirectoryController::class, 'create'])->name('directory.create');
    Route::post('directory/manage', [DirectoryController::class, 'store'])->name('directory.store');
    Route::get('directory/manage/{directory}/edit', [DirectoryController::class, 'edit'])->name('directory.edit');
    Route::put('directory/manage/{directory}', [DirectoryController::class, 'update'])->name('directory.update');
    Route::post('directory/manage/{directory}/publish', [DirectoryController::class, 'publish'])->name('directory.publish');
    Route::delete('directory/manage/{directory}', [DirectoryController::class, 'destroy'])->name('directory.destroy');
    Route::get('directory/{directory:slug}', [DirectoryController::class, 'show'])->name('directory.show');
    Route::post('directory/{directory:slug}/click', [DirectoryController::class, 'trackClick'])->name('directory.click');

    // Duel 1v1
    Route::get('duel', [DuelController::class, 'lobby'])->name('duel.lobby');
    Route::post('duel/matchmaking', [DuelController::class, 'startMatchmaking'])->name('duel.matchmaking');
    Route::post('duel/join', [DuelController::class, 'joinByCode'])->name('duel.join');
    Route::get('duel/room/{code}', [DuelController::class, 'room'])->name('duel.room');
    Route::get('duel/room/{code}/state', [DuelController::class, 'state'])->name('duel.state');
    Route::post('duel/room/{code}/match', [DuelController::class, 'matchBot'])->name('duel.match');
    Route::post('duel/room/{code}/begin', [DuelController::class, 'beginMatch'])->name('duel.begin');
    Route::post('duel/room/{code}/answer', [DuelController::class, 'answer'])->name('duel.answer');
    Route::post('duel/room/{code}/emote', [DuelController::class, 'emote'])->name('duel.emote');

    // Arca AI
    Route::get('arca-ai', [ArcaAiController::class, 'index'])->name('arca-ai.index');
    Route::post('arca-ai/ask', [ArcaAiController::class, 'ask'])->name('arca-ai.ask');

    // Party Quiz
    Route::get('party-quiz', [PartyQuizController::class, 'index'])->name('party-quiz.index');
    Route::post('party-quiz/create', [PartyQuizController::class, 'create'])->name('party-quiz.create');
    Route::post('party-quiz/join', [PartyQuizController::class, 'join'])->name('party-quiz.join');
    Route::post('party-quiz/{code}/settings', [PartyQuizController::class, 'updateSettings'])->name('party-quiz.settings');
    Route::post('party-quiz/{code}/start', [PartyQuizController::class, 'start'])->name('party-quiz.start');
    Route::post('party-quiz/{code}/finish', [PartyQuizController::class, 'finish'])->name('party-quiz.finish');
    Route::post('party-quiz/{code}/reset', [PartyQuizController::class, 'reset'])->name('party-quiz.reset');
});

require __DIR__.'/settings.php';
