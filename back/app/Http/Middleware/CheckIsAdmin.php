<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class CheckIsAdmin
{
    /**
     * Handle an incoming request.
     *
     * @param  Closure(Request): (Response)  $next
     */
        public function handle(Request $request, Closure $next)
    {
        // تأكد أن الحقل يسمى role أو account_type حسب تصميم جدولك
        if (auth()->user() && auth()->user()->account_type === 'admin') {
            return $next($request);
        }

        return response()->json(['message' => 'غير مصرح لك بالدخول.'], 403);
    }
}
