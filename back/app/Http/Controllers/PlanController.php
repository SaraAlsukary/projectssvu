<?php

namespace App\Http\Controllers;

use App\Models\Plan;
use Illuminate\Http\Request;

class PlanController extends Controller
{
    // جلب جميع الباقات (متاح للعامة)
    public function index()
    {
        $plans = Plan::all();
        return response()->json($plans);
    }

    // إنشاء باقة جديدة (خاص بالآدمن)
    public function store(Request $request)
    {
        $validatedData = $request->validate([
            'name' => 'required|string|max:255',
            'price' => 'required|numeric|min:0',
            'duration_in_days' => 'required|integer|min:1',
            'description' => 'required|string',
        ]);

        $plan = Plan::create($validatedData);

        return response()->json(['message' => 'تم إنشاء الباقة بنجاح', 'plan' => $plan], 201);
    }

    // تحديث باقة (خاص بالآدمن)
    public function update(Request $request, $id)
    {
        $plan = Plan::findOrFail($id);

        $validatedData = $request->validate([
            'name' => 'required|string|max:255',
            'price' => 'required|numeric|min:0',
            'duration_in_days' => 'required|integer|min:1',
            'description' => 'nullable|string',
        ]);

        $plan->update($validatedData);

        return response()->json(['message' => 'تم تحديث الباقة بنجاح', 'plan' => $plan]);
    }

    // حذف باقة (خاص بالآدمن)
    public function destroy($id)
    {
        $plan = Plan::findOrFail($id);
        $plan->delete();

        return response()->json(['message' => 'تم حذف الباقة بنجاح']);
    }
}
