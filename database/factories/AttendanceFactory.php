<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

/** @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Attendance> */
class AttendanceFactory extends Factory
{
    protected $model = \App\Models\Attendance::class;

    public function definition(): array
    {
        $status = fake()->randomElement(['Present', 'Late', 'Absent']);

        return [
            'teacher_id' => \App\Models\Teacher::factory(),
            'date' => now()->toDateString(),
            'time' => $status === 'Absent' ? null : fake()->time('H:i'),
            'status' => $status,
        ];
    }
}
