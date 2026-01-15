// ============================================
// Cart - Système de Panier d'Achat
// ============================================

class ShoppingCart {
    constructor() {
        this.items = [];
        this.loadFromStorage();
        this.updateCartCount();
    }

    // ============================================
    // Gestion des articles
    // ============================================
    addItem(product) {
        const existingItem = this.items.find(item => item.id === product.id);

        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            this.items.push({
                ...product,
                quantity: 1
            });
        }

        this.saveToStorage();
        this.updateCartCount();
        this.showNotification(`${product.name} ajouté au panier !`, 'success');
    }

    removeItem(productId) {
        this.items = this.items.filter(item => item.id !== productId);
        this.saveToStorage();
        this.updateCartCount();
    }

    updateQuantity(productId, quantity) {
        const item = this.items.find(item => item.id === productId);
        if (item) {
            item.quantity = Math.max(1, quantity);
            this.saveToStorage();
            this.updateCartCount();
        }
    }

    clearCart() {
        this.items = [];
        this.saveToStorage();
        this.updateCartCount();
    }

    // ============================================
    // Calculs
    // ============================================
    getTotal() {
        return this.items.reduce((total, item) => {
            return total + (item.price * item.quantity);
        }, 0);
    }

    getItemCount() {
        return this.items.reduce((count, item) => count + item.quantity, 0);
    }

    // ============================================
    // Interface Utilisateur
    // ============================================
    updateCartCount() {
        const cartCountElement = document.querySelector('.cart-count');
        if (cartCountElement) {
            const count = this.getItemCount();
            cartCountElement.textContent = count;
            cartCountElement.style.display = count > 0 ? 'flex' : 'none';
        }
    }

    openCart() {
        // Créer l'overlay du panier
        const cartOverlay = this.createCartOverlay();
        document.body.appendChild(cartOverlay);

        // Ajouter animation d'entrée
        setTimeout(() => {
            cartOverlay.classList.add('active');
        }, 10);
    }

    closeCart() {
        const cartOverlay = document.querySelector('.cart-overlay');
        if (cartOverlay) {
            cartOverlay.classList.remove('active');
            setTimeout(() => {
                cartOverlay.remove();
            }, 300);
        }
    }

    createCartOverlay() {
        const overlay = document.createElement('div');
        overlay.className = 'cart-overlay';
        overlay.innerHTML = `
            <div class="cart-sidebar">
                <div class="cart-header">
                    <h2>Mon Panier</h2>
                    <button class="cart-close-btn" onclick="window.cart.closeCart()">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <line x1="18" y1="6" x2="6" y2="18"></line>
                            <line x1="6" y1="6" x2="18" y2="18"></line>
                        </svg>
                    </button>
                </div>

                <div class="cart-items">
                    ${this.items.length === 0 ? this.renderEmptyCart() : this.renderCartItems()}
                </div>

                ${this.items.length > 0 ? this.renderCartFooter() : ''}
            </div>
        `;

        // Fermer au clic sur l'overlay
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) {
                this.closeCart();
            }
        });

        return overlay;
    }

    renderEmptyCart() {
        return `
            <div class="empty-cart">
                <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <circle cx="9" cy="21" r="1"></circle>
                    <circle cx="20" cy="21" r="1"></circle>
                    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
                </svg>
                <p>Votre panier est vide</p>
                <button class="btn btn-primary" onclick="window.cart.closeCart(); window.router.navigateTo('products');">
                    Découvrir nos produits
                </button>
            </div>
        `;
    }

    renderCartItems() {
        return this.items.map(item => `
            <div class="cart-item" data-id="${item.id}">
                <div class="cart-item-image">
                    <img src="${item.image || 'images/placeholder-product.jpg'}" alt="${item.name}">
                </div>
                <div class="cart-item-details">
                    <h4 class="cart-item-name">${item.name}</h4>
                    <p class="cart-item-price">${item.price.toFixed(2)} €</p>
                    <div class="cart-item-quantity">
                        <button class="qty-btn" onclick="window.cart.updateQuantity('${item.id}', ${item.quantity - 1})">
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <line x1="5" y1="12" x2="19" y2="12"></line>
                            </svg>
                        </button>
                        <span class="qty-value">${item.quantity}</span>
                        <button class="qty-btn" onclick="window.cart.updateQuantity('${item.id}', ${item.quantity + 1})">
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <line x1="12" y1="5" x2="12" y2="19"></line>
                                <line x1="5" y1="12" x2="19" y2="12"></line>
                            </svg>
                        </button>
                    </div>
                </div>
                <button class="cart-item-remove" onclick="window.cart.removeItem('${item.id}')">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <polyline points="3 6 5 6 21 6"></polyline>
                        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                    </svg>
                </button>
            </div>
        `).join('');
    }

    renderCartFooter() {
        return `
            <div class="cart-footer">
                <div class="cart-total">
                    <span>Total</span>
                    <span class="total-amount">${this.getTotal().toFixed(2)} €</span>
                </div>
                <button class="btn btn-primary btn-block" onclick="window.cart.checkout()">
                    Procéder au paiement
                </button>
                <button class="btn btn-outline btn-block" onclick="window.cart.closeCart()">
                    Continuer mes achats
                </button>
            </div>
        `;
    }

    // ============================================
    // Stockage Local
    // ============================================
    saveToStorage() {
        localStorage.setItem('karaibevape_cart', JSON.stringify(this.items));
    }

    loadFromStorage() {
        const stored = localStorage.getItem('karaibevape_cart');
        if (stored) {
            try {
                this.items = JSON.parse(stored);
            } catch (e) {
                console.error('Error loading cart from storage:', e);
                this.items = [];
            }
        }
    }

    // ============================================
    // Checkout
    // ============================================
    checkout() {
        console.log('Proceeding to checkout...');
        this.closeCart();
        // À implémenter : page de paiement
        alert('Module de paiement à venir ! Total : ' + this.getTotal().toFixed(2) + ' €');
    }

    // ============================================
    // Notifications
    // ============================================
    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.textContent = message;
        document.body.appendChild(notification);

        setTimeout(() => notification.classList.add('show'), 10);

        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }
}

// ============================================
// Initialisation du Panier
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    window.cart = new ShoppingCart();
});
