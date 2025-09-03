// Main JavaScript File for Portfolio Website

// DOM Elements
const loadingScreen = document.getElementById('loading-screen');
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const backToTopBtn = document.getElementById('back-to-top');
const contactForm = document.getElementById('contact-form');
const sections = document.querySelectorAll('section');


// --Emailjs
const PUBLIC_KEY = 'PTypEgAb1bUEBXqFp'; // Replace with your EmailJS public key
    const SERVICE_ID = 'service_k7vk0fm'; // Replace with your EmailJS service ID
    const TEMPLATE_ID = 'template_28r3fzi'; // Replace with your EmailJS template ID


// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    initEmailJS();
});

// Initialize application
function initializeApp() {
    hideLoadingScreen();
    initNavigation();
    initScrollAnimations();
    initContactForm();
    initBackToTop();
    initTypingEffect();
    initStatCounters();
    initSkillBars();
    initSmoothScroll();
    initParallaxEffect();
}

// Initialize EmailJS
function initEmailJS() {
    // You'll need to replace these with your actual EmailJS credentials

    
    // Initialize EmailJS with your public key
    if (typeof emailjs !== 'undefined') {
        emailjs.init(PUBLIC_KEY);
        console.log('EmailJS initialized successfully');
    } else {
        console.error('EmailJS library not loaded');
    }
}

// Hide loading screen
function hideLoadingScreen() {
    setTimeout(() => {
        loadingScreen.classList.add('hidden');
        document.body.style.overflow = 'visible';
    }, 2000);
}

// Navigation functionality
function initNavigation() {
    // Mobile menu toggle
    hamburger.addEventListener('click', toggleMobileMenu);
    
    // Close mobile menu when clicking on links
    navLinks.forEach(link => {
        link.addEventListener('click', closeMobileMenu);
    });
    
    // Active navigation link highlighting
    window.addEventListener('scroll', updateActiveNavLink);
    
    // Navbar background on scroll
    window.addEventListener('scroll', updateNavbarBackground);
}

function toggleMobileMenu() {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
    document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : 'visible';
}

function closeMobileMenu() {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
    document.body.style.overflow = 'visible';
}

function updateActiveNavLink() {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('data-target') === current) {
            link.classList.add('active');
        }
    });
}

function updateNavbarBackground() {
    if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
}

