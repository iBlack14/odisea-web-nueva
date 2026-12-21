<?php
/**
 * ODISEACLOUD - País del visitante para sugerir el idioma (assets/js/lang.js).
 *
 * 1. Usa la cabecera de país del CDN/proxy si existe (Cloudflare: CF-IPCountry,
 *    CloudFront, Vercel, mod_geoip). Es lo más rápido y no envía datos a terceros.
 * 2. Si no hay cabecera, consulta api.country.is con la IP pública del visitante
 *    (base GeoLite2). Se puede desactivar con la variable de entorno GEO_LOOKUP=off.
 *
 * Solo devuelve el código ISO de dos letras; no guarda la IP.
 */

header('Content-Type: application/json; charset=UTF-8');
header('Cache-Control: private, no-store');
header('X-Robots-Tag: noindex, nofollow, noarchive');
header('Vary: *');

function geo_valid(string $code): string {
    $code = strtoupper(trim($code));
    // XX = desconocido, T1 = Tor (Cloudflare).
    return (preg_match('/\A[A-Z]{2}\z/', $code) && $code !== 'XX' && $code !== 'T1') ? $code : '';
}

$country = '';
foreach (['HTTP_CF_IPCOUNTRY', 'HTTP_CLOUDFRONT_VIEWER_COUNTRY', 'HTTP_X_VERCEL_IP_COUNTRY', 'HTTP_X_COUNTRY_CODE', 'GEOIP_COUNTRY_CODE'] as $header) {
    if (!empty($_SERVER[$header]) && is_string($_SERVER[$header])) {
        $country = geo_valid($_SERVER[$header]);
        if ($country !== '') break;
    }
}

if ($country === '' && strtolower((string)getenv('GEO_LOOKUP')) !== 'off') {
    // REMOTE_ADDR ya viene resuelto por mod_remoteip detrás del proxy (ver Dockerfile).
    $ip = $_SERVER['REMOTE_ADDR'] ?? '';
    if (filter_var($ip, FILTER_VALIDATE_IP, FILTER_FLAG_NO_PRIV_RANGE | FILTER_FLAG_NO_RES_RANGE)) {
        $context = stream_context_create([
            'http' => ['timeout' => 1.5, 'ignore_errors' => true, 'header' => "Accept: application/json\r\nUser-Agent: odiseacloud-geo\r\n"],
        ]);
        $raw = @file_get_contents('https://api.country.is/' . rawurlencode($ip), false, $context);
        if (is_string($raw)) {
            $result = json_decode($raw, true);
            if (is_array($result) && isset($result['country']) && is_string($result['country'])) {
                $country = geo_valid($result['country']);
            }
        }
    }
}

echo json_encode(['country' => $country !== '' ? $country : null]);
