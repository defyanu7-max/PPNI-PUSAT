<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

/** @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\StudentAttendance> */
class StudentAttendanceFactory extends Factory
{
    protected $model = \App\Models\StudentAttendance::class;

    public function definition(): array
    {
        $status = fake()->randomElement(['Present', 'Late', 'Absent']);

        return [
            'student_id' => \App\Models\Student::factory(),
            'date' => now()->toDateString(),
            'time' => $status === 'Absent' ? null : fake()->time('H:i'),
            'status' => $status,
        ];
    }
}
