// AVA 10 - Main JavaScript

// Hero Overlay Management
const heroOverlay = document.getElementById('hero-overlay');
const closeHeroBtn = document.getElementById('close-hero');

// Auto-hide hero overlay after 5 seconds
const heroTimeout = setTimeout(() => {
    hideHero();
}, 5000);

// Close hero on button click
closeHeroBtn.addEventListener('click', () => {
    clearTimeout(heroTimeout);
    hideHero();
});

function hideHero() {
    heroOverlay.classList.add('hidden');
}

// Hamburger Menu Toggle
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close menu when clicking a link
const navLinks = document.querySelectorAll('.nav-list a');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Carousel Management
const carouselItems = document.querySelectorAll('[data-type="carousel"]');
const carouselIntervals = new Map();

// Different time intervals for each carousel (in milliseconds)
const intervalTimes = [3000, 4000, 5000, 3500, 4500, 5500, 6000];

carouselItems.forEach((item, index) => {
    const images = item.querySelectorAll('.carousel-image');
    if (images.length <= 1) return;

    let currentIndex = 0;
    const intervalTime = intervalTimes[index % intervalTimes.length];

    const interval = setInterval(() => {
        images[currentIndex].classList.remove('active');
        currentIndex = (currentIndex + 1) % images.length;
        images[currentIndex].classList.add('active');
    }, intervalTime);

    carouselIntervals.set(item, interval);
});

// Video Management
const videoItems = document.querySelectorAll('[data-type="video"]');

// Start auto-playing all videos after hero overlay is hidden
function startAllVideos() {
    videoItems.forEach(item => {
        const video = item.querySelector('.grid-video');
        if (video) {
            // Attempt to play each video
            video.play().catch(err => {
                console.log('Video autoplay prevented:', err);
                // Some browsers block autoplay, but will work after user interaction
            });
        }
    });
}

// Start video auto-play after hero overlay is hidden
setTimeout(() => {
    startAllVideos();
}, 5500); // Start slightly after hero disappears

// Video hover interactions - just for visual feedback
videoItems.forEach((item) => {
    const video = item.querySelector('.grid-video');
    if (!video) return;

    // Ensure video continues playing on hover (in case it was paused)
    item.addEventListener('mouseenter', () => {
        if (video.paused) {
            video.play().catch(err => {
                console.log('Video play prevented:', err);
            });
        }
    });
});

// Grid item click handlers (for future navigation)
const gridItems = document.querySelectorAll('.grid-item');
gridItems.forEach(item => {
    item.addEventListener('click', (e) => {
        // Prevent click when hovering over overlay
        if (e.target.closest('.grid-overlay')) {
            const service = item.dataset.service;
            console.log(`Navigate to service: ${service}`);
            // Future: Add navigation logic here
        }
    });
});

// Filler button click handlers
const fillerButtons = document.querySelectorAll('.grid-filler');
fillerButtons.forEach(button => {
    button.addEventListener('click', () => {
        const text = button.querySelector('.filler-text').textContent;
        console.log(`Filler button clicked: ${text}`);
        // Future: Add navigation logic here
        // For now, just provide visual feedback
        button.style.transform = 'scale(0.95)';
        setTimeout(() => {
            button.style.transform = '';
        }, 200);
    });
});

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Pause videos when page is not visible (performance optimization)
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        // Pause all videos when tab is hidden
        videoItems.forEach(item => {
            const video = item.querySelector('.grid-video');
            if (video) {
                video.pause();
            }
        });
    } else {
        // Resume all videos when tab is visible again
        startAllVideos();
    }
});

// Newsletter Form Handler
const newsletterForm = document.querySelector('.newsletter-form');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const emailInput = newsletterForm.querySelector('input[type="email"]');
        const email = emailInput.value;
        
        // Future: Add actual newsletter subscription logic here
        console.log(`Newsletter subscription: ${email}`);
        
        // Show success message (temporary)
        alert('Thank you for subscribing to our newsletter!');
        emailInput.value = '';
    });
}

// Grid Item Click Handlers - Link to Services Page
const serviceMapping = {
    'photography': 'photography',
    'real-estate': 'real-estate',
    'food': 'food',
    'drone': 'drone',
    'website': 'website',
    '360': '360',
    'youtube': 'youtube',
    'audio': 'audio',
    'conference': 'conference-av',
    'ai-video': 'ai-video',
    'ai-images': 'ai-image',
    'product': 'product',
    'events': 'events',
    'corporate': 'corporate',
    'timelapse': 'timelapse',
    'portrait': 'portrait'
};

// Touch-aware grid item navigation
document.querySelectorAll('.grid-item[data-service]').forEach(item => {
    let isRevealed = false;
    
    // Handle click/tap
    item.addEventListener('click', (e) => {
        const service = item.getAttribute('data-service');
        
        // Check if this is a touch device
        const isTouchDevice = ('ontouchstart' in window) || (navigator.maxTouchPoints > 0);
        
        if (isTouchDevice) {
            // On touch devices: first tap reveals, second tap navigates
            if (!isRevealed) {
                e.preventDefault();
                item.classList.add('touch-revealed');
                isRevealed = true;
            } else {
                // Second tap - navigate
                if (serviceMapping[service]) {
                    window.location.href = `services.html#${serviceMapping[service]}`;
                }
            }
        } else {
            // On desktop: click navigates immediately
            if (serviceMapping[service]) {
                window.location.href = `services.html#${serviceMapping[service]}`;
            }
        }
    });
    
    // Reset revealed state when touch moves away
    item.addEventListener('mouseleave', () => {
        isRevealed = false;
        item.classList.remove('touch-revealed');
    });
});

// Smooth Scroll for Services Page Anchor Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && href.length > 1) {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});
