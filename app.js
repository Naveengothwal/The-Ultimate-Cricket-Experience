// Modern JavaScript Cricket Website - Final Year Project
class CricketWebsite {
    constructor() {
        this.init();
    }

    init() {
        // Wait for DOM to be fully loaded
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this.setupEventListeners());
        } else {
            this.setupEventListeners();
        }
    }

    setupEventListeners() {
        // Navigation functionality
        this.setupNavigation();
        
        // Scroll effects
        this.setupScrollEffects();
        
        // Animated counters
        this.setupCounters();
        
        // Image loading effects
        this.setupImageLoading();
        
        // Intersection Observer for animations
        this.setupScrollAnimations();
        
        // Mobile menu functionality
        this.setupMobileMenu();
        
        // Button interactions
        this.setupButtonInteractions();
    }

    setupNavigation() {
        const navbar = document.getElementById('navbar');
        const navLinks = document.querySelectorAll('.nav-link');
        
        // Navbar scroll effect
        window.addEventListener('scroll', () => {
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
            
            // Add scrolled class for styling
            if (scrollTop > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
            
            // Update active navigation link
            this.updateActiveNavLink();
        }, { passive: true });

        // Handle navigation link clicks with proper event handling
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                
                const href = link.getAttribute('href');
                if (href && href.startsWith('#')) {
                    const targetId = href.substring(1);
                    console.log('Navigating to:', targetId); // Debug log
                    this.scrollToSection(targetId);
                    
                    // Update active state
                    navLinks.forEach(l => l.classList.remove('active'));
                    link.classList.add('active');
                    
                    // Close mobile menu if open
                    this.closeMobileMenu();
                }
            });
        });
    }

    updateActiveNavLink() {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.nav-link');
        
        let currentSection = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (window.scrollY >= (sectionTop - 200)) {
                currentSection = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSection}`) {
                link.classList.add('active');
            }
        });
    }

    scrollToSection(targetId) {
        const targetElement = document.getElementById(targetId);
        console.log('Target element:', targetElement); // Debug log
        
        if (targetElement) {
            const navbarHeight = 70;
            const offsetTop = targetElement.getBoundingClientRect().top + window.pageYOffset - navbarHeight;
            
            console.log('Scrolling to:', offsetTop); // Debug log
            
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        } else {
            console.warn('Target element not found:', targetId);
        }
    }

    setupMobileMenu() {
        const hamburger = document.getElementById('hamburger');
        const navMenu = document.getElementById('nav-menu');
        
        if (hamburger && navMenu) {
            hamburger.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                hamburger.classList.toggle('active');
                navMenu.classList.toggle('active');
            });
            
            // Close menu when clicking outside
            document.addEventListener('click', (e) => {
                if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
                    this.closeMobileMenu();
                }
            });
        }
    }

    closeMobileMenu() {
        const hamburger = document.getElementById('hamburger');
        const navMenu = document.getElementById('nav-menu');
        
        if (hamburger && navMenu) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }
    }

    setupCounters() {
        const counters = document.querySelectorAll('.stat-number');
        const animateCounter = (counter) => {
            const target = parseInt(counter.getAttribute('data-target'));
            const duration = 2000; // 2 seconds
            const increment = target / (duration / 16); // 60fps
            let current = 0;
            
            const updateCounter = () => {
                if (current < target) {
                    current += increment;
                    if (current > target) current = target;
                    
                    // Format number with + for display
                    const displayValue = Math.floor(current);
                    counter.textContent = displayValue + '+';
                    
                    requestAnimationFrame(updateCounter);
                } else {
                    counter.textContent = target + '+';
                }
            };
            
            updateCounter();
        };

        // Intersection Observer for counters
        const counterObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !entry.target.dataset.animated) {
                    entry.target.dataset.animated = 'true';
                    animateCounter(entry.target);
                }
            });
        }, { threshold: 0.7 });

        counters.forEach(counter => {
            counterObserver.observe(counter);
        });
    }

    setupScrollEffects() {
        // Parallax effect for hero background
        const heroBackground = document.querySelector('.hero-bg-image');
        
        if (heroBackground) {
            window.addEventListener('scroll', () => {
                const scrolled = window.pageYOffset;
                const rate = scrolled * -0.5;
                heroBackground.style.transform = `translateY(${rate}px) scale(1.1)`;
            }, { passive: true });
        }
    }

    setupImageLoading() {
        const images = document.querySelectorAll('.card-image img');
        
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    
                    // Add loading effect
                    img.addEventListener('load', () => {
                        img.classList.add('loaded');
                    });
                    
                    // If image is already loaded
                    if (img.complete) {
                        img.classList.add('loaded');
                    }
                    
                    imageObserver.unobserve(img);
                }
            });
        }, { threshold: 0.1 });
        
        images.forEach(img => {
            imageObserver.observe(img);
        });
    }

    setupScrollAnimations() {
        const animateElements = document.querySelectorAll('.content-card, .rule-card, .category-card');
        
        const scrollObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, { threshold: 0.1 });
        
        animateElements.forEach(el => {
            // Set initial state
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
            
            scrollObserver.observe(el);
        });
    }

    setupButtonInteractions() {
        // Hero buttons - more specific handling
        setTimeout(() => {
            const exploreBtn = document.querySelector('.hero-btn:first-child');
            const demoBtn = document.querySelector('.hero-btn:last-child');
            
            if (exploreBtn) {
                exploreBtn.addEventListener('click', (e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    console.log('Explore button clicked'); // Debug log
                    this.scrollToSection('batting');
                });
            }
            
            if (demoBtn) {
                demoBtn.addEventListener('click', (e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    console.log('Demo button clicked'); // Debug log
                    this.showDemoModal();
                });
            }
            
            // Add ripple effect to all buttons
            const allButtons = document.querySelectorAll('.btn');
            allButtons.forEach(button => {
                button.addEventListener('click', (e) => {
                    this.createRippleEffect(e, button);
                });
                
                // Add hover effects
                button.addEventListener('mouseenter', () => {
                    button.style.transform = 'translateY(-2px)';
                    button.style.transition = 'transform 0.2s ease';
                });
                
                button.addEventListener('mouseleave', () => {
                    button.style.transform = 'translateY(0)';
                });
            });
        }, 100);
    }

    createRippleEffect(event, element) {
        const ripple = document.createElement('span');
        const rect = element.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = event.clientX - rect.left - size / 2;
        const y = event.clientY - rect.top - size / 2;
        
        ripple.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            left: ${x}px;
            top: ${y}px;
            background: rgba(255, 255, 255, 0.3);
            border-radius: 50%;
            transform: scale(0);
            animation: ripple 0.6s linear;
            pointer-events: none;
        `;
        
        element.style.position = 'relative';
        element.style.overflow = 'hidden';
        element.appendChild(ripple);
        
        // Add ripple animation if not already added
        if (!document.querySelector('#ripple-styles')) {
            const style = document.createElement('style');
            style.id = 'ripple-styles';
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
        
        // Remove ripple after animation
        setTimeout(() => {
            if (ripple.parentNode) {
                ripple.remove();
            }
        }, 600);
    }

    showDemoModal() {
        // Create and show a simple demo modal
        const modal = this.createModal();
        document.body.appendChild(modal);
        
        // Animate in
        setTimeout(() => {
            modal.style.opacity = '1';
            modal.querySelector('.modal-content').style.transform = 'translateY(0) scale(1)';
        }, 10);
    }

    createModal() {
        const modal = document.createElement('div');
        modal.className = 'demo-modal';
        modal.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.8);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 10000;
            opacity: 0;
            transition: opacity 0.3s ease;
        `;
        
        const modalContent = document.createElement('div');
        modalContent.className = 'modal-content';
        modalContent.style.cssText = `
            background: white;
            padding: 2rem;
            border-radius: 12px;
            max-width: 500px;
            width: 90%;
            text-align: center;
            transform: translateY(50px) scale(0.9);
            transition: transform 0.3s ease;
        `;
        
        modalContent.innerHTML = `
            <h2 style="color: #2E8B57; margin-bottom: 1rem;">🏏 Cricket Demo</h2>
            <p style="margin-bottom: 2rem; color: #666;">This is a demonstration of our cricket analytics platform. In a full implementation, this would show interactive cricket simulations, AI analysis tools, and real-time player statistics.</p>
            <div style="display: flex; gap: 1rem; justify-content: center;">
                <button class="btn btn--primary demo-close">Got it!</button>
                <button class="btn btn--outline demo-close">Close</button>
            </div>
        `;
        
        modal.appendChild(modalContent);
        
        // Add close functionality
        const closeButtons = modalContent.querySelectorAll('.demo-close');
        closeButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                modal.style.opacity = '0';
                modalContent.style.transform = 'translateY(50px) scale(0.9)';
                setTimeout(() => modal.remove(), 300);
            });
        });
        
        // Close on backdrop click
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.style.opacity = '0';
                modalContent.style.transform = 'translateY(50px) scale(0.9)';
                setTimeout(() => modal.remove(), 300);
            }
        });
        
        return modal;
    }
}

// Advanced Cricket Statistics Component
class CricketStats {
    constructor() {
        this.playerData = {
            batting: {
                average: 45.2,
                strikeRate: 128.5,
                centuries: 12,
                fifties: 28
            },
            bowling: {
                average: 28.4,
                economy: 5.2,
                wickets: 156,
                bestFigures: '6/45'
            },
            fielding: {
                catches: 89,
                runOuts: 23,
                stumpings: 12,
                catchRate: 92.5
            }
        };
        
        this.initializeStats();
    }
    
    initializeStats() {
        // This would typically connect to a real API
        console.log('Cricket Stats initialized with player data');
    }
    
    calculatePerformanceIndex(stats) {
        // Advanced cricket performance calculation
        const battingScore = (stats.batting.average * 0.4) + (stats.batting.strikeRate * 0.3);
        const bowlingScore = (100 - stats.bowling.average) + (10 - stats.bowling.economy) * 10;
        const fieldingScore = stats.fielding.catchRate * 0.5;
        
        return Math.round((battingScore + bowlingScore + fieldingScore) / 3);
    }
}

// Modern Event Delegation System
class EventManager {
    constructor() {
        this.events = new Map();
        this.setupGlobalListeners();
    }
    
    setupGlobalListeners() {
        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.closeAllModals();
            }
            
            // Arrow key navigation for sections
            if (e.altKey) {
                switch(e.key) {
                    case 'ArrowDown':
                        e.preventDefault();
                        this.navigateToNextSection();
                        break;
                    case 'ArrowUp':
                        e.preventDefault();
                        this.navigateToPrevSection();
                        break;
                }
            }
        });
        
        // Performance monitoring
        this.setupPerformanceMonitoring();
    }
    
    closeAllModals() {
        const modals = document.querySelectorAll('.demo-modal');
        modals.forEach(modal => modal.remove());
    }
    
    navigateToNextSection() {
        const sections = ['hero', 'batting', 'bowling', 'fielding', 'rules', 'ai-analytics', 'player-stats'];
        const currentSection = this.getCurrentSection();
        const currentIndex = sections.indexOf(currentSection);
        
        if (currentIndex < sections.length - 1) {
            const nextSection = sections[currentIndex + 1];
            window.cricketWebsite.scrollToSection(nextSection);
        }
    }
    
    navigateToPrevSection() {
        const sections = ['hero', 'batting', 'bowling', 'fielding', 'rules', 'ai-analytics', 'player-stats'];
        const currentSection = this.getCurrentSection();
        const currentIndex = sections.indexOf(currentSection);
        
        if (currentIndex > 0) {
            const prevSection = sections[currentIndex - 1];
            window.cricketWebsite.scrollToSection(prevSection);
        }
    }
    
    getCurrentSection() {
        const sections = document.querySelectorAll('section[id]');
        let currentSection = 'hero';
        
        sections.forEach(section => {
            const rect = section.getBoundingClientRect();
            if (rect.top <= 100 && rect.bottom >= 100) {
                currentSection = section.id;
            }
        });
        
        return currentSection;
    }
    
    setupPerformanceMonitoring() {
        // Monitor page performance
        if ('PerformanceObserver' in window) {
            const observer = new PerformanceObserver((list) => {
                list.getEntries().forEach((entry) => {
                    if (entry.entryType === 'largest-contentful-paint') {
                        console.log('LCP:', entry.startTime);
                    }
                });
            });
            
            observer.observe({entryTypes: ['largest-contentful-paint']});
        }
    }
}

// Cricket Animation Effects
class AnimationController {
    constructor() {
        this.animations = new Map();
        this.setupCustomAnimations();
    }
    
    setupCustomAnimations() {
        // Cricket ball bouncing animation for loading states
        this.createCricketBallAnimation();
        
        // Wicket falling animation
        this.createWicketAnimation();
    }
    
    createCricketBallAnimation() {
        const style = document.createElement('style');
        style.textContent = `
            @keyframes cricketBallBounce {
                0%, 20%, 50%, 80%, 100% {
                    transform: translateY(0) rotate(0deg);
                }
                40% {
                    transform: translateY(-30px) rotate(180deg);
                }
                60% {
                    transform: translateY(-15px) rotate(270deg);
                }
            }
            
            @keyframes wicketFall {
                0% {
                    transform: rotate(0deg);
                }
                50% {
                    transform: rotate(15deg);
                }
                100% {
                    transform: rotate(90deg);
                }
            }
            
            @keyframes textGlow {
                0%, 100% {
                    text-shadow: 0 0 5px rgba(46, 139, 87, 0.5);
                }
                50% {
                    text-shadow: 0 0 20px rgba(46, 139, 87, 0.8);
                }
            }
        `;
        document.head.appendChild(style);
    }
    
    createWicketAnimation() {
        // Add subtle animations to section titles
        const sectionTitles = document.querySelectorAll('.section-title');
        sectionTitles.forEach(title => {
            title.addEventListener('mouseenter', () => {
                title.style.animation = 'textGlow 1s ease-in-out';
            });
            
            title.addEventListener('animationend', () => {
                title.style.animation = '';
            });
        });
    }
}

// Initialize the website when DOM is ready
(() => {
    // Create global instance
    window.cricketWebsite = new CricketWebsite();
    window.cricketStats = new CricketStats();
    window.eventManager = new EventManager();
    window.animationController = new AnimationController();
    
    // Add some cricket-themed console messages for developers
    console.log(`
    🏏 CricketMaster Website Loaded!
    
    Features:
    ✅ Modern ES6+ JavaScript
    ✅ Smooth scroll animations
    ✅ Responsive design
    ✅ Interactive elements
    ✅ Cricket-themed animations
    ✅ AI analytics simulation
    ✅ Performance monitoring
    
    Navigation shortcuts:
    - Alt + ↓ : Next section
    - Alt + ↑ : Previous section
    - ESC : Close modals
    `);
    
    // Development helpers
    if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
        console.log('Development mode active - Additional debugging available');
        window.debugMode = true;
        
        // Add development shortcuts
        window.addEventListener('keydown', (e) => {
            if (e.ctrlKey && e.shiftKey && e.key === 'D') {
                console.log('Current section:', window.eventManager.getCurrentSection());
                console.log('Active animations:', window.animationController.animations);
            }
        });
    }
})();