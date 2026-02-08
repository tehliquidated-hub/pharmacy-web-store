<?php
$pageTitle = 'Регистрация';
require_once __DIR__ . '/../layouts/header.php';
?>

<div class="container">
    <div class="auth-container">
        <div class="auth-card">
            <h1><i class="fas fa-user-plus"></i> Регистрация</h1>
            <p class="auth-subtitle">Създайте нов акаунт</p>

            <form action="index.php?page=register&action=submit" method="POST" class="auth-form">
                <input type="hidden" name="csrf_token" value="<?php echo generateCsrfToken(); ?>">

                <div class="form-row">
                    <div class="form-group">
                        <label for="first_name">Име *</label>
                        <input type="text" id="first_name" name="first_name" required>
                    </div>

                    <div class="form-group">
                        <label for="last_name">Фамилия *</label>
                        <input type="text" id="last_name" name="last_name" required>
                    </div>
                </div>

                <div class="form-group">
                    <label for="username">Потребителско име *</label>
                    <input type="text" id="username" name="username" required minlength="3">
                </div>

                <div class="form-group">
                    <label for="email">Имейл *</label>
                    <input type="email" id="email" name="email" required>
                </div>

                <div class="form-group">
                    <label for="phone">Телефон</label>
                    <input type="tel" id="phone" name="phone" placeholder="0888123456">
                </div>

                <div class="form-group">
                    <label for="address">Адрес за доставка</label>
                    <textarea id="address" name="address" rows="2" placeholder="Град, улица, номер"></textarea>
                </div>

                <div class="form-row">
                    <div class="form-group">
                        <label for="password">Парола *</label>
                        <input type="password" id="password" name="password" required minlength="<?php echo PASSWORD_MIN_LENGTH; ?>">
                        <small>Минимум <?php echo PASSWORD_MIN_LENGTH; ?> символа</small>
                    </div>

                    <div class="form-group">
                        <label for="password_confirm">Потвърди парола *</label>
                        <input type="password" id="password_confirm" name="password_confirm" required>
                    </div>
                </div>

                <button type="submit" class="btn btn-primary btn-block">
                    <i class="fas fa-user-plus"></i> Регистрация
                </button>

                <p class="auth-footer">
                    Вече имате акаунт?
                    <a href="index.php?page=login">Влезте тук</a>
                </p>
            </form>
        </div>
    </div>
</div>

<?php require_once __DIR__ . '/../layouts/footer.php'; ?>
