<?php

namespace Database\Seeders;

use App\Models\Attendance;
use App\Models\Teacher;
use Illuminate\Database\Seeder;

class AttendanceSeeder extends Seeder
{
    public function run(): void
    {
        // For each teacher, create today's attendance with some variation
        Teacher::all()->each(function (Teacher $teacher, $index) {
            $status = \Illuminate\Support\Arr::random(['Present', 'Present', 'Late', 'Absent']);

            Attendance::create([
                'teacher_id' => $teacher->id,
                'date' => now()->toDateString(),
                'time' => $status === 'Absent' ? null : now()->subMinutes(rand(0, 30))->format('H:i'),
                'status' => $status,
            ]);
        });

        // Also add a few recent activities for demo
        Attendance::factory()->count(10)->create();
    }
}
