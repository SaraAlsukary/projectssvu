<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('subscriptions', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->onDelete('cascade'); // ✅ ضروري جداً
            $table->foreignId('plan_id')->constrained()->onDelete('cascade'); // ✅ ربط الباقة
            $table->string('status')->default('pending'); // active, pending, expired
            $table->timestamp('starts_at')->nullable();
            $table->timestamp('expires_at')->nullable(); // ✅ تاريخ انتهاء الاشتراك
            $table->integer('downloads_used')->default(0);
            $table->integer('views_used')->default(0);
                        // أضف هذه الحقول لجدول المشتريات والاشتراكات
            $table->string('transaction_id')->nullable()->unique(); // رقم العملية الفريد الخاص بنظامك أو ببوابة الدفع
            $table->string('payment_channel')->nullable(); // الحساب أو الطريقة (مثلا: سيريتل كاش، إم تي إن كاش)
            $table->timestamp('confirmed_at')->nullable(); // وقت التأكيد الفعلي للدفع
            $table->timestamps();
        });
    }
    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('subscriptions');
    }
};
