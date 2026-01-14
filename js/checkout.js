// ============================================
// CHECKOUT & ORDER MODULE
// ============================================

import { 
    formatPrice, 
    generateOrderId, 
    validateEmail, 
    validatePostcode, 
    validateCardNumber, 
    validateExpiry, 
    validateCVC,
    formatDate,
    formatTime,
    showToast,
    downloadFile
} from './utils.js';

class Checkout {
    constructor(cart) {
        this.cart = cart;
        this.currentStep = 1;
        this.orderData = {
            shipping: {},
            payment: {},
            orderId: null,
            orderDate: null,
            orderTime: null
        };
        this.init();
    }

    /**
     * Initialize checkout event listeners
     */
    init() {
        const checkoutBtn = document.getElementById('checkoutBtn');
        const closeCheckout = document.getElementById('closeCheckout');
        const closeQuickView = document.getElementById('closeQuickView');

        if (checkoutBtn) {
            checkoutBtn.addEventListener('click', () => this.openCheckout());
        }

        if (closeCheckout) {
            closeCheckout.addEventListener('click', () => this.closeCheckout());
        }

        if (closeQuickView) {
            closeQuickView.addEventListener('click', () => this.closeQuickView());
        }

        // Close modals on background click
        document.addEventListener('click', (e) => {
            const checkoutModal = document.getElementById('checkoutModal');
            const quickViewModal = document.getElementById('quickViewModal');

            if (e.target === checkoutModal) this.closeCheckout();
            if (e.target === quickViewModal) this.closeQuickView();
        });
    }

    /**
     * Open checkout modal
     */
    openCheckout() {
        const checkoutModal = document.getElementById('checkoutModal');
        checkoutModal.classList.add('active');
        this.currentStep = 1;
        this.updateStepUI();
    }

    /**
     * Close checkout modal
     */
    closeCheckout() {
        const checkoutModal = document.getElementById('checkoutModal');
        checkoutModal.classList.remove('active');
    }

    /**
     * Close quick view modal
     */
    closeQuickView() {
        const quickViewModal = document.getElementById('quickViewModal');
        quickViewModal.classList.remove('active');
    }

    /**
     * Move to next checkout step
     */
    nextStep() {
        if (this.validateCurrentStep()) {
            if (this.currentStep < 3) {
                this.currentStep++;
                this.updateStepUI();
            }
        }
    }

    /**
     * Move to previous checkout step
     */
    prevStep() {
        if (this.currentStep > 1) {
            this.currentStep--;
            this.updateStepUI();
        }
    }

    /**
     * Validate current step
     */
    validateCurrentStep() {
        if (this.currentStep === 1) {
            return this.validateShipping();
        } else if (this.currentStep === 2) {
            return this.validatePayment();
        }
        return true;
    }

    /**
     * Validate shipping information
     */
    validateShipping() {
        const fullName = document.getElementById('fullName')?.value.trim();
        const email = document.getElementById('email')?.value.trim();
        const street = document.getElementById('street')?.value.trim();
        const city = document.getElementById('city')?.value.trim();
        const postcode = document.getElementById('postcode')?.value.trim();

        if (!fullName) {
            showToast('Please enter your full name', 'error');
            return false;
        }

        if (!email || !validateEmail(email)) {
            showToast('Please enter a valid email address', 'error');
            return false;
        }

        if (!street) {
            showToast('Please enter your street address', 'error');
            return false;
        }

        if (!city) {
            showToast('Please enter your city', 'error');
            return false;
        }

        if (!postcode || !validatePostcode(postcode)) {
            showToast('Please enter a valid UK postcode', 'error');
            return false;
        }

        // Save shipping data
        this.orderData.shipping = {
            fullName,
            email,
            street,
            city,
            postcode
        };

        return true;
    }

