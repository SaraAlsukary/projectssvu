import Echo from 'laravel-echo';
import Pusher from 'pusher-js';

declare global {
    interface Window {
        Pusher: typeof Pusher;
    }
}

window.Pusher = Pusher;

// استخراج المفتاح وتخزينه في متغير للتأكد منه
const appKey = import.meta.env.VITE_REVERB_APP_KEY;

if (!appKey) {
    console.error("خطأ: مفتاح Reverb (VITE_REVERB_APP_KEY) غير موجود في ملف .env");
}

export const echo = new Echo({
    broadcaster: 'reverb',
    key: appKey || 'fallback_key_if_missing', // هنا المشكلة، Pusher لا يقبل قيمة فارغة
    wsHost: import.meta.env.VITE_REVERB_HOST || '127.0.0.1',
    wsPort: import.meta.env.VITE_REVERB_PORT ? parseInt(import.meta.env.VITE_REVERB_PORT) : 8080,
    wssPort: import.meta.env.VITE_REVERB_PORT ? parseInt(import.meta.env.VITE_REVERB_PORT) : 8080,
    forceTLS: (import.meta.env.VITE_REVERB_SCHEME ?? 'https') === 'https',
    enabledTransports: ['ws', 'wss'],
});
