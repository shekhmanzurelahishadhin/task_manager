<?php

namespace Database\Seeders;

use App\Models\Task;
use Illuminate\Database\Seeder;

class TaskSeeder extends Seeder
{
    public function run(): void
    {
        Task::truncate();

        $tasks = [
            [
                'title'        => 'Set up project repository',
                'description'  => 'Initialize Git, add .gitignore, connect to remote and push initial commit.',
                'priority'     => 'high',
                'status'       => 'completed',
                'due_date'     => now()->subDays(5)->format('Y-m-d'),
                'is_completed' => true,
            ],
            [
                'title'        => 'Design database schema',
                'description'  => 'Plan all tables, relationships, indexes and foreign key constraints.',
                'priority'     => 'high',
                'status'       => 'completed',
                'due_date'     => now()->subDays(3)->format('Y-m-d'),
                'is_completed' => true,
            ],
            [
                'title'        => 'Build Laravel REST API',
                'description'  => 'Create CRUD endpoints for tasks with validation, error handling and proper HTTP status codes.',
                'priority'     => 'high',
                'status'       => 'completed',
                'due_date'     => now()->subDay()->format('Y-m-d'),
                'is_completed' => true,
            ],
            [
                'title'        => 'Build React frontend',
                'description'  => 'Create all UI components and connect to the backend API using Axios.',
                'priority'     => 'high',
                'status'       => 'in_progress',
                'due_date'     => now()->addDays(2)->format('Y-m-d'),
                'is_completed' => false,
            ],
            [
                'title'        => 'Implement search and filters',
                'description'  => 'Allow users to search tasks by keyword and filter by priority or status.',
                'priority'     => 'medium',
                'status'       => 'in_progress',
                'due_date'     => now()->addDays(3)->format('Y-m-d'),
                'is_completed' => false,
            ],
            [
                'title'        => 'Add form validation',
                'description'  => 'Validate all form inputs on both frontend and backend. Show clear error messages.',
                'priority'     => 'medium',
                'status'       => 'pending',
                'due_date'     => now()->addDays(4)->format('Y-m-d'),
                'is_completed' => false,
            ],
            [
                'title'        => 'Write API tests',
                'description'  => 'Cover all endpoints with PHPUnit feature tests to ensure reliability.',
                'priority'     => 'medium',
                'status'       => 'pending',
                'due_date'     => now()->addDays(7)->format('Y-m-d'),
                'is_completed' => false,
            ],
            [
                'title'        => 'Add pagination',
                'description'  => 'Paginate the task list for performance with large datasets.',
                'priority'     => 'low',
                'status'       => 'pending',
                'due_date'     => now()->addDays(8)->format('Y-m-d'),
                'is_completed' => false,
            ],
            [
                'title'        => 'Write documentation',
                'description'  => 'Document all API endpoints and write a clear setup guide in README.',
                'priority'     => 'low',
                'status'       => 'pending',
                'due_date'     => now()->addDays(10)->format('Y-m-d'),
                'is_completed' => false,
            ],
            [
                'title'        => 'Deploy to production',
                'description'  => 'Configure server, set up SSL, and create CI/CD pipeline.',
                'priority'     => 'high',
                'status'       => 'pending',
                'due_date'     => now()->addDays(20)->format('Y-m-d'),
                'is_completed' => false,
            ],
        ];

        foreach ($tasks as $task) {
            Task::create($task);
        }

        $this->command->info('✅ 10 sample tasks seeded successfully!');
    }
}
