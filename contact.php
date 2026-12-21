<?php
/**
 * ODISEACLOUD - Procesador Seguro de Formulario de Contacto
 * Con protección multicapa contra bots, scripts automatizados y spam
 */

require_once __DIR__ . '/mailer.php';
header('Content-Type: application/json; charset=UTF-8');
header('X-Robots-Tag: noindex, nofollow, noarchive');
header('Cache-Control: no-store, no-cache, must-revalidate');
date_default_timezone_set('America/Lima');

// Idioma de las respuestas: el formulario de /en/contact/ envía lang=en.
$is_en = (($_POST['lang'] ?? $_GET['lang'] ?? 'es') === 'en');
function tr(string $es): string {
    global $is_en;
    if (!$is_en) return $es;
    static $en = [
        'El formulario no está disponible temporalmente.' => 'The form is temporarily unavailable.',
        'Método no permitido.' => 'Method not allowed.',
        'Has enviado varias consultas recientemente. Por favor espera unos minutos o comunícate vía WhatsApp.' => 'You have sent several messages recently. Please wait a few minutes or contact us on WhatsApp.',
        'Spam detectado.' => 'Spam detected.',
        'Token de seguridad requerido para enviar el mensaje.' => 'A security token is required to send the message.',
        'Validación de seguridad inválida. Recarga la página.' => 'Security check failed. Please reload the page.',
        'Formulario completado demasiado rápido. Por favor tómate un momento para revisar tu mensaje.' => 'The form was completed too quickly. Please take a moment to review your message.',
        'La sesión del formulario expiró. Por favor recarga la página.' => 'The form session expired. Please reload the page.',
        'Revisa la longitud y el formato de los campos.' => 'Please check the length and format of the fields.',
        'Por favor, ingresa tu nombre completo.' => 'Please enter your full name.',
        'Por favor, ingresa un correo electrónico válido.' => 'Please enter a valid email address.',
        'El mensaje debe contener al menos 10 caracteres.' => 'Your message must be at least 10 characters long.',
        'El mensaje contiene caracteres no admitidos.' => 'Your message contains unsupported characters.',
        'Por motivos de seguridad, no se admiten múltiples enlaces en la primera consulta.' => 'For security reasons, multiple links are not allowed in a first message.',
        'Tu mensaje contiene patrones catalogados como spam publicitario.' => 'Your message contains patterns flagged as advertising spam.',
        '¡Tu mensaje ha sido enviado exitosamente! Nos pondremos en contacto contigo a la brevedad.' => 'Your message has been sent! We will get back to you shortly.',
        'No se pudo enviar el correo a través del servidor. Por favor, comunícate directamente por WhatsApp o escribe a ' => 'We could not send your message. Please contact us on WhatsApp or email ',
    ];
    return $en[$es] ?? $es;
}

function get_client_ip(): string {
    $ip = $_SERVER['REMOTE_ADDR'] ?? '';
    return filter_var($ip, FILTER_VALIDATE_IP) ? $ip : 'unknown';
}

$client_ip = get_client_ip();
$secret_key = getenv('SECURITY_SECRET_KEY');
if (!is_string($secret_key) || strlen($secret_key) < 32) {
    error_log('Contact endpoint unavailable: SECURITY_SECRET_KEY must contain at least 32 bytes.');
    http_response_code(503);
    echo json_encode(['success' => false, 'message' => tr('El formulario no está disponible temporalmente.')]);
    exit;
}

function reject_contact(int $status, string $reason, string $message, string $client_ip): void {
    error_log(sprintf('Contact request rejected: reason=%s ip=%s', $reason, $client_ip));
    http_response_code($status);
    echo json_encode(['success' => false, 'message' => tr($message)]);
    exit;
}

$now = time();

// --------------------------------------------------------------------------
// ENDPOINT DE SEGURIDAD (GET): Genera un token HMAC sin estado
// --------------------------------------------------------------------------
if ($_SERVER['REQUEST_METHOD'] === 'GET' && ($_GET['action'] ?? '') === 'token') {
    $token = hash_hmac('sha256', (string)$now, $secret_key);
    echo json_encode([
        'success' => true,
        'timestamp' => $now,
        'token' => $token
    ]);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    reject_contact(405, 'method_not_allowed', 'Método no permitido.', $client_ip);
}

$destinatario = getenv('CONTACT_TO') ?: 'contacto@odiseacloud.com';
$asunto_prefijo = '[Consulta Web OdiseaCloud]';

