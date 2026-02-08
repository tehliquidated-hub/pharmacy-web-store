<?php
/**
 * Database Connection Class
 *
 * Singleton pattern for database connections using PDO
 */

class Database {
    private static $instance = null;
    private $conn;

    /**
     * Private constructor to prevent direct instantiation
     */
    private function __construct() {
        try {
            require_once __DIR__ . '/../config/database.php';

            $dsn = "mysql:host=" . DB_HOST . ";dbname=" . DB_NAME . ";charset=" . DB_CHARSET;
            $this->conn = new PDO($dsn, DB_USER, DB_PASS, DB_OPTIONS);

            // Ensure UTF-8 encoding for MySQL connection
            $this->conn->exec("SET NAMES utf8mb4 COLLATE utf8mb4_unicode_ci");

        } catch (PDOException $e) {
            die("Database connection failed: " . $e->getMessage());
        }
    }

    /**
     * Get singleton instance of database connection
     *
     * @return Database
     */
    public static function getInstance() {
        if (self::$instance === null) {
            self::$instance = new self();
        }
        return self::$instance;
    }

    /**
     * Get PDO connection object
     *
     * @return PDO
     */
    public function getConnection() {
        return $this->conn;
    }

    /**
     * Prevent cloning of the instance
     */
    private function __clone() {}

    /**
     * Prevent unserializing of the instance
     */
    public function __wakeup() {
        throw new Exception("Cannot unserialize singleton");
    }
}
