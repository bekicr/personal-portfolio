<?php
/**
 * Portfolio API — shared config and helpers.
 *
 * Database credentials for a default XAMPP install (user "root", no password).
 * Change DB_USER / DB_PASS if your MySQL root account has a password.
 */
declare(strict_types=1);

const DB_HOST     = '127.0.0.1';
const DB_PORT     = 3306;
const DB_NAME     = 'bereket_portfolio';
const DB_USER     = 'root';
const DB_PASS     = '';
const SESSION_DAYS = 7;

// --- CORS (only matters if the browser calls this API from another origin) ---
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, PUT, PATCH, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization');
if (($_SERVER['REQUEST_METHOD'] ?? '') === 'OPTIONS') {
    http_response_code(204);
    exit;
}

/** Shared PDO connection. */
function db(): PDO
{
    static $pdo = null;
    if ($pdo === null) {
        $dsn = 'mysql:host=' . DB_HOST . ';port=' . DB_PORT . ';dbname=' . DB_NAME . ';charset=utf8mb4';
        try {
            $pdo = new PDO($dsn, DB_USER, DB_PASS, [
                PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
                PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
                PDO::ATTR_EMULATE_PREPARES   => false,
            ]);
        } catch (Throwable $e) {
            json_out([
                'ok'    => false,
                'error' => 'Database connection failed. Start MySQL in XAMPP and import api/database.sql.',
            ], 500);
        }
    }
    return $pdo;
}

/** Send a JSON response and stop. */
function json_out($data, int $status = 200): void
{
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode($data, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
    exit;
}

/** Read and decode the JSON request body. */
function body(): array
{
    $raw = file_get_contents('php://input');
    if ($raw === false || $raw === '') {
        return [];
    }
    $decoded = json_decode($raw, true);
    return is_array($decoded) ? $decoded : [];
}

/** Read the "Authorization: Bearer <token>" header. */
function bearer_token(): string
{
    $header = $_SERVER['HTTP_AUTHORIZATION'] ?? '';
    if ($header === '' && function_exists('apache_request_headers')) {
        foreach (apache_request_headers() as $name => $value) {
            if (strtolower($name) === 'authorization') {
                $header = $value;
                break;
            }
        }
    }
    if (stripos($header, 'Bearer ') === 0) {
        return trim(substr($header, 7));
    }
    return '';
}

/** Return the logged-in admin (or null) for the current token. */
function current_admin(): ?array
{
    $token = bearer_token();
    if ($token === '') {
        return null;
    }
    $stmt = db()->prepare(
        'SELECT u.id, u.email
           FROM admin_sessions s
           JOIN admin_users u ON u.id = s.user_id
          WHERE s.token = ? AND s.expires_at > NOW()
          LIMIT 1'
    );
    $stmt->execute([$token]);
    $row = $stmt->fetch();
    return $row ?: null;
}

/** Abort with 401 unless a valid session token is present. */
function require_admin(): array
{
    $user = current_admin();
    if (!$user) {
        json_out(['ok' => false, 'error' => 'Unauthorized. Please sign in again.'], 401);
    }
    return $user;
}
