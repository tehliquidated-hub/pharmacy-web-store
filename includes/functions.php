<?php
/**
 * Helper Functions
 *
 * General utility functions used throughout the application
 */

/**
 * Sanitize output to prevent XSS
 *
 * @param string $data Data to sanitize
 * @return string
 */
function escape($data) {
    return htmlspecialchars($data, ENT_QUOTES, 'UTF-8');
}

/**
 * Sanitize input data
 *
 * @param string $data Data to sanitize
 * @return string
 */
function sanitize($data) {
    $data = trim($data);
    $data = stripslashes($data);
    return $data;
}

/**
 * Redirect to a URL
 *
 * @param string $url URL to redirect to
 */
function redirect($url) {
    header("Location: $url");
    exit;
}

/**
 * Set flash message
 *
 * @param string $type Type of message (success, error, info, warning)
 * @param string $message Message text
 */
function setFlashMessage($type, $message) {
    $_SESSION['flash_message'] = [
        'type' => $type,
        'message' => $message
    ];
}

/**
 * Get and clear flash message
 *
 * @return array|null ['type' => string, 'message' => string]
 */
function getFlashMessage() {
    if (isset($_SESSION['flash_message'])) {
        $message = $_SESSION['flash_message'];
        unset($_SESSION['flash_message']);
        return $message;
    }
    return null;
}

/**
 * Format price for display
 *
 * @param float $price Price to format
 * @return string
 */
function formatPrice($price) {
    return number_format($price, 2, '.', '') . ' лв.';
}

/**
 * Format date for display
 *
 * @param string $date Date string
 * @return string
 */
function formatDate($date) {
    return date('d.m.Y H:i', strtotime($date));
}

/**
 * Get status badge HTML
 *
 * @param string $status Order status
 * @return string
 */
function getStatusBadge($status) {
    $badges = [
        'pending' => '<span class="badge badge-warning">Чакаща</span>',
        'confirmed' => '<span class="badge badge-info">Потвърдена</span>',
        'preparing' => '<span class="badge badge-primary">Подготвя се</span>',
        'delivered' => '<span class="badge badge-success">Доставена</span>',
        'cancelled' => '<span class="badge badge-danger">Отказана</span>'
    ];

    return $badges[$status] ?? $status;
}

/**
 * Truncate text to specified length
 *
 * @param string $text Text to truncate
 * @param int $length Maximum length
 * @param string $suffix Suffix to append
 * @return string
 */
function truncate($text, $length = 100, $suffix = '...') {
    if (strlen($text) <= $length) {
        return $text;
    }

    return substr($text, 0, $length) . $suffix;
}

/**
 * Get cart items count
 *
 * @return int
 */
function getCartItemsCount() {
    if (!isset($_SESSION['cart'])) {
        return 0;
    }

    $count = 0;
    foreach ($_SESSION['cart'] as $item) {
        $count += $item['quantity'];
    }

    return $count;
}

/**
 * Get cart total price
 *
 * @return float
 */
function getCartTotal() {
    if (!isset($_SESSION['cart'])) {
        return 0;
    }

    $total = 0;
    foreach ($_SESSION['cart'] as $item) {
        $total += $item['price'] * $item['quantity'];
    }

    return $total;
}

/**
 * Upload file
 *
 * @param array $file $_FILES array element
 * @param string $destination Destination folder
 * @param array $allowedTypes Allowed MIME types
 * @return array ['success' => bool, 'filename' => string, 'message' => string]
 */
function uploadFile($file, $destination, $allowedTypes = ['image/jpeg', 'image/png', 'image/gif']) {
    // Check if file was uploaded
    if (!isset($file['tmp_name']) || $file['error'] !== UPLOAD_ERR_OK) {
        return ['success' => false, 'message' => 'Грешка при качване на файл'];
    }

    // Check file type
    $finfo = finfo_open(FILEINFO_MIME_TYPE);
    $mimeType = finfo_file($finfo, $file['tmp_name']);
    finfo_close($finfo);

    if (!in_array($mimeType, $allowedTypes)) {
        return ['success' => false, 'message' => 'Невалиден тип файл'];
    }

    // Check file size (max 5MB)
    if ($file['size'] > 5 * 1024 * 1024) {
        return ['success' => false, 'message' => 'Файлът е твърде голям (максимум 5MB)'];
    }

    // Generate unique filename
    $extension = pathinfo($file['name'], PATHINFO_EXTENSION);
    $filename = uniqid() . '.' . $extension;
    $filepath = $destination . '/' . $filename;

    // Create destination directory if it doesn't exist
    if (!is_dir($destination)) {
        mkdir($destination, 0755, true);
    }

    // Move uploaded file
    if (move_uploaded_file($file['tmp_name'], $filepath)) {
        return ['success' => true, 'filename' => $filename, 'message' => 'Файлът е качен успешно'];
    }

    return ['success' => false, 'message' => 'Грешка при запазване на файл'];
}

/**
 * Pagination helper
 *
 * @param int $total Total items
 * @param int $perPage Items per page
 * @param int $currentPage Current page number
 * @return array ['total_pages' => int, 'offset' => int]
 */
function paginate($total, $perPage = ITEMS_PER_PAGE, $currentPage = 1) {
    $totalPages = ceil($total / $perPage);
    $currentPage = max(1, min($currentPage, $totalPages));
    $offset = ($currentPage - 1) * $perPage;

    return [
        'total_pages' => $totalPages,
        'current_page' => $currentPage,
        'offset' => $offset,
        'per_page' => $perPage
    ];
}
