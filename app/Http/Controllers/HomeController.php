<?php

namespace App\Http\Controllers;

use App\Models\CulturalDirectory;
use App\Models\PusakaSatwa;
use Inertia\Inertia;
use Inertia\Response;

class HomeController extends Controller
{
    public function index(): Response
    {
        $mascots = PusakaSatwa::query()
            ->whereIn('slug', ['sembara-rimba', 'anoa-zirah', 'ora-sebae'])
            ->get()
            ->map(fn (PusakaSatwa $s) => [
                'slug' => $s->slug,
                'name' => $s->name,
                'region' => $s->region,
                'opk_category' => $s->opk_category,
                'rarity' => $s->rarity,
                'accent_color' => $s->accent_color,
            ]);

        $featuredDirectory = CulturalDirectory::query()
            ->where('status', 'published')
            ->first();

        return Inertia::render('welcome', [
            'mascots' => $mascots,
            'featuredDirectory' => $featuredDirectory ? [
                'slug' => $featuredDirectory->slug,
                'business_name' => $featuredDirectory->business_name,
                'city' => $featuredDirectory->city,
                'province' => $featuredDirectory->province,
            ] : null,
        ]);
    }
}
