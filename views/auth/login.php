<?php
$pageTitle = 'Вход';
require_once __DIR__ . '/../layouts/header.php';
?>

<div class="container">
    <div class="auth-container">
        <div class="auth-card">
            <h1><i class="fas fa-sign-in-alt"></i> Вход</h1>
            <p class="auth-subtitle">Влезте във вашия акаунт</p>

            <form action="index.php?page=login&action=submit" method="POST" class="auth-form">
                <input type="hidden" name="csrf_token" value="<?php echo generateCsrfToken(); ?>">

                <div class="form-group">
                    <label for="username">Потребителско име или имейл *</label>
                    <input type="text" id="username" name="username" required autofocus>
                </div>

                <div class="form-group">
                    <label for="password">Парола *</label>
                    <input type="password" id="password" name="password" required>
                </div>

                <button type="submit" class="btn btn-primary btn-block">
                    <i class="fas fa-sign-in-alt"></i> Вход
                </button>

                <p class="auth-footer">
                    Нямате акаунт?
                    <a href="index.php?page=register">Регистрирайте се тук</a>
                </p>
            </form>

            <div class="demo-credentials">
                <h4>Демо акаунти:</h4>
                <p><strong>Администратор:</strong> admin / admin123</p>
                <p><strong>Потребител:</strong> ivan_petrov / admin123</p>
            </div>
        </div>
    </div>
</div>

<?php require_once __DIR__ . '/../layouts/footer.php'; ?>
