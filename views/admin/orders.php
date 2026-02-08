<?php
$pageTitle = 'Управление на поръчки';
$adminPage = true;
require_once __DIR__ . '/../layouts/header.php';
?>

<div class="container">
    <div class="admin-header">
        <h1><i class="fas fa-shopping-bag"></i> Управление на поръчки</h1>
        <div class="admin-nav">
            <a href="index.php?page=admin" class="admin-nav-link">
                <i class="fas fa-chart-line"></i> Dashboard
            </a>
            <a href="index.php?page=admin-orders" class="admin-nav-link active">
                <i class="fas fa-shopping-bag"></i> Поръчки
            </a>
            <a href="index.php?page=admin-dishes" class="admin-nav-link">
                <i class="fas fa-utensils"></i> Ястия
            </a>
        </div>
    </div>

    <?php if (empty($orders)): ?>
        <div class="no-results">
            <i class="fas fa-shopping-bag"></i>
            <h2>Няма поръчки</h2>
        </div>
    <?php else: ?>
        <div class="admin-table-container">
            <table class="admin-table">
                <thead>
                    <tr>
                        <th>#</th>
                        <th>Клиент</th>
                        <th>Адрес</th>
                        <th>Сума</th>
                        <th>Статус</th>
                        <th>Дата</th>
                        <th>Действия</th>
                    </tr>
                </thead>
                <tbody>
                    <?php foreach ($orders as $order): ?>
                    <tr>
                        <td><?php echo $order['id']; ?></td>
                        <td>
                            <?php echo escape($order['first_name'] . ' ' . $order['last_name']); ?>
                            <br>
                            <small><?php echo escape($order['email']); ?></small>
                        </td>
                        <td><?php echo escape(truncate($order['delivery_address'], 50)); ?></td>
                        <td><strong><?php echo formatPrice($order['total_price']); ?></strong></td>
                        <td>
                            <form action="index.php?page=admin-order-update" method="POST" class="status-form">
                                <input type="hidden" name="order_id" value="<?php echo $order['id']; ?>">
                                <select name="status" onchange="this.form.submit()" class="status-select">
                                    <option value="pending" <?php echo $order['status'] === 'pending' ? 'selected' : ''; ?>>Чакаща</option>
                                    <option value="confirmed" <?php echo $order['status'] === 'confirmed' ? 'selected' : ''; ?>>Потвърдена</option>
                                    <option value="preparing" <?php echo $order['status'] === 'preparing' ? 'selected' : ''; ?>>Подготвя се</option>
                                    <option value="delivered" <?php echo $order['status'] === 'delivered' ? 'selected' : ''; ?>>Доставена</option>
                                    <option value="cancelled" <?php echo $order['status'] === 'cancelled' ? 'selected' : ''; ?>>Отказана</option>
                                </select>
                            </form>
                        </td>
                        <td><?php echo formatDate($order['created_at']); ?></td>
                        <td>
                            <a href="index.php?page=admin-order-delete&id=<?php echo $order['id']; ?>"
                               class="btn-icon btn-danger"
                               onclick="return confirm('Сигурни ли сте, че искате да изтриете тази поръчка?')"
                               title="Изтрий">
                                <i class="fas fa-trash"></i>
                            </a>
                        </td>
                    </tr>
                    <?php endforeach; ?>
                </tbody>
            </table>
        </div>
    <?php endif; ?>
</div>

<?php require_once __DIR__ . '/../layouts/footer.php'; ?>
