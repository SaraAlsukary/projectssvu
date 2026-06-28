<?php

namespace App\Http\Controllers;

use App\Models\Course;
use App\Models\Purchase;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Storage;
class CourseController extends Controller
{
    // عرض قائمة الدورات
    public function index()
    {
        return Course::latest()->get();
    }

    // إضافة دورة جديدة
    public function store(Request $request)
    {
       $validated = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'required',
            'price' => 'required|numeric|min:0',
            'start_date' => 'required|date', // <--- إضافة التحقق من التاريخ
            'image' => 'required|image|mimes:jpeg,png,jpg|max:2048',
        ]);

        // رفع الصورة
        if ($request->hasFile('image')) {
            $path = $request->file('image')->store('courses', 'public');
            $validated['image_path'] = $path;
        }

        return Course::create($validated);
    }

    // تحديث دورة
    public function update(Request $request, $id)
    {
        $course = Course::findOrFail($id);

        $validated = $request->validate([
            'title' => 'sometimes|string|max:255',
            'description' => 'sometimes',
            'price' => 'sometimes|numeric',
            'start_date' => 'sometimes|date', // <--- إضافة التحقق من التاريخ
            'image' => 'nullable|image|mimes:jpeg,png,jpg|max:2048',
        ]);

        if ($request->hasFile('image')) {
            // حذف الصورة القديمة
            Storage::disk('public')->delete($course->image_path);
            $validated['image_path'] = $request->file('image')->store('courses', 'public');
        }

        $course->update($validated);
        return $course;
    }

    // حذف دورة
    public function destroy($id)
    {
        $course = Course::findOrFail($id);
        Storage::disk('public')->delete($course->image_path);
        $course->delete();
        return response()->json(['message' => 'تم حذف الدورة بنجاح']);
    }
    // 1. عرض جميع الدورات المتاحة
    public function indexStudent()
    {
        return Course::where('is_published', true)->get();
    }

    // 2. عرض تفاصيل دورة محددة
    public function show($id)
    {
        return Course::findOrFail($id);
    }

    // 3. شراء الدورة (هنا نستخدم المنطق الذي ناقشناه)
    public function purchase(Request $request, $id)
    {
        $course = Course::findOrFail($id);
        $user = Auth::user();

        // التأكد من عدم شراء الدورة مسبقاً
        $alreadyPurchased = Purchase::where('user_id', $user->id)
            ->where('purchasable_type', Course::class)
            ->where('purchasable_id', $course->id)
            ->where('status', 'completed')
            ->exists();

        if ($alreadyPurchased) {
            return response()->json(['message' => 'لقد قمت بشراء هذه الدورة مسبقاً'], 400);
        }

        // إنشاء سجل الطلب بحالة pending
        $purchase = Purchase::create([
            'user_id' => $user->id,
            'purchasable_type' => Course::class,
            'purchasable_id' => $course->id,
            'price' => $course->price,
            'status' => 'pending'
        ]);

        // هنا ستستدعي بوابة الدفع (شام كاش) وتمرر لها $purchase->id
        // return $this->shameCashService->initiate($purchase);

        return response()->json(['message' => 'تم إنشاء طلب الشراء، بانتظار الدفع', 'purchase_id' => $purchase->id]);
    }
}
