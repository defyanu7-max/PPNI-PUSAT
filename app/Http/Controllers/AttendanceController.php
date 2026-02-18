<?php

namespace App\Http\Controllers;

use App\Models\Attendance;
use Illuminate\Http\Request;
use Inertia\Inertia;

class AttendanceController extends Controller
{
    public function index(Request $request)
    {
        $perPage = $request->get('per_page', 10);
        $query = Attendance::with('teacher')->orderBy('date', 'desc')->orderBy('time', 'desc');

        if ($status = $request->get('status')) {
            $query->where('status', $status);
        }

        if ($date = $request->get('date')) {
            $query->whereDate('date', $date);
        }

        $attendances = $query->paginate($perPage)->withQueryString();

        return Inertia::render('Attendance/Index', [
            'attendances' => $attendances,
            'filters' => $request->only(['status', 'date']),
        ]);
    }

    public function show(Attendance $attendance)
    {
        return Inertia::render('Attendance/Show', ['attendance' => $attendance->load('teacher')]);
    }
}