// --------------------------------------------------------------------------
// CAPA 1: Rate Limiting por IP (Máx 4 envíos cada 10 minutos por IP)
// --------------------------------------------------------------------------
$rate_limit_dir = sys_get_temp_dir() . '/odisea_contact_limits';
if (!is_dir($rate_limit_dir) && !mkdir($rate_limit_dir, 0700, true) && !is_dir($rate_limit_dir)) {
    error_log('Contact rate limiter unavailable: unable to create storage directory.');
    http_response_code(503);
    echo json_encode(['success' => false, 'message' => tr('El formulario no está disponible temporalmente.')]);
    exit;
}
$rate_file = $rate_limit_dir . '/ip_' . md5($client_ip) . '.json';
$attempts = [];
if (file_exists($rate_file)) {
    $raw = file_get_contents($rate_file);
    if ($raw === false) {
        error_log(sprintf('Contact rate limiter unavailable: unable to read storage for ip=%s.', $client_ip));
        http_response_code(503);
        echo json_encode(['success' => false, 'message' => tr('El formulario no está disponible temporalmente.')]);
        exit;
    }
    $data = json_decode($raw, true);
    if (is_array($data)) {
        $attempts = array_filter($data, fn($t) => ($now - $t) < 600);
    }
}
if (count($attempts) >= 4) {
    reject_contact(429, 'rate_limit', 'Has enviado varias consultas recientemente. Por favor espera unos minutos o comunícate vía WhatsApp.', $client_ip);
}

// --------------------------------------------------------------------------
// CAPA 2: Trampas Honeypot Múltiples (Campos cebo para bots)
// --------------------------------------------------------------------------
// Trampa 1: website_hp (clásico para bots viejos)
// Trampa 2: business_fax (para bots que ignoran display:none pero leen el DOM)
if (!empty($_POST['website_hp'])) {
    reject_contact(400, 'honeypot.website_hp', 'Spam detectado.', $client_ip);
}
if (!empty($_POST['business_fax'])) {
    reject_contact(400, 'honeypot.business_fax', 'Spam detectado.', $client_ip);
}

// --------------------------------------------------------------------------
// CAPA 3: Verificación de Tiempo Humano (Time-Lock HMAC Token)
// --------------------------------------------------------------------------
$has_token = array_key_exists('form_security_token', $_POST);
$has_timestamp = array_key_exists('form_timestamp', $_POST);
if (!$has_token || !$has_timestamp) {
    reject_contact(403, 'token_missing', 'Token de seguridad requerido para enviar el mensaje.', $client_ip);
}
if (!is_string($_POST['form_security_token']) || !is_string($_POST['form_timestamp'])) {
    reject_contact(403, 'token_malformed', 'Validación de seguridad inválida. Recarga la página.', $client_ip);
}

$form_token = $_POST['form_security_token'];
$form_time = $_POST['form_timestamp'];
if ($form_token === '' || $form_time === '') {
    reject_contact(403, 'token_missing', 'Token de seguridad requerido para enviar el mensaje.', $client_ip);
}
if (!preg_match('/\A[0-9]{10}\z/', $form_time) || !preg_match('/\A[a-f0-9]{64}\z/i', $form_token)) {
    reject_contact(403, 'token_malformed', 'Validación de seguridad inválida. Recarga la página.', $client_ip);
}

$expected_hash = hash_hmac('sha256', $form_time, $secret_key);
if (!hash_equals($expected_hash, $form_token)) {
    reject_contact(403, 'token_invalid', 'Validación de seguridad inválida. Recarga la página.', $client_ip);
}
$elapsed = $now - (int)$form_time;
if ($elapsed < 3) {
    reject_contact(422, 'token_too_fast', 'Formulario completado demasiado rápido. Por favor tómate un momento para revisar tu mensaje.', $client_ip);
}
if ($elapsed > 10800) {
    reject_contact(422, 'token_expired', 'La sesión del formulario expiró. Por favor recarga la página.', $client_ip);
}

// --------------------------------------------------------------------------
// CAPA 4: Limpieza y formato de datos
// --------------------------------------------------------------------------
function contact_field(string $name): string {
    $value = $_POST[$name] ?? '';
    return is_string($value) ? trim($value) : '';
}
$nombre = contact_field('nombre');
$email = contact_field('email');
$telefono = contact_field('telefono');
$servicio = contact_field('servicio');
$mensaje = contact_field('mensaje');
$empresa = contact_field('empresa');
$presupuesto = contact_field('presupuesto');
$plazo = contact_field('plazo');
$consentimiento = contact_field('consentimiento') === 'si';
$idioma = $is_en ? 'English' : 'Español';

if (strlen($nombre) > 200 || strlen($email) > 254 || strlen($telefono) > 60 || strlen($servicio) > 200 || strlen($mensaje) > 20000
    || strlen($empresa) > 200 || strlen($presupuesto) > 120 || strlen($plazo) > 120
    || preg_match('/[\r\n]/', $nombre . $email . $telefono . $servicio . $empresa . $presupuesto . $plazo)) {
    reject_contact(422, 'field_length_or_format', 'Revisa la longitud y el formato de los campos.', $client_ip);
}

if (empty($nombre) || mb_strlen($nombre) < 2) {
    reject_contact(422, 'name_missing_or_too_short', 'Por favor, ingresa tu nombre completo.', $client_ip);
}

if (empty($email) || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    reject_contact(422, 'email_missing_or_invalid', 'Por favor, ingresa un correo electrónico válido.', $client_ip);
}

if (empty($mensaje) || mb_strlen($mensaje) < 10) {
    reject_contact(422, 'message_missing_or_too_short', 'El mensaje debe contener al menos 10 caracteres.', $client_ip);
}

