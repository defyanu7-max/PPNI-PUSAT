<?php

namespace App\Http\Controllers;

use App\Models\Attendance;
use App\Models\Teacher;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Schema;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index(Request $request)
    {
        // Use Eloquent queries to compute dashboard stats
        $totalTeachers = Schema::hasTable('teachers') ? Teacher::count() : 0;
        $date = now()->toDateString();

        $totalPresentToday = Schema::hasTable('attendances') ? Attendance::whereDate('date', $date)->where('status', 'Present')->count() : 0;
        $lateArrivals = Schema::hasTable('attendances') ? Attendance::whereDate('date', $date)->where('status', 'Late')->count() : 0;

        $totalStudents = Schema::hasTable('students') ? \App\Models\Student::count() : 0;
        $studentPresent = Schema::hasTable('student_attendances') ? \App\Models\StudentAttendance::whereDate('date', $date)->where('status', 'Present')->count() : 0;
        $studentLate = Schema::hasTable('student_attendances') ? \App\Models\StudentAttendance::whereDate('date', $date)->where('status', 'Late')->count() : 0;

        $totalPeople = $totalTeachers + $totalStudents;
        $percentPresent = $totalPeople > 0 ? (int) round((($totalPresentToday + $studentPresent) / $totalPeople) * 100) : 0;

        // combine recent teacher and student activities (guarded — don't query missing tables)
        $teacherRecent = Schema::hasTable('attendances') ? Attendance::with('teacher')->orderBy('created_at', 'desc')->take(10)->get()->map(function ($a) {
            return [
                'id' => 't-'.$a->id,
                'type' => 'Teacher',
                'name' => $a->teacher ? $a->teacher->name : 'Unknown',
                'time' => $a->time ? $a->time : '-',
                'status' => $a->status,
                'created_at' => $a->created_at,
            ];
        }) : collect();

        $studentRecent = Schema::hasTable('student_attendances') ? \App\Models\StudentAttendance::with('student')->orderBy('created_at', 'desc')->take(10)->get()->map(function ($a) {
            return [
                'id' => 's-'.$a->id,
                'type' => 'Student',
                'name' => $a->student ? $a->student->name : 'Unknown',
                'time' => $a->time ? $a->time : '-',
                'status' => $a->status,
                'created_at' => $a->created_at,
            ];
        }) : collect();

        $recent = $teacherRecent->concat($studentRecent)->sortByDesc('created_at')->take(10)->values();

        $data = [
            'total_teachers' => $totalTeachers,
            'total_students' => $totalStudents,
            'total_present_today' => $totalPresentToday + $studentPresent,
            'late_arrivals' => $lateArrivals + $studentLate,
            'percent_present' => $percentPresent,
            'recent_activities' => $recent,
        ];

        return Inertia::render('Dashboard', ['data' => $data]);
    }
}
