<?php
/**
 * Main Entry Point
 *
 * Routes requests to appropriate controllers and views
 */

// Set UTF-8 encoding for proper Cyrillic display
header('Content-Type: text/html; charset=utf-8');
mb_internal_encoding('UTF-8');
mb_http_output('UTF-8');

require_once __DIR__ . '/config/config.php';
require_once __DIR__ . '/includes/auth.php';
require_once __DIR__ . '/includes/functions.php';

// Get page parameter
$page = $_GET['page'] ?? 'home';
$action = $_GET['action'] ?? 'index';

// Route requests
switch ($page) {
    case 'home':
        require_once __DIR__ . '/models/Dish.php';
        $dishModel = new Dish();

        // Get filters from query string
        $filters = [
            'search' => $_GET['search'] ?? '',
            'category' => $_GET['category'] ?? '',
            'min_price' => $_GET['min_price'] ?? '',
            'max_price' => $_GET['max_price'] ?? '',
            'max_time' => $_GET['max_time'] ?? ''
        ];

        $categories = $dishModel->getCategories();
        $dishes = $dishModel->getAll($filters, ITEMS_PER_PAGE);
        $totalDishes = $dishModel->count($filters);

        require __DIR__ . '/views/dishes/list.php';
        break;

    case 'dish-detail':
        require_once __DIR__ . '/models/Dish.php';
        $dishModel = new Dish();
        $dishId = $_GET['id'] ?? 0;
        $dish = $dishModel->getById($dishId);

        if (!$dish) {
            setFlashMessage('error', 'Ястието не е намерено');
            redirect('index.php');
        }

        require __DIR__ . '/views/dishes/detail.php';
        break;

    case 'register':
        require_once __DIR__ . '/controllers/AuthController.php';
        $controller = new AuthController();

        if ($action === 'submit') {
            $controller->register();
        } else {
            $controller->showRegister();
        }
        break;

    case 'login':
        require_once __DIR__ . '/controllers/AuthController.php';
        $controller = new AuthController();

        if ($action === 'submit') {
            $controller->login();
        } else {
            $controller->showLogin();
        }
        break;

    case 'logout':
        require_once __DIR__ . '/controllers/AuthController.php';
        $controller = new AuthController();
        $controller->logout();
        break;

    case 'cart':
        requireLogin();
        require __DIR__ . '/views/orders/cart.php';
        break;

    case 'cart-add':
        requireLogin();

        if ($_SERVER['REQUEST_METHOD'] === 'POST') {
            require_once __DIR__ . '/models/Dish.php';
            $dishModel = new Dish();

            $dishId = $_POST['dish_id'] ?? 0;
            $quantity = (int)($_POST['quantity'] ?? 1);

            $dish = $dishModel->getById($dishId);

            if ($dish && $dish['is_available']) {
                if (!isset($_SESSION['cart'])) {
                    $_SESSION['cart'] = [];
                }

                if (isset($_SESSION['cart'][$dishId])) {
                    $_SESSION['cart'][$dishId]['quantity'] += $quantity;
                } else {
                    $_SESSION['cart'][$dishId] = [
                        'dish_id' => $dish['id'],
                        'name' => $dish['name'],
                        'price' => $dish['price'],
                        'quantity' => $quantity,
                        'image' => $dish['image']
                    ];
                }

                setFlashMessage('success', 'Ястието е добавено в количката');
            }
        }

        redirect('index.php?page=cart');
        break;

    case 'cart-update':
        requireLogin();

        if ($_SERVER['REQUEST_METHOD'] === 'POST') {
            $dishId = $_POST['dish_id'] ?? 0;
            $quantity = (int)($_POST['quantity'] ?? 0);

            if ($quantity > 0 && isset($_SESSION['cart'][$dishId])) {
                $_SESSION['cart'][$dishId]['quantity'] = $quantity;
            } elseif ($quantity <= 0 && isset($_SESSION['cart'][$dishId])) {
                unset($_SESSION['cart'][$dishId]);
            }
        }

        redirect('index.php?page=cart');
        break;

    case 'cart-remove':
        requireLogin();

        $dishId = $_GET['id'] ?? 0;
        if (isset($_SESSION['cart'][$dishId])) {
            unset($_SESSION['cart'][$dishId]);
            setFlashMessage('success', 'Ястието е премахнато от количката');
        }

        redirect('index.php?page=cart');
        break;

    case 'checkout':
        requireLogin();

        if ($_SERVER['REQUEST_METHOD'] === 'POST') {
            require_once __DIR__ . '/models/Order.php';
            require_once __DIR__ . '/models/User.php';

            $orderModel = new Order();
            $userModel = new User();

            $user = $userModel->getById(getUserId());

            if (!isset($_SESSION['cart']) || empty($_SESSION['cart'])) {
                setFlashMessage('error', 'Количката е празна');
                redirect('index.php?page=cart');
            }

            $orderData = [
                'user_id' => getUserId(),
                'total_price' => getCartTotal(),
                'delivery_address' => sanitize($_POST['delivery_address'] ?? $user['address']),
                'notes' => sanitize($_POST['notes'] ?? '')
            ];

            $items = [];
            foreach ($_SESSION['cart'] as $item) {
                $items[] = [
                    'dish_id' => $item['dish_id'],
                    'quantity' => $item['quantity'],
                    'price' => $item['price']
                ];
            }

            $result = $orderModel->create($orderData, $items);

            if ($result['success']) {
                unset($_SESSION['cart']);
                setFlashMessage('success', 'Поръчката е направена успешно! Номер на поръчка: #' . $result['order_id']);
                redirect('index.php?page=my-orders');
            } else {
                setFlashMessage('error', $result['message']);
                redirect('index.php?page=cart');
            }
        } else {
            require __DIR__ . '/views/orders/checkout.php';
        }
        break;

    case 'my-orders':
        requireLogin();
        require_once __DIR__ . '/models/Order.php';

        $orderModel = new Order();
        $orders = $orderModel->getByUserId(getUserId());

        require __DIR__ . '/views/orders/my-orders.php';
        break;

    case 'admin':
        requireAdmin();
        require_once __DIR__ . '/models/Order.php';

        $orderModel = new Order();
        $stats = $orderModel->getStatistics();

        require __DIR__ . '/views/admin/dashboard.php';
        break;

    case 'admin-orders':
        requireAdmin();
        require_once __DIR__ . '/models/Order.php';

        $orderModel = new Order();
        $orders = $orderModel->getAll();

        require __DIR__ . '/views/admin/orders.php';
        break;

    case 'admin-order-update':
        requireAdmin();

        if ($_SERVER['REQUEST_METHOD'] === 'POST') {
            require_once __DIR__ . '/models/Order.php';
            $orderModel = new Order();

            $orderId = $_POST['order_id'] ?? 0;
            $status = $_POST['status'] ?? '';

            $result = $orderModel->updateStatus($orderId, $status);
            setFlashMessage($result['success'] ? 'success' : 'error', $result['message']);
        }

        redirect('index.php?page=admin-orders');
        break;

    case 'admin-order-delete':
        requireAdmin();

        $orderId = $_GET['id'] ?? 0;
        require_once __DIR__ . '/models/Order.php';
        $orderModel = new Order();

        $result = $orderModel->delete($orderId);
        setFlashMessage($result['success'] ? 'success' : 'error', $result['message']);

        redirect('index.php?page=admin-orders');
        break;

    case 'admin-dishes':
        requireAdmin();
        require_once __DIR__ . '/models/Dish.php';

        $dishModel = new Dish();
        $dishes = $dishModel->getAll([], null, 0);

        require __DIR__ . '/views/admin/dishes.php';
        break;

    default:
        require __DIR__ . '/views/404.php';
        break;
}
