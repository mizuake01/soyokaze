document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Toggle
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navMenu = document.querySelector('.nav-menu');

    if (mobileMenuBtn && navMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            // Change icon or animate if needed
        });

        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!navMenu.contains(e.target) && !mobileMenuBtn.contains(e.target) && navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
            }
        });
    }

    // Floating Button Visibility
    const floatingBtn = document.querySelector('.floating-reserve-btn');
    const header = document.querySelector('.header');

    window.addEventListener('scroll', () => {
        if (floatingBtn) {
            if (window.scrollY > 300) {
                floatingBtn.classList.add('visible');
            } else {
                floatingBtn.classList.remove('visible');
            }
        }

        // Header style on scroll (optional, currently using fixed backdrop-filter)
        if (header) {
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        }
    });

    // Fade-in Animation Observer
    const fadeElements = document.querySelectorAll('.fade-in');

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Animate only once
            }
        });
    }, observerOptions);

    fadeElements.forEach(el => {
        observer.observe(el);
    });

    // Lightbox Functionality
    let lightbox = document.getElementById('lightbox');
    if (!lightbox) {
        lightbox = document.createElement('div');
        lightbox.id = 'lightbox';
        document.body.appendChild(lightbox);

        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox || e.target.tagName === 'IMG') {
                lightbox.classList.remove('active');
            }
        });
    }

    const setupLightbox = () => {
        const triggerImages = document.querySelectorAll('.lightbox-trigger');
        triggerImages.forEach(image => {
            if (image.dataset.lightboxInitialized) return;

            image.style.cursor = 'zoom-in';
            image.dataset.lightboxInitialized = 'true';

            image.addEventListener('click', e => {
                e.preventDefault();
                e.stopPropagation();

                lightbox.classList.add('active');

                const img = document.createElement('img');
                img.src = image.getAttribute('data-full-src') || image.src;

                // Clear previous content
                while (lightbox.firstChild) {
                    lightbox.removeChild(lightbox.firstChild);
                }
                lightbox.appendChild(img);
            });
        });
    };

    // Initialize lightbox setup
    setupLightbox();

});
