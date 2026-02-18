<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // Create an application user for testing
        User::factory()->create([
            'name' => 'Test User',
            'email' => 'test@example.com',
        ]);

        // Seed teachers, students, and attendance demo data
        $this->call([
            TeacherSeeder::class,
            AttendanceSeeder::class,
            StudentSeeder::class,
            StudentAttendanceSeeder::class,
        ]);
    }
}
