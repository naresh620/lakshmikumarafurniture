// Mobile Browser Compatibility Check and Fixes
(function() {
    'use strict';
    
    // Force mobile browser compatibility
    if (typeof window !== 'undefined') {
        // Fix for iOS Safari viewport issues
        function fixIOSViewport() {
            const viewport = document.querySelector('meta[name=viewport]');
            if (viewport) {
                viewport.setAttribute('content', 'width=device-width, initial-scale=1.0, minimum-scale=1.0, maximum-scale=5.0, user-scalable=yes');
            }
        }
        
        // Check if mobile device
        const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
        
        // Add mobile-specific fixes
        if (isMobile) {
            document.documentElement.classList.add('mobile-device');
            fixIOSViewport();
            
            // Prevent zoom on form focus for iOS
            const addZoomDisable = () => {
                const inputs = document.querySelectorAll('input, select, textarea');
                inputs.forEach(input => {
                    input.style.fontSize = '16px';
                });
            };
            
            if (document.readyState === 'loading') {
                document.addEventListener('DOMContentLoaded', addZoomDisable);
            } else {
                addZoomDisable();
            }
        }
        
        // Force text size adjustment
        document.documentElement.style.webkitTextSizeAdjust = '100%';
        document.documentElement.style.textSizeAdjust = '100%';
    }
})();

// Mobile Navigation Toggle - Enhanced for mobile
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function(e) {
            e.preventDefault();
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
            
            // Prevent body scroll when menu is open
            document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
        });
        
        // Close menu when clicking on a link
        document.querySelectorAll('.nav-menu a').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
        
        // Handle window resize
        window.addEventListener('resize', function() {
            if (window.innerWidth > 768) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    }
});

// Smooth Scrolling for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const headerOffset = 80;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Header Background Change on Scroll
window.addEventListener('scroll', function() {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.style.background = 'rgba(255, 255, 255, 0.95)';
        header.style.backdropFilter = 'blur(10px)';
    } else {
        header.style.background = '#FFFFFF';
        header.style.backdropFilter = 'none';
    }
});

// Intersection Observer for Animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', function() {
    const animatedElements = document.querySelectorAll('.wood-card, .category-card, .contact-item, .highlight, .stat');
    
    animatedElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(element);
    });
});

// Contact Form Handling
document.getElementById('contactForm')?.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form data
    const formData = new FormData(this);
    const formObject = {};
    formData.forEach((value, key) => {
        formObject[key] = value;
    });
    
    // Simple form validation
    const requiredFields = this.querySelectorAll('[required]');
    let isValid = true;
    
    requiredFields.forEach(field => {
        if (!field.value.trim()) {
            isValid = false;
            field.style.borderColor = '#e74c3c';
            setTimeout(() => {
                field.style.borderColor = 'rgba(139, 69, 19, 0.1)';
            }, 3000);
        }
    });
    
    if (isValid) {
        // Show success message
        showNotification('Thank you for your inquiry! We will contact you within 24 hours.', 'success');
        this.reset();
    } else {
        showNotification('Please fill in all required fields.', 'error');
    }
});

