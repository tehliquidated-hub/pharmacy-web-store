<?php
/**
 * User Model
 *
 * Handles all database operations related to users
 */

require_once __DIR__ . '/../includes/db.php';

class User {
    private $db;
    private $conn;

    public function __construct() {
        $this->db = Database::getInstance();
        $this->conn = $this->db->getConnection();
    }

    /**
     * Register new user
     *
     * @param array $data User data
     * @return array ['success' => bool, 'message' => string, 'user_id' => int]
     */
    public function register($data) {
        try {
            // Check if username already exists
            $stmt = $this->conn->prepare("SELECT id FROM users WHERE username = ?");
            $stmt->execute([$data['username']]);
            if ($stmt->fetch()) {
                return ['success' => false, 'message' => 'Потребителското име вече съществува'];
            }

            // Check if email already exists
            $stmt = $this->conn->prepare("SELECT id FROM users WHERE email = ?");
            $stmt->execute([$data['email']]);
            if ($stmt->fetch()) {
                return ['success' => false, 'message' => 'Имейлът вече е регистриран'];
            }

            // Hash password
            $hashedPassword = password_hash($data['password'], PASSWORD_DEFAULT);

            // Insert user
            $stmt = $this->conn->prepare("
                INSERT INTO users (username, email, password, first_name, last_name, phone, address, role)
                VALUES (?, ?, ?, ?, ?, ?, ?, 'user')
            ");

            $stmt->execute([
                $data['username'],
                $data['email'],
                $hashedPassword,
                $data['first_name'],
                $data['last_name'],
                $data['phone'] ?? null,
                $data['address'] ?? null
            ]);

            return [
                'success' => true,
                'message' => 'Регистрацията е успешна',
                'user_id' => $this->conn->lastInsertId()
            ];

        } catch (PDOException $e) {
            return ['success' => false, 'message' => 'Грешка при регистрация: ' . $e->getMessage()];
        }
    }

    /**
     * Login user
     *
     * @param string $username Username or email
     * @param string $password Password
     * @return array ['success' => bool, 'message' => string, 'user' => array]
     */
    public function login($username, $password) {
        try {
            $stmt = $this->conn->prepare("
                SELECT * FROM users
                WHERE username = ? OR email = ?
            ");
            $stmt->execute([$username, $username]);
            $user = $stmt->fetch();

            if (!$user) {
                return ['success' => false, 'message' => 'Невалидни данни за вход'];
            }

            if (!password_verify($password, $user['password'])) {
                return ['success' => false, 'message' => 'Невалидни данни за вход'];
            }

            // Remove password from user data
            unset($user['password']);

            return [
                'success' => true,
                'message' => 'Успешен вход',
                'user' => $user
            ];

        } catch (PDOException $e) {
            return ['success' => false, 'message' => 'Грешка при вход: ' . $e->getMessage()];
        }
    }

    /**
     * Get user by ID
     *
     * @param int $id User ID
     * @return array|null User data
     */
    public function getById($id) {
        try {
            $stmt = $this->conn->prepare("SELECT * FROM users WHERE id = ?");
            $stmt->execute([$id]);
            $user = $stmt->fetch();

            if ($user) {
                unset($user['password']);
            }

            return $user;

        } catch (PDOException $e) {
            return null;
        }
    }

    /**
     * Update user profile
     *
     * @param int $id User ID
     * @param array $data User data to update
     * @return array ['success' => bool, 'message' => string]
     */
    public function update($id, $data) {
        try {
            $stmt = $this->conn->prepare("
                UPDATE users
                SET first_name = ?, last_name = ?, phone = ?, address = ?
                WHERE id = ?
            ");

            $stmt->execute([
                $data['first_name'],
                $data['last_name'],
                $data['phone'] ?? null,
                $data['address'] ?? null,
                $id
            ]);

            return ['success' => true, 'message' => 'Профилът е обновен успешно'];

        } catch (PDOException $e) {
            return ['success' => false, 'message' => 'Грешка при обновяване: ' . $e->getMessage()];
        }
    }

    /**
     * Change user password
     *
     * @param int $id User ID
     * @param string $oldPassword Current password
     * @param string $newPassword New password
     * @return array ['success' => bool, 'message' => string]
     */
    public function changePassword($id, $oldPassword, $newPassword) {
        try {
            // Get current password hash
            $stmt = $this->conn->prepare("SELECT password FROM users WHERE id = ?");
            $stmt->execute([$id]);
            $user = $stmt->fetch();

            if (!$user) {
                return ['success' => false, 'message' => 'Потребителят не е намерен'];
            }

            // Verify old password
            if (!password_verify($oldPassword, $user['password'])) {
                return ['success' => false, 'message' => 'Грешна текуща парола'];
            }

            // Update password
            $hashedPassword = password_hash($newPassword, PASSWORD_DEFAULT);
            $stmt = $this->conn->prepare("UPDATE users SET password = ? WHERE id = ?");
            $stmt->execute([$hashedPassword, $id]);

            return ['success' => true, 'message' => 'Паролата е променена успешно'];

        } catch (PDOException $e) {
            return ['success' => false, 'message' => 'Грешка при промяна на парола: ' . $e->getMessage()];
        }
    }

    /**
     * Get all users (admin only)
     *
     * @return array List of users
     */
    public function getAll() {
        try {
            $stmt = $this->conn->query("SELECT id, username, email, first_name, last_name, phone, role, created_at FROM users ORDER BY created_at DESC");
            return $stmt->fetchAll();

        } catch (PDOException $e) {
            return [];
        }
    }
}
