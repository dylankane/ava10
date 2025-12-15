/**
 * Responsive Media Manager
 * 
 * Handles dynamic media switching based on viewport breakpoints.
 * Works with MEDIA_CONFIG from media-config.js
 */

(function() {
    'use strict';

    // Breakpoint thresholds (match CSS breakpoints)
    const BREAKPOINT_LARGE = 890;  // > 890px = large (desktop)
    const BREAKPOINT_SMALL = 480;  // <= 480px = small (mobile)
    // Between 481-890px = medium (tablet)
    
    /**
     * Determine current breakpoint based on window width
     */
    function getBreakpoint() {
        const width = window.innerWidth;
        if (width > BREAKPOINT_LARGE) return 'large';
        if (width <= BREAKPOINT_SMALL) return 'small';
        return 'medium';
    }
    
    // Track current breakpoint state
    let currentBreakpoint = getBreakpoint();
    
    // Store carousel intervals for cleanup
    const carouselIntervals = new Map();
    
    // Different time intervals for carousel rotation
    const intervalTimes = [3000, 4000, 5000, 3500, 4500, 5500, 6000];

    /**
     * Initialize all responsive media elements
     */
    function initResponsiveMedia() {
        const mediaElements = document.querySelectorAll('[data-media-id]');
        
        mediaElements.forEach((element, index) => {
            const mediaId = element.getAttribute('data-media-id');
            const config = MEDIA_CONFIG[mediaId];
            
            if (!config) {
                console.warn(`No media config found for: ${mediaId}`);
                return;
            }
            
            // Set initial media based on current breakpoint
            updateElementMedia(element, config, currentBreakpoint, index);
        });
    }

    /**
     * Get media source for breakpoint with fallback
     * Falls back: medium -> large, small -> medium -> large
     */
    function getMediaSource(config, breakpoint) {
        if (config[breakpoint]) {
            return config[breakpoint];
        }
        // Fallback chain
        if (breakpoint === 'medium' && config['large']) {
            return config['large'];
        }
        if (breakpoint === 'small') {
            return config['medium'] || config['large'];
        }
        return config['large'];
    }

    /**
     * Update media for a single element
     */
    function updateElementMedia(element, config, breakpoint, index) {
        const mediaContainer = element.querySelector('.carousel') || element;
        const mediaSource = getMediaSource(config, breakpoint);
        
        if (!mediaSource) {
            console.warn(`No media source found for breakpoint: ${breakpoint}`);
            return;
        }
        
        if (config.type === 'carousel') {
            updateCarousel(element, mediaContainer, mediaSource, index);
        } else if (config.type === 'video') {
            updateVideo(element, mediaContainer, mediaSource);
        }
    }

    /**
     * Update carousel images
     */
    function updateCarousel(element, container, images, index) {
        // Clear existing interval
        if (carouselIntervals.has(element)) {
            clearInterval(carouselIntervals.get(element));
            carouselIntervals.delete(element);
        }
        
        // Get existing images or create new ones
        const existingImages = container.querySelectorAll('.carousel-image');
        
        // Update or create images
        images.forEach((src, i) => {
            if (existingImages[i]) {
                // Update existing image with fade
                const img = existingImages[i];
                if (img.src !== src && !img.src.endsWith(src)) {
                    img.style.opacity = '0';
                    setTimeout(() => {
                        img.src = src;
                        img.style.opacity = '';
                    }, 300);
                }
            } else {
                // Create new image
                const img = document.createElement('img');
                img.src = src;
                img.alt = element.querySelector('h3')?.textContent || 'Image';
                img.className = 'carousel-image' + (i === 0 ? ' active' : '');
                container.appendChild(img);
            }
        });
        
        // Remove extra images if new set is smaller
        while (existingImages.length > images.length) {
            existingImages[existingImages.length - 1].remove();
        }
        
        // Restart carousel rotation
        const carouselImages = container.querySelectorAll('.carousel-image');
        if (carouselImages.length > 1) {
            let currentIndex = 0;
            const intervalTime = intervalTimes[index % intervalTimes.length];
            
            const interval = setInterval(() => {
                carouselImages[currentIndex].classList.remove('active');
                currentIndex = (currentIndex + 1) % carouselImages.length;
                carouselImages[currentIndex].classList.add('active');
            }, intervalTime);
            
            carouselIntervals.set(element, interval);
        }
    }

    /**
     * Update video source
     */
    function updateVideo(element, container, videoSrc) {
        let video = container.querySelector('.grid-video');
        
        if (!video) {
            // Create video element if it doesn't exist
            video = document.createElement('video');
            video.className = 'grid-video';
            video.muted = true;
            video.loop = true;
            container.insertBefore(video, container.firstChild);
        }
        
        const source = video.querySelector('source');
        const currentSrc = source ? source.src : '';
        
        // Only update if source changed
        if (!currentSrc.endsWith(videoSrc)) {
            const wasPlaying = !video.paused;
            
            // Fade out
            video.style.opacity = '0';
            
            setTimeout(() => {
                if (source) {
                    source.src = videoSrc;
                } else {
                    const newSource = document.createElement('source');
                    newSource.src = videoSrc;
                    newSource.type = 'video/webm';
                    video.appendChild(newSource);
                }
                
                video.load();
                
                // Fade in and play
                video.style.opacity = '';
                if (wasPlaying) {
                    video.play().catch(err => {
                        console.log('Video autoplay prevented:', err);
                    });
                }
            }, 300);
        }
    }

    /**
     * Handle breakpoint change
     */
    function handleBreakpointChange() {
        const newBreakpoint = getBreakpoint();
        
        if (newBreakpoint !== currentBreakpoint) {
            currentBreakpoint = newBreakpoint;
            
            // Update all media elements
            const mediaElements = document.querySelectorAll('[data-media-id]');
            mediaElements.forEach((element, index) => {
                const mediaId = element.getAttribute('data-media-id');
                const config = MEDIA_CONFIG[mediaId];
                
                if (config) {
                    updateElementMedia(element, config, currentBreakpoint, index);
                }
            });
        }
    }

    /**
     * Set up breakpoint listeners using matchMedia (efficient)
     * Listens to both breakpoint thresholds
     */
    function setupBreakpointListener() {
        // Listen for large breakpoint (890px)
        const largeQuery = window.matchMedia(`(min-width: ${BREAKPOINT_LARGE + 1}px)`);
        // Listen for small breakpoint (480px)
        const smallQuery = window.matchMedia(`(max-width: ${BREAKPOINT_SMALL}px)`);
        
        // Modern browsers
        if (largeQuery.addEventListener) {
            largeQuery.addEventListener('change', handleBreakpointChange);
            smallQuery.addEventListener('change', handleBreakpointChange);
        } else {
            // Fallback for older browsers
            largeQuery.addListener(handleBreakpointChange);
            smallQuery.addListener(handleBreakpointChange);
        }
    }

    /**
     * Start all videos (called after hero overlay hides)
     */
    function startAllVideos() {
        const videos = document.querySelectorAll('[data-media-id] .grid-video');
        videos.forEach(video => {
            video.play().catch(err => {
                console.log('Video autoplay prevented:', err);
            });
        });
    }

    /**
     * Pause/resume videos based on page visibility
     */
    function setupVisibilityHandler() {
        document.addEventListener('visibilitychange', () => {
            const videos = document.querySelectorAll('[data-media-id] .grid-video');
            
            if (document.hidden) {
                videos.forEach(video => video.pause());
            } else {
                videos.forEach(video => {
                    video.play().catch(err => {
                        console.log('Video play prevented:', err);
                    });
                });
            }
        });
    }

    // Initialize when DOM is ready
    document.addEventListener('DOMContentLoaded', () => {
        initResponsiveMedia();
        setupBreakpointListener();
        setupVisibilityHandler();
        
        // Start videos after hero overlay (5.5 seconds)
        setTimeout(startAllVideos, 5500);
    });

    // Expose for debugging if needed
    window.ResponsiveMedia = {
        refresh: initResponsiveMedia,
        getCurrentBreakpoint: () => currentBreakpoint
    };

})();
