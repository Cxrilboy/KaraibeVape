// ============================================
// Application Principale - KaraïbeVape
// ============================================

class KaraibeVapeApp {
    constructor() {
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.initMobileMenu();
        this.initScrollEffects();
        console.log('KaraïbeVape App initialized! 🔥');
    }

    // ============================================
    // Event Listeners
    // ============================================
    setupEventListeners() {
        // Écouter les clics sur les liens de navigation
        document.querySelectorAll('[data-page]').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const page = link.getAttribute('data-page');
                window.router.navigateTo(page);
                this.closeMobileMenu();
                this.updateActiveNavLinks(link);
            });
        });

        // Boutons d'action du header
        const searchBtn = document.querySelector('.search-btn');
        const cartBtn = document.querySelector('.cart-btn');
        const userBtn = document.querySelector('.user-btn');

        if (searchBtn) {
            searchBtn.addEventListener('click', () => this.openSearch());
        }

        if (cartBtn) {
            cartBtn.addEventListener('click', () => this.openCart());
        }

        if (userBtn) {
            userBtn.addEventListener('click', () => this.openUserMenu());
        }
    }

    // ============================================
    // Mobile Menu
    // ============================================
    initMobileMenu() {
        const toggle = document.querySelector('.mobile-menu-toggle');
        const overlay = document.querySelector('.mobile-menu-overlay');
        const closeBtn = document.querySelector('.mobile-menu-close');

        if (toggle && overlay) {
            // Ouvrir le menu
            toggle.addEventListener('click', () => {
                toggle.classList.toggle('active');
                overlay.classList.toggle('active');
                document.body.style.overflow = overlay.classList.contains('active') ? 'hidden' : '';
            });

            // Fermer avec le bouton X
            if (closeBtn) {
                closeBtn.addEventListener('click', () => {
                    this.closeMobileMenu();
                });
            }

            // Fermer en cliquant sur l'overlay
            overlay.addEventListener('click', (e) => {
                if (e.target === overlay) {
                    this.closeMobileMenu();
                }
            });

            // Fermer avec la touche Escape
            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape' && overlay.classList.contains('active')) {
                    this.closeMobileMenu();
                }
            });
        }
    }

    closeMobileMenu() {
        const toggle = document.querySelector('.mobile-menu-toggle');
        const overlay = document.querySelector('.mobile-menu-overlay');

        if (toggle && overlay) {
            toggle.classList.remove('active');
            overlay.classList.remove('active');
            document.body.style.overflow = '';
        }
    }

    // ============================================
    // Navigation Active State
    // ============================================
    updateActiveNavLinks(activeLink) {
        // Retirer la classe active de tous les liens
        document.querySelectorAll('.nav-link, .mobile-nav-link').forEach(link => {
            link.classList.remove('active');
        });

        // Ajouter la classe active au lien cliqué
        const page = activeLink.getAttribute('data-page');
        document.querySelectorAll(`[data-page="${page}"]`).forEach(link => {
            link.classList.add('active');
        });
    }

    // ============================================
    // Scroll Effects
    // ============================================
    initScrollEffects() {
        const header = document.getElementById('main-header');
        let lastScroll = 0;

        window.addEventListener('scroll', () => {
            const currentScroll = window.pageYOffset;

            // Ajouter classe 'scrolled' au header
            if (currentScroll > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }

            lastScroll = currentScroll;
        });
    }

    // ============================================
    // Search Overlay
    // ============================================
    openSearch() {
        console.log('Opening search...');
        // À implémenter : overlay de recherche
        alert('Fonctionnalité de recherche à venir !');
    }

    // ============================================
    // Cart
    // ============================================
    openCart() {
        console.log('Opening cart...');
        window.cart.openCart();
    }

    // ============================================
    // User Menu
    // ============================================
    openUserMenu() {
        console.log('Opening user menu...');
        // À implémenter : menu utilisateur
        alert('Menu utilisateur à venir !');
    }

    // ============================================
    // Hero Carousel
    // ============================================
    initHeroCarousel() {
        let currentSlide = 0;
        const slides = document.querySelectorAll('.hero-carousel img');
        
        if (slides.length === 0) return;

        // Change d'image toutes les 5 secondes avec un meilleur timing
        setInterval(() => {
            slides[currentSlide].classList.remove('active');
            currentSlide = (currentSlide + 1) % slides.length;
            slides[currentSlide].classList.add('active');
        }, 5000);
    }

    // ============================================
    // Product Videos
    // ============================================
    initProductVideos() {
        const videoCards = document.querySelectorAll('.video-card');
        
        videoCards.forEach(card => {
            const video = card.querySelector('.product-video');
            const playBtn = card.querySelector('.video-play-btn');
            const fullscreenBtn = card.querySelector('.video-fullscreen-btn');
            const wrapper = card.querySelector('.video-wrapper');
            
            if (!video || !playBtn || !wrapper) return;
            
            // Lecture/pause avec le bouton play
            playBtn.addEventListener('click', () => {
                if (video.paused) {
                    video.play();
                    wrapper.classList.add('playing');
                } else {
                    video.pause();
                    wrapper.classList.remove('playing');
                }
            });
            
            // Plein écran
            if (fullscreenBtn) {
                fullscreenBtn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    if (wrapper.requestFullscreen) {
                        wrapper.requestFullscreen();
                    } else if (wrapper.webkitRequestFullscreen) {
                        wrapper.webkitRequestFullscreen();
                    } else if (wrapper.msRequestFullscreen) {
                        wrapper.msRequestFullscreen();
                    }
                    
                    // Lancer la vidéo en plein écran
                    if (video.paused) {
                        video.play();
                        wrapper.classList.add('playing');
                    }
                });
            }
            
            // Remettre l'overlay quand la vidéo se termine
            video.addEventListener('ended', () => {
                wrapper.classList.remove('playing');
                video.currentTime = 0;
            });
            
            // Cliquer sur la vidéo pour mettre en pause
            video.addEventListener('click', () => {
                if (!video.paused) {
                    video.pause();
                    wrapper.classList.remove('playing');
                }
            });
        });
    }

    // ============================================
    // Utilitaires
    // ============================================
    showNotification(message, type = 'info') {
        // À implémenter : système de notifications
        console.log(`[${type.toUpperCase()}] ${message}`);
    }
}

// ============================================
// Initialisation de l'application
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    window.app = new KaraibeVapeApp();
});
