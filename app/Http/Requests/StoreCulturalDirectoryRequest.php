<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreCulturalDirectoryRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user() !== null;
    }

    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        return [
            'business_name' => ['required', 'string', 'min:3', 'max:120'],
            'maestro_name' => ['required', 'string', 'min:2', 'max:100'],
            'category' => ['required', 'string', 'in:Kriya,Seni Rupa,Sastra,Kuliner,Pertunjukan'],
            'opk_categories' => ['required', 'array', 'min:1'],
            'opk_categories.*' => ['string', 'max:60'],
            'province' => ['required', 'string', 'max:80'],
            'city' => ['required', 'string', 'max:80'],
            'lore_story' => ['required', 'string', 'min:20', 'max:500'],
            'quote' => ['nullable', 'string', 'max:200'],
            'contact_link' => ['required', 'string', 'max:255'],
            'status' => ['required', 'string', 'in:draft,published'],
            'consent_agreed' => ['required', 'accepted'],
            'products' => ['nullable', 'array', 'max:5'],
            'products.*.name' => ['required_with:products', 'string', 'max:100'],
            'products.*.price_range' => ['required_with:products', 'string', 'max:60'],
            'photos' => ['nullable', 'array', 'max:5'],
            'photos.*' => ['image', 'max:2048'],
            'existing_photos' => ['nullable', 'array', 'max:5'],
            'existing_photos.*' => ['string'],
        ];
    }
}
