<?php
$pageTitle = 'Количка';
require_once __DIR__ . '/../layouts/header.php';
$cart = $_SESSION['cart'] ?? [];
$cartTotal = getCartTotal();
?>

<div class="container">
    <h1><i class="fas fa-shopping-cart"></i> Количка</h1>

    <?php if (empty($cart)): ?>
        <div class="empty-cart">
            <i class="fas fa-shopping-cart"></i>
            <h2>Количката е празна</h2>
            <p>Добавете ястия от менюто</p>
            <a href="index.php" class="btn btn-primary">
                <i class="fas fa-utensils"></i> Виж менюто
            </a>
        </div>
    <?php else: ?>
        <div class="cart-content">
            <div class="cart-items">
                <?php foreach ($cart as $item): ?>
                <div class="cart-item">
                    <?php if ($item['image']): ?>
                    <img src="public/images/dishes/<?php echo escape($item['image']); ?>" alt="<?php echo escape($item['name']); ?>" class="cart-item-image">
                    <?php else: ?>
                    <div class="cart-item-image-placeholder">
                        <i class="fas fa-utensils"></i>
                    </div>
                    <?php endif; ?>

                    <div class="cart-item-info">
                        <h3><?php echo escape($item['name']); ?></h3>
                        <p class="cart-item-price"><?php echo formatPrice($item['price']); ?> x <?php echo $item['quantity']; ?></p>
                    </div>

                    <div class="cart-item-actions">
                        <form action="index.php?page=cart-update" method="POST" class="quantity-form">
                            <input type="hidden" name="dish_id" value="<?php echo $item['dish_id']; ?>">
                            <div class="quantity-controls">
                                <button type="button" class="qty-btn qty-minus" data-dish-id="<?php echo $item['dish_id']; ?>">
                                    <i class="fas fa-minus"></i>
                                </button>
                                <input type="number" name="quantity" value="<?php echo $item['quantity']; ?>" min="1" class="qty-input" data-dish-id="<?php echo $item['dish_id']; ?>">
                                <button type="button" class="qty-btn qty-plus" data-dish-id="<?php echo $item['dish_id']; ?>">
                                    <i class="fas fa-plus"></i>
                                </button>
                            </div>
                        </form>

                        <span class="cart-item-total"><?php echo formatPrice($item['price'] * $item['quantity']); ?></span>

                        <a href="index.php?page=cart-remove&id=<?php echo $item['dish_id']; ?>" class="btn-remove" onclick="return confirm('Сигурни ли сте?')">
                            <i class="fas fa-trash"></i>
                        </a>
                    </div>
                </div>
                <?php endforeach; ?>
            </div>

            <div class="cart-summary">
                <h2>Обобщение</h2>

                <div class="summary-row">
                    <span>Брой артикули:</span>
                    <span><?php echo getCartItemsCount(); ?></span>
                </div>

                <div class="summary-row summary-total">
                    <span>Обща сума:</span>
                    <span class="total-price"><?php echo formatPrice($cartTotal); ?></span>
                </div>

                <a href="index.php?page=checkout" class="btn btn-primary btn-block">
                    <i class="fas fa-check"></i> Към поръчка
                </a>

                <a href="index.php" class="btn btn-outline btn-block">
                    <i class="fas fa-arrow-left"></i> Продължи пазаруването
                </a>
            </div>
        </div>
    <?php endif; ?>
</div>

<?php require_once __DIR__ . '/../layouts/footer.php'; ?>
