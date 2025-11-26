// ========================================
// Mobile Menu Toggle
// ========================================
const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
const navLinks = document.querySelector('.nav-links');

if (mobileMenuToggle) {
    mobileMenuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        mobileMenuToggle.classList.toggle('active');
    });
}

// ========================================
// Smooth Scroll for Navigation Links
// ========================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();

        const targetId = this.getAttribute('href');
        if (targetId === '#') return;

        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            const navbarHeight = document.querySelector('.navbar').offsetHeight;
            const targetPosition = targetElement.offsetTop - navbarHeight;

            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });

            // Close mobile menu if open
            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
                mobileMenuToggle.classList.remove('active');
            }
        }
    });
});

// ========================================
// Navbar Background on Scroll
// ========================================
const navbar = document.querySelector('.navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    // Add shadow when scrolled
    if (currentScroll > 100) {
        navbar.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.boxShadow = '0 1px 2px 0 rgba(0, 0, 0, 0.05)';
    }

    lastScroll = currentScroll;
});

// ========================================
// Intersection Observer for Fade-in Animations
// ========================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observe all cards and sections
const observeElements = document.querySelectorAll(`
    .feature-card,
    .use-case-card,
    .testimonial-card,
    .pricing-card,
    .section-header
`);

observeElements.forEach(el => {
    el.classList.add('fade-in');
    observer.observe(el);
});

// ========================================
// Counter Animation for Hero Stats
// ========================================
const animateCounter = (element, target, suffix = '') => {
    const duration = 2000; // 2 seconds
    const steps = 60;
    const increment = target / steps;
    const stepDuration = duration / steps;
    let current = 0;

    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }

        // Format number
        let displayValue = Math.floor(current);
        if (target >= 1000) {
            displayValue = displayValue.toLocaleString();
        }

        element.textContent = displayValue + suffix;
    }, stepDuration);
};

// Animate stats when they come into view
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statNumber = entry.target.querySelector('.stat-number');
            const text = statNumber.textContent;

            // Extract number and suffix
            let number = 0;
            let suffix = '';

            if (text.includes('+')) {
                number = parseInt(text.replace(/[^0-9]/g, ''));
                suffix = '+';
            } else if (text.includes('%')) {
                number = parseInt(text);
                suffix = '%';
            } else if (text.includes('/')) {
                // For ratings like 4.8/5
                const parts = text.split('/');
                statNumber.textContent = text; // Keep as is
                return;
            }

            animateCounter(statNumber, number, suffix);
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.stat-item').forEach(stat => {
    statsObserver.observe(stat);
});

// ========================================
// Pricing Toggle (Optional)
// ========================================
// This can be extended to toggle between monthly/yearly pricing
const createPricingToggle = () => {
    // Implementation for pricing toggle if needed
    // Left for future enhancement
};

// ========================================
// Form Validation (if forms are added)
// ========================================
const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
};

// ========================================
// Lazy Loading Images
// ========================================
const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            img.src = img.dataset.src || img.src;
            img.classList.add('loaded');
            imageObserver.unobserve(img);
        }
    });
});

document.querySelectorAll('img[loading="lazy"]').forEach(img => {
    imageObserver.observe(img);
});

// ========================================
// Button Click Analytics (Optional)
// ========================================
const trackButtonClick = (buttonText, destination) => {
    // This can be integrated with analytics services like Google Analytics
    console.log(`Button clicked: ${buttonText}, Destination: ${destination}`);

    // Example GA4 tracking:
    // gtag('event', 'button_click', {
    //     button_text: buttonText,
    //     destination: destination
    // });
};

// Add click tracking to all CTA buttons
document.querySelectorAll('.btn-primary, .btn-cta, .btn-cta-large').forEach(button => {
    button.addEventListener('click', (e) => {
        trackButtonClick(e.target.textContent, e.target.href);
    });
});

// ========================================
// Parallax Effect for Hero Section
// ========================================
const heroSection = document.querySelector('.hero');
const heroImage = document.querySelector('.hero-image-wrapper');

if (heroSection && heroImage) {
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const parallaxSpeed = 0.5;

        if (scrolled < heroSection.offsetHeight) {
            heroImage.style.transform = `translateY(${scrolled * parallaxSpeed}px)`;
        }
    });
}

// ========================================
// Testimonials Carousel (Optional Enhancement)
// ========================================
class TestimonialsCarousel {
    constructor(container) {
        this.container = container;
        this.currentIndex = 0;
        this.autoPlayInterval = null;
    }

    init() {
        // Implementation for carousel functionality
        // Can be added if testimonials need to be in a carousel format
    }

    next() {
        // Move to next testimonial
    }

    prev() {
        // Move to previous testimonial
    }

    autoPlay() {
        // Auto-play testimonials
    }
}

// ========================================
// FAQ Accordion (if FAQ section is added)
// ========================================
const initAccordion = () => {
    const accordionButtons = document.querySelectorAll('.accordion-button');

    accordionButtons.forEach(button => {
        button.addEventListener('click', () => {
            const content = button.nextElementSibling;
            const isOpen = button.classList.contains('active');

            // Close all accordions
            accordionButtons.forEach(btn => {
                btn.classList.remove('active');
                btn.nextElementSibling.style.maxHeight = null;
            });

            // Open clicked accordion if it wasn't open
            if (!isOpen) {
                button.classList.add('active');
                content.style.maxHeight = content.scrollHeight + 'px';
            }
        });
    });
};

