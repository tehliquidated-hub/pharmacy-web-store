<?php
/**
 * Order Model
 *
 * Handles all database operations related to orders
 */

require_once __DIR__ . '/../includes/db.php';

class Order {
    private $db;
    private $conn;

    public function __construct() {
        $this->db = Database::getInstance();
        $this->conn = $this->db->getConnection();
    }

    /**
     * Create new order
     *
     * @param array $orderData Order data
     * @param array $items Order items
     * @return array ['success' => bool, 'message' => string, 'order_id' => int]
     */
    public function create($orderData, $items) {
        try {
            $this->conn->beginTransaction();

            // Insert order
            $stmt = $this->conn->prepare("
                INSERT INTO orders (user_id, total_price, delivery_address, notes, status)
                VALUES (?, ?, ?, ?, 'pending')
            ");

            $stmt->execute([
                $orderData['user_id'],
                $orderData['total_price'],
                $orderData['delivery_address'],
                $orderData['notes'] ?? null
            ]);

            $orderId = $this->conn->lastInsertId();

            // Insert order items
            $stmt = $this->conn->prepare("
                INSERT INTO order_items (order_id, dish_id, quantity, price)
                VALUES (?, ?, ?, ?)
            ");

            foreach ($items as $item) {
                $stmt->execute([
                    $orderId,
                    $item['dish_id'],
                    $item['quantity'],
                    $item['price']
                ]);
            }

            $this->conn->commit();

            return [
                'success' => true,
                'message' => 'Поръчката е направена успешно',
                'order_id' => $orderId
            ];

        } catch (PDOException $e) {
            $this->conn->rollBack();
            return ['success' => false, 'message' => 'Грешка при създаване на поръчка: ' . $e->getMessage()];
        }
    }

    /**
     * Get order by ID with items
     *
     * @param int $id Order ID
     * @return array|null Order data with items
     */
    public function getById($id) {
        try {
            // Get order
            $stmt = $this->conn->prepare("
                SELECT o.*, u.first_name, u.last_name, u.phone, u.email
                FROM orders o
                JOIN users u ON o.user_id = u.id
                WHERE o.id = ?
            ");
            $stmt->execute([$id]);
            $order = $stmt->fetch();

            if (!$order) {
                return null;
            }

            // Get order items
            $stmt = $this->conn->prepare("
                SELECT oi.*, d.name as dish_name, d.image
                FROM order_items oi
                JOIN dishes d ON oi.dish_id = d.id
                WHERE oi.order_id = ?
            ");
            $stmt->execute([$id]);
            $order['items'] = $stmt->fetchAll();

            return $order;

        } catch (PDOException $e) {
            return null;
        }
    }

    /**
     * Get orders by user ID
     *
     * @param int $userId User ID
     * @param int $limit Limit
     * @param int $offset Offset
     * @return array List of orders
     */
    public function getByUserId($userId, $limit = null, $offset = 0) {
        try {
            $sql = "SELECT * FROM orders WHERE user_id = ? ORDER BY created_at DESC";

            if ($limit) {
                $sql .= " LIMIT ? OFFSET ?";
                $stmt = $this->conn->prepare($sql);
                $stmt->execute([$userId, $limit, $offset]);
            } else {
                $stmt = $this->conn->prepare($sql);
                $stmt->execute([$userId]);
            }

            $orders = $stmt->fetchAll();

            // Get items for each order
            foreach ($orders as &$order) {
                $stmt = $this->conn->prepare("
                    SELECT oi.*, d.name as dish_name
                    FROM order_items oi
                    JOIN dishes d ON oi.dish_id = d.id
                    WHERE oi.order_id = ?
                ");
                $stmt->execute([$order['id']]);
                $order['items'] = $stmt->fetchAll();
            }

            return $orders;

        } catch (PDOException $e) {
            return [];
        }
    }

    /**
     * Get all orders (admin only)
     *
     * @param array $filters Filters (status, date_from, date_to)
     * @param int $limit Limit
     * @param int $offset Offset
     * @return array List of orders
     */
    public function getAll($filters = [], $limit = null, $offset = 0) {
        try {
            $sql = "
                SELECT o.*, u.first_name, u.last_name, u.email
                FROM orders o
                JOIN users u ON o.user_id = u.id
                WHERE 1=1
            ";
            $params = [];

            // Apply filters
            if (!empty($filters['status'])) {
                $sql .= " AND o.status = ?";
                $params[] = $filters['status'];
            }

            if (!empty($filters['date_from'])) {
                $sql .= " AND DATE(o.created_at) >= ?";
                $params[] = $filters['date_from'];
            }

            if (!empty($filters['date_to'])) {
                $sql .= " AND DATE(o.created_at) <= ?";
                $params[] = $filters['date_to'];
            }

            $sql .= " ORDER BY o.created_at DESC";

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
     * Count orders with filters
     *
     * @param array $filters Filters
     * @return int Total count
     */
    public function count($filters = []) {
        try {
            $sql = "SELECT COUNT(*) FROM orders WHERE 1=1";
            $params = [];

            if (!empty($filters['status'])) {
                $sql .= " AND status = ?";
                $params[] = $filters['status'];
            }

            if (!empty($filters['date_from'])) {
                $sql .= " AND DATE(created_at) >= ?";
                $params[] = $filters['date_from'];
            }

            if (!empty($filters['date_to'])) {
                $sql .= " AND DATE(created_at) <= ?";
                $params[] = $filters['date_to'];
            }

            $stmt = $this->conn->prepare($sql);
            $stmt->execute($params);
            return $stmt->fetchColumn();

        } catch (PDOException $e) {
            return 0;
        }
    }

    /**
     * Update order status (admin only)
     *
     * @param int $id Order ID
     * @param string $status New status
     * @return array ['success' => bool, 'message' => string]
     */
    public function updateStatus($id, $status) {
        try {
            $validStatuses = ['pending', 'confirmed', 'preparing', 'delivered', 'cancelled'];

            if (!in_array($status, $validStatuses)) {
                return ['success' => false, 'message' => 'Невалиден статус'];
            }

            $stmt = $this->conn->prepare("UPDATE orders SET status = ? WHERE id = ?");
            $stmt->execute([$status, $id]);

            return ['success' => true, 'message' => 'Статусът е променен успешно'];

        } catch (PDOException $e) {
            return ['success' => false, 'message' => 'Грешка при промяна на статус: ' . $e->getMessage()];
        }
    }

    /**
     * Delete order (admin only)
     *
     * @param int $id Order ID
     * @return array ['success' => bool, 'message' => string]
     */
    public function delete($id) {
        try {
            // Order items will be deleted automatically due to CASCADE
            $stmt = $this->conn->prepare("DELETE FROM orders WHERE id = ?");
            $stmt->execute([$id]);

            return ['success' => true, 'message' => 'Поръчката е изтрита успешно'];

        } catch (PDOException $e) {
            return ['success' => false, 'message' => 'Грешка при изтриване: ' . $e->getMessage()];
        }
    }

    /**
     * Get order statistics (admin only)
     *
     * @return array Statistics data
     */
    public function getStatistics() {
        try {
            $stats = [];

            // Total orders
            $stmt = $this->conn->query("SELECT COUNT(*) FROM orders");
            $stats['total_orders'] = $stmt->fetchColumn();

            // Total revenue
            $stmt = $this->conn->query("SELECT SUM(total_price) FROM orders WHERE status != 'cancelled'");
            $stats['total_revenue'] = $stmt->fetchColumn() ?? 0;

            // Orders by status
            $stmt = $this->conn->query("SELECT status, COUNT(*) as count FROM orders GROUP BY status");
            $stats['by_status'] = $stmt->fetchAll();

            // Today's orders
            $stmt = $this->conn->query("SELECT COUNT(*) FROM orders WHERE DATE(created_at) = CURDATE()");
            $stats['today_orders'] = $stmt->fetchColumn();

            // Today's revenue
            $stmt = $this->conn->query("SELECT SUM(total_price) FROM orders WHERE DATE(created_at) = CURDATE() AND status != 'cancelled'");
            $stats['today_revenue'] = $stmt->fetchColumn() ?? 0;

            return $stats;

        } catch (PDOException $e) {
            return [];
        }
    }
}