// Notification System
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => notification.remove());
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#27ae60' : type === 'error' ? '#e74c3c' : '#3498db'};
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        z-index: 10000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        max-width: 300px;
        font-weight: 500;
    `;
    
    notification.textContent = message;
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after 5 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 5000);
}

// Loading Animation for Images
document.addEventListener('DOMContentLoaded', function() {
    const images = document.querySelectorAll('img');
    
    images.forEach(img => {
        img.addEventListener('load', function() {
            this.style.opacity = '1';
        });
        
        if (img.complete) {
            img.style.opacity = '1';
        }
    });
});

// Parallax Effect for Hero Section
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const heroContent = document.querySelector('.hero-content');
    const woodShowcase = document.querySelector('.wood-showcase');
    
    if (heroContent && scrolled < window.innerHeight) {
        const rate = scrolled * -0.5;
        heroContent.style.transform = `translateY(${rate}px)`;
    }
    
    if (woodShowcase && scrolled < window.innerHeight) {
        const rate = scrolled * 0.3;
        woodShowcase.style.transform = `translateY(${rate}px) rotate(${scrolled * 0.05}deg)`;
    }
});

// Dynamic Counter Animation for Stats
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    
    function updateCounter() {
        start += increment;
        if (start < target) {
            element.textContent = Math.floor(start);
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target;
        }
    }
    
    updateCounter();
}

// Trigger counter animation when stats section is visible
const statsObserver = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statNumbers = entry.target.querySelectorAll('.stat h3');
            statNumbers.forEach(stat => {
                const text = stat.textContent;
                const number = parseInt(text.replace(/\D/g, ''));
                const suffix = text.replace(/\d/g, '');
                
                if (number) {
                    stat.textContent = '0' + suffix;
                    animateCounter(stat, number);
                    setTimeout(() => {
                        stat.textContent = text; // Restore original text with suffix
                    }, 2000);
                }
            });
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

document.addEventListener('DOMContentLoaded', function() {
    const aboutStats = document.querySelector('.about-stats');
    if (aboutStats) {
        statsObserver.observe(aboutStats);
    }
});

// Enhanced Wood Showcase Animation
document.addEventListener('DOMContentLoaded', function() {
    const woodShowcase = document.querySelector('.wood-showcase');
    
    if (woodShowcase) {
        // Add wood grain pattern overlay
        const grainOverlay = document.createElement('div');
        grainOverlay.style.cssText = `
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: repeating-linear-gradient(
                90deg,
                transparent,
                transparent 2px,
                rgba(0,0,0,0.1) 2px,
                rgba(0,0,0,0.1) 4px
            );
            opacity: 0.3;
            pointer-events: none;
        `;
        woodShowcase.appendChild(grainOverlay);
        
        // Add interactive hover effect
        woodShowcase.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05) rotate(5deg)';
            this.style.transition = 'transform 0.5s ease';
        });
        
        woodShowcase.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1) rotate(0deg)';
        });
    }
});

// Price Calculation Helper (for future integration)
const priceCalculator = {
    teakWood: {
        pricePerCubicFoot: 8000,
        minimumOrder: 10
    },
    furniture: {
        diningSet4: 45000,
        diningSet6: 65000,
        diningSet8: 85000,
        bedroomSet: 65000,
        wardrobe: 35000,
        door: 25000
    },
    
    calculateTeakPrice: function(cubicFeet) {
        if (cubicFeet < this.teakWood.minimumOrder) {
            return `Minimum order: ${this.teakWood.minimumOrder} cubic feet`;
        }
        const total = cubicFeet * this.teakWood.pricePerCubicFoot;
        return `₹${total.toLocaleString('en-IN')}`;
    },
    
    getDiscountedPrice: function(originalPrice, discountPercent = 0) {
        const discount = originalPrice * (discountPercent / 100);
        return originalPrice - discount;
    }
};

// Search functionality for future enhancement
function initializeSearch() {
    const searchInput = document.createElement('input');
    searchInput.type = 'text';
    searchInput.placeholder = 'Search products...';
    searchInput.style.cssText = `
        padding: 10px 15px;
        border: 2px solid rgba(139, 69, 19, 0.2);
        border-radius: 25px;
        font-size: 14px;
        width: 200px;
        margin-left: 20px;
        transition: all 0.3s ease;
    `;
    
    searchInput.addEventListener('focus', function() {
        this.style.borderColor = 'var(--primary-color)';
        this.style.width = '250px';
    });
    
    searchInput.addEventListener('blur', function() {
        this.style.borderColor = 'rgba(139, 69, 19, 0.2)';
        this.style.width = '200px';
    });
    
    // Add to navigation (commented out for now)
    // const navContainer = document.querySelector('.nav-container');
    // if (navContainer && window.innerWidth > 768) {
    //     navContainer.appendChild(searchInput);
    // }
}

// Back to Top Button
document.addEventListener('DOMContentLoaded', function() {
    const backToTopButton = document.createElement('button');
    backToTopButton.innerHTML = '<i class="fas fa-arrow-up"></i>';
    backToTopButton.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        background: var(--gradient);
        color: white;
        border: none;
        cursor: pointer;
        display: none;
        align-items: center;
        justify-content: center;
        font-size: 18px;
        box-shadow: 0 5px 15px rgba(139, 69, 19, 0.3);
        transition: all 0.3s ease;
        z-index: 1000;
    `;
    
    backToTopButton.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    backToTopButton.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-3px)';
        this.style.boxShadow = '0 8px 25px rgba(139, 69, 19, 0.4)';
    });
    
    backToTopButton.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
        this.style.boxShadow = '0 5px 15px rgba(139, 69, 19, 0.3)';
    });
    
    document.body.appendChild(backToTopButton);
    
    // Show/hide button based on scroll position
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            backToTopButton.style.display = 'flex';
        } else {
            backToTopButton.style.display = 'none';
        }
    });
});

// Performance optimization: Lazy loading for heavy elements
document.addEventListener('DOMContentLoaded', function() {
    if ('IntersectionObserver' in window) {
        const lazyElements = document.querySelectorAll('.lazy-load');
        
        const lazyObserver = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const element = entry.target;
                    element.classList.remove('lazy-load');
                    lazyObserver.unobserve(element);
                }
            });
        });
        
        lazyElements.forEach(element => {
            lazyObserver.observe(element);
        });
    }
});

console.log('Lakshmi Kumara Furniture website loaded successfully!');
console.log('For business inquiries, contact: +91 8686304668');