    /**
     * Validate payment information
     */
    validatePayment() {
        const paymentMethod = document.querySelector('input[name="payment"]:checked')?.value;

        if (paymentMethod === 'card') {
            const cardName = document.getElementById('cardName')?.value.trim();
            const cardNumber = document.getElementById('cardNumber')?.value.trim();
            const cardExpiry = document.getElementById('cardExpiry')?.value.trim();
            const cardCVC = document.getElementById('cardCVC')?.value.trim();

            if (!cardName) {
                showToast('Please enter cardholder name', 'error');
                return false;
            }

            if (!cardNumber || !validateCardNumber(cardNumber)) {
                showToast('Please enter a valid card number', 'error');
                return false;
            }

            if (!cardExpiry || !validateExpiry(cardExpiry)) {
                showToast('Please enter a valid expiry date (MM/YY)', 'error');
                return false;
            }

            if (!cardCVC || !validateCVC(cardCVC)) {
                showToast('Please enter a valid CVC code', 'error');
                return false;
            }
        }

        this.orderData.payment = {
            method: paymentMethod
        };

        return true;
    }

    /**
     * Update step UI
     */
    updateStepUI() {
        // Update step indicators
        document.querySelectorAll('.step').forEach(step => {
            step.classList.remove('active');
        });
        document.querySelector(`.step[data-step="${this.currentStep}"]`)?.classList.add('active');

        // Show/hide step content
        document.querySelectorAll('.checkout-step').forEach(step => {
            step.classList.remove('active');
        });
        document.querySelector(`.checkout-step[data-step="${this.currentStep}"]`)?.classList.add('active');

        // Update review on step 3
        if (this.currentStep === 3) {
            this.populateReviewStep();
        }
    }

    /**
     * Populate review step with order details
     */
    populateReviewStep() {
        const cartData = this.cart.getCheckoutData();
        
        // Render items
        const reviewItems = document.getElementById('reviewItems');
        reviewItems.innerHTML = cartData.items.map(item => `
            <div class="review-item">
                <div class="review-item-info">
                    <div class="review-item-name">${item.name}</div>
                    <div class="review-item-qty">Quantity: ${item.quantity}</div>
                </div>
                <div class="review-item-price">${formatPrice(item.price * item.quantity)}</div>
            </div>
        `).join('');

        // Render shipping
        const reviewShipping = document.getElementById('reviewShipping');
        const { fullName, email, street, city, postcode } = this.orderData.shipping;
        reviewShipping.innerHTML = `
            <strong>${fullName}</strong><br>
            ${street}<br>
            ${city}, ${postcode}<br>
            <small>${email}</small>
        `;

        // Render totals
        const reviewTotal = document.getElementById('reviewTotal');
        reviewTotal.innerHTML = `
            <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
                <span>Subtotal:</span>
                <span>${formatPrice(cartData.totals.subtotal)}</span>
            </div>
            <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
                <span>Delivery:</span>
                <span>${cartData.totals.delivery === 0 ? 'FREE' : formatPrice(cartData.totals.delivery)}</span>
            </div>
            <div style="display: flex; justify-content: space-between; font-size: 1.2rem; font-weight: bold; color: var(--color-gold); border-top: 1px solid #E5E0D5; padding-top: 8px;">
                <span>Total:</span>
                <span>${formatPrice(cartData.totals.total)}</span>
            </div>
        `;
    }

    /**
     * Complete the order and show success screen
     */
    async completeOrder() {
        const completeBtn = document.getElementById('completeOrderBtn');
        completeBtn.disabled = true;
        completeBtn.textContent = 'Processing...';

        try {
            // Generate order data
            this.orderData.orderId = generateOrderId();
            this.orderData.orderDate = formatDate();
            this.orderData.orderTime = formatTime();

            // Send email via EmailJS
            await this.sendOrderEmail();

            // Show success screen
            this.showSuccessScreen();

            // Clear cart
            this.cart.clearCart();

            // Close checkout
            setTimeout(() => this.closeCheckout(), 500);
        } catch (error) {
            console.error('Order error:', error);
            showToast('There was an error processing your order. Please try again.', 'error');
        } finally {
            completeBtn.disabled = false;
            completeBtn.textContent = 'Complete Order';
        }
    }

