<?php

// app/Http/Controllers/Api/AuthController.php
namespace App\Http\Controllers;
use Illuminate\Validation\Rules\Password;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\ValidationException;
use Illuminate\Support\Facades\Mail;
use App\Mail\SendOtpMail;
use App\Mail\SendResetOtpMail;
use App\Mail\SendInstructorPending;
class AuthController extends Controller {

    // تسجيل مستخدم جديد (طالب أو معلم)
    public function register(Request $request) {
        $request->validate([
            'full_name' => 'required|string|max:255',
            'email' => 'required|string|email|unique:users',
            'password' => 'required|string|min:8',
            'account_type' => 'required|in:student,instructor'
        ]);



        $otp = rand(100000,999999);
        $user = User::where('email', $request->email)->first();
        $is_active = ($request->account_type === 'student');
        if ($user) {
            // 👇 المستخدم موجود
            if ($user->email_verified_at) {
                return response()->json([
                    'message' => 'الايميل مسجل من قبل. بإمكانك تسجيل الدخول.'
                ], 400);
            }

            // 👇 غير مفعل → نكمل عليه
            $user->update([
                 'full_name' => $request->full_name,
                 'email' => $request->email,
                 'password' => Hash::make($request->password),
                 'account_type' => $request->account_type,
                 'otp'=>$otp,
                 "specialization"=> $request->specialization,
                 'otp_expires_at'=>now()->addMinutes(10) // optional
            ]);

        } else {

              $user = User::create([
                            'full_name' => $request->full_name,
                            'email' => $request->email,
                            'password' => Hash::make($request->password),
                            'account_type' => $request->account_type,
                            'otp'=>$otp,
                            "specialization"=> $request->specialization,
                            'status'=>$is_active?'active':'pending',
                            'otp_expires_at'=>now()->addMinutes(10)
                    ]);
        }

        Mail::to($user->email)->send(new SendOtpMail($otp));

        return response()->json([
            'message'=>'تم تسجيلك في موقعنا يرجى ادخال رمز التحقق لتأكيد الحساب.',
            'email'=>$user->email
            ]);

    }
    // 🔹 Verify OTP
    public function verifyOtp(Request $request)
    {
        $request->validate([
            'email'=>'required|email',
            'otp'=>'required'
        ]);

        $user = User::where('email',$request->email)->first();

        if(!$user) return response()->json(['message'=>'User not found'],404);

        if($user->otp !== $request->otp)
            return response()->json(['message'=>'Invalid OTP'],400);

        if(now()->gt($user->otp_expires_at))
            return response()->json(['message'=>'OTP expired'],400);

        $user->email_verified_at = now();
        $user->otp = null;
        $user->otp_expires_at = null;
        $user->save();
        $token = $user->createToken('token')->plainTextToken;
        if ($user->account_type === 'instructor') {
            try {
                // استخدام الـ Mailable الجديد وتمرير كائن المستخدم له
                Mail::to($user->email)->send(new SendInstructorPending($user));
            } catch (\Exception $e) {
                \Log::error("Email failed: " . $e->getMessage());
            }
        }
        return response()->json([
            'message'=>'تم التحقق من الايميل وانشاء الحساب',
            'token' => $token,
            'user' => $user
        ]);
    }
    public function profile (){
        return auth()->user();
    }
    // تسجيل الدخول
     public function login(Request $request)
    {
        $request->validate([
            'email'=>'required',
            'password'=>'required'
        ]);

        $user = User::where('email',$request->email)->first();

        if(!$user || !Hash::check($request->password,$user->password))
            return response()->json(['message'=>'Invalid credentials'],401);

        if(!$user->email_verified_at)
            return response()->json(['message'=>'Verify email first'],403);

        $token = $user->createToken('token')->plainTextToken;

        return response()->json([
            'token'=>$token,
            'user'=>$user
        ]);
    }
     // 🔹 Resend OTP
    public function resendOtp(Request $request)
    {
        $user = User::where('email',$request->email)->first();

        if(!$user) return response()->json(['message'=>'User not found'],404);

        $otp = rand(100000,999999);

        $user->otp = $otp;
        $user->otp_expires_at = now()->addMinutes(10);
        $user->save();

        Mail::to($user->email)->send(new SendOtpMail($otp));

        return response()->json(['message'=>'OTP resent']);
    }

