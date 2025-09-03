// Advanced Animations and Interactive Effects

// Animation Controller Class
class AnimationController {
    constructor() {
        this.animations = new Map();
        this.observers = new Map();
        this.isReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        this.init();
    }
    
    init() {
        this.initScrollAnimations();
        this.initHoverAnimations();
        this.initMouseTracker();
        this.initTextAnimations();
        this.initBackgroundAnimations();
        this.initParticleSystem();
    }
    
    // Scroll-triggered animations
    initScrollAnimations() {
        const scrollElements = document.querySelectorAll('.scroll-animate');
        
        const scrollObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.triggerScrollAnimation(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });
        
        scrollElements.forEach(element => {
            scrollObserver.observe(element);
        });
        
        this.observers.set('scroll', scrollObserver);
    }
    
    triggerScrollAnimation(element) {
        const animationType = element.dataset.animation || 'fadeInUp';
        const delay = element.dataset.delay || 0;
        
        setTimeout(() => {
            element.classList.add('animated', animationType);
        }, delay);
    }
    
    // Enhanced hover animations
    initHoverAnimations() {
        const hoverElements = document.querySelectorAll('.hover-effect');
        
        hoverElements.forEach(element => {
            element.addEventListener('mouseenter', (e) => {
                this.handleHoverIn(e.target);
            });
            
            element.addEventListener('mouseleave', (e) => {
                this.handleHoverOut(e.target);
            });
        });
    }
    
    handleHoverIn(element) {
        const effect = element.dataset.hoverEffect || 'scale';
        element.classList.add(`hover-${effect}`);
        
        // Add ripple effect for buttons
        if (element.classList.contains('btn')) {
            this.createRippleEffect(element, event);
        }
    }
    
    handleHoverOut(element) {
        const effect = element.dataset.hoverEffect || 'scale';
        element.classList.remove(`hover-${effect}`);
    }
    
    // Mouse tracking for interactive elements
    initMouseTracker() {
        const trackingElements = document.querySelectorAll('.mouse-track');
        
        trackingElements.forEach(element => {
            element.addEventListener('mousemove', (e) => {
                this.handleMouseTrack(e, element);
            });
        });
    }
    
    handleMouseTrack(event, element) {
        const rect = element.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 10;
        const rotateY = (centerX - x) / 10;
        
        element.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    }
    
    // Text reveal animations
    initTextAnimations() {
        this.initTypingAnimation();
        this.initTextReveal();
        this.initLetterAnimation();
    }
    
    initTypingAnimation() {
        const typingElements = document.querySelectorAll('.typing-text');
        
        typingElements.forEach(element => {
            const text = element.textContent;
            const speed = element.dataset.speed || 100;
            
            element.textContent = '';
            element.style.borderRight = '2px solid currentColor';
            
            this.typeText(element, text, speed);
        });
    }
    
    typeText(element, text, speed) {
        let i = 0;
        
        const typeInterval = setInterval(() => {
            if (i < text.length) {
                element.textContent += text.charAt(i);
                i++;
            } else {
                clearInterval(typeInterval);
                // Remove cursor after typing is complete
                setTimeout(() => {
                    element.style.borderRight = 'none';
                }, 1000);
            }
        }, speed);
    }
    
    initTextReveal() {
        const revealElements = document.querySelectorAll('.text-reveal');
        
        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.revealText(entry.target);
                }
            });
        }, { threshold: 0.5 });
        
        revealElements.forEach(element => {
            revealObserver.observe(element);
        });
    }
    
    revealText(element) {
        const text = element.textContent;
        const words = text.split(' ');
        
        element.innerHTML = words.map(word => 
            `<span class="word">${word.split('').map(letter => 
                `<span class="letter">${letter}</span>`
            ).join('')}</span>`
        ).join(' ');
        
        const letters = element.querySelectorAll('.letter');
        
        letters.forEach((letter, index) => {
            setTimeout(() => {
                letter.style.transform = 'translateY(0)';
                letter.style.opacity = '1';
            }, index * 50);
        });
    }
    
    initLetterAnimation() {
        const letterElements = document.querySelectorAll('.letter-animate');
        
        letterElements.forEach(element => {
            element.addEventListener('mouseenter', () => {
                this.animateLetters(element);
            });
        });
    }
    
    animateLetters(element) {
        const text = element.textContent;
        element.innerHTML = text.split('').map(letter => 
            `<span class="letter" style="display: inline-block; transition: transform 0.3s ease;">${letter}</span>`
        ).join('');
        
        const letters = element.querySelectorAll('.letter');
        
        letters.forEach((letter, index) => {
            setTimeout(() => {
                letter.style.transform = 'translateY(-10px)';
                setTimeout(() => {
                    letter.style.transform = 'translateY(0)';
                }, 300);
            }, index * 100);
        });
    }
    
    // Background animations
    initBackgroundAnimations() {
        this.createFloatingElements();
        this.initGradientAnimation();
    }
    
    createFloatingElements() {
        const hero = document.querySelector('.hero');
        if (!hero) return;
        
        for (let i = 0; i < 20; i++) {
            const element = document.createElement('div');
            element.className = 'floating-element';
            element.style.cssText = `
                position: absolute;
                width: ${Math.random() * 10 + 5}px;
                height: ${Math.random() * 10 + 5}px;
                background: rgba(255, 255, 255, 0.1);
                border-radius: 50%;
                top: ${Math.random() * 100}%;
                left: ${Math.random() * 100}%;
                animation: float ${Math.random() * 10 + 10}s ease-in-out infinite;
                animation-delay: ${Math.random() * 2}s;
            `;
            
            hero.appendChild(element);
        }
    }
    
    initGradientAnimation() {
        const gradientElements = document.querySelectorAll('.animated-gradient');
        
        gradientElements.forEach(element => {
            let angle = 0;
            
            const animateGradient = () => {
                angle += 0.5;
                element.style.background = `linear-gradient(${angle}deg, var(--primary-color), var(--secondary-color))`;
                requestAnimationFrame(animateGradient);
            };
            
            animateGradient();
        });
    }
    
    // Particle system
    initParticleSystem() {
        const canvas = this.createParticleCanvas();
        if (!canvas) return;
        
        const ctx = canvas.getContext('2d');
        const particles = [];
        
        class Particle {
            constructor() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.vx = (Math.random() - 0.5) * 2;
                this.vy = (Math.random() - 0.5) * 2;
                this.radius = Math.random() * 3 + 1;
                this.alpha = Math.random() * 0.5 + 0.1;
            }
            
            update() {
                this.x += this.vx;
                this.y += this.vy;
                
                if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
                if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
            }
            
            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(255, 255, 255, ${this.alpha})`;
                ctx.fill();
            }
        }
        
        // Create particles
        for (let i = 0; i < 50; i++) {
            particles.push(new Particle());
        }
        
        // Animation loop
        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            particles.forEach(particle => {
                particle.update();
                particle.draw();
            });
            
            requestAnimationFrame(animate);
        };
        
        animate();
    }
    
    createParticleCanvas() {
        const hero = document.querySelector('.hero');
        if (!hero) return null;
        
        const canvas = document.createElement('canvas');
        canvas.style.cssText = `
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            pointer-events: none;
            z-index: 1;
        `;
        
        canvas.width = hero.offsetWidth;
        canvas.height = hero.offsetHeight;
        
        hero.appendChild(canvas);
        
        // Handle resize
        window.addEventListener('resize', () => {
            canvas.width = hero.offsetWidth;
            canvas.height = hero.offsetHeight;
        });
        
        return canvas;
    }
    
    // Ripple effect for buttons
    createRippleEffect(element, event) {
        const ripple = document.createElement('span');
        const rect = element.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = event.clientX - rect.left - size / 2;
        const y = event.clientY - rect.top - size / 2;
        
        ripple.style.cssText = `
            position: absolute;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.3);
            transform: scale(0);
            animation: ripple 0.6s linear;
            width: ${size}px;
            height: ${size}px;
            left: ${x}px;
            top: ${y}px;
            pointer-events: none;
        `;
        
        element.style.position = 'relative';
        element.style.overflow = 'hidden';
        element.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    }
    
    // Smooth page transitions
    initPageTransitions() {
        const links = document.querySelectorAll('a[href^="#"]');
        
        links.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const target = document.querySelector(link.getAttribute('href'));
                
                if (target) {
                    this.smoothScrollTo(target);
                }
            });
        });
    }
    
    smoothScrollTo(target) {
        const startPosition = window.pageYOffset;
        const targetPosition = target.offsetTop - 80;
        const distance = targetPosition - startPosition;
        const duration = 1000;
        let start = null;
        
        const step = (timestamp) => {
            if (!start) start = timestamp;
            const progress = timestamp - start;
            const percentage = Math.min(progress / duration, 1);
            
            // Easing function (ease-in-out)
            const ease = percentage < 0.5 
                ? 2 * percentage * percentage 
                : 1 - Math.pow(-2 * percentage + 2, 3) / 2;
            
            window.scrollTo(0, startPosition + distance * ease);
            
            if (progress < duration) {
                requestAnimationFrame(step);
            }
        };
        
        requestAnimationFrame(step);
    }
    
    // Intersection Observer for performance
    createObserver(callback, options = {}) {
        return new IntersectionObserver(callback, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px',
            ...options
        });
    }
    
    // Cleanup method
    destroy() {
        this.observers.forEach(observer => observer.disconnect());
        this.animations.clear();
    }
}

// Loading animations
class LoadingAnimations {
    static showSkeletonLoader(container) {
        const skeleton = document.createElement('div');
        skeleton.className = 'skeleton-loader';
        skeleton.innerHTML = `
            <div class="skeleton-line"></div>
            <div class="skeleton-line"></div>
            <div class="skeleton-line short"></div>
        `;
        
        container.appendChild(skeleton);
    }
    
    static hideSkeletonLoader(container) {
        const skeleton = container.querySelector('.skeleton-loader');
        if (skeleton) {
            skeleton.remove();
        }
    }
    
    static createSpinner(size = 'medium') {
        const spinner = document.createElement('div');
        spinner.className = `spinner spinner-${size}`;
        spinner.innerHTML = '<div class="spinner-circle"></div>';
        return spinner;
    }
}

// Modal animations
class ModalAnimations {
    static show(modal) {
        modal.style.display = 'flex';
        modal.classList.add('modal-show');
        document.body.style.overflow = 'hidden';
    }
    
    static hide(modal) {
        modal.classList.remove('modal-show');
        modal.classList.add('modal-hide');
        
        setTimeout(() => {
            modal.style.display = 'none';
            modal.classList.remove('modal-hide');
            document.body.style.overflow = 'auto';
        }, 300);
    }
}

// Form animations
class FormAnimations {
    static animateInput(input) {
        const group = input.closest('.form-group');
        const label = group.querySelector('label');
        
        if (input.value || input === document.activeElement) {
            label.classList.add('active');
        } else {
            label.classList.remove('active');
        }
    }
    
    static shakeInput(input) {
        input.classList.add('shake');
        setTimeout(() => {
            input.classList.remove('shake');
        }, 500);
    }
    
    static successAnimation(form) {
        const success = form.querySelector('.form-success');
        if (success) {
            success.classList.add('show');
            setTimeout(() => {
                success.classList.remove('show');
            }, 5000);
        }
    }
}

// Initialize animation controller
let animationController;

document.addEventListener('DOMContentLoaded', () => {
    animationController = new AnimationController();
    
    // Add ripple effect to all buttons
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            if (animationController) {
                animationController.createRippleEffect(this, e);
            }
        });
    });
    
    // Add hover effects to project cards
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach(card => {
        card.classList.add('hover-effect');
        card.dataset.hoverEffect = 'lift';
    });
    
    // Add mouse tracking to skill categories
    const skillCategories = document.querySelectorAll('.skill-category');
    skillCategories.forEach(category => {
        category.classList.add('mouse-track');
    });
    
    // Add scroll animations to various elements
    const elementsToAnimate = document.querySelectorAll(
        '.section-title, .about-card, .stat-item, .skill-category, .project-card, .contact-card'
    );
    
    elementsToAnimate.forEach((element, index) => {
        element.classList.add('scroll-animate');
        element.dataset.animation = 'fadeInUp';
        element.dataset.delay = index * 100;
    });
});

// CSS for additional animations (injected via JavaScript)
const additionalStyles = `
    <style>
    .skeleton-loader {
        animation: pulse 1.5s ease-in-out infinite;
    }
    
    .skeleton-line {
        height: 20px;
        background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
        background-size: 200% 100%;
        animation: loading 2s infinite;
        border-radius: 4px;
        margin-bottom: 10px;
    }
    
    .skeleton-line.short {
        width: 60%;
    }
    
    @keyframes loading {
        0% { background-position: 200% 0; }
        100% { background-position: -200% 0; }
    }
    
    .spinner {
        display: inline-block;
    }
    
    .spinner-circle {
        width: 20px;
        height: 20px;
        border: 2px solid #f3f3f3;
        border-top: 2px solid var(--primary-color);
        border-radius: 50%;
        animation: spin 1s linear infinite;
    }
    
    .spinner-medium .spinner-circle {
        width: 30px;
        height: 30px;
    }
    
    .spinner-large .spinner-circle {
        width: 40px;
        height: 40px;
    }
    
    .modal-show {
        animation: modalShow 0.3s ease;
    }
    
    .modal-hide {
        animation: modalHide 0.3s ease;
    }
    
    @keyframes modalShow {
        from { opacity: 0; transform: scale(0.9); }
        to { opacity: 1; transform: scale(1); }
    }
    
    @keyframes modalHide {
        from { opacity: 1; transform: scale(1); }
        to { opacity: 0; transform: scale(0.9); }
    }
    
    .shake {
        animation: shake 0.5s ease-in-out;
    }
    
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.3);
        transform: scale(0);
        animation: ripple 0.6s linear;
        pointer-events: none;
    }
    
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
    
    .floating-element {
        animation: float 15s ease-in-out infinite;
    }
    
    .letter {
        transform: translateY(20px);
        opacity: 0;
        transition: all 0.3s ease;
    }
    
    .hover-lift:hover {
        transform: translateY(-10px);
        box-shadow: 0 20px 40px rgba(0, 0, 0, 0.2);
    }
    </style>
`;

document.head.insertAdjacentHTML('beforeend', additionalStyles);

// Export for module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        AnimationController,
        LoadingAnimations,
        ModalAnimations,
        FormAnimations
    };
}
