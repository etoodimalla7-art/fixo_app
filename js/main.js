/**
 * FIXO - Main JavaScript
 * Handles navigation, scroll effects, animations, and general functionality
 */

document.addEventListener('DOMContentLoaded', function() {
    'use strict';
    
    // ===========================================
    // DOM ELEMENTS
    // ===========================================
    const loadingScreen = document.getElementById('loadingScreen');
    const header = document.getElementById('header');
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');
    const backToTopBtn = document.getElementById('backToTop');
    
    // ===========================================
    // LOADING SCREEN
    // ===========================================
    function hideLoadingScreen() {
        if (loadingScreen) {
            loadingScreen.classList.add('hidden');
            // Remove from DOM after animation
            setTimeout(() => {
                loadingScreen.style.display = 'none';
            }, 500);
        }
    }
    
    // Hide loading screen after page load
    window.addEventListener('load', function() {
        setTimeout(hideLoadingScreen, 800);
    });
    
    // Fallback: hide after 3 seconds
    setTimeout(hideLoadingScreen, 3000);
    
    // ===========================================
    // HEADER SCROLL EFFECT
    // ===========================================
    function handleHeaderScroll() {
        if (window.scrollY > 10) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    }
    
    window.addEventListener('scroll', handleHeaderScroll, { passive: true });
    handleHeaderScroll(); // Initial check
    
    // ===========================================
    // MOBILE NAVIGATION
    // ===========================================
    function toggleMobileMenu() {
        const isOpen = navMenu.classList.contains('active');
        
        if (isOpen) {
            closeMobileMenu();
        } else {
            openMobileMenu();
        }
    }
    
    function openMobileMenu() {
        navMenu.classList.add('active');
        navToggle.classList.add('active');
        navToggle.setAttribute('aria-expanded', 'true');
        document.body.style.overflow = 'hidden';
        
        // Focus first link in menu
        const firstLink = navMenu.querySelector('.nav-link');
        if (firstLink) {
            setTimeout(() => firstLink.focus(), 100);
        }
    }
    
    function closeMobileMenu() {
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
        navToggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
        
        // Return focus to toggle button
        navToggle.focus();
    }
    
    if (navToggle) {
        navToggle.addEventListener('click', toggleMobileMenu);
    }
    
    // Close mobile menu when clicking nav links
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (navMenu.classList.contains('active')) {
                closeMobileMenu();
            }
        });
    });
    
    // Close mobile menu when clicking outside
    document.addEventListener('click', function(event) {
        if (navMenu.classList.contains('active') && 
            !navMenu.contains(event.target) && 
            !navToggle.contains(event.target)) {
            closeMobileMenu();
        }
    });
    
    // Close mobile menu on Escape key
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape' && navMenu.classList.contains('active')) {
            closeMobileMenu();
        }
    });
    
    // ===========================================
    // SMOOTH SCROLL
    // ===========================================
    function smoothScrollTo(targetElement) {
        if (!targetElement) return;
        
        const headerHeight = header.offsetHeight;
        const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - headerHeight - 20;
        
        window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
        });
    }
    
    // Handle anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(event) {
            const targetId = this.getAttribute('href');
            
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                event.preventDefault();
                smoothScrollTo(targetElement);
            }
        });
    });
    
    // ===========================================
    // ACTIVE NAV LINK HIGHLIGHT
    // ===========================================
    function updateActiveNavLink() {
        const sections = document.querySelectorAll('section[id]');
        const scrollPosition = window.scrollY + 200;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }
    
    window.addEventListener('scroll', updateActiveNavLink, { passive: true });
    
    // ===========================================
    // BACK TO TOP BUTTON
    // ===========================================
    if (backToTopBtn) {
        function toggleBackToTop() {
            if (window.scrollY > 500) {
                backToTopBtn.classList.add('visible');
            } else {
                backToTopBtn.classList.remove('visible');
            }
        }
        
        window.addEventListener('scroll', toggleBackToTop, { passive: true });
        
        backToTopBtn.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
    
    // ===========================================
    // SCROLL ANIMATIONS (Intersection Observer)
    // ===========================================
    function initScrollAnimations() {
        const animatedElements = document.querySelectorAll('.fade-in-up, .card, .solution-card, .problem-card, .trust-card, .testimonial-card');
        
        if ('IntersectionObserver' in window) {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                        observer.unobserve(entry.target);
                    }
                });
            }, {
                threshold: 0.1,
                rootMargin: '0px 0px -50px 0px'
            });
            
            animatedElements.forEach(element => {
                element.style.opacity = '0';
                element.style.transform = 'translateY(20px)';
                element.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
                observer.observe(element);
            });
        }
    }
    
    initScrollAnimations();
    
    // ===========================================
    // COUNTER ANIMATION
    // ===========================================
    function animateCounter(element, target, duration = 2000) {
        const start = 0;
        const increment = target / (duration / 16);
        let current = start;
        
        function updateCounter() {
            if (current < target) {
                current += increment;
                element.textContent = Math.ceil(current) + '+';
                requestAnimationFrame(updateCounter);
            } else {
                element.textContent = target + '+';
            }
        }
        
        updateCounter();
    }
    
    // Initialize counter animation when in view
    if ('IntersectionObserver' in window) {
        const counterObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const counterElements = entry.target.querySelectorAll('.stat-value');
                    counterElements.forEach(counter => {
                        const targetValue = parseInt(counter.textContent);
                        if (targetValue) {
                            animateCounter(counter, targetValue);
                        }
                    });
                    counterObserver.unobserve(entry.target);
                }
            });
        });
        
        const heroStats = document.querySelector('.hero-stats');
        if (heroStats) {
            counterObserver.observe(heroStats);
        }
    }
    
    // ===========================================
    // TESTIMONIAL ROTATION (Mobile)
    // ===========================================
    function initTestimonialRotation() {
        const testimonialCards = document.querySelectorAll('.testimonial-card');
        
        if (testimonialCards.length <= 1) return;
        
        let currentIndex = 0;
        
        function showTestimonial(index) {
            testimonialCards.forEach((card, i) => {
                card.style.display = i === index ? 'block' : 'none';
            });
        }
        
        // Show first testimonial
        showTestimonial(0);
        
        // Auto-rotate on mobile only
        if (window.innerWidth < 768) {
            setInterval(() => {
                currentIndex = (currentIndex + 1) % testimonialCards.length;
                showTestimonial(currentIndex);
            }, 5000);
        } else {
            // Show all on desktop
            testimonialCards.forEach(card => {
                card.style.display = 'block';
            });
        }
        
        // Handle resize
        window.addEventListener('resize', function() {
            if (window.innerWidth >= 768) {
                testimonialCards.forEach(card => {
                    card.style.display = 'block';
                });
            } else {
                showTestimonial(currentIndex);
            }
        });
    }
    
    initTestimonialRotation();
});