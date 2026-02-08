<?php
/**
 * Authentication Controller
 *
 * Handles user registration, login, and logout
 */

require_once __DIR__ . '/../config/config.php';
require_once __DIR__ . '/../includes/auth.php';
require_once __DIR__ . '/../includes/functions.php';
require_once __DIR__ . '/../models/User.php';

class AuthController {
    private $userModel;

    public function __construct() {
        $this->userModel = new User();
    }

    /**
     * Show registration form
     */
    public function showRegister() {
        if (isLoggedIn()) {
            redirect('index.php');
        }
        require __DIR__ . '/../views/auth/register.php';
    }

    /**
     * Process registration
     */
    public function register() {
        if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
            redirect('index.php?page=register');
        }

        // Verify CSRF token
        if (!verifyCsrfToken($_POST['csrf_token'] ?? '')) {
            setFlashMessage('error', 'Невалидна заявка');
            redirect('index.php?page=register');
        }

        // Sanitize and validate input
        $data = [
            'username' => sanitize($_POST['username'] ?? ''),
            'email' => sanitize($_POST['email'] ?? ''),
            'password' => $_POST['password'] ?? '',
            'password_confirm' => $_POST['password_confirm'] ?? '',
            'first_name' => sanitize($_POST['first_name'] ?? ''),
            'last_name' => sanitize($_POST['last_name'] ?? ''),
            'phone' => sanitize($_POST['phone'] ?? ''),
            'address' => sanitize($_POST['address'] ?? '')
        ];

        // Validate required fields
        if (empty($data['username']) || empty($data['email']) || empty($data['password']) ||
            empty($data['first_name']) || empty($data['last_name'])) {
            setFlashMessage('error', 'Моля попълнете всички задължителни полета');
            redirect('index.php?page=register');
        }

        // Validate email
        if (!validateEmail($data['email'])) {
            setFlashMessage('error', 'Невалиден имейл адрес');
            redirect('index.php?page=register');
        }

        // Validate password
        $passwordValidation = validatePassword($data['password']);
        if (!$passwordValidation['valid']) {
            setFlashMessage('error', $passwordValidation['message']);
            redirect('index.php?page=register');
        }

        // Check if passwords match
        if ($data['password'] !== $data['password_confirm']) {
            setFlashMessage('error', 'Паролите не съвпадат');
            redirect('index.php?page=register');
        }

        // Register user
        $result = $this->userModel->register($data);

        if ($result['success']) {
            setFlashMessage('success', $result['message']);
            redirect('index.php?page=login');
        } else {
            setFlashMessage('error', $result['message']);
            redirect('index.php?page=register');
        }
    }

    /**
     * Show login form
     */
    public function showLogin() {
        if (isLoggedIn()) {
            redirect('index.php');
        }
        require __DIR__ . '/../views/auth/login.php';
    }

    /**
     * Process login
     */
    public function login() {
        if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
            redirect('index.php?page=login');
        }

        // Verify CSRF token
        if (!verifyCsrfToken($_POST['csrf_token'] ?? '')) {
            setFlashMessage('error', 'Невалидна заявка');
            redirect('index.php?page=login');
        }

        $username = sanitize($_POST['username'] ?? '');
        $password = $_POST['password'] ?? '';

        if (empty($username) || empty($password)) {
            setFlashMessage('error', 'Моля въведете потребителско име и парола');
            redirect('index.php?page=login');
        }

        $result = $this->userModel->login($username, $password);

        if ($result['success']) {
            loginUser($result['user']);
            setFlashMessage('success', 'Добре дошли, ' . $result['user']['first_name'] . '!');
            redirect('index.php');
        } else {
            setFlashMessage('error', $result['message']);
            redirect('index.php?page=login');
        }
    }

    /**
     * Process logout
     */
    public function logout() {
        logoutUser();
        setFlashMessage('success', 'Успешно излязохте от профила си');
        redirect('index.php');
    }
}
