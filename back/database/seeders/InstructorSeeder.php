<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\User;
use Illuminate\Support\Facades\Hash;
class InstructorSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        User::create([
            'full_name' => 'معلم في المنصة',
            'email' => 'saras2002098@gmail.com', // ضع إيميلك هنا
            'password' => Hash::make('Soso@2424'), // ضع كلمة السر الخاصة بك
            'specialization' =>'ITE', // ضع كلمة السر الخاصة بك
            'account_type' => 'instructor', // تأكد أن هذا النوع مسموح به في قاعدة البيانات
            'status' => 'active',
            'email_verified_at' => now(), // تفعيل الإيميل تلقائياً
        ]);

        $this->command->info('Instructor account created successfully!');
    }
}
