<?php
$pageTitle = 'Моите поръчки';
require_once __DIR__ . '/../layouts/header.php';
?>

<div class="container">
    <h1><i class="fas fa-receipt"></i> Моите поръчки</h1>

    <?php if (empty($orders)): ?>
        <div class="no-results">
            <i class="fas fa-shopping-bag"></i>
            <h2>Все още нямате поръчки</h2>
            <p>Разгледайте нашето меню и направете първата си поръчка</p>
            <a href="index.php" class="btn btn-primary">
                <i class="fas fa-utensils"></i> Виж менюто
            </a>
        </div>
    <?php else: ?>
        <div class="orders-list">
            <?php foreach ($orders as $order): ?>
            <div class="order-card">
                <div class="order-header">
                    <div class="order-info">
                        <span class="order-number">Поръчка #<?php echo $order['id']; ?></span>
                        <span class="order-date"><?php echo formatDate($order['created_at']); ?></span>
                    </div>
                    <?php echo getStatusBadge($order['status']); ?>
                </div>

                <div class="order-items">
                    <?php foreach ($order['items'] as $item): ?>
                    <div class="order-item">
                        <span><?php echo escape($item['dish_name']); ?> x <?php echo $item['quantity']; ?></span>
                        <span><?php echo formatPrice($item['price'] * $item['quantity']); ?></span>
                    </div>
                    <?php endforeach; ?>
                </div>

                <div class="order-footer">
                    <div class="order-address">
                        <i class="fas fa-map-marker-alt"></i>
                        <?php echo escape($order['delivery_address']); ?>
                    </div>
                    <div class="order-total">
                        <strong>Обща сума:</strong>
                        <strong><?php echo formatPrice($order['total_price']); ?></strong>
                    </div>
                </div>
            </div>
            <?php endforeach; ?>
        </div>
    <?php endif; ?>
</div>

<?php require_once __DIR__ . '/../layouts/footer.php'; ?>
