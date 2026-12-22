<?php
header('Content-Type: application/json; charset=utf-8');

$news = [];
for ($i = 1; $i <= 30; $i++) {
    $news[] = [
        'id'    => $i,
        'title' => "Новость №$i",
        'short' => "Краткое описание новости №$i. Это анонс для списка.",
        'full'  => "Полный текст новости №$i. Здесь много подробностей: " .
            str_repeat("Это расширенный текст для модального окна. ", 5)
    ];
}

$action = $_POST['action'] ?? $_GET['action'] ?? 'list';
$query  = trim($_POST['query'] ?? $_GET['query'] ?? '');
$page   = max(1, (int)($_POST['page'] ?? $_GET['page'] ?? 1));
$limit  = 5;

// Поиск (без mbstring)
$filtered = $news;
if ($query !== '') {
    $q = strtolower($query);
    $filtered = array_values(array_filter($news, function ($n) use ($q) {
        return strpos(strtolower($n['title']), $q) !== false
            || strpos(strtolower($n['short']), $q) !== false
            || strpos(strtolower($n['full']),  $q) !== false;
    }));
}

// Детальный текст для модального окна
if ($action === 'detail') {
    $id = (int)($_POST['id'] ?? $_GET['id'] ?? 0);
    foreach ($news as $n) {
        if ($n['id'] === $id) {
            echo json_encode($n, JSON_UNESCAPED_UNICODE);
            exit;
        }
    }
    echo json_encode(['error' => 'not found'], JSON_UNESCAPED_UNICODE);
    exit;
}

// Список с пагинацией по 5
$total  = count($filtered);
$pages  = (int)ceil($total / $limit);
$offset = ($page - 1) * $limit;
$items  = array_slice($filtered, $offset, $limit);

echo json_encode([
    'items' => $items,
    'total' => $total,
    'page'  => $page,
    'pages' => $pages,
    'limit' => $limit
], JSON_UNESCAPED_UNICODE);