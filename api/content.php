<?php
/**
 * Page content endpoint.
 *
 *   GET  content.php                        -> { ok, content: { section: data, ... } }
 *   PUT  content.php {section, data}        (admin) -> save one section
 *   PUT  content.php {sections:{...}}       (admin) -> save many sections at once
 *
 * Each "section" is one row of the `content` table (e.g. hero, services, projects...).
 */
declare(strict_types=1);
require __DIR__ . '/config.php';

$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';

if ($method === 'GET') {
    $rows = db()->query('SELECT section, data FROM content')->fetchAll();
    $content = [];
    foreach ($rows as $row) {
        $decoded = json_decode($row['data'], true);
        $content[$row['section']] = json_last_error() === JSON_ERROR_NONE ? $decoded : null;
    }
    json_out(['ok' => true, 'content' => (object) $content]);
}

if ($method === 'PUT' || $method === 'POST') {
    require_admin();
    $in = body();
    $stmt = db()->prepare(
        'INSERT INTO content (section, data) VALUES (?, ?)
         ON DUPLICATE KEY UPDATE data = VALUES(data), updated_at = NOW()'
    );

    if (isset($in['sections']) && is_array($in['sections'])) {
        foreach ($in['sections'] as $section => $value) {
            $stmt->execute([(string) $section, json_encode($value, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE)]);
        }
        json_out(['ok' => true, 'saved' => array_keys($in['sections'])]);
    }

    $section = (string) ($in['section'] ?? '');
    if ($section === '') {
        json_out(['ok' => false, 'error' => 'Missing section name.'], 422);
    }
    $stmt->execute([$section, json_encode($in['data'] ?? null, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE)]);
    json_out(['ok' => true, 'saved' => [$section]]);
}

json_out(['ok' => false, 'error' => 'Method not allowed.'], 405);
