<?php
/* SK SOLUCIONES - BLINDADO SECURITY HANDLER V13.0 */
header('Content-Type: application/json; charset=utf-8');
header("X-Content-Type-Options: nosniff");
header("X-Frame-Options: DENY");
header("Referrer-Policy: strict-origin-when-cross-origin");

// Block direct browser access (only allow AJAX POST)
if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    http_response_code(405);
    die(json_encode(["status" => "error", "message" => "Method Not Allowed."]));
}

// Rate limiting via session
session_start();
$now = time();
$cooldown = 30; // seconds between submissions
if (isset($_SESSION['last_submit']) && ($now - $_SESSION['last_submit']) < $cooldown) {
    http_response_code(429);
    die(json_encode(["status" => "error", "message" => "Demasiadas solicitudes. Intente en $cooldown segundos."]));
}

$data = json_decode(file_get_contents("php://input"), true);

if (!$data || !is_array($data)) {
    http_response_code(400);
    die(json_encode(["status" => "error", "message" => "Invalid request payload."]));
}

// 1. HONEYPOT & BOT PROTOCOL
if (!empty($data['hp_check'])) {
    http_response_code(403);
    die(json_encode(["status" => "error", "message" => "Security Violation: Automated activity detected."]));
}

// 2. INDUSTRIAL GRADE SANITIZATION
$name = htmlspecialchars(strip_tags(substr($data['name'] ?? '', 0, 120)), ENT_QUOTES, 'UTF-8');
$email = filter_var(substr($data['email'] ?? '', 0, 120), FILTER_SANITIZE_EMAIL);
$subject = htmlspecialchars(strip_tags(substr($data['subject'] ?? '', 0, 100)), ENT_QUOTES, 'UTF-8');
$message = htmlspecialchars(strip_tags(substr($data['message'] ?? '', 0, 2000)), ENT_QUOTES, 'UTF-8');

// 3. VALIDATION
if (empty($name) || mb_strlen($name) < 2) {
    http_response_code(400);
    die(json_encode(["status" => "error", "message" => "Nombre inválido o demasiado corto."]));
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    die(json_encode(["status" => "error", "message" => "Correo electrónico no válido."]));
}

if (empty($subject)) {
    http_response_code(400);
    die(json_encode(["status" => "error", "message" => "Seleccione un tipo de servicio."]));
}

if (empty($message) || mb_strlen($message) < 10) {
    http_response_code(400);
    die(json_encode(["status" => "error", "message" => "Descripción demasiado corta. Mínimo 10 caracteres."]));
}

// 4. Additional security: block suspicious patterns
$suspiciousPatterns = ['<script', 'javascript:', 'onclick=', 'onerror=', 'UNION SELECT', 'DROP TABLE'];
foreach ($suspiciousPatterns as $pattern) {
    if (stripos($message, $pattern) !== false || stripos($name, $pattern) !== false) {
        http_response_code(403);
        die(json_encode(["status" => "error", "message" => "Contenido no permitido detectado."]));
    }
}

// 5. Case Setup
$to = "info@sksolucionespracticas.com";
$email_subject = "GENESIS SECURE INTAKE: " . $subject;

// 6. Secure Email Construction
$body = "SK SOLUCIONES PRÁCTICAS - HIGH PRIORITY SECURITY REPORT\n";
$body .= "TIMESTAMP: " . date("Y-m-d H:i:s") . "\n";
$body .= "ORIGIN_IP: " . ($_SERVER['REMOTE_ADDR'] ?? 'UNKNOWN') . "\n";
$body .= "USER_AGENT: " . substr(($_SERVER['HTTP_USER_AGENT'] ?? 'UNKNOWN'), 0, 200) . "\n";
$body .= "--------------------------------------------------\n";
$body .= "VERIFIED DATA:\n";
$body .= "CLIENTE: $name\n";
$body .= "CANAL: $email\n";
$body .= "ASUNTO: $subject\n\n";
$body .= "TECHNICAL REQUIREMENT:\n";
$body .= "$message\n";
$body .= "--------------------------------------------------\n";
$body .= "END OF TRANSMISSION.";

// 7. Hardened Headers
$headers = "From: system-security@sksolucionespracticas.com\r\n";
$headers .= "Reply-To: " . filter_var($email, FILTER_SANITIZE_EMAIL) . "\r\n";
$headers .= "X-Priority: 1 (Highest)\r\n";
$headers .= "X-Mailer: SK_FORENSIC_CORE_V13\r\n";
$headers .= "MIME-Version: 1.0\r\n";
$headers .= "Content-Type: text/plain; charset=UTF-8\r\n";

// 8. Execution
if (mail($to, $email_subject, $body, $headers)) {
    $_SESSION['last_submit'] = $now; // Set rate limit
    echo json_encode(["status" => "success", "message" => "Radicación exitosa. Canal seguro establecido con la central."]);
} else {
    // Log error internally
    error_log("SK Contact Form Error: Failed to send email from $email at " . date("Y-m-d H:i:s"));
    http_response_code(500);
    echo json_encode(["status" => "error", "message" => "Error de transmisión. Intente nuevamente o contacte por WhatsApp."]);
}
?>
