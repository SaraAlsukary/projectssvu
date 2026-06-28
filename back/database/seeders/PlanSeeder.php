<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Plan;

class PlanSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $plans = [
            [
                'name' => 'الباقة الفضية',
                'price' => 25000, // السعر بالليرة السورية
                'duration_in_days' => 30, // شهر واحد
                'description' => 'مخصصة للمراجعة السريعة قبل الامتحان. تتيح لك تحميل 15 ملفاً ومشاهدة 15 فيديو.',
                'downloads_quota' => 15,
                'views_quota' => 15,
            ],
            [
                'name' => 'الباقة الذهبية',
                'price' => 60000,
                'duration_in_days' => 90, // 3 أشهر (فصل دراسي)
                'description' => 'الباقة المثالية للفصل الدراسي العادي. تتيح لك تحميل 50 ملفاً ومشاهدة 50 فيديو.',
                'downloads_quota' => 50,
                'views_quota' => 50,
            ],
            [
                'name' => 'الباقة الماسية',
                'price' => 100000,
                'duration_in_days' => 180, // 6 أشهر
                'description' => 'وصول لامحدود للملفات والفيديوهات طوال العام. تمنحك راحة البال التامة.',
                'downloads_quota' => null, // لامحدود
                'views_quota' => null, // لامحدود
            ],
        ];

        foreach ($plans as $plan) {
            Plan::create($plan);
        }
    }
}
