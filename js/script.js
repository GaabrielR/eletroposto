// ====================================
// Initialize Lucide Icons
// ====================================
document.addEventListener('DOMContentLoaded', () => {
    lucide.createIcons();
});

// ====================================
// Header Scroll Effect
// ====================================
const header = document.getElementById('header');

window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// ====================================
// Mobile Menu Toggle
// ====================================
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileNav = document.getElementById('mobileNav');
const menuIcon = mobileMenuBtn.querySelector('.menu-icon');
const closeIcon = mobileMenuBtn.querySelector('.close-icon');

mobileMenuBtn.addEventListener('click', () => {
    const isOpen = mobileNav.classList.toggle('active');
    
    if (isOpen) {
        menuIcon.style.display = 'none';
        closeIcon.style.display = 'block';
    } else {
        menuIcon.style.display = 'block';
        closeIcon.style.display = 'none';
    }
    
    // Reinitialize icons after DOM change
    lucide.createIcons();
});

// Close mobile menu when clicking on a link
const mobileNavLinks = mobileNav.querySelectorAll('a, button');
mobileNavLinks.forEach(link => {
    link.addEventListener('click', () => {
        mobileNav.classList.remove('active');
        menuIcon.style.display = 'block';
        closeIcon.style.display = 'none';
        lucide.createIcons();
    });
});

// ====================================
// Smooth Scroll Function
// ====================================
window.scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
        const headerHeight = header.offsetHeight;
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerHeight;
        
        window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
        });
    }
};

// ====================================
// Current Year in Footer
// ====================================
const currentYearElement = document.getElementById('currentYear');
if (currentYearElement) {
    currentYearElement.textContent = new Date().getFullYear();
}

// ====================================
// Scroll Reveal Animation
// ====================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Apply scroll animation to sections
const animatedElements = document.querySelectorAll('.service-card, .feature-card, .value-item, .benefit-card');
animatedElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// ====================================
// Prevent Default Link Behavior for Anchors
// ====================================
document.querySelectorAll('a[href^=\"#\"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href').substring(1);
        scrollToSection(targetId);
    });
});

// ====================================
// Console Message
// ====================================
console.log('%c🚀 Gorga Eletroposto', 'color: #10b981; font-size: 20px; font-weight: bold;');
console.log('%cO futuro da mobilidade elétrica começa aqui!', 'color: #3b82f6; font-size: 14px;');