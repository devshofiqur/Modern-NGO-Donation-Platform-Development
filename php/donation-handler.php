<?php
/**
 * donation-handler.php
 * ---------------------------------------------------------------------
 * Masarat — Donation processing backend stub.
 *
 * STATUS: This is a scaffold that documents the request/response shape
 * the front-end's #donateForm should talk to. It validates input and
 * returns a mock response — it does NOT move money. Wiring a payment
 * gateway requires real merchant accounts and API keys that only you
 * can provide, so this file is intentionally left as a clear, safe
 * starting point rather than a half-working payment integration.
 *
 * TO MAKE THIS LIVE (typical path with Stripe, which covers cards,
 * Apple Pay and Google Pay through one API):
 *   1. composer require stripe/stripe-php
 *   2. Create a Stripe PaymentIntent for $amount in create_payment_intent()
 *      below, using your secret key from an environment variable
 *      (never commit it to source control).
 *   3. On the front end, use Stripe.js + the Payment Request Button to
 *      confirm the PaymentIntent — that single flow covers cards, Apple
 *      Pay and Google Pay without separate integrations.
 *   4. For a local/regional payment gateway, follow that provider's own
 *      server-side SDK in place of Stripe's.
 *   5. On a confirmed webhook from the gateway (not just this endpoint),
 *      write the donation to your database, then trigger
 *      send_receipt_email() with a real mailer.
 *   6. Add CSRF protection, rate limiting, and amount/currency validation
 *      before accepting real payments.
 * ---------------------------------------------------------------------
 */

header('Content-Type: application/json');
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

$name      = clean_input($_POST['name'] ?? '');
$email     = clean_input($_POST['email'] ?? '');
$amount    = (float) ($_POST['amount'] ?? 0);
$frequency = in_array($_POST['frequency'] ?? '', ['once', 'monthly'], true) ? $_POST['frequency'] : 'once';
$projectId = clean_input($_POST['project_id'] ?? 'any');
$method    = clean_input($_POST['payment_method'] ?? 'card');

$errors = [];
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) { $errors[] = 'email_invalid'; }
if ($amount <= 0) { $errors[] = 'amount_invalid'; }

if (!empty($errors)) {
    http_response_code(422);
    echo json_encode(['ok' => false, 'errors' => $errors]);
    exit;
}

/**
 * create_payment_intent()
 * Replace with a real Stripe (or other gateway) call, e.g.:
 *
 *   \Stripe\Stripe::setApiKey(getenv('STRIPE_SECRET_KEY'));
 *   $intent = \Stripe\PaymentIntent::create([
 *       'amount'   => (int) round($amount * 100), // smallest currency unit
 *       'currency' => 'usd',
 *       'metadata' => ['project_id' => $projectId, 'frequency' => $frequency],
 *   ]);
 *   return $intent->client_secret;
 */
function create_payment_intent(float $amount, string $method, string $projectId): string {
    // STUB — return a fake reference so the demo flow has something to show.
    return 'demo_pi_' . bin2hex(random_bytes(8));
}

/**
 * send_receipt_email()
 * Wire this to the same mailer used in contact-handler.php once you have
 * SMTP/API credentials configured.
 */
function send_receipt_email(string $name, string $email, float $amount, string $frequency): bool {
    error_log("[donation-handler stub] Receipt due to $name <$email> for $$amount ($frequency)");
    return true;
}

$reference = create_payment_intent($amount, $method, $projectId);
send_receipt_email($name, $email, $amount, $frequency);

echo json_encode([
    'ok'        => true,
    'demo'      => true,
    'reference' => $reference,
    'message'   => 'This is a demo response. No real payment was processed — connect a gateway per the comments in this file before going live.',
]);
