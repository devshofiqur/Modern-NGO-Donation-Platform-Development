<?php
/**
 * contact-handler.php
 * ---------------------------------------------------------------------
 * Masarat — Contact form backend stub.
 *
 * STATUS: This is a scaffold, not a wired backend. It shows the shape of
 * the handler the front-end's #contactForm should POST to once you have
 * real hosting with PHP + a mail service. It does NOT send email yet.
 *
 * TO MAKE THIS LIVE:
 *   1. Point the form's `action` attribute (or a fetch() call from
 *      js/script.js) to this file's URL, e.g. POST /php/contact-handler.php
 *   2. Install PHPMailer (or use your host's mail() / an API like
 *      SendGrid / Mailgun / Amazon SES) and fill in send_notification().
 *   3. Add CSRF protection (a hidden token tied to the user's session)
 *      before going live — this stub does not include one.
 *   4. Configure spam protection (hCaptcha/reCAPTCHA or a honeypot field).
 *   5. Set real environment variables for SMTP/API credentials — never
 *      hardcode secrets in this file.
 * ---------------------------------------------------------------------
 */

header('Content-Type: application/json');

// In production, restrict this to your real domain instead of '*'.
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'error' => 'Method not allowed']);
    exit;
}

function clean_input(string $value): string {
    return htmlspecialchars(trim($value), ENT_QUOTES, 'UTF-8');
}

$name    = clean_input($_POST['name'] ?? '');
$email   = clean_input($_POST['email'] ?? '');
$subject = clean_input($_POST['subject'] ?? '');
$message = clean_input($_POST['message'] ?? '');

$errors = [];
if ($name === '') { $errors[] = 'name_required'; }
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) { $errors[] = 'email_invalid'; }
if ($message === '') { $errors[] = 'message_required'; }

if (!empty($errors)) {
    http_response_code(422);
    echo json_encode(['ok' => false, 'errors' => $errors]);
    exit;
}

/**
 * send_notification()
 * Replace this with a real mail call. Example using PHPMailer:
 *
 *   require 'vendor/autoload.php';
 *   $mail = new PHPMailer\PHPMailer\PHPMailer(true);
 *   $mail->isSMTP();
 *   $mail->Host       = getenv('SMTP_HOST');
 *   $mail->SMTPAuth   = true;
 *   $mail->Username   = getenv('SMTP_USER');
 *   $mail->Password   = getenv('SMTP_PASS');
 *   $mail->SMTPSecure = PHPMailer\PHPMailer\PHPMailer::ENCRYPTION_STARTTLS;
 *   $mail->Port       = 587;
 *   $mail->setFrom('no-reply@masarat.org', 'Masarat Website');
 *   $mail->addAddress('info@masarat.org');
 *   $mail->Subject = "New contact form message: $subject";
 *   $mail->Body    = "From: $name <$email>\n\n$message";
 *   $mail->send();
 */
function send_notification(string $name, string $email, string $subject, string $message): bool {
    // STUB — wire up real mail delivery here before going live.
    error_log("[contact-handler stub] New message from $name <$email>: $subject");
    return true;
}

$sent = send_notification($name, $email, $subject, $message);

if ($sent) {
    echo json_encode(['ok' => true]);
} else {
    http_response_code(500);
    echo json_encode(['ok' => false, 'error' => 'send_failed']);
}
