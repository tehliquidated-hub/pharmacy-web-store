<?php
/**
 * Database Configuration
 *
 * This file contains database connection settings.
 * Update these values according to your local environment.
 */

// Database configuration constants
define('DB_HOST', 'localhost');
define('DB_NAME', 'food_order_db');
define('DB_USER', 'root');
define('DB_PASS', '');
define('DB_CHARSET', 'utf8mb4');

// PDO options for secure database connections
define('DB_OPTIONS', [
    PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    PDO::ATTR_EMULATE_PREPARES   => false,
]);
