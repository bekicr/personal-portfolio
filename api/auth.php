<?php
/**
 * Authentication endpoint.
 *
 *   GET  auth.php?action=me              -> current session user (or null)
 *   POST auth.php  {action:"login", email, password}
 *   POST auth.php  {action:"logout"}
 *   POST auth.php  {action:"password", password}   (admin)
 */
declare(strict_types=1);
require __DIR__ . '/config.php';

$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
$action = $_GET['action'] ?? '';

if ($method === 'GET') {
    json_out(['ok' => true, 'user' => current_admin()]);
}

if ($method !== 'POST') {
    json_out(['ok' => false, 'error' => 'Method not allowed.'], 405);
}

$in = body();
$action = $in['action'] ?? $action;

if ($action === 'login') {
    $email = strtolower(trim((string) ($in['email'] ?? '')));
    $password = (string) ($in['password'] ?? '');
    if ($email === '' || $password === '') {
        json_out(['ok' => false, 'error' => 'Email and password are required.'], 422);
    }

    $stmt = db()->prepare('SELECT id, email, password_hash FROM admin_users WHERE email = ? LIMIT 1');
    $stmt->execute([$email]);
    $user = $stmt->fetch();

    if (!$user || !password_verify($password, $user['password_hash'])) {
        json_out(['ok' => false, 'error' => 'Invalid email or password.'], 401);
    }

    $token = bin2hex(random_bytes(32));
    $expires = (new DateTimeImmutable())->modify('+' . SESSION_DAYS . ' days')->format('Y-m-d H:i:s');
    $ins = db()->prepare('INSERT INTO admin_sessions (token, user_id, expires_at) VALUES (?, ?, ?)');
    $ins->execute([$token, $user['id'], $expires]);

    json_out(['ok' => true, 'token' => $token, 'user' => ['id' => (int) $user['id'], 'email' => $user['email']]]);
}

if ($action === 'logout') {
    $token = bearer_token();
    if ($token !== '') {
        $stmt = db()->prepare('DELETE FROM admin_sessions WHERE token = ?');
        $stmt->execute([$token]);
    }
    json_out(['ok' => true]);
}

if ($action === 'password') {
    $user = require_admin();
    $password = (string) ($in['password'] ?? '');
    if (strlen($password) < 6) {
        json_out(['ok' => false, 'error' => 'Password must be at least 6 characters.'], 422);
    }
    $hash = password_hash($password, PASSWORD_DEFAULT);
    $stmt = db()->prepare('UPDATE admin_users SET password_hash = ? WHERE id = ?');
    $stmt->execute([$hash, $user['id']]);
    // keep the current session, drop all others
    $stmt = db()->prepare('DELETE FROM admin_sessions WHERE user_id = ? AND token <> ?');
    $stmt->execute([$user['id'], bearer_token()]);
    json_out(['ok' => true]);
}

json_out(['ok' => false, 'error' => 'Unknown request.'], 400);
