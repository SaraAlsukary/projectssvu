<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\User;
class InstructorController extends Controller
{
      public function index()
    {
        // جلب المستخدمين من نوع مدرس (instructor) مع ملفاتهم
        $instructors = User::where('account_type', 'instructor')
            ->with(['courseFiles','courseVideos'])
            ->withCount('courseFiles')
            ->get()
            ->map(function($user) {
                return [
                    'id' => $user->id,
                    'name' => $user->full_name,
                    'avatar' =>$user->avatar, // يمكنك استبدالها برابط صورة حقيقي
                    'phone' =>$user->phone, // يمكنك استبدالها برابط صورة حقيقي
                    'specialization' => $user->specialization, // تأكد من وجود الحقل
                    'rating' => $user->rating, // قيمة افتراضية أو من جدول التقييمات
                    'filesCount' => $user->course_files_count,
                    'files' => $user->courseFiles,
                    'videos'=>$user->courseVideos
                ];
            });

        return response()->json($instructors);
    }
    public function rate(Request $request) {
        $instructor = User::findOrFail($request->instructor_id);

        $currentRating = (float) $instructor->rating;
        $count = (int) $instructor->ratings_count; // ستحتاج لإضافة هذا الحقل في الـ Migration
        $newValue = $request->rating;

        $newAverage = (($currentRating * $count) + $newValue) / ($count + 1);

        $instructor->update([
            'rating' => round($newAverage, 1),
            'ratings_count' => $count + 1
        ]);

        return response()->json(['new_rating' => $instructor->rating]);
    }
}
