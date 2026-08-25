<?php
// Proxy minimo: recibe el aviso del navegador y lo reenvia a zazu con el
// secreto guardado aqui en el servidor, nunca expuesto al cliente.

header('Content-Type: application/json');

// Segun el modo de PHP (CGI/FastCGI/mod_php), las variables de entorno pueden
// llegar por getenv(), $_SERVER o $_ENV. Probamos las tres antes de rendirnos.
function env_lookup($name) {
    $v = getenv($name);
    if ($v !== false && $v !== '') return $v;
    if (!empty($_SERVER[$name])) return $_SERVER[$name];
    if (!empty($_ENV[$name])) return $_ENV[$name];
    return null;
}

// Diagnostico de un clic: GET /notify.php?check=1
// No revela los valores, solo si el servidor los ve o no.
if ($_SERVER['REQUEST_METHOD'] === 'GET' && isset($_GET['check'])) {
    echo json_encode([
        'ZAZU_CLIENT_ID_visible' => env_lookup('ZAZU_CLIENT_ID') !== null,
        'ZAZU_CLIENT_SECRET_visible' => env_lookup('ZAZU_CLIENT_SECRET') !== null,
    ]);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['error' => 'method not allowed']);
    exit;
}

$clientId = env_lookup('ZAZU_CLIENT_ID');
$clientSecret = env_lookup('ZAZU_CLIENT_SECRET');

if (!$clientId || !$clientSecret) {
    http_response_code(503);
    echo json_encode(['error' => 'zazu credentials not configured']);
    exit;
}

$input = json_decode(file_get_contents('php://input'), true);
$evento = isset($input['evento']) ? substr(trim($input['evento']), 0, 80) : '';
$detalle = isset($input['detalle']) ? substr(trim($input['detalle']), 0, 120) : '';

if ($evento === '') {
    http_response_code(400);
    echo json_encode(['error' => 'missing evento']);
    exit;
}

$body = json_encode([
    'message' => "Patty Bro's — $evento" . ($detalle ? " ($detalle)" : ''),
    'meta' => [
        'Evento' => $evento,
        'Detalle' => $detalle,
    ],
]);

$ch = curl_init('https://zazu.9nau.com/api/public/notify');
curl_setopt_array($ch, [
    CURLOPT_POST => true,
    CURLOPT_POSTFIELDS => $body,
    CURLOPT_HTTPHEADER => [
        'Content-Type: application/json',
        'x-client-id: ' . $clientId,
        'x-client-secret: ' . $clientSecret,
    ],
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_TIMEOUT => 5,
]);
curl_exec($ch);
$httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
curl_close($ch);

// Responder siempre ok al navegador: un fallo al notificar no debe romper la descarga.
echo json_encode(['ok' => true, 'upstream' => $httpCode]);
