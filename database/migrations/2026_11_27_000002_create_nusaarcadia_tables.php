<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('pusaka_satwas', function (Blueprint $table) {
            $table->id();
            $table->string('slug')->unique();
            $table->string('name');
            $table->string('species_name');
            $table->string('region');
            $table->string('region_filter');
            $table->string('opk_category');
            $table->string('rarity')->default('umum');
            $table->string('title_tagline');
            $table->text('description');
            $table->string('unlock_requirement_text')->nullable();
            $table->unsignedInteger('unlock_quizzes_required')->default(0);
            $table->unsignedInteger('unlock_token_cost')->default(0);
            $table->string('stage_1_image')->nullable();
            $table->string('stage_2_image')->nullable();
            $table->string('stage_3_image')->nullable();
            $table->string('accent_color')->default('#8B5CF6');
            $table->timestamps();
        });

        Schema::create('user_pusaka_satwas', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();
            $table->foreignId('pusaka_satwa_id')->constrained()->cascadeOnDelete();
            $table->unsignedTinyInteger('current_stage')->default(1);
            $table->unsignedInteger('current_exp')->default(0);
            $table->unsignedInteger('next_stage_exp')->default(900);
            $table->boolean('is_active')->default(false);
            $table->timestamp('unlocked_at')->nullable();
            $table->timestamps();

            $table->unique(['user_id', 'pusaka_satwa_id']);
        });

        Schema::create('lore_cards', function (Blueprint $table) {
            $table->id();
            $table->foreignId('pusaka_satwa_id')->constrained()->cascadeOnDelete();
            $table->unsignedInteger('order_number')->default(1);
            $table->string('title');
            $table->json('opk_tags');
            $table->text('narrative');
            $table->string('quote');
            $table->string('reference_source');
            $table->unsignedTinyInteger('unlock_stage_required')->default(1);
            $table->timestamps();
        });

        Schema::create('quizzes', function (Blueprint $table) {
            $table->id();
            $table->string('slug')->unique();
            $table->string('title');
            $table->string('opk_category');
            $table->text('description')->nullable();
            $table->unsignedInteger('estimated_minutes')->default(3);
            $table->unsignedInteger('base_exp')->default(30);
            $table->boolean('is_daily')->default(false);
            $table->timestamps();
        });

        Schema::create('questions', function (Blueprint $table) {
            $table->id();
            $table->foreignId('quiz_id')->nullable()->constrained()->nullOnDelete();
            $table->string('opk_category');
            $table->string('region');
            $table->string('difficulty')->default('sedang');
            $table->text('question_text');
            $table->string('option_a');
            $table->string('option_b');
            $table->string('option_c');
            $table->string('option_d');
            $table->string('correct_option', 1);
            $table->string('topic_summary');
            $table->text('explanation');
            $table->string('reference_source');
            $table->timestamps();
        });

        Schema::create('quiz_sessions', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();
            $table->foreignId('quiz_id')->nullable()->constrained()->nullOnDelete();
            $table->string('type')->default('daily');
            $table->string('opk_category');
            $table->json('question_ids');
            $table->json('answers')->nullable();
            $table->json('marked_question_ids')->nullable();
            $table->unsignedInteger('score')->default(0);
            $table->unsignedInteger('total_questions')->default(5);
            $table->unsignedInteger('exp_earned')->default(0);
            $table->timestamp('completed_at')->nullable();
            $table->timestamps();
        });

        Schema::create('duel_rooms', function (Blueprint $table) {
            $table->id();
            $table->string('room_code', 16)->unique();
            $table->foreignId('player_1_id')->constrained('users')->cascadeOnDelete();
            $table->foreignId('player_2_id')->nullable()->constrained('users')->nullOnDelete();
            $table->boolean('is_bot_match')->default(false);
            $table->string('bot_name')->nullable();
            $table->unsignedInteger('bot_level')->nullable();
            $table->unsignedInteger('bot_accuracy')->nullable();
            $table->string('bot_mascot_slug')->nullable();
            $table->string('bot_region')->nullable();
            $table->string('opk_category')->default('Acak (10 OPK)');
            $table->string('status')->default('waiting');
            $table->json('question_ids');
            $table->unsignedInteger('current_question_index')->default(0);
            $table->unsignedInteger('player_1_score')->default(0);
            $table->unsignedInteger('player_2_score')->default(0);
            $table->unsignedInteger('player_1_combo')->default(0);
            $table->unsignedInteger('player_2_combo')->default(0);
            $table->json('player_1_answers')->nullable();
            $table->json('player_2_answers')->nullable();
            $table->json('last_emote')->nullable();
            $table->foreignId('winner_id')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamp('started_at')->nullable();
            $table->timestamp('finished_at')->nullable();
            $table->timestamps();
        });

        Schema::create('party_rooms', function (Blueprint $table) {
            $table->id();
            $table->string('room_code', 16)->unique();
            $table->foreignId('host_id')->constrained('users')->cascadeOnDelete();
            $table->string('opk_category')->default('Acak (10 OPK)');
            $table->unsignedInteger('question_count')->default(5);
            $table->unsignedInteger('seconds_per_question')->default(20);
            $table->string('mode')->default('Mode kelas');
            $table->string('status')->default('waiting');
            $table->json('question_ids')->nullable();
            $table->unsignedInteger('current_question_index')->default(0);
            $table->timestamps();
        });

        Schema::create('party_participants', function (Blueprint $table) {
            $table->id();
            $table->foreignId('party_room_id')->constrained()->cascadeOnDelete();
            $table->foreignId('user_id')->nullable()->constrained()->nullOnDelete();
            $table->string('display_name');
            $table->string('avatar_color')->default('#1B6B5A');
            $table->boolean('is_host')->default(false);
            $table->string('status')->default('ready');
            $table->unsignedInteger('score')->default(0);
            $table->json('answers')->nullable();
            $table->timestamps();
        });

        Schema::create('cultural_directories', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();
            $table->string('slug')->unique();
            $table->string('business_name');
            $table->string('maestro_name');
            $table->string('province');
            $table->string('city');
            $table->string('category')->default('Kriya');
            $table->json('opk_categories');
            $table->text('lore_story');
            $table->string('quote')->nullable();
            $table->string('contact_link');
            $table->json('photos')->nullable();
            $table->string('illustration_key')->nullable();
            $table->boolean('is_verified')->default(false);
            $table->string('status')->default('draft');
            $table->timestamp('consent_agreed_at')->nullable();
            $table->unsignedInteger('views_count')->default(0);
            $table->unsignedInteger('contact_clicks_count')->default(0);
            $table->timestamps();
        });

        Schema::create('directory_products', function (Blueprint $table) {
            $table->id();
            $table->foreignId('cultural_directory_id')->constrained()->cascadeOnDelete();
            $table->string('name');
            $table->string('price_range');
            $table->string('image_url')->nullable();
            $table->timestamps();
        });

        Schema::create('arca_chat_logs', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();
            $table->text('user_message');
            $table->text('ai_response');
            $table->json('references_cited');
            $table->json('follow_up_topics')->nullable();
            $table->string('context_type')->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('arca_chat_logs');
        Schema::dropIfExists('directory_products');
        Schema::dropIfExists('cultural_directories');
        Schema::dropIfExists('party_participants');
        Schema::dropIfExists('party_rooms');
        Schema::dropIfExists('duel_rooms');
        Schema::dropIfExists('quiz_sessions');
        Schema::dropIfExists('questions');
        Schema::dropIfExists('quizzes');
        Schema::dropIfExists('lore_cards');
        Schema::dropIfExists('user_pusaka_satwas');
        Schema::dropIfExists('pusaka_satwas');
    }
};
