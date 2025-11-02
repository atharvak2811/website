// ===========================
// Smooth Scrolling with Offset
// ===========================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ===========================
// Header Scroll Effect with Color Change
// ===========================
const header = document.querySelector('header');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
    
    lastScroll = currentScroll;
});

// ===========================
// Intersection Observer for Scroll Animations
// ===========================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const fadeInObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Animate sections on scroll
document.querySelectorAll('section').forEach((section, index) => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(30px)';
    section.style.transition = `opacity 0.8s ease ${index * 0.1}s, transform 0.8s ease ${index * 0.1}s`;
    fadeInObserver.observe(section);
});

// ===========================
// Service Cards Dynamic Color on Hover
// ===========================
const serviceCards = document.querySelectorAll('.service-card');

serviceCards.forEach(card => {
    const color = card.getAttribute('data-color');
    
    card.addEventListener('mouseenter', function() {
        this.style.borderColor = color;
        const iconWrapper = this.querySelector('.service-icon-wrapper');
        iconWrapper.style.background = `linear-gradient(135deg, ${color}, ${adjustColor(color, -20)})`;
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.borderColor = '';
        const iconWrapper = this.querySelector('.service-icon-wrapper');
        iconWrapper.style.background = '';
    });
});

// Helper function to adjust color brightness
function adjustColor(color, amount) {
    return '#' + color.replace(/^#/, '').replace(/../g, color => 
        ('0' + Math.min(255, Math.max(0, parseInt(color, 16) + amount)).toString(16)).substr(-2)
    );
}

// ===========================
// Division Cards Stagger Animation
// ===========================
const divisionCards = document.querySelectorAll('.division-card');

const divisionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0) scale(1)';
            }, index * 200);
        }
    });
}, { threshold: 0.2 });

divisionCards.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(50px) scale(0.9)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    divisionObserver.observe(card);
});

// ===========================
// Feature Cards Counter Animation
// ===========================
const featureNumbers = document.querySelectorAll('.feature-number');

const numberObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const number = entry.target;
            const targetNumber = parseInt(number.textContent);
            animateNumber(number, targetNumber);
        }
    });
}, { threshold: 0.5 });

featureNumbers.forEach(number => {
    numberObserver.observe(number);
});

function animateNumber(element, target) {
    let current = 0;
    const increment = target / 30;
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = String(target).padStart(2, '0');
            clearInterval(timer);
        } else {
            element.textContent = String(Math.floor(current)).padStart(2, '0');
        }
    }, 30);
}

// ===========================
// Contact Cards Click to Copy with Enhanced Feedback
// ===========================
const contactCards = document.querySelectorAll('.contact-card');

contactCards.forEach(card => {
    card.addEventListener('click', function() {
        const text = this.querySelector('.contact-info').textContent;
        
        // Modern clipboard API with fallback
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(text).then(() => {
                showCopyFeedback(this);
            }).catch(() => {
                fallbackCopy(text);
                showCopyFeedback(this);
            });
        } else {
            fallbackCopy(text);
            showCopyFeedback(this);
        }
    });
});

function fallbackCopy(text) {
    const tempInput = document.createElement('input');
    tempInput.value = text;
    document.body.appendChild(tempInput);
    tempInput.select();
    document.execCommand('copy');
    document.body.removeChild(tempInput);
}

function showCopyFeedback(card) {
    const hint = card.querySelector('.contact-hint');
    const originalText = hint.textContent;
    
    hint.textContent = '✓ Copied!';
    hint.style.fontWeight = 'bold';
    
    card.style.transform = 'scale(0.95)';
    
    setTimeout(() => {
        card.style.transform = '';
        setTimeout(() => {
            hint.textContent = originalText;
            hint.style.fontWeight = '';
        }, 300);
    }, 100);
}

// ===========================
// Brand Logos Floating Animation
// ===========================
const brandLogos = document.querySelectorAll('.brand-logo');

brandLogos.forEach((logo, index) => {
    logo.style.animation = `float-gentle 3s ease-in-out ${index * 0.5}s infinite`;
});

// Add floating animation to stylesheet dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes float-gentle {
        0%, 100% { transform: translateY(0px); }
        50% { transform: translateY(-10px); }
    }
`;
document.head.appendChild(style);

// ===========================
// Hero Stats Counter Animation
// ===========================
const heroStats = document.querySelectorAll('.stat-number');

const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const stat = entry.target;
            const text = stat.textContent;
            
            // Only animate if it contains numbers
            if (text.includes('+')) {
                const number = parseInt(text);
                animateStatNumber(stat, number, '+');
            } else if (text.includes('%')) {
                const number = parseInt(text);
                animateStatNumber(stat, number, '%');
            } else if (text.includes('/')) {
                // For 24/7, just animate in
                stat.style.animation = 'scaleIn 0.5s ease';
            }
        }
    });
}, { threshold: 0.5 });

heroStats.forEach(stat => {
    statsObserver.observe(stat);
});

function animateStatNumber(element, target, suffix) {
    let current = 0;
    const increment = target / 40;
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target + suffix;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current) + suffix;
        }
    }, 30);
}

// ===========================
// Parallax Effect for Hero
// ===========================
const hero = document.querySelector('.hero');

window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallaxSpeed = 0.5;
    
    if (hero && scrolled < hero.offsetHeight) {
        hero.style.transform = `translateY(${scrolled * parallaxSpeed}px)`;
    }
});

// ===========================
// Dynamic Page Title on Scroll
// ===========================
const sections = document.querySelectorAll('section[id]');
const originalTitle = document.title;

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.pageYOffset >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });
    
    if (current) {
        const sectionNames = {
            'home': 'Home',
            'divisions': 'Our Divisions',
            'services': 'Services',
            'features': 'Why Choose Us',
            'contact': 'Contact Us'
        };
        document.title = `${sectionNames[current]} | Atharva Power Solutions`;
    } else {
        document.title = originalTitle;
    }
});

// ===========================
// Add scale animation dynamically
// ===========================
const scaleStyle = document.createElement('style');
scaleStyle.textContent = `
    @keyframes scaleIn {
        0% { transform: scale(0.5); opacity: 0; }
        100% { transform: scale(1); opacity: 1; }
    }
`;
document.head.appendChild(scaleStyle);

// ===========================
// Performance: Reduce animations on slow devices
// ===========================
if (navigator.hardwareConcurrency && navigator.hardwareConcurrency < 4) {
    document.body.classList.add('reduce-motion');
    const reduceMotionStyle = document.createElement('style');
    reduceMotionStyle.textContent = `
        .reduce-motion * {
            animation-duration: 0.01ms !important;
            transition-duration: 0.01ms !important;
        }
    `;
    document.head.appendChild(reduceMotionStyle);
}

// ===========================
// Log Initialization
// ===========================
console.log('%c⚡ Atharva Power Solutions', 'font-size: 24px; font-weight: bold; color: #667eea;');
console.log('%cWebsite Loaded Successfully!', 'font-size: 16px; color: #764ba2;');
console.log('%c© 2025 Atharva Backup Systems & Atharva Powertech', 'font-size: 12px; color: #666;');

// Easter egg
console.log('%cLooking for reliable power solutions? You\'re in the right place! 🔋', 'font-size: 14px; color: #43e97b; font-weight: bold;');