    // 🔹 Logout
    public function logout(Request $request)
    {
        $request->user()->tokens()->delete();
        return response()->json(['message'=>'Logged out']);
    }


    public function forgotPassword(Request $request)
    {
        $request->validate([
            'email' => 'required|email'
        ]);

        $user = User::where('email', $request->email)->first();

        if (!$user) {
            return response()->json(['message' => 'User not found'], 404);
        }

        $otp = rand(100000, 999999);

        $user->reset_otp = $otp;
        $user->reset_otp_expires_at = now()->addMinutes(10);
        $user->save();

        Mail::to($user->email)->send(new SendResetOtpMail($otp));

        return response()->json([
            'message' => 'Reset code sent to email',
            "email"=>$user->email
        ]);
    }
    public function verifyResetOtp(Request $request)
    {
        $request->validate([
            'email' => 'required|email',
            'otp' => 'required'
        ]);

        $user = User::where('email', $request->email)->first();

        if (!$user) {
            return response()->json(['message' => 'User not found'], 404);
        }

        if ($user->reset_otp !== $request->otp) {
            return response()->json(['message' => 'Invalid OTP'], 400);
        }

        if (now()->gt($user->reset_otp_expires_at)) {
            return response()->json(['message' => 'OTP expired'], 400);
        }

        return response()->json([
            'message' => 'OTP verified successfully',
            'email' => $user->email,
            'token' => $user->createToken('reset-token')->plainTextToken,
            'otp'=> $user->reset_otp
        ]);
    }
        public function resetPassword(Request $request)
    {
        $request->validate([
            'email' => 'required|email',
            'otp' => 'required',
            'password' => 'required|min:8|confirmed'
        ]);

        $user = User::where('email', $request->email)->first();

        if (!$user) {
            return response()->json(['message' => 'User not found'], 404);
        }

        if ($user->reset_otp !== $request->otp) {
            return response()->json(['message' => 'Invalid OTP'], 400);
        }

        if (now()->gt($user->reset_otp_expires_at)) {
            return response()->json(['message' => 'OTP expired'], 400);
        }

        $user->password = Hash::make($request->password);

        $user->reset_otp = null;
        $user->reset_otp_expires_at = null;

        $user->save();

        return response()->json([
            'message' => 'Password reset successfully'
        ]);
    }

public function verifyPassword(Request $request) {
    $request->validate(['password' => 'required']);

    if (!Hash::check($request->password, $request->user()->password)) {
        return response()->json(['message' => 'كلمة المرور الحالية غير صحيحة'], 422);
    }

    return response()->json(['message' => 'تم التحقق بنجاح']);
}

public function changePassword(Request $request) {
    $request->validate([
        'current_password' => 'required',
        'password' => ['required', 'confirmed', Password::defaults()],
    ]);

    $user = $request->user();

    if (!Hash::check($request->current_password, $user->password)) {
        return response()->json(['message' => 'كلمة المرور الحالية غير صحيحة'], 422);
    }

    $user->update([
        'password' => Hash::make($request->password)
    ]);

    return response()->json(['message' => 'تم تغيير كلمة المرور بنجاح']);
}
    public function updateAvatar(Request $request)
    {
        $request->validate(['avatar' => 'required|image']);

        $user = auth()->user();

        if ($request->hasFile('avatar')) {
            // حذف الصورة القديمة إذا وجدت
            if ($user->avatar) {
                Storage::disk('public')->delete($user->avatar);
            }

            // تخزين الصورة الجديدة
            $path = $request->file('avatar')->store('avatars', 'public');

            // تحديث قاعدة البيانات
            $user->update(['avatar' => $path]);
        }

        return response()->json(['message' => 'تم تحديث الصورة', 'path' => asset('storage/' . $path)]);
    }
}
