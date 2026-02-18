<?php

namespace App\Http\Controllers;

use App\Models\Attendance;
use App\Models\StudentAttendance;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ReportController extends Controller
{
    public function index(Request $request)
    {
        $date = $request->get('date', now()->toDateString());

        $teacherPresent = Attendance::whereDate('date', $date)->where('status', 'Present')->count();
        $teacherLate = Attendance::whereDate('date', $date)->where('status', 'Late')->count();
        $teacherAbsent = Attendance::whereDate('date', $date)->where('status', 'Absent')->count();

        $studentPresent = StudentAttendance::whereDate('date', $date)->where('status', 'Present')->count();
        $studentLate = StudentAttendance::whereDate('date', $date)->where('status', 'Late')->count();
        $studentAbsent = StudentAttendance::whereDate('date', $date)->where('status', 'Absent')->count();

        return Inertia::render('Reports/Index', [
            'date' => $date,
            'teacher' => [
                'present' => $teacherPresent,
                'late' => $teacherLate,
                'absent' => $teacherAbsent,
            ],
            'student' => [
                'present' => $studentPresent,
                'late' => $studentLate,
                'absent' => $studentAbsent,
            ],
        ]);
    }
}
