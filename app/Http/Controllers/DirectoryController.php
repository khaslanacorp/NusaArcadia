<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreCulturalDirectoryRequest;
use App\Models\CulturalDirectory;
use App\Models\DirectoryProduct;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class DirectoryController extends Controller
{
    public function index(Request $request): Response
    {
        /** @var User|null $user */
        $user = $request->user();

        $search = $request->string('q')->trim()->toString();
        $category = $request->string('category')->trim()->toString();
        $province = $request->string('province')->trim()->toString();

        $query = CulturalDirectory::query()
            ->with('products')
            ->where('status', 'published');

        if ($search !== '') {
            $query->where(function ($q) use ($search) {
                $q->where('business_name', 'like', "%{$search}%")
                    ->orWhere('maestro_name', 'like', "%{$search}%")
                    ->orWhere('province', 'like', "%{$search}%")
                    ->orWhere('city', 'like', "%{$search}%")
                    ->orWhere('lore_story', 'like', "%{$search}%");
            });
        }

        if ($category !== '' && $category !== 'Semua') {
            $query->where('category', $category);
        }

        if ($province !== '' && $province !== 'Semua') {
            $query->where('province', $province);
        }

        $entries = $query->orderByDesc('is_verified')
            ->orderByDesc('views_count')
            ->get()
            ->map(fn (CulturalDirectory $dir) => $this->transformDirectory($dir));

        $provinces = CulturalDirectory::query()
            ->where('status', 'published')
            ->distinct()
            ->pluck('province')
            ->sort()
            ->values();

        // Contextual recommendation based on user's last completed quiz topic
        $lastQuizTopic = $user?->quizSessions()
            ->whereNotNull('completed_at')
            ->latest('completed_at')
            ->value('opk_category') ?? 'Tradisi Lisan';

        $recommended = CulturalDirectory::query()
            ->where('status', 'published')
            ->get()
            ->first(fn (CulturalDirectory $dir) => in_array($lastQuizTopic, $dir->opk_categories ?? [], true))
            ?? CulturalDirectory::query()->where('status', 'published')->first();

        return Inertia::render('directory/index', [
            'entries' => $entries,
            'provinces' => $provinces,
            'filters' => [
                'q' => $search,
                'category' => $category ?: 'Semua',
                'province' => $province ?: 'Semua',
            ],
            'lastQuizTopic' => $lastQuizTopic,
            'recommendedSlug' => $recommended?->slug,
        ]);
    }

    public function show(CulturalDirectory $directory): Response
    {
        $directory->increment('views_count');
        $directory->load('products');

        return Inertia::render('directory/show', [
            'entry' => $this->transformDirectory($directory),
        ]);
    }

    public function trackClick(CulturalDirectory $directory): JsonResponse
    {
        $directory->increment('contact_clicks_count');

        return response()->json([
            'contact_clicks_count' => $directory->contact_clicks_count,
            'contact_link' => $directory->contact_link,
        ]);
    }

    public function manage(Request $request): Response
    {
        /** @var User $user */
        $user = $request->user();

        $entries = CulturalDirectory::query()
            ->where('user_id', $user->id)
            ->with('products')
            ->latest()
            ->get()
            ->map(fn (CulturalDirectory $dir) => $this->transformDirectory($dir));

        $totalViews = $entries->sum('views_count');
        $totalClicks = $entries->sum('contact_clicks_count');

        return Inertia::render('directory/manage', [
            'entries' => $entries,
            'stats' => [
                'views_count' => $totalViews,
                'contact_clicks_count' => $totalClicks,
            ],
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('directory/form', [
            'entry' => null,
        ]);
    }

    public function store(StoreCulturalDirectoryRequest $request): RedirectResponse
    {
        /** @var User $user */
        $user = $request->user();
        $data = $request->validated();

        $photoUrls = $this->handlePhotoUploads($request, []);

        $slugBase = Str::slug($data['business_name']);
        $slug = $slugBase;
        $counter = 1;
        while (CulturalDirectory::where('slug', $slug)->exists()) {
            $slug = "{$slugBase}-{$counter}";
            $counter++;
        }

        $directory = CulturalDirectory::create([
            'user_id' => $user->id,
            'slug' => $slug,
            'business_name' => $data['business_name'],
            'maestro_name' => $data['maestro_name'],
            'category' => $data['category'],
            'opk_categories' => $data['opk_categories'],
            'province' => $data['province'],
            'city' => $data['city'],
            'lore_story' => $data['lore_story'],
            'quote' => $data['quote'] ?? null,
            'contact_link' => $this->normalizeContactLink($data['contact_link']),
            'photos' => $photoUrls,
            'illustration_key' => $this->defaultIllustrationForCategory($data['category']),
            'is_verified' => true,
            'status' => $data['status'],
            'consent_agreed_at' => now(),
        ]);

        foreach ($data['products'] ?? [] as $product) {
            DirectoryProduct::create([
                'cultural_directory_id' => $directory->id,
                'name' => $product['name'],
                'price_range' => $product['price_range'],
            ]);
        }

        if ($user->role === 'learner') {
            $user->update(['role' => 'cultural_actor']);
        }

        return redirect()->route('directory.manage')->with('success', 'Entri direktori berhasil disimpan!');
    }

    public function edit(Request $request, CulturalDirectory $directory): Response
    {
        /** @var User $user */
        $user = $request->user();
        abort_if($directory->user_id !== $user->id, 403);

        $directory->load('products');

        return Inertia::render('directory/form', [
            'entry' => $this->transformDirectory($directory),
        ]);
    }

    public function update(StoreCulturalDirectoryRequest $request, CulturalDirectory $directory): RedirectResponse
    {
        /** @var User $user */
        $user = $request->user();
        abort_if($directory->user_id !== $user->id, 403);

        $data = $request->validated();
        $existingPhotos = $data['existing_photos'] ?? ($directory->photos ?? []);
        $photoUrls = $this->handlePhotoUploads($request, $existingPhotos);

        $directory->update([
            'business_name' => $data['business_name'],
            'maestro_name' => $data['maestro_name'],
            'category' => $data['category'],
            'opk_categories' => $data['opk_categories'],
            'province' => $data['province'],
            'city' => $data['city'],
            'lore_story' => $data['lore_story'],
            'quote' => $data['quote'] ?? null,
            'contact_link' => $this->normalizeContactLink($data['contact_link']),
            'photos' => $photoUrls,
            'status' => $data['status'],
            'consent_agreed_at' => $directory->consent_agreed_at ?? now(),
        ]);

        if (array_key_exists('products', $data)) {
            $directory->products()->delete();
            foreach ($data['products'] ?? [] as $product) {
                DirectoryProduct::create([
                    'cultural_directory_id' => $directory->id,
                    'name' => $product['name'],
                    'price_range' => $product['price_range'],
                ]);
            }
        }

        return redirect()->route('directory.manage')->with('success', 'Perubahan profil pelaku budaya berhasil disimpan.');
    }

    public function publish(Request $request, CulturalDirectory $directory): RedirectResponse
    {
        /** @var User $user */
        $user = $request->user();
        abort_if($directory->user_id !== $user->id, 403);

        $directory->update([
            'status' => $directory->status === 'published' ? 'draft' : 'published',
        ]);

        return back()->with('success', $directory->status === 'published' ? 'Entri berhasil diterbitkan!' : 'Entri dikembalikan ke draf.');
    }

    public function destroy(Request $request, CulturalDirectory $directory): RedirectResponse
    {
        /** @var User $user */
        $user = $request->user();
        abort_if($directory->user_id !== $user->id, 403);

        $directory->delete();

        return redirect()->route('directory.manage')->with('success', 'Entri direktori dihapus.');
    }

    /**
     * @param  list<string>  $existing
     * @return list<string>
     */
    private function handlePhotoUploads(Request $request, array $existing): array
    {
        $photos = $existing;
        if ($request->hasFile('photos')) {
            foreach ($request->file('photos') as $file) {
                if (count($photos) >= 5) {
                    break;
                }
                $path = $file->store('directories', 'public');
                if (is_string($path)) {
                    $photos[] = Storage::url($path);
                }
            }
        }

        return array_slice($photos, 0, 5);
    }

    private function normalizeContactLink(string $link): string
    {
        $trimmed = trim($link);
        if (str_starts_with($trimmed, 'http://') || str_starts_with($trimmed, 'https://')) {
            return $trimmed;
        }

        return 'https://'.$trimmed;
    }

    private function defaultIllustrationForCategory(string $category): string
    {
        return match ($category) {
            'Seni Rupa' => 'ukiran-toraja',
            'Sastra' => 'sastra-lontara',
            'Kuliner' => 'kuliner-jamu',
            'Pertunjukan' => 'pertunjukan-angklung',
            default => 'tenun-gedogan',
        };
    }

    /**
     * @return array<string, mixed>
     */
    private function transformDirectory(CulturalDirectory $dir): array
    {
        return [
            'id' => $dir->id,
            'slug' => $dir->slug,
            'business_name' => $dir->business_name,
            'maestro_name' => $dir->maestro_name,
            'province' => $dir->province,
            'city' => $dir->city,
            'category' => $dir->category,
            'opk_categories' => $dir->opk_categories ?? [],
            'lore_story' => $dir->lore_story,
            'quote' => $dir->quote,
            'contact_link' => $dir->contact_link,
            'photos' => $dir->photos ?? [],
            'illustration_key' => $dir->illustration_key ?? 'tenun-gedogan',
            'is_verified' => $dir->is_verified,
            'status' => $dir->status,
            'registered_year' => $dir->created_at?->format('Y') ?? '2026',
            'views_count' => $dir->views_count,
            'contact_clicks_count' => $dir->contact_clicks_count,
            'products' => $dir->products->map(fn (DirectoryProduct $p) => [
                'id' => $p->id,
                'name' => $p->name,
                'price_range' => $p->price_range,
            ])->values(),
        ];
    }
}
