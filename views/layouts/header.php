<!DOCTYPE html>
<html lang="bg">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title><?php echo $pageTitle ?? 'Поръчка на Храна'; ?> - <?php echo SITE_NAME; ?></title>

    <!-- Font Awesome -->
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">

    <!-- Custom CSS -->
    <link rel="stylesheet" href="public/css/style.css">
    <?php if (isset($adminPage) && $adminPage): ?>
    <link rel="stylesheet" href="public/css/admin.css">
    <?php endif; ?>
</head>
<body>
    <header class="header">
        <div class="container">
            <nav class="navbar">
                <div class="logo">
                    <a href="index.php">
                        <i class="fas fa-utensils"></i>
                        <span><?php echo SITE_NAME; ?></span>
                    </a>
                </div>

                <div class="nav-links">
                    <a href="index.php" class="nav-link <?php echo ($page ?? '') === 'home' ? 'active' : ''; ?>">
                        <i class="fas fa-home"></i> Начало
                    </a>

                    <?php if (isLoggedIn()): ?>
                        <a href="index.php?page=my-orders" class="nav-link <?php echo ($page ?? '') === 'my-orders' ? 'active' : ''; ?>">
                            <i class="fas fa-receipt"></i> Моите поръчки
                        </a>

                        <a href="index.php?page=cart" class="nav-link cart-link <?php echo ($page ?? '') === 'cart' ? 'active' : ''; ?>">
                            <i class="fas fa-shopping-cart"></i> Количка
                            <?php
                            $cartCount = getCartItemsCount();
                            if ($cartCount > 0):
                            ?>
                            <span class="cart-badge"><?php echo $cartCount; ?></span>
                            <?php endif; ?>
                        </a>

                        <?php if (isAdmin()): ?>
                        <a href="index.php?page=admin" class="nav-link admin-link <?php echo (isset($adminPage) && $adminPage) ? 'active' : ''; ?>">
                            <i class="fas fa-shield-alt"></i> Админ
                        </a>
                        <?php endif; ?>

                        <div class="user-menu">
                            <span class="user-name">
                                <i class="fas fa-user"></i>
                                <?php echo escape($_SESSION['first_name']); ?>
                            </span>
                            <div class="user-dropdown">
                                <a href="index.php?page=logout"><i class="fas fa-sign-out-alt"></i> Изход</a>
                            </div>
                        </div>
                    <?php else: ?>
                        <a href="index.php?page=login" class="nav-link <?php echo ($page ?? '') === 'login' ? 'active' : ''; ?>">
                            <i class="fas fa-sign-in-alt"></i> Вход
                        </a>
                        <a href="index.php?page=register" class="nav-link btn-register <?php echo ($page ?? '') === 'register' ? 'active' : ''; ?>">
                            <i class="fas fa-user-plus"></i> Регистрация
                        </a>
                    <?php endif; ?>
                </div>

                <button class="mobile-menu-toggle" id="mobileMenuToggle">
                    <i class="fas fa-bars"></i>
                </button>
            </nav>
        </div>
    </header>

    <main class="main-content">
        <?php
        // Display flash messages
        $flashMessage = getFlashMessage();
        if ($flashMessage):
        ?>
        <div class="container">
            <div class="alert alert-<?php echo $flashMessage['type']; ?>">
                <?php echo escape($flashMessage['message']); ?>
            </div>
        </div>
        <?php endif; ?>
