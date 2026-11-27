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
        Schema::table('users', function (Blueprint $table) {
            $table->string('google_id')->nullable()->unique()->after('email');
            $table->string('avatar')->nullable()->after('google_id');
            $table->string('password')->nullable()->change();
            $table->string('role')->default('learner')->after('avatar');
            $table->string('province')->default('Jawa Barat')->after('role');
            $table->unsignedInteger('level')->default(1)->after('province');
            $table->unsignedInteger('exp')->default(0)->after('level');
            $table->unsignedInteger('rank_points')->default(1000)->after('exp');
            $table->unsignedInteger('token_artha')->default(1)->after('rank_points');
            $table->unsignedInteger('streak_count')->default(0)->after('token_artha');
            $table->date('last_activity_date')->nullable()->after('streak_count');
            $table->json('streak_days')->nullable()->after('last_activity_date');
            $table->boolean('is_nusapass')->default(false)->after('streak_days');
            $table->unsignedInteger('arca_daily_quota_used')->default(0)->after('is_nusapass');
            $table->date('arca_quota_reset_date')->nullable()->after('arca_daily_quota_used');
            $table->unsignedInteger('accuracy_rate')->default(75)->after('arca_quota_reset_date');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->dropColumn([
                'google_id',
                'avatar',
                'role',
                'province',
                'level',
                'exp',
                'rank_points',
                'token_artha',
                'streak_count',
                'last_activity_date',
                'streak_days',
                'is_nusapass',
                'arca_daily_quota_used',
                'arca_quota_reset_date',
                'accuracy_rate',
            ]);
        });
    }
};
