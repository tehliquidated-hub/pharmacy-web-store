/**
 * Search and Filter JavaScript
 * Handles real-time search and filtering of dishes
 */

document.addEventListener('DOMContentLoaded', function() {
    const searchInput = document.getElementById('search');
    const filterForm = document.getElementById('filterForm');

    // Real-time search with debounce
    if (searchInput) {
        let debounceTimer;

        searchInput.addEventListener('input', function() {
            clearTimeout(debounceTimer);

            debounceTimer = setTimeout(() => {
                if (this.value.length >= 2 || this.value.length === 0) {
                    filterForm.submit();
                }
            }, 500);
        });
    }

    // Auto-submit filter form on select changes
    const categorySelect = document.getElementById('category');
    if (categorySelect) {
        categorySelect.addEventListener('change', function() {
            filterForm.submit();
        });
    }

    const maxPriceInput = document.getElementById('max_price');
    if (maxPriceInput) {
        maxPriceInput.addEventListener('change', function() {
            filterForm.submit();
        });
    }

    const maxTimeInput = document.getElementById('max_time');
    if (maxTimeInput) {
        maxTimeInput.addEventListener('change', function() {
            filterForm.submit();
        });
    }
});