// Smooth scrolling for navigation links
function initSmoothScroll() {
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('data-target');
            const targetSection = document.getElementById(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Scroll animations using Intersection Observer
function initScrollAnimations() {
    const animateElements = document.querySelectorAll('.animate-on-scroll, .section-header, .about-card, .stat-item, .skill-category, .project-card, .contact-card');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
                
                // Trigger specific animations
                if (entry.target.classList.contains('stat-item')) {
                    animateStatNumbers();
                }
                if (entry.target.classList.contains('skill-category')) {
                    animateSkillBars();
                }
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    animateElements.forEach(element => {
        element.classList.add('animate-on-scroll');
        observer.observe(element);
    });
}

// Typing effect for hero section
function initTypingEffect() {
    const roleElement = document.querySelector('.role');
    const roles = ['Full Stack Developer', 'UI/UX Designer', 'Problem Solver', 'Creative Thinker'];
    let currentRole = 0;
    let currentChar = 0;
    let isDeleting = false;
    
    function typeRole() {
        const current = roles[currentRole];
        
        if (isDeleting) {
            roleElement.textContent = current.substring(0, currentChar - 1);
            currentChar--;
        } else {
            roleElement.textContent = current.substring(0, currentChar + 1);
            currentChar++;
        }
        
        let typeSpeed = isDeleting ? 100 : 150;
        
        if (!isDeleting && currentChar === current.length) {
            typeSpeed = 2000;
            isDeleting = true;
        } else if (isDeleting && currentChar === 0) {
            isDeleting = false;
            currentRole = (currentRole + 1) % roles.length;
            typeSpeed = 500;
        }
        
        setTimeout(typeRole, typeSpeed);
    }
    
    setTimeout(typeRole, 1000);
}

// Animated counters for statistics
function initStatCounters() {
    let countersAnimated = false;
    
    window.animateStatNumbers = function() {
        if (countersAnimated) return;
        countersAnimated = true;
        
        const statNumbers = document.querySelectorAll('.stat-number');
        
        statNumbers.forEach(stat => {
            const target = parseInt(stat.getAttribute('data-target'));
            const increment = target / 100;
            let current = 0;
            
            const updateCounter = () => {
                if (current < target) {
                    current += increment;
                    stat.textContent = Math.ceil(current);
                    setTimeout(updateCounter, 20);
                } else {
                    stat.textContent = target;
                }
            };
            
            updateCounter();
        });
    };
}

// Animated skill bars
function initSkillBars() {
    let skillsAnimated = false;
    
    window.animateSkillBars = function() {
        if (skillsAnimated) return;
        skillsAnimated = true;
        
        const progressBars = document.querySelectorAll('.progress-bar');
        
        progressBars.forEach((bar, index) => {
            const width = bar.getAttribute('data-width');
            setTimeout(() => {
                bar.style.width = width + '%';
            }, index * 200);
        });
    };
}

// Contact form functionality
function initContactForm() {
    contactForm.addEventListener('submit', handleFormSubmit);
    
    // Real-time validation
    const formInputs = contactForm.querySelectorAll('input, textarea');
    formInputs.forEach(input => {
        input.addEventListener('blur', validateField);
        input.addEventListener('input', clearErrors);
    });
}

function handleFormSubmit(e) {
    e.preventDefault();
    
    if (validateForm()) {
        submitForm();
    }
}

function validateForm() {
    let isValid = true;
    const formData = new FormData(contactForm);
    
    // Name validation
    const name = formData.get('name').trim();
    if (name.length < 2) {
        showError('name', 'Name must be at least 2 characters long');
        isValid = false;
    }
    
    // Email validation
    const email = formData.get('email').trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showError('email', 'Please enter a valid email address');
        isValid = false;
    }
    
    // Subject validation
    const subject = formData.get('subject').trim();
    if (subject.length < 5) {
        showError('subject', 'Subject must be at least 5 characters long');
        isValid = false;
    }
    
    // Message validation
    const message = formData.get('message').trim();
    if (message.length < 10) {
        showError('message', 'Message must be at least 10 characters long');
        isValid = false;
    }
    
    return isValid;
}

function validateField(e) {
    const field = e.target;
    const value = field.value.trim();
    
    clearErrors(e);
    
    switch (field.name) {
        case 'name':
            if (value.length < 2) {
                showError('name', 'Name must be at least 2 characters long');
            }
            break;
        case 'email':
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                showError('email', 'Please enter a valid email address');
            }
            break;
        case 'subject':
            if (value.length < 5) {
                showError('subject', 'Subject must be at least 5 characters long');
            }
            break;
        case 'message':
            if (value.length < 10) {
                showError('message', 'Message must be at least 10 characters long');
            }
            break;
    }
}

function showError(fieldName, message) {
    const errorElement = document.getElementById(`${fieldName}-error`);
    const inputElement = document.getElementById(fieldName);
    
    errorElement.textContent = message;
    errorElement.classList.add('show');
    inputElement.style.borderColor = '#e53e3e';
}

function clearErrors(e) {
    const fieldName = e.target.name;
    const errorElement = document.getElementById(`${fieldName}-error`);
    const inputElement = document.getElementById(fieldName);
    
    errorElement.classList.remove('show');
    inputElement.style.borderColor = '';
}

function submitForm() {
    const submitBtn = contactForm.querySelector('.btn-submit');
    const successMessage = document.getElementById('form-success');
    const formData = new FormData(contactForm);
    
    // Show loading state
    submitBtn.classList.add('loading');
    
    // Prepare email parameters
    const emailParams = {
        from_name: formData.get('name'),
        from_email: formData.get('email'),
        subject: formData.get('subject'),
        message: formData.get('message'),
        to_name: 'Shubham', // Your name
    };
    
    // Send email using EmailJS
    if (typeof emailjs !== 'undefined') {
        emailjs.send(SERVICE_ID, TEMPLATE_ID, emailParams)
            .then(function(response) {
                console.log('Email sent successfully:', response);
                submitBtn.classList.remove('loading');
                successMessage.classList.add('show');
                contactForm.reset();
                
                // Hide success message after 5 seconds
                setTimeout(() => {
                    successMessage.classList.remove('show');
                }, 5000);
            })
            .catch(function(error) {
                console.error('Failed to send email:', error);
                submitBtn.classList.remove('loading');
                showEmailError('Failed to send message. Please try again or contact me directly.');
            });
    } else {
        // Fallback if EmailJS is not loaded
        console.error('EmailJS not available');
        submitBtn.classList.remove('loading');
        showEmailError('Email service is currently unavailable. Please contact me directly.');
    }
}

