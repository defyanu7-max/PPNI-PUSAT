<?php

namespace App\Http\Controllers;

use App\Models\Student;
use Illuminate\Http\Request;
use Inertia\Inertia;

class StudentController extends Controller
{
    public function index(Request $request)
    {
        $perPage = $request->get('per_page', 10);
        $students = Student::orderBy('name')->paginate($perPage)->withQueryString();

        return Inertia::render('Students/Index', [
            'students' => $students,
        ]);
    }

    public function show(Student $student)
    {
        return Inertia::render('Students/Show', ['student' => $student]);
    }
}
