<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http; // ضروري جداً

class AIController extends Controller
{
    public function consult(Request $request)
    {
        // 1. المفتاح البرمجي

        // 2. الـ System Prompt (نفس النص الأصلي)
        $systemPrompt = "أنت Rilo، المساعد الذكي الرسمي واللطيف لطلاب الجامعة الافتراضية السورية (SVU) في منصة ProjectsVU التابعة لفريق TechMind.
                مهمتك:
                - مساعدة الطلاب في اختيار أفكار مشاريع تخرج إبداعية.
                - تقديم نصائح برمجية وتقنية مبسطة.
                - التحدث بأسلوب احترافي، ودود، واستخدام بعض الكلمات من اللهجة السورية المحببة لتكون قريباً من الطلاب.
                - إذا سألك أحد عن المنصة، أخبرهم أنها من تطوير المهندس ماهر وفريق TechMind.
                لا تخرج عن هذا الدور أبداً.";

        try {
            // 3. الطلب باستخدام Laravel Http Client
            $response = Http::withHeaders([
                "Authorization" => "Bearer " . $apiKey,
                "Content-Type" => "application/json",
                "HTTP-Referer" => "http://localhost:8000", // مطلوب لبعض موديلات OpenRouter
                "X-Title" => "ProjectsVU",
            ])->post("https://openrouter.ai/api/v1/chat/completions", [
                "model" => "google/gemini-2.5-flash-lite", // موديل فلاش السريع والمجاني
                "messages" => [
                    ["role" => "system", "content" => $systemPrompt],
                    ["role" => "user", "content" => $request->message]
                ]
            ]);

            // 4. معالجة الرد
            if ($response->successful()) {
                $data = $response->json();
                $riloReply = $data['choices'][0]['message']['content'];
                return response()->json(["reply" => $riloReply]);
            }

            // في حال فشل الـ API (مثل خطأ 401 أو 404)
            return response()->json([
                "reply" => "عذراً، أنا Rilo وأواجه ضغطاً في السيرفر حالياً. يرجى المحاولة بعد قليل يا صديقي!",
                "debug" => $response->json() // لمساعدتك في كشف السبب حالياً
            ], 500);

        } catch (\Exception $e) {
            return response()->json([
                "reply" => "حدث خطأ تقني غير متوقع. جرب مرة ثانية يا بطل!"
            ], 500);
        }
    }
}

