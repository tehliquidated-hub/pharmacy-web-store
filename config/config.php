<?php
/**
 * General Application Configuration
 *
 * This file contains general application settings.
 */

// Site settings
define('SITE_NAME', 'Поръчка на Храна');
define('SITE_URL', 'http://localhost/prouchka-na-hrana');
define('SITE_EMAIL', 'info@foodorder.com');

// Path settings
define('ROOT_PATH', dirname(__DIR__));
define('PUBLIC_PATH', ROOT_PATH . '/public');
define('UPLOAD_PATH', PUBLIC_PATH . '/images/dishes');

// Session settings
define('SESSION_LIFETIME', 1800); // 30 minutes

// Pagination
define('ITEMS_PER_PAGE', 12);

// Security settings
define('PASSWORD_MIN_LENGTH', 8);
define('CSRF_TOKEN_NAME', 'csrf_token');

// Error reporting (set to 0 in production)
error_reporting(E_ALL);
ini_set('display_errors', 1);

// UTF-8 Encoding
ini_set('default_charset', 'utf-8');
mb_internal_encoding('UTF-8');

// Timezone
date_default_timezone_set('Europe/Sofia');

// Session configuration
ini_set('session.cookie_httponly', 1);
ini_set('session.use_only_cookies', 1);
ini_set('session.cookie_lifetime', SESSION_LIFETIME);

// Start session if not already started
if (session_status() === PHP_SESSION_NONE) {
    session_start();
}

// Regenerate session ID periodically for security
if (!isset($_SESSION['created'])) {
    $_SESSION['created'] = time();
} else if (time() - $_SESSION['created'] > 1800) {
    session_regenerate_id(true);
    $_SESSION['created'] = time();
}
