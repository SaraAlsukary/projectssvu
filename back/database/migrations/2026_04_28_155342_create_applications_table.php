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
    Schema::create('applications', function (Blueprint $table) {
        $table->id();
        $table->string('id_photo'); // مسار صورة الهوية
        $table->string('personal_photo'); // مسار صورة الشخصية
        $table->string('certificate_photo'); // مسار صورة الشهادة
        $table->foreignId('user_id')->constrained()->onDelete('cascade'); // الطالب المتقدم
        $table->string('program_name'); // الرغبة الأولى/التخصص
        $table->decimal('high_school_score', 5, 2); // مجموع الطالب في البكالوريا
        $table->string('high_school_branch'); // الفرع (علمي، أدبي، مهني)
        $table->enum('status', ['pending', 'accepted', 'rejected'])->default('pending'); // حالة الطلب
        $table->timestamps();

        // منع الطالب من التقديم مرتين في نفس المفاضلة
        $table->unique(['user_id']);
    });
}

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('applications');
    }
};
