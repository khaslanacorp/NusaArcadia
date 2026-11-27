<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class SubmitQuizRequest extends FormRequest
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
            'question_ids' => ['required', 'array', 'min:1', 'max:10'],
            'question_ids.*' => ['required', 'integer', 'exists:questions,id'],
            'answers' => ['required', 'array'],
            'answers.*' => ['required', 'string', 'in:A,B,C,D'],
            'marked_question_ids' => ['nullable', 'array'],
            'marked_question_ids.*' => ['integer', 'exists:questions,id'],
        ];
    }
}
