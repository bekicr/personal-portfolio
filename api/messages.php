<?php
/**
 * Contact inbox endpoint.
 *
 *   POST   messages.php {name,email,phone,need,message}   (public) -> create
 *   GET    messages.php                                   (admin)  -> list
 *   PUT    messages.php {id,status}                        (admin)  -> update status
 *   DELETE messages.php?id=...                             (admin)  -> delete
 */
declare(strict_types=1);
require __DIR__ . '/config.php';

$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';

if ($method === 'POST') {
    // Public: a visitor submitting the contact form.
    $in = body();
    $name    = trim((string) ($in['name'] ?? ''));
    $email   = trim((string) ($in['email'] ?? ''));
    $phone   = trim((string) ($in['phone'] ?? ''));
    $need    = trim((string) ($in['need'] ?? ''));
    $message = trim((string) ($in['message'] ?? ''));

    if ($name === '' || $email === '' || $message === '') {
        json_out(['ok' => false, 'error' => 'Name, email and message are required.'], 422);
    }
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        json_out(['ok' => false, 'error' => 'Please enter a valid email address.'], 422);
    }

    $id = 'msg-' . bin2hex(random_bytes(8));
    $stmt = db()->prepare(
        'INSERT INTO messages (id, name, email, phone, need, message, status, created_at)
         VALUES (?, ?, ?, ?, ?, ?, "unread", UTC_TIMESTAMP())'
    );
    $stmt->execute([$id, $name, $email, $phone, $need, $message]);

    json_out(['ok' => true, 'message' => [
        'id'        => $id,
        'name'      => $name,
        'email'     => $email,
        'phone'     => $phone,
        'need'      => $need,
        'message'   => $message,
        'status'    => 'unread',
        'createdAt' => gmdate('c'),
    ]]);
}

if ($method === 'GET') {
    require_admin();
    $rows = db()->query(
        "SELECT id, name, email, phone, need, message, status,
                DATE_FORMAT(created_at, '%Y-%m-%dT%H:%i:%sZ') AS createdAt
           FROM messages
          ORDER BY created_at DESC"
    )->fetchAll();
    json_out(['ok' => true, 'messages' => $rows]);
}

if ($method === 'PUT' || $method === 'PATCH') {
    require_admin();
    $in = body();
    $id = (string) ($in['id'] ?? '');
    $status = (string) ($in['status'] ?? '');
    if ($id === '' || !in_array($status, ['unread', 'read', 'replied'], true)) {
        json_out(['ok' => false, 'error' => 'Invalid id or status.'], 422);
    }
    $stmt = db()->prepare('UPDATE messages SET status = ? WHERE id = ?');
    $stmt->execute([$status, $id]);
    json_out(['ok' => true]);
}

if ($method === 'DELETE') {
    require_admin();
    $id = (string) ($_GET['id'] ?? '');
    if ($id === '') {
        json_out(['ok' => false, 'error' => 'Missing message id.'], 422);
    }
    $stmt = db()->prepare('DELETE FROM messages WHERE id = ?');
    $stmt->execute([$id]);
    json_out(['ok' => true]);
}

json_out(['ok' => false, 'error' => 'Method not allowed.'], 405);
