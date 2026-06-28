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
        Schema::create('videos', function (Blueprint $table) {
            $table->id();
            $table->foreignId('instructor_id')->constrained('users')->onDelete('cascade');
            $table->string('title');
            $table->string('video_path'); // مسار الفيديو على السيرفر أو رابط خارجي (Vimeo/YouTube)
            $table->string('duration')->nullable(); // مدة الفيديو
            $table->boolean('is_free')->default(false); // هل هذا الفيديو مجاني للمشاهدة حتى لو الكورس مدفوع؟
            $table->integer('views')->default(0);
            $table->decimal('price', 10, 2)->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('course_videos');
    }
};
