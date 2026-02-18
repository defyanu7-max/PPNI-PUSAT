<?php

namespace Database\Seeders;

use App\Models\StudentAttendance;
use App\Models\Student;
use Illuminate\Database\Seeder;

class StudentAttendanceSeeder extends Seeder
{
    public function run(): void
    {
        Student::all()->each(function (Student $student) {
            $status = \Illuminate\Support\Arr::random(['Present', 'Present', 'Late', 'Absent']);

            StudentAttendance::create([
                'student_id' => $student->id,
                'date' => now()->toDateString(),
                'time' => $status === 'Absent' ? null : now()->subMinutes(rand(0, 30))->format('H:i'),
                'status' => $status,
            ]);
        });

        StudentAttendance::factory()->count(20)->create();
    }
}
