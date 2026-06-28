<?php

namespace App\Mail;

use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Attachment;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class SendInstructorPending extends Mailable
{
    use Queueable, SerializesModels;

    /**
     * Create a new message instance.
     */

    public $user; // تعريف المتغير كـ public ليصل إليه القالب تلقائياً

    public function __construct($user)
    {
        $this->user = $user;
    }

    public function content(): Content
    {
        return new Content(
            view: 'emails.instructor_pending',
            with: [
                'name' => $this->user->first_name, // تمرير الاسم صراحة أو استخدام $user في الـ view
            ],
        );
    }
    /**
     * Get the message envelope.
     */
    public function envelope(): Envelope
    {
        return new Envelope(
            subject: 'استلمنا طلب انضمامك لأسرة ProjectsVU',
        );
    }

    /**
     * Get the message content definition.
     */


    /**
     * Get the attachments for the message.
     *
     * @return array<int, Attachment>
     */
    public function attachments(): array
    {
        return [];
    }
}
