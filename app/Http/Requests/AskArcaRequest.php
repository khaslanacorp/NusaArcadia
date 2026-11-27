<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class AskArcaRequest extends FormRequest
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
            'message' => ['required', 'string', 'min:2', 'max:500'],
        ];
    }
}
