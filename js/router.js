// ============================================
// Router - Système de Navigation Dynamique
// ============================================

class Router {
    constructor() {
        this.routes = {
            'home': {
                title: 'Accueil - KaraïbeVape',
                render: () => this.renderHomePage()
            },
            'products': {
                title: 'Produits - KaraïbeVape',
                render: () => this.renderProductsPage()
            },
            'about': {
                title: 'À Propos - KaraïbeVape',
                render: () => this.renderAboutPage()
            },
            'contact': {
                title: 'Contact - KaraïbeVape',
                render: () => this.renderContactPage()
            }
        };

        this.contentContainer = document.getElementById('app-content');
        this.init();
    }

    init() {
        // Gérer les boutons précédent/suivant du navigateur
        window.addEventListener('popstate', (e) => {
            const page = e.state?.page || 'home';
            this.loadPage(page, false);
        });

        // Charger la page d'accueil au démarrage
        this.navigateTo('home', true);
    }

    // ============================================
    // Navigation
    // ============================================
    navigateTo(page, replace = false) {
        if (!this.routes[page]) {
            console.error(`Page "${page}" not found`);
            page = 'home';
        }

        this.loadPage(page, true);

        // Mettre à jour l'URL sans recharger la page
        const url = page === 'home' ? '/' : `#${page}`;
        if (replace) {
            history.replaceState({ page }, '', url);
        } else {
            history.pushState({ page }, '', url);
        }

        // Scroll vers le haut
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    loadPage(page, updateHistory = true) {
        const route = this.routes[page];
        if (!route) return;

        // Mettre à jour le titre de la page
        document.title = route.title;

        // Ajouter une animation de sortie
        this.contentContainer.style.opacity = '0';
        this.contentContainer.style.transform = 'translateY(20px)';

        setTimeout(() => {
            // Rendre le contenu de la page
            this.contentContainer.innerHTML = route.render();

            // Initialiser le carousel si on est sur la page home
            if (page === 'home' && window.app) {
                setTimeout(() => {
                    window.app.initHeroCarousel();
                    window.app.initProductVideos();
                }, 100);
            }

            // Ajouter une animation d'entrée
            setTimeout(() => {
                this.contentContainer.style.opacity = '1';
                this.contentContainer.style.transform = 'translateY(0)';
            }, 50);
        }, 200);
    }

    // ============================================
    // Templates de Pages
    // ============================================
    
    renderHomePage() {
        return `
            <div class="home-page fade-in">
                <section class="hero-section">
                    <div class="hero-carousel">
                        <img src="images/FALCON-HERO/F1.png" alt="JNR Falcon" class="active">
                        <img src="images/FALCON-HERO/F2.png" alt="JNR Falcon">
                        <img src="images/FALCON-HERO/F3.png" alt="JNR Falcon">
                        <img src="images/FALCON-HERO/F4.png" alt="JNR Falcon">
                    </div>
                    <div class="hero-overlay"></div>
                    <div class="container">
                        <div class="hero-content">
                            <h1 class="hero-title">
                                Bienvenue chez <span class="gradient-text">KaraïbeVape</span>
                            </h1>
                            <p class="hero-subtitle">
                                Découvrez notre sélection premium de puffs et cigarettes électroniques. 
                                Qualité supérieure, saveurs exotiques, livraison rapide en Guadeloupe.
                            </p>
                            <div class="hero-actions">
                                <button class="btn btn-primary" data-page="products">
                                    <span>Découvrir nos produits</span>
                                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                        <line x1="5" y1="12" x2="19" y2="12"></line>
                                        <polyline points="12 5 19 12 12 19"></polyline>
                                    </svg>
                                </button>
                                <button class="btn btn-outline" data-page="about">En savoir plus</button>
                            </div>
                        </div>
                    </div>
                </section>

                <section class="usp-section">
                    <div class="container">
                        <div class="usp-grid">
                            <div class="usp-item">
                                <div class="usp-icon">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
                                    </svg>
                                </div>
                                <div class="usp-text">
                                    <strong>18000 bouffées</strong>
                                    <span>Autonomie maximale</span>
                                </div>
                            </div>
                            <div class="usp-item">
                                <div class="usp-icon">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                        <rect x="1" y="3" width="15" height="13"></rect>
                                        <polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon>
                                        <circle cx="5.5" cy="18.5" r="2.5"></circle>
                                        <circle cx="18.5" cy="18.5" r="2.5"></circle>
                                    </svg>
                                </div>
                                <div class="usp-text">
                                    <strong>Livraison 24-48h</strong>
                                    <span>Partout en Guadeloupe</span>
                                </div>
                            </div>
                            <div class="usp-item">
                                <div class="usp-icon">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                        <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                                        <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                                    </svg>
                                </div>
                                <div class="usp-text">
                                    <strong>Paiement sécurisé</strong>
                                    <span>100% protégé</span>
                                </div>
                            </div>
                            <div class="usp-item">
                                <div class="usp-icon">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                                        <path d="M9 12l2 2 4-4"></path>
                                    </svg>
                                </div>
                                <div class="usp-text">
                                    <strong>Produits authentiques</strong>
                                    <span>Garantie 100%</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <section class="featured-products-section">
                    <div class="container">
                        <div class="section-header">
                            <h2 class="section-title text-center">Nos Produits Vedettes</h2>
                            <p class="section-subtitle">Découvrez notre sélection JNR Falcon - 18000 bouffées de pur plaisir</p>
                        </div>
                        <div class="products-grid">
                            <div class="product-card">
                                <span class="badge badge-new">Nouveauté</span>
                                <div class="product-image">
                                    <img src="images/FALCON-HERO/F1.png" alt="JNR Falcon Tropical">
                                </div>
                                <div class="product-info">
                                    <h3 class="product-name">JNR Falcon Tropical</h3>
                                    <p class="product-description">Mélange de fruits tropicaux exotiques</p>
                                    <div class="product-specs">
                                        <span class="spec"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path></svg> 18000 puffs</span>
                                        <span class="spec"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="1" y="3" width="15" height="13"></rect><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon><circle cx="5.5" cy="18.5" r="2.5"></circle><circle cx="18.5" cy="18.5" r="2.5"></circle></svg> Livraison rapide</span>
                                    </div>
                                    <div class="product-footer">
                                        <span class="product-price">14,99 €</span>
                                        <button class="btn btn-primary btn-sm" onclick="cart.addToCart({id: 1, name: 'JNR Falcon Tropical', price: 14.99, image: 'images/FALCON-HERO/F1.png'})">
                                            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
                                            Ajouter
                                        </button>
                                    </div>
                                </div>
                            </div>

                            <div class="product-card">
                                <span class="badge badge-bestseller">Bestseller</span>
                                <div class="product-image">
                                    <img src="images/FALCON-HERO/F2.png" alt="JNR Falcon Berry">
                                </div>
                                <div class="product-info">
                                    <h3 class="product-name">JNR Falcon Berry Blast</h3>
                                    <p class="product-description">Explosion de baies rouges intenses</p>
                                    <div class="product-specs">
                                        <span class="spec"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path></svg> 18000 puffs</span>
                                        <span class="spec"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="1" y="3" width="15" height="13"></rect><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon><circle cx="5.5" cy="18.5" r="2.5"></circle><circle cx="18.5" cy="18.5" r="2.5"></circle></svg> Livraison rapide</span>
                                    </div>
                                    <div class="product-footer">
                                        <span class="product-price">14,99 €</span>
                                        <button class="btn btn-primary btn-sm" onclick="cart.addToCart({id: 2, name: 'JNR Falcon Berry Blast', price: 14.99, image: 'images/FALCON-HERO/F2.png'})">
                                            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
                                            Ajouter
                                        </button>
                                    </div>
                                </div>
                            </div>

                            <div class="product-card">
                                <div class="product-image">
                                    <img src="images/FALCON-HERO/F3.png" alt="JNR Falcon Mint">
                                </div>
                                <div class="product-info">
                                    <h3 class="product-name">JNR Falcon Ice Mint</h3>
                                    <p class="product-description">Fraîcheur menthole glacée</p>
                                    <div class="product-specs">
                                        <span class="spec"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path></svg> 18000 puffs</span>
                                        <span class="spec"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="1" y="3" width="15" height="13"></rect><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon><circle cx="5.5" cy="18.5" r="2.5"></circle><circle cx="18.5" cy="18.5" r="2.5"></circle></svg> Livraison rapide</span>
                                    </div>
                                    <div class="product-footer">
                                        <span class="product-price">14,99 €</span>
                                        <button class="btn btn-primary btn-sm" onclick="cart.addToCart({id: 3, name: 'JNR Falcon Ice Mint', price: 14.99, image: 'images/FALCON-HERO/F3.png'})">
                                            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
                                            Ajouter
                                        </button>
                                    </div>
                                </div>
                            </div>

                            <div class="product-card">
                                <div class="product-image">
                                    <img src="images/FALCON-HERO/F4.png" alt="JNR Falcon Grape">
                                </div>
                                <div class="product-info">
                                    <h3 class="product-name">JNR Falcon Purple Grape</h3>
                                    <p class="product-description">Raisin juteux et sucré</p>
                                    <div class="product-specs">
                                        <span class="spec"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path></svg> 18000 puffs</span>
                                        <span class="spec"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="1" y="3" width="15" height="13"></rect><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon><circle cx="5.5" cy="18.5" r="2.5"></circle><circle cx="18.5" cy="18.5" r="2.5"></circle></svg> Livraison rapide</span>
                                    </div>
                                    <div class="product-footer">
                                        <span class="product-price">14,99 €</span>
                                        <button class="btn btn-primary btn-sm" onclick="cart.addToCart({id: 4, name: 'JNR Falcon Purple Grape', price: 14.99, image: 'images/FALCON-HERO/F4.png'})">
                                            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
                                            Ajouter
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div class="section-cta">
                            <button class="btn btn-outline-large" data-page="products">Voir tous les produits</button>
                        </div>
                    </div>
                </section>

                <section class="delivery-section">
                    <div class="container">
                        <div class="delivery-container">
                            <!-- Partie Gauche : Informations -->
                            <div class="delivery-info-left">
                                <h2 class="delivery-main-title">Livraison Express en Guadeloupe</h2>
                                <p class="delivery-description">Nous livrons vos puffs rapidement partout en Guadeloupe. Commandez maintenant et recevez votre commande en moins de 30 minutes dans les zones principales.</p>
                                
                                <div class="delivery-features">
                                    <div class="feature-item">
                                        <div class="feature-icon-blue">
                                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                                <circle cx="12" cy="12" r="10"></circle>
                                                <polyline points="12 6 12 12 16 14"></polyline>
                                            </svg>
                                        </div>
                                        <div class="feature-content">
                                            <h3>Livraison Ultra-Rapide</h3>
                                            <p>En moyenne 30 minutes pour les zones principales</p>
                                        </div>
                                    </div>
                                    
                                    <div class="feature-item">
                                        <div class="feature-icon-blue">
                                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                                                <circle cx="12" cy="10" r="3"></circle>
                                            </svg>
                                        </div>
                                        <div class="feature-content">
                                            <h3>Toute la Guadeloupe</h3>
                                            <p>Nous couvrons toutes les communes principales</p>
                                        </div>
                                    </div>
                                    
                                    <div class="feature-item">
                                        <div class="feature-icon-blue">
                                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                                            </svg>
                                        </div>
                                        <div class="feature-content">
                                            <h3>Livraison Sécurisée</h3>
                                            <p>Vos produits arrivent en parfait état</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            
                            <!-- Partie Droite : Zones -->
                            <div class="delivery-zones-right">
                                <div class="zones-header">
                                    <h3 class="zones-title">Zones de Livraison</h3>
                                </div>
                                <div class="zones-list">
                                    <div class="zone-item">
                                        <div class="zone-icon-pin">
                                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                                                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                                            </svg>
                                        </div>
                                        <div class="zone-info">
                                            <strong>Pointe-à-Pitre</strong>
                                            <span>20-30 min</span>
                                        </div>
                                        <div class="zone-price free">Gratuit</div>
                                    </div>
                                    
                                    <div class="zone-item">
                                        <div class="zone-icon-pin">
                                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                                                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                                            </svg>
                                        </div>
                                        <div class="zone-info">
                                            <strong>Les Abymes</strong>
                                            <span>25-35 min</span>
                                        </div>
                                        <div class="zone-price free">Gratuit</div>
                                    </div>
                                    
                                    <div class="zone-item">
                                        <div class="zone-icon-pin">
                                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                                                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                                            </svg>
                                        </div>
                                        <div class="zone-info">
                                            <strong>Baie-Mahault</strong>
                                            <span>30-40 min</span>
                                        </div>
                                        <div class="zone-price">2€</div>
                                    </div>
                                    
                                    <div class="zone-item">
                                        <div class="zone-icon-pin">
                                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                                                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                                            </svg>
                                        </div>
                                        <div class="zone-info">
                                            <strong>Le Gosier</strong>
                                            <span>25-35 min</span>
                                        </div>
                                        <div class="zone-price free">Gratuit</div>
                                    </div>
                                    
                                    <div class="zone-item">
                                        <div class="zone-icon-pin">
                                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                                                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                                            </svg>
                                        </div>
                                        <div class="zone-info">
                                            <strong>Sainte-Anne</strong>
                                            <span>35-45 min</span>
                                        </div>
                                        <div class="zone-price">3€</div>
                                    </div>
                                    
                                    <div class="zone-item">
                                        <div class="zone-icon-pin">
                                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                                                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                                            </svg>
                                        </div>
                                        <div class="zone-info">
                                            <strong>Saint-François</strong>
                                            <span>40-50 min</span>
                                        </div>
                                        <div class="zone-price">4€</div>
                                    </div>
                                </div>
                                <p class="zones-note">Livraison gratuite dès 20€ d'achat dans toutes les zones</p>
                            </div>
                        </div>
                    </div>
                </section>

                <section class="videos-section">
                    <div class="container">
                        <div class="section-header">
                            <h2 class="section-title text-center">Nos produits en vidéo</h2>
                            <p class="section-subtitle">Découvrez nos produits en action</p>
                        </div>
                        <div class="videos-grid">
                            <div class="video-card">
                                <div class="video-wrapper">
                                    <video class="product-video" poster="images/FALCON-HERO/F1.png" muted loop playsinline>
                                        <source src="images/Videos/V1.mp4" type="video/mp4">
                                        Votre navigateur ne supporte pas la vidéo.
                                    </video>
                                    <div class="video-overlay">
                                        <button class="video-play-btn">
                                            <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="white">
                                                <polygon points="5 3 19 12 5 21 5 3"></polygon>
                                            </svg>
                                        </button>
                                    </div>
                                    <button class="video-fullscreen-btn" title="Plein écran">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                            <path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"></path>
                                        </svg>
                                    </button>
                                </div>
                            </div>
                            <div class="video-card">
                                <div class="video-wrapper">
                                    <video class="product-video" poster="images/FALCON-HERO/F2.png" muted loop playsinline>
                                        <source src="images/Videos/V2.mp4" type="video/mp4">
                                        Votre navigateur ne supporte pas la vidéo.
                                    </video>
                                    <div class="video-overlay">
                                        <button class="video-play-btn">
                                            <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="white">
                                                <polygon points="5 3 19 12 5 21 5 3"></polygon>
                                            </svg>
                                        </button>
                                    </div>
                                    <button class="video-fullscreen-btn" title="Plein écran">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                            <path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"></path>
                                        </svg>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <section class="testimonials-section">
                    <div class="container">
                        <div class="section-header">
                            <h2 class="section-title text-center">Ce que disent nos clients</h2>
                            <p class="section-subtitle">Des milliers de vapoteurs satisfaits en Guadeloupe</p>
                        </div>
                        <div class="testimonials-grid">
                            <div class="testimonial-card">
                                <img src="images/Temoignage/T1.jpg" alt="Retour client" class="testimonial-image">
                                <p class="testimonial-text">"Ça fait 3 mois que j'utilise le JNR Falcon et je ne peux plus m'en passer ! La saveur est incroyable et la batterie tient vraiment longtemps. Livraison ultra rapide en plus !"</p>
                                <div class="testimonial-footer">
                                    <div class="testimonial-info">
                                        <h4 class="testimonial-name">Marie L.</h4>
                                        <div class="testimonial-stars">⭐⭐⭐⭐⭐</div>
                                    </div>
                                    <span class="testimonial-date">Il y a 2 semaines</span>
                                </div>
                            </div>
                            <div class="testimonial-card">
                                <img src="images/Temoignage/T2.jpg" alt="Retour client" class="testimonial-image">
                                <p class="testimonial-text">"Meilleur rapport qualité-prix du marché ! J'ai testé plusieurs marques mais le Falcon est vraiment au-dessus. Le service client est top aussi, très réactif."</p>
                                <div class="testimonial-footer">
                                    <div class="testimonial-info">
                                        <h4 class="testimonial-name">Jean-Marc D.</h4>
                                        <div class="testimonial-stars">⭐⭐⭐⭐⭐</div>
                                    </div>
                                    <span class="testimonial-date">Il y a 1 mois</span>
                                </div>
                            </div>
                            <div class="testimonial-card">
                                <img src="images/Temoignage/T3.jpg" alt="Retour client" class="testimonial-image">
                                <p class="testimonial-text">"Les saveurs sont délicieuses et authentiques ! J'adore le côté rechargeable, c'est écologique et économique. Je recommande KaraïbeVape à 100% !"</p>
                                <div class="testimonial-footer">
                                    <div class="testimonial-info">
                                        <h4 class="testimonial-name">Sophie M.</h4>
                                        <div class="testimonial-stars">⭐⭐⭐⭐⭐</div>
                                    </div>
                                <span class="testimonial-date">Il y a 3 semaines</span>
                            </div>
                        </div>
                    </div>
                </section>

                <section class="how-to-order-section">
                    <div class="container">
                        <div class="section-header">
                            <h2 class="section-title text-center">Comment passer commande ?</h2>
                            <p class="section-subtitle">Simple, rapide et sécurisé</p>
                        </div>
                        <div class="steps-grid">
                            <div class="step-card">
                                <div class="step-number">1</div>
                                <div class="step-icon">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                        <circle cx="9" cy="21" r="1"></circle>
                                        <circle cx="20" cy="21" r="1"></circle>
                                        <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
                                    </svg>
                                </div>
                                <h3 class="step-title">Choisissez vos produits</h3>
                                <p class="step-description">Parcourez notre catalogue et ajoutez vos saveurs préférées au panier</p>
                            </div>
                            <div class="step-card">
                                <div class="step-number">2</div>
                                <div class="step-icon">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                        <rect x="1" y="4" width="22" height="16" rx="2" ry="2"></rect>
                                        <line x1="1" y1="10" x2="23" y2="10"></line>
                                    </svg>
                                </div>
                                <h3 class="step-title">Payez en sécurité</h3>
                                <p class="step-description">Paiement 100% sécurisé par carte bancaire avec Stripe</p>
                            </div>
                            <div class="step-card">
                                <div class="step-number">3</div>
                                <div class="step-icon">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                        <path d="M20 7h-9"></path>
                                        <path d="M14 17H5"></path>
                                        <circle cx="17" cy="17" r="3"></circle>
                                        <circle cx="7" cy="7" r="3"></circle>
                                    </svg>
                                </div>
                                <h3 class="step-title">Recevez chez vous</h3>
                                <p class="step-description">Livraison express en 24-48h partout en Guadeloupe</p>
                            </div>
                        </div>
                    </div>
                </section>

                <!-- CTA Section améliorée -->
                <section class="cta-section enhanced-cta fade-in-cta" aria-label="Section d'appel à l'action" style="background: linear-gradient(120deg, #4ECDC4 0%, #1B3A5F 100%);">
                    <div class="container">
                        <div class="cta-content">
                            <div class="cta-text">
                                <h2 class="cta-title gradient-text">Envie de saveurs exotiques ?</h2>
                                <p class="cta-description">Rejoignez la communauté KaraïbeVape et profitez d'une expérience unique : livraison express, produits premium, et conseils personnalisés. <strong>Essayez maintenant, la Guadeloupe n'a jamais vapoté aussi bien !</strong></p>
                                <div class="cta-buttons">
                                    <button class="btn btn-primary btn-large btn-cta-primary pulse" aria-label="Commander maintenant">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                            <circle cx="9" cy="21" r="1"></circle>
                                            <circle cx="20" cy="21" r="1"></circle>
                                            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
                                        </svg>
                                        Commander Maintenant
                                    </button>
                                    <a href="#contact" class="btn btn-outline btn-large btn-cta-outline" data-route="contact" aria-label="Nous contacter">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
                                        </svg>
                                        Nous Contacter
                                    </a>
                                </div>
                            </div>
                            <div class="cta-stats">
                                <div class="stat-item">
                                    <div class="stat-icon">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                                            <circle cx="9" cy="7" r="4"></circle>
                                            <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                                            <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                                        </svg>
                                    </div>
                                    <div class="stat-number">500+</div>
                                    <div class="stat-label">Clients Satisfaits</div>
                                </div>
                                <div class="stat-item">
                                    <div class="stat-icon">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                            <circle cx="12" cy="12" r="10"></circle>
                                            <path d="M8 12h8"></path>
                                            <path d="M12 8v8"></path>
                                        </svg>
                                    </div>
                                    <div class="stat-number">50+</div>
                                    <div class="stat-label">Saveurs Disponibles</div>
                                </div>
                                <div class="stat-item">
                                    <div class="stat-icon">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                            <path d="M20 7h-9"></path>
                                            <path d="M14 17H5"></path>
                                            <circle cx="17" cy="17" r="3"></circle>
                                            <circle cx="7" cy="7" r="3"></circle>
                                        </svg>
                                    </div>
                                    <div class="stat-number">30min</div>
                                    <div class="stat-label">Livraison Moyenne</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        `;
    }

    renderProductsPage() {
        return `
            <div class="products-page fade-in">
                <div class="container">
                    <div class="page-header">
                        <h1 class="page-title">Nos Produits</h1>
                        <p class="page-subtitle">Découvrez notre gamme complète de puffs et accessoires</p>
                    </div>

                    <div class="products-filters">
                        <div class="filter-group">
                            <button class="filter-btn active">Tous</button>
                            <button class="filter-btn">Puffs</button>
                            <button class="filter-btn">E-Liquides</button>
                            <button class="filter-btn">Accessoires</button>
                        </div>
                        <div class="sort-group">
                            <select class="sort-select">
                                <option>Trier par popularité</option>
                                <option>Prix croissant</option>
                                <option>Prix décroissant</option>
                                <option>Nouveautés</option>
                            </select>
                        </div>
                    </div>

                    <div class="products-grid">
                        <!-- Les produits seront chargés dynamiquement ici -->
                        <div class="product-placeholder">
                            <p>Chargement des produits...</p>
                            <p class="text-muted">Cette section sera développée dans le module produits</p>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    renderAboutPage() {
        return `
            <div class="about-page fade-in">
                <div class="container">
                    <div class="page-header">
                        <h1 class="page-title">À Propos de KaraïbeVape</h1>
                        <p class="page-subtitle">Notre histoire, nos valeurs</p>
                    </div>

                    <div class="about-content">
                        <div class="about-section">
                            <h2>Notre Mission</h2>
                            <p>
                                KaraïbeVape s'engage à fournir les meilleurs produits de vape en Guadeloupe 
                                et dans les Antilles. Notre mission est de proposer une alternative de qualité 
                                avec un service client irréprochable.
                            </p>
                        </div>

                        <div class="about-section">
                            <h2>Nos Valeurs</h2>
                            <ul class="values-list">
                                <li><strong>Qualité :</strong> Sélection rigoureuse de nos produits</li>
                                <li><strong>Service :</strong> Écoute et satisfaction client</li>
                                <li><strong>Rapidité :</strong> Livraison express garantie</li>
                                <li><strong>Confiance :</strong> Transparence et sécurité</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    renderContactPage() {
        return `
            <div class="contact-page fade-in">
                <div class="container">
                    <div class="page-header">
                        <h1 class="page-title">Contactez-nous</h1>
                        <p class="page-subtitle">Une question ? N'hésitez pas à nous contacter</p>
                    </div>

                    <div class="contact-content">
                        <div class="contact-form-wrapper">
                            <form class="contact-form" id="contactForm">
                                <div class="form-group">
                                    <label for="name">Nom complet</label>
                                    <input type="text" id="name" name="name" required>
                                </div>
                                <div class="form-group">
                                    <label for="email">Email</label>
                                    <input type="email" id="email" name="email" required>
                                </div>
                                <div class="form-group">
                                    <label for="subject">Sujet</label>
                                    <input type="text" id="subject" name="subject" required>
                                </div>
                                <div class="form-group">
                                    <label for="message">Message</label>
                                    <textarea id="message" name="message" rows="6" required></textarea>
                                </div>
                                <button type="submit" class="btn btn-primary">Envoyer</button>
                            </form>
                        </div>

                        <div class="contact-info">
                            <h3>Informations</h3>
                            <div class="info-item">
                                <strong>Adresse :</strong>
                                <p>Guadeloupe, Antilles</p>
                            </div>
                            <div class="info-item">
                                <strong>Téléphone :</strong>
                                <p>+590 690 XX XX XX</p>
                            </div>
                            <div class="info-item">
                                <strong>Email :</strong>
                                <p>contact@karaibevape.com</p>
                            </div>
                            <div class="info-item">
                                <strong>Horaires :</strong>
                                <p>Lun - Sam : 9h - 19h</p>
                                <p>Dimanche : Fermé</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }
}

// ============================================
// Initialisation du Router
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    // Ajouter les transitions CSS au container
    const contentContainer = document.getElementById('app-content');
    if (contentContainer) {
        contentContainer.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
    }

    // Initialiser le router
    window.router = new Router();

    // Réattacher les événements de navigation après chaque changement de page
    const observer = new MutationObserver(() => {
        document.querySelectorAll('[data-page]').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const page = link.getAttribute('data-page');
                window.router.navigateTo(page);
            });
        });
    });

    observer.observe(contentContainer, { childList: true, subtree: true });
});
