<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\User;
use Illuminate\Support\Facades\Hash;
class AdminSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        User::create([
            'full_name' => 'مدير المنصة',
            'email' => 'projectssvu@gmail.com', // ضع إيميلك هنا
            'password' => Hash::make('admin123456'), // ضع كلمة السر الخاصة بك
            'account_type' => 'admin', // تأكد أن هذا النوع مسموح به في قاعدة البيانات
            'status' => 'active',
            'email_verified_at' => now(), // تفعيل الإيميل تلقائياً
        ]);

        $this->command->info('Admin account created successfully!');
    }
}
