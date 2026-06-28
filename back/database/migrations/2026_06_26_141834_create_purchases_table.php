<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up()
    {
        Schema::create('purchases', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            // هذه الدالة ستنشئ حقلين: purchasable_type (لتحديد هل هو فيديو أم ملف) و purchasable_id (رقم الـ ID)
            $table->morphs('purchasable');
            $table->decimal('price', 10, 2)->default(0);
            $table->string('status')->default('pending'); // pending, completed, failed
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
        Schema::dropIfExists('purchases');
    }
};
