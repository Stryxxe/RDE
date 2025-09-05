<?php

namespace Database\Seeders;

use App\Models\User;
use App\Models\Role;
// use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // User::factory(10)->create();

        User::table('users')->insert([
            ['firstName' => 'RDD'],
            ['lastName' => 'CM'],
            ['email' => 'Proponent'],
            ['password' => 'OP'],
            ['departmentID' => 'USUORU'],
            ['userRolesID' => 'Admin'],

        ]);
        Role::table('user_roles')->insert([
            ['userRole' => 'RDD'],
            ['userRole' => 'CM'],
            ['userRole' => 'Proponent'],
            ['userRole' => 'OP'],
            ['userRole' => 'USUORU'],
            ['userRole' => 'Admin'],
            ['userRole' => 'Reviewer'],
        ]);
    }
}
