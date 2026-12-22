<?php
header('Content-Type: application/json; charset=utf-8');

$data = [];
for ($i = 1; $i <= 25; $i++) {
    $data[] = [
        'id'    => $i,
        'title' => "Запись №$i",
        'text'  => "Текст записи №$i. Это тестовые данные для проверки AJAX."
    ];
}

$query  = isset($_POST['query']) ? trim($_POST['query']) : '';
$offset = isset($_POST['offset']) ? (int)$_POST['offset'] : 0;
$limit  = 10;

if ($query !== '') {
    $q = strtolower($query);
    $data = array_values(array_filter($data, function ($item) use ($q) {
        $display = $item['id'] . '. ' . $item['title'];
        return strpos(strtolower($display), $q) !== false
            || strpos(strtolower($item['title']), $q) !== false
            || strpos(strtolower($item['text']), $q) !== false;
    }));
}

$total = count($data);
$items = array_slice($data, $offset, $limit);

echo json_encode([
    'items'  => $items,
    'total'  => $total,
    'offset' => $offset,
    'limit'  => $limit
], JSON_UNESCAPED_UNICODE);