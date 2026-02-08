/**
 * Cart JavaScript
 * Handles cart quantity updates
 */

document.addEventListener('DOMContentLoaded', function() {
    // Quantity controls
    const qtyMinusButtons = document.querySelectorAll('.qty-minus');
    const qtyPlusButtons = document.querySelectorAll('.qty-plus');
    const qtyInputs = document.querySelectorAll('.qty-input');

    // Minus button
    qtyMinusButtons.forEach(button => {
        button.addEventListener('click', function() {
            const dishId = this.getAttribute('data-dish-id');
            const input = document.querySelector(`.qty-input[data-dish-id="${dishId}"]`);

            if (input) {
                let value = parseInt(input.value);
                if (value > 1) {
                    input.value = value - 1;
                    updateCart(dishId, input.value);
                }
            }
        });
    });

    // Plus button
    qtyPlusButtons.forEach(button => {
        button.addEventListener('click', function() {
            const dishId = this.getAttribute('data-dish-id');
            const input = document.querySelector(`.qty-input[data-dish-id="${dishId}"]`);

            if (input) {
                let value = parseInt(input.value);
                input.value = value + 1;
                updateCart(dishId, input.value);
            }
        });
    });

    // Direct input change
    qtyInputs.forEach(input => {
        input.addEventListener('change', function() {
            const dishId = this.getAttribute('data-dish-id');
            let value = parseInt(this.value);

            if (value < 1) {
                value = 1;
                this.value = 1;
            }

            updateCart(dishId, value);
        });
    });

    // Update cart function
    function updateCart(dishId, quantity) {
        const form = document.createElement('form');
        form.method = 'POST';
        form.action = 'index.php?page=cart-update';

        const dishIdInput = document.createElement('input');
        dishIdInput.type = 'hidden';
        dishIdInput.name = 'dish_id';
        dishIdInput.value = dishId;

        const quantityInput = document.createElement('input');
        quantityInput.type = 'hidden';
        quantityInput.name = 'quantity';
        quantityInput.value = quantity;

        form.appendChild(dishIdInput);
        form.appendChild(quantityInput);

        document.body.appendChild(form);
        form.submit();
    }
});
