<?php
$pageTitle = 'Финализиране на поръчка';
require_once __DIR__ . '/../layouts/header.php';
require_once __DIR__ . '/../../models/User.php';

$userModel = new User();
$user = $userModel->getById(getUserId());
$cart = $_SESSION['cart'] ?? [];
$cartTotal = getCartTotal();
?>

<div class="container">
    <h1><i class="fas fa-check-circle"></i> Финализиране на поръчка</h1>

    <div class="checkout-content">
        <form action="index.php?page=checkout" method="POST" class="checkout-form">
            <div class="checkout-section">
                <h2>Данни за доставка</h2>

                <div class="form-group">
                    <label for="delivery_address">Адрес за доставка *</label>
                    <textarea id="delivery_address" name="delivery_address" required rows="3"><?php echo escape($user['address'] ?? ''); ?></textarea>
                </div>

                <div class="form-group">
                    <label for="notes">Забележки</label>
                    <textarea id="notes" name="notes" rows="3" placeholder="Специални указания за доставка..."></textarea>
                </div>
            </div>

            <div class="order-summary-section">
                <h2>Вашата поръчка</h2>

                <div class="order-items-summary">
                    <?php foreach ($cart as $item): ?>
                    <div class="order-item-row">
                        <span class="item-name"><?php echo escape($item['name']); ?> x <?php echo $item['quantity']; ?></span>
                        <span class="item-price"><?php echo formatPrice($item['price'] * $item['quantity']); ?></span>
                    </div>
                    <?php endforeach; ?>
                </div>

                <div class="order-total">
                    <strong>Обща сума:</strong>
                    <strong class="total-amount"><?php echo formatPrice($cartTotal); ?></strong>
                </div>

                <button type="submit" class="btn btn-primary btn-block btn-lg">
                    <i class="fas fa-check"></i> Потвърди поръчка
                </button>

                <a href="index.php?page=cart" class="btn btn-outline btn-block">
                    <i class="fas fa-arrow-left"></i> Назад към количката
                </a>
            </div>
        </form>
    </div>
</div>

<?php require_once __DIR__ . '/../layouts/footer.php'; ?>