// ========================================
// Dark Mode Toggle (Optional)
// ========================================
const initDarkMode = () => {
    const darkModeToggle = document.querySelector('.dark-mode-toggle');

    if (darkModeToggle) {
        const currentTheme = localStorage.getItem('theme') || 'light';
        document.documentElement.setAttribute('data-theme', currentTheme);

        darkModeToggle.addEventListener('click', () => {
            const theme = document.documentElement.getAttribute('data-theme');
            const newTheme = theme === 'light' ? 'dark' : 'light';

            document.documentElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
        });
    }
};

// ========================================
// Scroll to Top Button
// ========================================
const createScrollToTop = () => {
    const scrollButton = document.createElement('button');
    scrollButton.className = 'scroll-to-top';
    scrollButton.innerHTML = '↑';
    scrollButton.setAttribute('aria-label', 'Scroll to top');
    document.body.appendChild(scrollButton);

    // Show/hide button based on scroll position
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            scrollButton.classList.add('visible');
        } else {
            scrollButton.classList.remove('visible');
        }
    });

    // Scroll to top on click
    scrollButton.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // Add CSS for scroll-to-top button
    const style = document.createElement('style');
    style.textContent = `
        .scroll-to-top {
            position: fixed;
            bottom: 32px;
            right: 32px;
            width: 48px;
            height: 48px;
            background: var(--primary-color);
            color: white;
            border: none;
            border-radius: 50%;
            font-size: 24px;
            cursor: pointer;
            opacity: 0;
            visibility: hidden;
            transition: all 0.3s ease;
            box-shadow: var(--shadow-lg);
            z-index: 999;
        }

        .scroll-to-top.visible {
            opacity: 1;
            visibility: visible;
        }

        .scroll-to-top:hover {
            transform: translateY(-4px);
            box-shadow: var(--shadow-xl);
        }

        @media (max-width: 768px) {
            .scroll-to-top {
                width: 40px;
                height: 40px;
                bottom: 24px;
                right: 24px;
                font-size: 20px;
            }
        }
    `;
    document.head.appendChild(style);
};

// ========================================
// Initialize Everything
// ========================================
document.addEventListener('DOMContentLoaded', () => {
    // Initialize scroll to top button
    createScrollToTop();

    // Initialize dark mode if implemented
    // initDarkMode();

    // Add mobile menu styles
    const mobileMenuStyle = document.createElement('style');
    mobileMenuStyle.textContent = `
        @media (max-width: 768px) {
            .nav-links {
                position: fixed;
                top: 64px;
                left: 0;
                right: 0;
                background: white;
                flex-direction: column;
                align-items: flex-start;
                padding: 24px;
                gap: 16px;
                box-shadow: var(--shadow-lg);
                transform: translateY(-100%);
                opacity: 0;
                visibility: hidden;
                transition: all 0.3s ease;
            }

            .nav-links.active {
                transform: translateY(0);
                opacity: 1;
                visibility: visible;
            }

            .mobile-menu-toggle.active span:nth-child(1) {
                transform: rotate(45deg) translate(6px, 6px);
            }

            .mobile-menu-toggle.active span:nth-child(2) {
                opacity: 0;
            }

            .mobile-menu-toggle.active span:nth-child(3) {
                transform: rotate(-45deg) translate(6px, -6px);
            }
        }
    `;
    document.head.appendChild(mobileMenuStyle);

    console.log('🎉 LBRN :엘브레인 Landing Page Initialized!');
});

// ========================================
// Performance Monitoring
// ========================================
if ('PerformanceObserver' in window) {
    // Monitor Largest Contentful Paint (LCP)
    const lcpObserver = new PerformanceObserver((list) => {
        const entries = list.getEntries();
        const lastEntry = entries[entries.length - 1];
        console.log('LCP:', lastEntry.renderTime || lastEntry.loadTime);
    });

    lcpObserver.observe({ entryTypes: ['largest-contentful-paint'] });

    // Monitor First Input Delay (FID)
    const fidObserver = new PerformanceObserver((list) => {
        const entries = list.getEntries();
        entries.forEach(entry => {
            console.log('FID:', entry.processingStart - entry.startTime);
        });
    });

    fidObserver.observe({ entryTypes: ['first-input'] });
}

// ========================================
// Hero Carousel Auto-Slide
// ========================================
const carousel = {
    currentSlide: 0,
    slides: document.querySelectorAll('.carousel-slide'),
    dots: document.querySelectorAll('.carousel-dots .dot'),
    interval: null,

    init() {
        if (this.slides.length === 0) return;

        // Dot click handlers
        this.dots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                this.goToSlide(index);
                this.resetInterval();
            });
        });

        // Start auto-slide
        this.startAutoSlide();
    },

    goToSlide(index) {
        // Remove active class from current slide
        this.slides[this.currentSlide].classList.remove('active');
        this.dots[this.currentSlide].classList.remove('active');

        // Set new slide as active
        this.currentSlide = index;
        this.slides[this.currentSlide].classList.add('active');
        this.dots[this.currentSlide].classList.add('active');
    },

    nextSlide() {
        const next = (this.currentSlide + 1) % this.slides.length;
        this.goToSlide(next);
    },

    startAutoSlide() {
        this.interval = setInterval(() => {
            this.nextSlide();
        }, 3000); // Change slide every 3 seconds
    },

    resetInterval() {
        clearInterval(this.interval);
        this.startAutoSlide();
    }
};

// Initialize carousel when DOM is loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => carousel.init());
} else {
    carousel.init();
}

// ========================================
// Service Worker Registration (Optional)
// ========================================
if ('serviceWorker' in navigator) {
    // Uncomment to enable service worker for offline support
    // window.addEventListener('load', () => {
    //     navigator.serviceWorker.register('/sw.js')
    //         .then(registration => console.log('SW registered:', registration))
    //         .catch(error => console.log('SW registration failed:', error));
    // });
}
