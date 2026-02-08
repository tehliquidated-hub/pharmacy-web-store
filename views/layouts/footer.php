    </main>

    <footer class="footer">
        <div class="container">
            <div class="footer-content">
                <div class="footer-section">
                    <h3><i class="fas fa-utensils"></i> <?php echo SITE_NAME; ?></h3>
                    <p>Вкусна храна, доставена до вас!</p>
                </div>

                <div class="footer-section">
                    <h4>Контакти</h4>
                    <p>
                        <i class="fas fa-envelope"></i>
                        <?php echo SITE_EMAIL; ?>
                    </p>
                    <p>
                        <i class="fas fa-phone"></i>
                        0888 123 456
                    </p>
                </div>

                <div class="footer-section">
                    <h4>Работно време</h4>
                    <p>Понеделник - Петък: 10:00 - 22:00</p>
                    <p>Събота - Неделя: 11:00 - 23:00</p>
                </div>

                <div class="footer-section">
                    <h4>Следвайте ни</h4>
                    <div class="social-links">
                        <a href="#" aria-label="Facebook"><i class="fab fa-facebook"></i></a>
                        <a href="#" aria-label="Instagram"><i class="fab fa-instagram"></i></a>
                        <a href="#" aria-label="Twitter"><i class="fab fa-twitter"></i></a>
                    </div>
                </div>
            </div>

            <div class="footer-bottom">
                <p>&copy; <?php echo date('Y'); ?> <?php echo SITE_NAME; ?>. Всички права запазени.</p>
                <p>Дипломен проект - Специалност: Приложно програмиране</p>
            </div>
        </div>
    </footer>

    <!-- jQuery -->
    <script src="https://code.jquery.com/jquery-3.6.0.min.js"></script>

    <!-- Custom JavaScript -->
    <script src="public/js/main.js"></script>

    <?php if (isset($page) && $page === 'home'): ?>
    <script src="public/js/search.js"></script>
    <?php endif; ?>

    <?php if (isset($page) && $page === 'cart'): ?>
    <script src="public/js/cart.js"></script>
    <?php endif; ?>
</body>
</html>
