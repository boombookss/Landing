// Variables globales
const hamburgerMenu = document.getElementById('hamburgerMenu');
const sidebar = document.getElementById('sidebar');
const sidebarOverlay = document.getElementById('sidebarOverlay');
const closeSidebar = document.getElementById('closeSidebar');

// Fonction de redirection vers WhatsApp
function redirectToWhatsApp() {
    const whatsappUrl = "https://wa.me/237674246355";
    window.open(whatsappUrl, '_blank');
}

// Fonction de redirection vers WhatsApp avec message personnalisé par pack
function redirectToWhatsAppWithPack(pack, prix) {
    const message = encodeURIComponent(`Bonjour ! Je suis intéressé par le pack ${pack} à ${prix} FCFA. Pouvez-vous me donner plus d'informations ?`);
    const whatsappUrl = `https://wa.me/237674246355?text=${message}`;
    window.open(whatsappUrl, '_blank');
}

// Gestion du menu hamburger et sidebar
function initSidebar() {
    // Ouvrir la sidebar
    hamburgerMenu.addEventListener('click', function() {
        sidebar.classList.add('active');
        sidebarOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
        
        // Animation d'entrée pour les liens
        const sidebarLinks = document.querySelectorAll('.sidebar-link');
        sidebarLinks.forEach((link, index) => {
            link.style.animation = `slideInLeft 0.3s ease-out ${index * 0.1}s both`;
        });
    });
    
    // Fermer la sidebar avec le bouton X
    closeSidebar.addEventListener('click', closeSidebarFunction);
    
    // Fermer la sidebar avec l'overlay
    sidebarOverlay.addEventListener('click', closeSidebarFunction);
    
    // Fermer la sidebar avec Escape
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && sidebar.classList.contains('active')) {
            closeSidebarFunction();
        }
    });
}

function closeSidebarFunction() {
    sidebar.classList.remove('active');
    sidebarOverlay.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Animations au scroll
function animateOnScroll() {
    const elements = document.querySelectorAll('.price-item, .social-icon');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeInUp 0.6s ease-out forwards';
                entry.target.style.opacity = '1';
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    elements.forEach(element => {
        element.style.opacity = '0';
        observer.observe(element);
    });
}

// Effet de parallaxe 3D léger
function parallax3D() {
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('.central-section::before, .cta-section::before');
        
        parallaxElements.forEach(element => {
            const speed = 0.3;
            element.style.transform = `translateY(${scrolled * speed}px)`;
        });
        
        // Effet sur le logo circle
        const logoCircle = document.querySelector('.logo-circle');
        if (logoCircle) {
            const logoSpeed = 0.1;
            logoCircle.style.transform = `perspective(1000px) rotateX(10deg) translateY(${scrolled * logoSpeed}px)`;
        }
    });
}

// Effet de rotation 3D avancé au survol des cartes
function enhance3DCards() {
    const cards = document.querySelectorAll('.price-item, .social-icon');
    
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            if (window.innerWidth <= 768) return; // Désactiver sur mobile
            
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 8;
            const rotateY = (centerX - x) / 8;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(20px)`;
        });
        
        card.addEventListener('mouseleave', () => {
            if (card.classList.contains('price-item')) {
                if (card.classList.contains('featured')) {
                    card.style.transform = 'rotateX(0deg) rotateY(0deg) scale(1.1)';
                } else {
                    card.style.transform = 'rotateX(10deg) rotateY(5deg)';
                }
            } else {
                card.style.transform = 'perspective(1000px) rotateX(15deg) rotateY(5deg)';
            }
        });
    });
}

// Effet de particules flottantes subtiles
function createFloatingParticles() {
    const centralSection = document.querySelector('.central-section');
    const particleCount = 15;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.cssText = `
            position: absolute;
            width: 3px;
            height: 3px;
            background: rgba(44, 90, 160, 0.4);
            border-radius: 50%;
            pointer-events: none;
            animation: floatParticle ${8 + Math.random() * 6}s linear infinite;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            z-index: 1;
        `;
        centralSection.appendChild(particle);
    }
    
    // Ajouter l'animation CSS pour les particules
    if (!document.querySelector('#particle-style')) {
        const style = document.createElement('style');
        style.id = 'particle-style';
        style.textContent = `
            @keyframes floatParticle {
                0% {
                    transform: translateY(100vh) rotate(0deg) scale(0);
                    opacity: 0;
                }
                10% {
                    opacity: 1;
                    transform: translateY(90vh) rotate(36deg) scale(1);
                }
                90% {
                    opacity: 1;
                    transform: translateY(-10vh) rotate(324deg) scale(1);
                }
                100% {
                    transform: translateY(-20vh) rotate(360deg) scale(0);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
}

// Effet de typing pour le slogan
function typewriterEffect() {
    const slogan = document.querySelector('.slogan h1');
    if (!slogan) return;
    
    const text = slogan.textContent;
    slogan.textContent = '';
    slogan.style.borderRight = '2px solid var(--primary-red)';
    
    let i = 0;
    const timer = setInterval(() => {
        if (i < text.length) {
            slogan.textContent += text.charAt(i);
            i++;
        } else {
            clearInterval(timer);
            // Faire clignoter le curseur quelques fois puis le supprimer
            let blinks = 0;
            const blinkTimer = setInterval(() => {
                slogan.style.borderRight = slogan.style.borderRight === 'none' ? '2px solid var(--primary-red)' : 'none';
                blinks++;
                if (blinks > 6) {
                    clearInterval(blinkTimer);
                    slogan.style.borderRight = 'none';
                }
            }, 500);
        }
    }, 80);
}

// Effet de compteur animé pour les prix
function animateCounters() {
    const priceNumbers = document.querySelectorAll('.price-number');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.dataset.animated) {
                entry.target.dataset.animated = 'true';
                
                const finalText = entry.target.textContent;
                const finalValue = parseInt(finalText.replace(/\D/g, ''));
                
                if (finalValue > 0) {
                    let currentValue = 0;
                    const increment = finalValue / 30;
                    
                    const counter = setInterval(() => {
                        currentValue += increment;
                        if (currentValue >= finalValue) {
                            currentValue = finalValue;
                            clearInterval(counter);
                        }
                        entry.target.textContent = Math.floor(currentValue) + ' FCFA';
                    }, 50);
                }
            }
        });
    }, { threshold: 0.5 });
    
    priceNumbers.forEach(price => observer.observe(price));
}

