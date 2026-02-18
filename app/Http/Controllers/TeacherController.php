<?php

namespace App\Http\Controllers;

use App\Models\Teacher;
use Illuminate\Http\Request;
use Inertia\Inertia;

class TeacherController extends Controller
{
    public function index(Request $request)
    {
        $perPage = $request->get('per_page', 10);
        $teachers = Teacher::orderBy('name')->paginate($perPage)->withQueryString();

        return Inertia::render('Teachers/Index', [
            'teachers' => $teachers,
        ]);
    }

    public function show(Teacher $teacher)
    {
        return Inertia::render('Teachers/Show', ['teacher' => $teacher]);
    }
}
