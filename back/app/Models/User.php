<?php

namespace App\Models;
// أضف هذا السطر فوق مع باقي الاستدعاءات
use Illuminate\Database\Eloquent\Casts\Attribute;
// use Illuminate\Contracts\Auth\MustVerifyEmail;
use Database\Factories\UserFactory;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;
use App\Models\CourseFile;
use App\Models\Video;
use App\Models\Subscription;
use App\Models\Application;
use Illuminate\Database\Eloquent\Relations\HasOne;
class User extends Authenticatable
{
    /** @use HasFactory<UserFactory> */
    use HasFactory, Notifiable;
    use HasApiTokens;
    /**
     * The attributes that are mass assignable.
     *
     * @var list<string>
     */


    protected $fillable = [
        'full_name', 'email', 'password',
        'account_type','phone', 'rating',
        'avatar',
        'specialization', 'status', 'otp', 'otp_expires_at',
        'reset_otp', 'reset_otp_expires_at'];
    // المدرس لديه العديد من الملفات
    public function courseFiles() {
        return $this->hasMany(CourseFile::class, 'instructor_id');
    }
        public function application(): HasOne
    {
        return $this->hasOne(Application::class, 'user_id');
    }
    // messages
        public function sentMessages()
    {
        return $this->hasMany(Message::class, 'sender_id');
    }

    // لجلب الرسائل المستلمة
    public function receivedMessages()
    {
        return $this->hasMany(Message::class, 'receiver_id');
    }

    // علاقة تجمع كل الرسائل (سواء أرسل أو استقبل) لسهولة التعامل مع المحادثات
    public function messages()
    {
        return Message::where('sender_id', $this->id)
                    ->orWhere('receiver_id', $this->id);
    }

    /**
     * The attributes that should be hidden for serialization.
     *
     * @var list<string>
     */
    protected $hidden = [
        'password',
        'remember_token',
    ];

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'password' => 'hashed',
        ];
    }
        // User.php Model
    public function getAvatarUrlAttribute()
    {
        return $this->avatar ? asset('storage/' . $this->avatar) : asset('images/default-avatar.png');
    }
    // new


    // فيديوهات المعلم
    public function courseVideos()
    {
        return $this->hasMany(Video::class, 'instructor_id');
    }

    // اشتراكات الطالب
    public function subscriptions()
    {
        return $this->hasMany(Subscription::class, 'user_id');
    }
    protected function avatar(): Attribute
    {
        return Attribute::make(
            get: fn ($value) => $value ? asset('storage/' . $value) : null,
        );
    }
    // 💡 دالة مساعدة سحرية للتحقق مما إذا كان الطالب يمتلك اشتراكاً فعالاً
    public function hasActiveSubscription()
    {
        return $this->subscriptions()
            ->where('status', 'active')
            ->where('expires_at', '>', now())
            ->exists();
    }
}