// Show email error message
function showEmailError(message) {
    const errorDiv = document.createElement('div');
    errorDiv.className = 'form-error';
    errorDiv.innerHTML = `
        <i class="fas fa-exclamation-circle"></i>
        <span>${message}</span>
    `;
    
    const form = document.getElementById('contact-form');
    form.appendChild(errorDiv);
    
    // Remove error message after 5 seconds
    setTimeout(() => {
        if (errorDiv.parentNode) {
            errorDiv.parentNode.removeChild(errorDiv);
        }
    }, 5000);
}

// Back to top button
function initBackToTop() {
    window.addEventListener('scroll', toggleBackToTop);
    backToTopBtn.addEventListener('click', scrollToTop);
}

function toggleBackToTop() {
    if (window.scrollY > 300) {
        backToTopBtn.classList.add('show');
    } else {
        backToTopBtn.classList.remove('show');
    }
}

function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// Parallax effect for hero section
function initParallaxEffect() {
    window.addEventListener('scroll', handleParallax);
}

function handleParallax() {
    const scrolled = window.pageYOffset;
    const heroSection = document.querySelector('.hero');
    const parallaxElements = document.querySelectorAll('.parallax');
    
    // Hero background parallax
    if (heroSection) {
        const rate = scrolled * -0.5;
        heroSection.style.transform = `translateY(${rate}px)`;
    }
    
    // Other parallax elements
    parallaxElements.forEach(element => {
        const rate = scrolled * -0.3;
        element.style.transform = `translateY(${rate}px)`;
    });
}

// Utility functions
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

function throttle(func, limit) {
    let lastFunc;
    let lastRan;
    return function() {
        const context = this;
        const args = arguments;
        if (!lastRan) {
            func.apply(context, args);
            lastRan = Date.now();
        } else {
            clearTimeout(lastFunc);
            lastFunc = setTimeout(function() {
                if ((Date.now() - lastRan) >= limit) {
                    func.apply(context, args);
                    lastRan = Date.now();
                }
            }, limit - (Date.now() - lastRan));
        }
    };
}

// Performance optimized scroll handler
const optimizedScrollHandler = throttle(() => {
    updateActiveNavLink();
    updateNavbarBackground();
    toggleBackToTop();
    handleParallax();
}, 16);

// Replace individual scroll listeners with optimized one
window.addEventListener('scroll', optimizedScrollHandler);

// Lazy loading for images (if any images are added later)
function initLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// Accessibility improvements
function initAccessibility() {
    // Keyboard navigation for mobile menu
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && navMenu.classList.contains('active')) {
            closeMobileMenu();
        }
    });
    
    // Focus trap for mobile menu
    const focusableElements = navMenu.querySelectorAll('a, button, [tabindex]:not([tabindex="-1"])');
    const firstFocusable = focusableElements[0];
    const lastFocusable = focusableElements[focusableElements.length - 1];
    
    navMenu.addEventListener('keydown', (e) => {
        if (e.key === 'Tab') {
            if (e.shiftKey) {
                if (document.activeElement === firstFocusable) {
                    lastFocusable.focus();
                    e.preventDefault();
                }
            } else {
                if (document.activeElement === lastFocusable) {
                    firstFocusable.focus();
                    e.preventDefault();
                }
            }
        }
    });
}

// Initialize accessibility features
initAccessibility();

// Error handling
window.addEventListener('error', (e) => {
    console.error('An error occurred:', e.error);
    // You can implement error reporting here
});

// Page visibility API for performance
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        // Pause animations when page is not visible
        document.body.style.animationPlayState = 'paused';
    } else {
        // Resume animations when page becomes visible
        document.body.style.animationPlayState = 'running';
    }
});

// Service Worker registration (if needed for PWA features)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // Uncomment if you want to add a service worker
        // navigator.serviceWorker.register('/sw.js');
    });
}

// Print styles handling
window.addEventListener('beforeprint', () => {
    document.body.classList.add('printing');
});

window.addEventListener('afterprint', () => {
    document.body.classList.remove('printing');
});

// Export functions for testing (if needed)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        validateForm,
        debounce,
        throttle
    };
}