    /**
     * Send order email via EmailJS
     */
    async sendOrderEmail() {
        // Initialize EmailJS (you'll need to add your public key)
        // For demo purposes, we'll simulate the email sending
        
        const cartData = this.cart.getCheckoutData();
        const emailData = {
            to_email: this.orderData.shipping.email,
            order_id: this.orderData.orderId,
            order_date: this.orderData.orderDate,
            order_time: this.orderData.orderTime,
            customer_name: this.orderData.shipping.fullName,
            customer_email: this.orderData.shipping.email,
            customer_address: `${this.orderData.shipping.street}, ${this.orderData.shipping.city}, ${this.orderData.shipping.postcode}`,
            items: cartData.items.map(item => `${item.name} x${item.quantity} - £${(item.price * item.quantity).toFixed(2)}`).join('\n'),
            subtotal: formatPrice(cartData.totals.subtotal),
            delivery: formatPrice(cartData.totals.delivery),
            total: formatPrice(cartData.totals.total)
        };

        // Simulate email sending (in production, use actual EmailJS)
        console.log('Order Email Data:', emailData);

        return new Promise(resolve => {
            // Simulate API call
            setTimeout(() => {
                resolve(true);
            }, 1000);
        });
    }

    /**
     * Show success screen modal
     */
    showSuccessScreen() {
        const successModal = document.getElementById('successModal');
        const successOrderId = document.getElementById('successOrderId');
        const successTotal = document.getElementById('successTotal');
        const downloadReceiptBtn = document.getElementById('downloadReceiptBtn');

        successOrderId.textContent = this.orderData.orderId;
        const cartData = this.cart.getCheckoutData();
        successTotal.textContent = formatPrice(cartData.totals.total);

        downloadReceiptBtn.addEventListener('click', () => this.downloadReceipt(), { once: true });

        successModal.classList.add('active');
    }

    /**
     * Download receipt as text file
     */
    downloadReceipt() {
        const cartData = this.cart.getCheckoutData();
        const { fullName, email, street, city, postcode } = this.orderData.shipping;

        let receiptContent = `
═══════════════════════════════════════════════════════════
                    MEGAGLOW COSMETIC
                     ORDER RECEIPT
═══════════════════════════════════════════════════════════

Order ID: ${this.orderData.orderId}
Date: ${this.orderData.orderDate} at ${this.orderData.orderTime}

CUSTOMER INFORMATION:
─────────────────────────────────────────────────────────
Name: ${fullName}
Email: ${email}
Address: ${street}
         ${city}, ${postcode}

ORDER ITEMS:
─────────────────────────────────────────────────────────
${cartData.items.map((item, index) => `${index + 1}. ${item.name} (x${item.quantity})
   Price: ${formatPrice(item.price)} each
   Subtotal: ${formatPrice(item.price * item.quantity)}`).join('\n\n')}

PRICING:
─────────────────────────────────────────────────────────
Subtotal:          ${formatPrice(cartData.totals.subtotal)}
Delivery:          ${cartData.totals.delivery === 0 ? 'FREE' : formatPrice(cartData.totals.delivery)}
${cartData.totals.savings > 0 ? `Total Savings:     ${formatPrice(cartData.totals.savings)}` : ''}
═════════════════════════════════════════════════════════════
TOTAL:             ${formatPrice(cartData.totals.total)}
═════════════════════════════════════════════════════════════

Thank you for your order!
We'll send you a tracking email shortly.

Visit: www.megaglowcosmetic.com
Support: support@megaglowcosmetic.com

═══════════════════════════════════════════════════════════
        © 2026 MegaGlow Cosmetic. All rights reserved.
═══════════════════════════════════════════════════════════
        `;

        downloadFile(receiptContent.trim(), `MegaGlow-Receipt-${this.orderData.orderId}.txt`);
        showToast('Receipt downloaded successfully!', 'success');
    }
}

export default Checkout;