// Gestion des boutons modernes avec effets avancés
function enhanceModernButtons() {
    const modernBtns = document.querySelectorAll('.modern-btn');
    
    modernBtns.forEach(btn => {
        // Effet de ripple au clic
        btn.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                left: ${x}px;
                top: ${y}px;
                background: rgba(255, 255, 255, 0.6);
                border-radius: 50%;
                transform: scale(0);
                animation: ripple 0.6s linear;
                pointer-events: none;
                z-index: 1;
            `;
            
            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
        
        // Effet de hover avancé
        btn.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-3px) scale(1.02)';
            
            if (this.classList.contains('whatsapp-main')) {
                this.style.animation = 'none';
                this.style.transform = 'translateY(-5px) scale(1.05)';
            }
        });
        
        btn.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
            
            if (this.classList.contains('whatsapp-main')) {
                this.style.animation = 'float 3s ease-in-out infinite';
            }
            
            if (this.classList.contains('featured')) {
                this.style.transform = 'translateY(0) scale(1.05)';
            }
        });
    });
    
    // Ajouter l'animation CSS pour le ripple
    if (!document.querySelector('#ripple-style')) {
        const style = document.createElement('style');
        style.id = 'ripple-style';
        style.textContent = `
            @keyframes ripple {
                to {
                    transform: scale(4);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
}

// Effet de glitch subtil pour le logo
function subtleLogoEffect() {
    const logoImage = document.querySelector('.logo-image');
    if (!logoImage) return;
    
    setInterval(() => {
        logoImage.style.filter = 'hue-rotate(10deg) saturate(1.2)';
        setTimeout(() => {
            logoImage.style.filter = 'drop-shadow(0 5px 15px var(--shadow-medium))';
        }, 150);
    }, 12000);
}

// Smooth scroll pour les ancres
function smoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                
                // Fermer la sidebar si elle est ouverte
                if (sidebar.classList.contains('active')) {
                    closeSidebarFunction();
                }
            }
        });
    });
}

// Effet de révélation progressive
function revealOnScroll() {
    const reveals = document.querySelectorAll('.company-summary, .pricing-highlight, .social-section');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });
    
    reveals.forEach(reveal => {
        reveal.style.opacity = '0';
        reveal.style.transform = 'translateY(30px)';
        reveal.style.transition = 'all 0.8s ease';
        observer.observe(reveal);
    });
}

// Gestion des interactions tactiles sur mobile
function handleTouchInteractions() {
    if ('ontouchstart' in window) {
        // Améliorer les interactions tactiles
        const touchElements = document.querySelectorAll('.price-item, .social-icon, .whatsapp-btn');
        
        touchElements.forEach(element => {
            element.addEventListener('touchstart', function() {
                this.style.transform = this.style.transform.replace('scale(1)', 'scale(0.95)');
            });
            
            element.addEventListener('touchend', function() {
                setTimeout(() => {
                    this.style.transform = this.style.transform.replace('scale(0.95)', 'scale(1)');
                }, 100);
            });
        });
    }
}

// Optimisation des performances
function optimizePerformance() {
    // Lazy loading pour les animations coûteuses
    let ticking = false;
    
    function updateAnimations() {
        // Mettre à jour les animations ici si nécessaire
        ticking = false;
    }
    
    window.addEventListener('scroll', function() {
        if (!ticking) {
            requestAnimationFrame(updateAnimations);
            ticking = true;
        }
    });
    
    // Précharger les images importantes
    const imagesToPreload = ['boombooks_logo.jpg'];
    imagesToPreload.forEach(src => {
        const img = new Image();
        img.src = src;
    });
}

// Gestion du redimensionnement
function handleResize() {
    window.addEventListener('resize', function() {
        // Fermer la sidebar si elle est ouverte lors du redimensionnement
        if (sidebar.classList.contains('active')) {
            closeSidebarFunction();
        }
        
        // Réajuster les effets 3D
        const cards = document.querySelectorAll('.price-item');
        cards.forEach(card => {
            if (!card.classList.contains('featured')) {
                card.style.transform = 'rotateX(10deg) rotateY(5deg)';
            }
        });
    });
}

// Initialisation au chargement de la page
document.addEventListener('DOMContentLoaded', function() {
    // Initialiser toutes les fonctionnalités
    initSidebar();
    smoothScroll();
    handleTouchInteractions();
    optimizePerformance();
    handleResize();
    
    // Délai pour permettre le chargement complet
    setTimeout(() => {
        animateOnScroll();
        parallax3D();
        enhance3DCards();
        createFloatingParticles();
        typewriterEffect();
        revealOnScroll();
        enhanceModernButtons();
        subtleLogoEffect();
        
        // Animer les compteurs après un délai
        setTimeout(animateCounters, 1500);
    }, 300);
});

// Initialisation après chargement complet
window.addEventListener('load', function() {
    // Optimisations finales
    document.body.classList.add('loaded');
    
    // Ajouter une classe pour les animations post-chargement
    setTimeout(() => {
        document.body.classList.add('animations-ready');
    }, 500);
});

