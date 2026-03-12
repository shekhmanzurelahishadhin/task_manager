<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class TaskRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        $isUpdate = $this->isMethod('PUT') || $this->isMethod('PATCH');

        return [
            'title'        => [$isUpdate ? 'sometimes' : 'required', 'string', 'max:255'],
            'description'  => ['nullable', 'string', 'max:2000'],
            'priority'     => ['nullable', Rule::in(['low', 'medium', 'high'])],
            'status'       => ['nullable', Rule::in(['pending', 'in_progress', 'completed'])],
            'due_date'     => ['nullable', 'date'],
            'is_completed' => ['sometimes', 'boolean'],
        ];
    }

    public function messages(): array
    {
        return [
            'title.required' => 'Task title is required.',
            'title.max'      => 'Title cannot exceed 255 characters.',
            'priority.in'    => 'Priority must be low, medium, or high.',
            'status.in'      => 'Status must be pending, in_progress, or completed.',
        ];
    }
}
