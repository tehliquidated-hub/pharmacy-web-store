<?php
$pageTitle = 'Админ панел';
$adminPage = true;
require_once __DIR__ . '/../layouts/header.php';
?>

<div class="container">
    <div class="admin-header">
        <h1><i class="fas fa-shield-alt"></i> Админ панел</h1>
        <div class="admin-nav">
            <a href="index.php?page=admin" class="admin-nav-link active">
                <i class="fas fa-chart-line"></i> Dashboard
            </a>
            <a href="index.php?page=admin-orders" class="admin-nav-link">
                <i class="fas fa-shopping-bag"></i> Поръчки
            </a>
            <a href="index.php?page=admin-dishes" class="admin-nav-link">
                <i class="fas fa-utensils"></i> Ястия
            </a>
        </div>
    </div>

    <div class="stats-grid">
        <div class="stat-card">
            <div class="stat-icon bg-blue">
                <i class="fas fa-shopping-cart"></i>
            </div>
            <div class="stat-content">
                <div class="stat-value"><?php echo $stats['total_orders'] ?? 0; ?></div>
                <div class="stat-label">Общо поръчки</div>
            </div>
        </div>

        <div class="stat-card">
            <div class="stat-icon bg-green">
                <i class="fas fa-money-bill-wave"></i>
            </div>
            <div class="stat-content">
                <div class="stat-value"><?php echo formatPrice($stats['total_revenue'] ?? 0); ?></div>
                <div class="stat-label">Общи приходи</div>
            </div>
        </div>

        <div class="stat-card">
            <div class="stat-icon bg-orange">
                <i class="fas fa-calendar-day"></i>
            </div>
            <div class="stat-content">
                <div class="stat-value"><?php echo $stats['today_orders'] ?? 0; ?></div>
                <div class="stat-label">Поръчки днес</div>
            </div>
        </div>

        <div class="stat-card">
            <div class="stat-icon bg-purple">
                <i class="fas fa-coins"></i>
            </div>
            <div class="stat-content">
                <div class="stat-value"><?php echo formatPrice($stats['today_revenue'] ?? 0); ?></div>
                <div class="stat-label">Приходи днес</div>
            </div>
        </div>
    </div>

    <?php if (!empty($stats['by_status'])): ?>
    <div class="admin-section">
        <h2>Поръчки по статус</h2>
        <div class="status-list">
            <?php foreach ($stats['by_status'] as $statusStat): ?>
            <div class="status-item">
                <?php echo getStatusBadge($statusStat['status']); ?>
                <span class="status-count"><?php echo $statusStat['count']; ?></span>
            </div>
            <?php endforeach; ?>
        </div>
    </div>
    <?php endif; ?>
</div>

<?php require_once __DIR__ . '/../layouts/footer.php'; ?>