// Enhanced Gallery Filter Functionality for Mobile
document.addEventListener('DOMContentLoaded', function() {
    const galleryBtns = document.querySelectorAll('.gallery-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    // Mobile-optimized gallery filtering
    galleryBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remove active class from all buttons
            galleryBtns.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');
            
            const category = this.getAttribute('data-category');
            
            // Filter gallery items with mobile-friendly animation
            galleryItems.forEach(item => {
                if (category === 'all') {
                    item.classList.remove('hide');
                    item.classList.add('show');
                } else {
                    if (item.classList.contains(category)) {
                        item.classList.remove('hide');
                        item.classList.add('show');
                    } else {
                        item.classList.add('hide');
                        item.classList.remove('show');
                    }
                }
            });
        });
        
        // Add touch feedback for mobile
        btn.addEventListener('touchstart', function() {
            this.style.transform = 'scale(0.95)';
        });
        
        btn.addEventListener('touchend', function() {
            this.style.transform = 'scale(1)';
        });
    });
    
    // Enhanced image loading for mobile
    const galleryImages = document.querySelectorAll('.gallery-image img');
    
    galleryImages.forEach(img => {
        // Add loading placeholder
        img.style.background = '#f0f0f0';
        
        img.addEventListener('load', function() {
            this.style.opacity = '1';
            this.parentElement.style.background = 'transparent';
        });
        
        img.addEventListener('error', function() {
            console.log('Image failed to load:', this.src);
            this.style.display = 'none';
            // Add fallback placeholder
            this.parentElement.innerHTML = `
                <div style="height: 250px; background: #f0f0f0; display: flex; align-items: center; justify-content: center; color: #666;">
                    <div style="text-align: center;">
                        <i class="fas fa-image" style="font-size: 2rem; margin-bottom: 10px;"></i>
                        <p>Image Loading...</p>
                    </div>
                </div>
            `;
        });
        
        if (img.complete) {
            img.style.opacity = '1';
        }
    });
    
    // Mobile performance optimization
    if (window.innerWidth <= 768) {
        // Disable hover effects on mobile for better performance
        const galleryItemsOptimized = document.querySelectorAll('.gallery-item');
        galleryItemsOptimized.forEach(item => {
            item.addEventListener('touchstart', function() {
                this.classList.add('mobile-active');
            });
            
            item.addEventListener('touchend', function() {
                setTimeout(() => {
                    this.classList.remove('mobile-active');
                }, 200);
            });
        });
    }
});

// Update contact information in console
document.addEventListener('DOMContentLoaded', function() {
    // Update any hardcoded phone numbers in the system
    const phoneElements = document.querySelectorAll('[data-phone]');
    phoneElements.forEach(element => {
        element.textContent = '+91 8686304668';
    });
    
    // Update email elements
    const emailElements = document.querySelectorAll('[data-email]');
    emailElements.forEach(element => {
        element.textContent = 'lakshmikumarafurniture@gmail.com';
    });
});

// Mobile Performance Optimizations
document.addEventListener('DOMContentLoaded', function() {
    // Prevent 300ms click delay on mobile
    if ('ontouchstart' in window) {
        document.body.style.touchAction = 'manipulation';
    }
    
    // Optimize scroll performance on mobile
    let ticking = false;
    function updateScrollEffects() {
        const scrolled = window.pageYOffset;
        const heroContent = document.querySelector('.hero-content');
        const woodShowcase = document.querySelector('.wood-showcase');
        const header = document.querySelector('.header');
        
        // Header background change
        if (scrolled > 100) {
            header?.classList.add('scrolled');
        } else {
            header?.classList.remove('scrolled');
        }
        
        // Parallax effect (disabled on mobile for performance)
        if (window.innerWidth > 768) {
            if (heroContent && scrolled < window.innerHeight) {
                heroContent.style.transform = `translateY(${scrolled * 0.3}px)`;
            }
            
            if (woodShowcase && scrolled < window.innerHeight) {
                woodShowcase.style.transform = `translateY(${scrolled * 0.2}px)`;
            }
        }
        
        ticking = false;
    }
    
    window.addEventListener('scroll', function() {
        if (!ticking) {
            requestAnimationFrame(updateScrollEffects);
            ticking = true;
        }
    }, { passive: true });
    
    // Touch feedback for all interactive elements
    const interactiveElements = document.querySelectorAll('button, .btn-primary, .btn-secondary, .category-card, .contact-item');
    
    interactiveElements.forEach(element => {
        element.addEventListener('touchstart', function() {
            this.style.transform = 'scale(0.98)';
        }, { passive: true });
        
        element.addEventListener('touchend', function() {
            this.style.transform = 'scale(1)';
        }, { passive: true });
    });
    
    // Optimize images for mobile
    if (window.innerWidth <= 768) {
        const images = document.querySelectorAll('img');
        images.forEach(img => {
            img.loading = 'lazy';
            
            // Add placeholder while loading
            img.addEventListener('load', function() {
                this.style.opacity = '1';
            });
            
            img.addEventListener('error', function() {
                this.style.display = 'none';
            });
        });
    }
});