// --------------------------------------------------------------------------
// CAPA 5: Filtro Heurístico Anti-Spam (Contenido de Bots)
// --------------------------------------------------------------------------
// 1. Detección de caracteres cirílicos / rusos (spam internacional automatizado)
if (preg_match('/\p{Cyrillic}/u', $nombre . ' ' . $mensaje)) {
    reject_contact(422, 'cyrillic_content', 'El mensaje contiene caracteres no admitidos.', $client_ip);
}

// 2. Detección de múltiples enlaces o etiquetas BBCode (típico de spambots de backlinks)
$url_count = preg_match_all('/https?:\/\//i', $mensaje);
if ($url_count > 1 || preg_match('/\[url=|\[link=|<a\s+href=/i', $mensaje)) {
    reject_contact(422, 'multiple_links_or_link_markup', 'Por motivos de seguridad, no se admiten múltiples enlaces en la primera consulta.', $client_ip);
}

// 3. Patrones de spam conocidos (prospección comercial masiva de bots)
$spam_patterns = [
    '/talkwithwebvisitor/i',
    '/eric\s*jones/i',
    '/financial\s*freedom/i',
    '/casino|viagra|cialis|crypto\s*investment|forex\s*trading/i',
    '/ranking\s*first\s*page|seo\s*backlink/i',
    '/guest\s*post|pbn\s*links/i'
];
foreach ($spam_patterns as $index => $pattern) {
    if (preg_match($pattern, $mensaje) || preg_match($pattern, $nombre) || preg_match($pattern, $email)) {
        reject_contact(422, 'spam_pattern_' . ($index + 1), 'Tu mensaje contiene patrones catalogados como spam publicitario.', $client_ip);
    }
}

// Registrar intento exitoso en rate limit
$attempts[] = $now;
if (file_put_contents($rate_file, json_encode(array_values($attempts)), LOCK_EX) === false) {
    error_log(sprintf('Contact rate limiter unavailable: unable to write storage for ip=%s.', $client_ip));
    http_response_code(503);
    echo json_encode(['success' => false, 'message' => tr('El formulario no está disponible temporalmente.')]);
    exit;
}

// --------------------------------------------------------------------------
// PREPARACIÓN Y ENVÍO DEL CORREO
// --------------------------------------------------------------------------
$asunto = "$asunto_prefijo Nueva consulta de $nombre (" . (!empty($servicio) ? $servicio : 'General') . ")";

$cuerpo_correo = "=================================================\n";
$cuerpo_correo .= "NUEVA CONSULTA DESDE EL SITIO WEB ODISEACLOUD\n";
$cuerpo_correo .= "=================================================\n\n";
$cuerpo_correo .= "Nombre:    $nombre\n";
$cuerpo_correo .= "Correo:    $email\n";
$cuerpo_correo .= "Empresa:   " . (!empty($empresa) ? $empresa : 'No especificada') . "\n";
$cuerpo_correo .= "Teléfono:  " . (!empty($telefono) ? $telefono : 'No especificado') . "\n";
$cuerpo_correo .= "Servicio:  " . (!empty($servicio) ? $servicio : 'Consulta general') . "\n";
$cuerpo_correo .= "Presupuesto: " . (!empty($presupuesto) ? $presupuesto : 'No especificado') . "\n";
$cuerpo_correo .= "Plazo:     " . (!empty($plazo) ? $plazo : 'No especificado') . "\n";
$cuerpo_correo .= "Idioma:    $idioma\n";
$cuerpo_correo .= "Privacidad: " . ($consentimiento ? 'Aceptada' : 'No indicada') . "\n";
$cuerpo_correo .= "Fecha:     " . date('Y-m-d H:i:s') . "\n";
$cuerpo_correo .= "IP:        $client_ip\n\n";
$cuerpo_correo .= "---------------- MENSAJE ----------------\n";
$cuerpo_correo .= "$mensaje\n";
$cuerpo_correo .= "-----------------------------------------\n";

// Resend es el único transporte de correo del formulario.
$enviado = send_transactional_email($destinatario, $asunto, $cuerpo_correo, 'contact-' . bin2hex(random_bytes(12)), $email);

if ($enviado) {
    error_log(sprintf('Contact email accepted by provider: ip=%s', $client_ip));
    require_once __DIR__ . '/contact-automation.php';
    notify_contact_automation(['nombre' => $nombre, 'email' => $email, 'telefono' => $telefono, 'servicio' => $servicio, 'mensaje' => $mensaje, 'empresa' => $empresa, 'presupuesto' => $presupuesto, 'plazo' => $plazo, 'idioma' => $is_en ? 'en' : 'es', 'origen' => $is_en ? 'odiseacloud.com/en/contact' : 'odiseacloud.com/contacto', 'recibido_en' => date(DATE_ATOM)]);
    echo json_encode([
        'success' => true,
        'message' => tr('¡Tu mensaje ha sido enviado exitosamente! Nos pondremos en contacto contigo a la brevedad.')
    ]);
} else {
    error_log(sprintf('Contact email delivery failed: ip=%s', $client_ip));
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'message' => tr('No se pudo enviar el correo a través del servidor. Por favor, comunícate directamente por WhatsApp o escribe a ') . $destinatario
    ]);
}
