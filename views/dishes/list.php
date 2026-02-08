<?php
$pageTitle = 'Меню';
require_once __DIR__ . '/../layouts/header.php';
?>

<div class="hero-section">
    <div class="container">
        <h1>Добре дошли в <?php echo SITE_NAME; ?></h1>
        <p>Изберете от нашето разнообразно меню и поръчайте директно онлайн!</p>
    </div>
</div>

<div class="container">
    <div class="filters-section">
        <form action="index.php" method="GET" class="filters-form" id="filterForm">
            <input type="hidden" name="page" value="home">

            <div class="filter-group">
                <label for="search"><i class="fas fa-search"></i></label>
                <input type="text" id="search" name="search" placeholder="Търсене по име..." value="<?php echo escape($filters['search'] ?? ''); ?>">
            </div>

            <div class="filter-group">
                <label for="category">Категория:</label>
                <select id="category" name="category">
                    <option value="">Всички</option>
                    <?php foreach ($categories as $cat): ?>
                    <option value="<?php echo escape($cat); ?>" <?php echo ($filters['category'] ?? '') === $cat ? 'selected' : ''; ?>>
                        <?php echo escape($cat); ?>
                    </option>
                    <?php endforeach; ?>
                </select>
            </div>

            <div class="filter-group">
                <label for="max_price">Макс. цена:</label>
                <input type="number" id="max_price" name="max_price" placeholder="лв." step="0.01" value="<?php echo escape($filters['max_price'] ?? ''); ?>">
            </div>

            <div class="filter-group">
                <label for="max_time">Макс. време:</label>
                <input type="number" id="max_time" name="max_time" placeholder="мин" value="<?php echo escape($filters['max_time'] ?? ''); ?>">
            </div>

            <button type="submit" class="btn btn-secondary">
                <i class="fas fa-filter"></i> Филтрирай
            </button>

            <?php if (!empty(array_filter($filters))): ?>
            <a href="index.php?page=home" class="btn btn-outline">
                <i class="fas fa-times"></i> Изчисти
            </a>
            <?php endif; ?>
        </form>
    </div>

    <?php if (empty($dishes)): ?>
        <div class="no-results">
            <i class="fas fa-search"></i>
            <h2>Няма намерени резултати</h2>
            <p>Опитайте с други филтри</p>
            <a href="index.php" class="btn btn-primary">Виж всички ястия</a>
        </div>
    <?php else: ?>
        <div class="dishes-grid">
            <?php foreach ($dishes as $dish): ?>
            <div class="dish-card">
                <?php if ($dish['image']): ?>
                <img src="public/images/dishes/<?php echo escape($dish['image']); ?>" alt="<?php echo escape($dish['name']); ?>" class="dish-image">
                <?php else: ?>
                <div class="dish-image-placeholder">
                    <i class="fas fa-utensils"></i>
                </div>
                <?php endif; ?>

                <div class="dish-info">
                    <div class="dish-category"><?php echo escape($dish['category']); ?></div>
                    <h3 class="dish-name"><?php echo escape($dish['name']); ?></h3>
                    <p class="dish-description"><?php echo escape(truncate($dish['description'], 100)); ?></p>

                    <div class="dish-meta">
                        <span class="dish-time">
                            <i class="fas fa-clock"></i> <?php echo $dish['preparation_time']; ?> мин
                        </span>
                    </div>

                    <div class="dish-footer">
                        <span class="dish-price"><?php echo formatPrice($dish['price']); ?></span>

                        <?php if (isLoggedIn()): ?>
                        <form action="index.php?page=cart-add" method="POST" class="add-to-cart-form">
                            <input type="hidden" name="dish_id" value="<?php echo $dish['id']; ?>">
                            <input type="hidden" name="quantity" value="1">
                            <button type="submit" class="btn btn-primary btn-sm">
                                <i class="fas fa-cart-plus"></i> Добави
                            </button>
                        </form>
                        <?php else: ?>
                        <a href="index.php?page=login" class="btn btn-outline btn-sm">
                            Влезте за поръчка
                        </a>
                        <?php endif; ?>
                    </div>
                </div>
            </div>
            <?php endforeach; ?>
        </div>
    <?php endif; ?>
</div>

<?php require_once __DIR__ . '/../layouts/footer.php'; ?>
