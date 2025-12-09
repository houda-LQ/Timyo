<?php

namespace Database\Seeders;

// use Illuminate\Database\Console\Seeds\WithoutModelEvents;

use App\Models\Appointment;
use App\Models\User;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        User::create([
    'name' => 'Admin',
    'email' => 'admin@timyo.com',
    'password' => bcrypt('admin123'),
    'role' => 'admin'
]);

User::factory(5)->create();
Appointment::factory(10)->create();

    }
}
