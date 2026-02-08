<?php
/**
 * Dish Model
 *
 * Handles all database operations related to dishes
 */

require_once __DIR__ . '/../includes/db.php';

class Dish {
    private $db;
    private $conn;

    public function __construct() {
        $this->db = Database::getInstance();
        $this->conn = $this->db->getConnection();
    }

    /**
     * Get all dishes with optional filters
     *
     * @param array $filters Filters (category, search, min_price, max_price, max_time)
     * @param int $limit Limit
     * @param int $offset Offset
     * @return array List of dishes
     */
    public function getAll($filters = [], $limit = null, $offset = 0) {
        try {
            $sql = "SELECT * FROM dishes WHERE is_available = TRUE";
            $params = [];

            // Apply filters
            if (!empty($filters['category'])) {
                $sql .= " AND category = ?";
                $params[] = $filters['category'];
            }

            if (!empty($filters['search'])) {
                $sql .= " AND (name LIKE ? OR description LIKE ? OR ingredients LIKE ?)";
                $searchTerm = '%' . $filters['search'] . '%';
                $params[] = $searchTerm;
                $params[] = $searchTerm;
                $params[] = $searchTerm;
            }

            if (!empty($filters['min_price'])) {
                $sql .= " AND price >= ?";
                $params[] = $filters['min_price'];
            }

            if (!empty($filters['max_price'])) {
                $sql .= " AND price <= ?";
                $params[] = $filters['max_price'];
            }

            if (!empty($filters['max_time'])) {
                $sql .= " AND preparation_time <= ?";
                $params[] = $filters['max_time'];
            }

            // Order by
            $orderBy = $filters['order_by'] ?? 'id';
            $orderDir = $filters['order_dir'] ?? 'ASC';
            $sql .= " ORDER BY $orderBy $orderDir";

            // Limit and offset
            if ($limit) {
                $sql .= " LIMIT ? OFFSET ?";
                $params[] = $limit;
                $params[] = $offset;
            }

            $stmt = $this->conn->prepare($sql);
            $stmt->execute($params);
            return $stmt->fetchAll();

        } catch (PDOException $e) {
            return [];
        }
    }

    /**
     * Get dish by ID
     *
     * @param int $id Dish ID
     * @return array|null Dish data
     */
    public function getById($id) {
        try {
            $stmt = $this->conn->prepare("SELECT * FROM dishes WHERE id = ?");
            $stmt->execute([$id]);
            return $stmt->fetch();

        } catch (PDOException $e) {
            return null;
        }
    }

    /**
     * Get all categories
     *
     * @return array List of unique categories
     */
    public function getCategories() {
        try {
            $stmt = $this->conn->query("SELECT DISTINCT category FROM dishes WHERE is_available = TRUE ORDER BY category");
            return $stmt->fetchAll(PDO::FETCH_COLUMN);

        } catch (PDOException $e) {
            return [];
        }
    }

    /**
     * Count dishes with filters
     *
     * @param array $filters Filters
     * @return int Total count
     */
    public function count($filters = []) {
        try {
            $sql = "SELECT COUNT(*) FROM dishes WHERE is_available = TRUE";
            $params = [];

            // Apply same filters as getAll()
            if (!empty($filters['category'])) {
                $sql .= " AND category = ?";
                $params[] = $filters['category'];
            }

            if (!empty($filters['search'])) {
                $sql .= " AND (name LIKE ? OR description LIKE ? OR ingredients LIKE ?)";
                $searchTerm = '%' . $filters['search'] . '%';
                $params[] = $searchTerm;
                $params[] = $searchTerm;
                $params[] = $searchTerm;
            }

            if (!empty($filters['min_price'])) {
                $sql .= " AND price >= ?";
                $params[] = $filters['min_price'];
            }

            if (!empty($filters['max_price'])) {
                $sql .= " AND price <= ?";
                $params[] = $filters['max_price'];
            }

            if (!empty($filters['max_time'])) {
                $sql .= " AND preparation_time <= ?";
                $params[] = $filters['max_time'];
            }

            $stmt = $this->conn->prepare($sql);
            $stmt->execute($params);
            return $stmt->fetchColumn();

        } catch (PDOException $e) {
            return 0;
        }
    }

    /**
     * Create new dish (admin only)
     *
     * @param array $data Dish data
     * @return array ['success' => bool, 'message' => string, 'dish_id' => int]
     */
    public function create($data) {
        try {
            $stmt = $this->conn->prepare("
                INSERT INTO dishes (name, description, category, price, image, ingredients, preparation_time, is_available)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?)
            ");

            $stmt->execute([
                $data['name'],
                $data['description'] ?? null,
                $data['category'],
                $data['price'],
                $data['image'] ?? null,
                $data['ingredients'] ?? null,
                $data['preparation_time'] ?? 30,
                $data['is_available'] ?? true
            ]);

            return [
                'success' => true,
                'message' => 'Ястието е добавено успешно',
                'dish_id' => $this->conn->lastInsertId()
            ];

        } catch (PDOException $e) {
            return ['success' => false, 'message' => 'Грешка при добавяне: ' . $e->getMessage()];
        }
    }

    /**
     * Update dish (admin only)
     *
     * @param int $id Dish ID
     * @param array $data Dish data to update
     * @return array ['success' => bool, 'message' => string]
     */
    public function update($id, $data) {
        try {
            $stmt = $this->conn->prepare("
                UPDATE dishes
                SET name = ?, description = ?, category = ?, price = ?, image = ?, ingredients = ?, preparation_time = ?, is_available = ?
                WHERE id = ?
            ");

            $stmt->execute([
                $data['name'],
                $data['description'] ?? null,
                $data['category'],
                $data['price'],
                $data['image'] ?? null,
                $data['ingredients'] ?? null,
                $data['preparation_time'] ?? 30,
                $data['is_available'] ?? true,
                $id
            ]);

            return ['success' => true, 'message' => 'Ястието е обновено успешно'];

        } catch (PDOException $e) {
            return ['success' => false, 'message' => 'Грешка при обновяване: ' . $e->getMessage()];
        }
    }

    /**
     * Delete dish (admin only)
     *
     * @param int $id Dish ID
     * @return array ['success' => bool, 'message' => string]
     */
    public function delete($id) {
        try {
            $stmt = $this->conn->prepare("DELETE FROM dishes WHERE id = ?");
            $stmt->execute([$id]);

            return ['success' => true, 'message' => 'Ястието е изтрито успешно'];

        } catch (PDOException $e) {
            return ['success' => false, 'message' => 'Грешка при изтриване: ' . $e->getMessage()];
        }
    }

    /**
     * Toggle dish availability (admin only)
     *
     * @param int $id Dish ID
     * @return array ['success' => bool, 'message' => string]
     */
    public function toggleAvailability($id) {
        try {
            $stmt = $this->conn->prepare("UPDATE dishes SET is_available = NOT is_available WHERE id = ?");
            $stmt->execute([$id]);

            return ['success' => true, 'message' => 'Статусът е променен успешно'];

        } catch (PDOException $e) {
            return ['success' => false, 'message' => 'Грешка при промяна: ' . $e->getMessage()];
        }
    }
}
