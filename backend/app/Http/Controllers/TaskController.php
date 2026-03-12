<?php

namespace App\Http\Controllers;

use App\Http\Requests\TaskRequest;
use App\Models\Task;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Routing\Controller;

class TaskController extends Controller
{
    /**
     * GET /api/tasks
     * List all tasks with optional filters.
     */
    public function index(Request $request): JsonResponse
    {
        $query = Task::query();

        if ($request->filled('status')) {
            match ($request->status) {
                'completed' => $query->completed(),
                'pending'   => $query->pending(),
                default     => null,
            };
        }

        if ($request->filled('priority')) {
            $query->where('priority', $request->priority);
        }

        if ($request->filled('search')) {
            $query->search($request->search);
        }

        $allowed = ['title', 'priority', 'due_date', 'created_at'];
        $sortBy  = in_array($request->sort_by, $allowed) ? $request->sort_by : 'created_at';
        $sortDir = $request->sort_dir === 'asc' ? 'asc' : 'desc';
        $query->orderBy($sortBy, $sortDir);

        $tasks = $query->get();

        return response()->json([
            'success' => true,
            'data'    => $tasks,
            'meta'    => [
                'total'     => $tasks->count(),
                'completed' => $tasks->where('is_completed', true)->count(),
                'pending'   => $tasks->where('is_completed', false)->count(),
                'overdue'   => $tasks->filter(fn($t) => $t->isOverdue())->count(),
            ],
        ]);
    }

    /**
     * GET /api/tasks/stats
     */
    public function stats(): JsonResponse
    {
        $all = Task::all();

        return response()->json([
            'success' => true,
            'data'    => [
                'total'       => $all->count(),
                'completed'   => $all->where('is_completed', true)->count(),
                'pending'     => $all->where('is_completed', false)->count(),
                'overdue'     => $all->filter(fn($t) => $t->isOverdue())->count(),
                'by_priority' => $all->groupBy('priority')->map->count(),
                'by_status'   => $all->groupBy('status')->map->count(),
            ],
        ]);
    }

    /**
     * POST /api/tasks
     */
    public function store(TaskRequest $request): JsonResponse
    {
        $task = Task::create($request->validated());

        return response()->json([
            'success' => true,
            'message' => 'Task created successfully.',
            'data'    => $task,
        ], 201);
    }

    /**
     * GET /api/tasks/{task}
     */
    public function show(Task $task): JsonResponse
    {
        return response()->json([
            'success' => true,
            'data'    => $task,
        ]);
    }

    /**
     * PUT /api/tasks/{task}
     */
    public function update(TaskRequest $request, Task $task): JsonResponse
    {
        $task->update($request->validated());

        return response()->json([
            'success' => true,
            'message' => 'Task updated successfully.',
            'data'    => $task->fresh(),
        ]);
    }

    /**
     * DELETE /api/tasks/{task}
     */
    public function destroy(Task $task): JsonResponse
    {
        $task->delete();

        return response()->json([
            'success' => true,
            'message' => 'Task deleted successfully.',
        ]);
    }

    /**
     * PATCH /api/tasks/{task}/toggle
     */
    public function toggle(Task $task): JsonResponse
    {
        $nowComplete = !$task->is_completed;

        $task->update([
            'is_completed' => $nowComplete,
            'status'       => $nowComplete ? 'completed' : 'pending',
        ]);

        return response()->json([
            'success' => true,
            'message' => $nowComplete ? 'Task marked complete.' : 'Task marked incomplete.',
            'data'    => $task->fresh(),
        ]);
    }
}
