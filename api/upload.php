<?php
/**
 * File upload endpoint (admin only).
 *
 *   POST upload.php   multipart/form-data with field "file"
 *   -> { ok: true, url: "http://<host>/portfolio-hero/api/uploads/xxxx.png" }
 *
 * Uploaded files are stored in api/uploads/ and the returned URL is an
 * absolute web path, so it works both through the Vite dev proxy and when
 * the built site is served directly by Apache.
 */
declare(strict_types=1);
require __DIR__ . '/config.php';

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    json_out(['ok' => false, 'error' => 'Method not allowed.'], 405);
}

require_admin();

if (!isset($_FILES['file']) || !is_array($_FILES['file'])) {
    json_out(['ok' => false, 'error' => 'No file was uploaded.'], 422);
}

$file = $_FILES['file'];
if (($file['error'] ?? UPLOAD_ERR_NO_FILE) !== UPLOAD_ERR_OK) {
    json_out(['ok' => false, 'error' => 'Upload failed (code ' . (int) $file['error'] . ').'], 422);
}

$allowed = ['jpg', 'jpeg', 'png', 'webp', 'gif', 'svg', 'avif', 'mp4', 'webm', 'mov', 'pdf'];
$ext = strtolower(pathinfo((string) $file['name'], PATHINFO_EXTENSION));
if (!in_array($ext, $allowed, true)) {
    json_out(['ok' => false, 'error' => 'File type not allowed: .' . $ext], 422);
}

$maxBytes = 25 * 1024 * 1024; // 25 MB
if (($file['size'] ?? 0) > $maxBytes) {
    json_out(['ok' => false, 'error' => 'File is too large (max 25 MB).'], 422);
}

$uploadsDir = __DIR__ . '/uploads';
if (!is_dir($uploadsDir) && !mkdir($uploadsDir, 0775, true) && !is_dir($uploadsDir)) {
    json_out(['ok' => false, 'error' => 'Could not create the uploads folder.'], 500);
}

$name = date('Ymd-His') . '-' . bin2hex(random_bytes(4)) . '.' . $ext;
$target = $uploadsDir . '/' . $name;
if (!move_uploaded_file($file['tmp_name'], $target)) {
    json_out(['ok' => false, 'error' => 'Could not save the uploaded file.'], 500);
}

$scheme = (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off') ? 'https' : 'http';
$host = $_SERVER['HTTP_HOST'] ?? 'localhost';
$dir = rtrim(str_replace('\\', '/', dirname($_SERVER['SCRIPT_NAME'] ?? '/api/upload.php')), '/');
$url = $scheme . '://' . $host . $dir . '/uploads/' . $name;

json_out(['ok' => true, 'url' => $url]);
