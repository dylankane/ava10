/**
 * Media Configuration for Responsive Grid Elements
 * 
 * Each entry defines media sources for different breakpoints.
 * Update file paths here to change media across the site.
 * 
 * Breakpoints (matching CSS):
 * - large: > 890px (desktop - multi-column auto-fit grid)
 * - medium: 481px - 890px (tablet - 2-column grid)
 * - small: <= 480px (mobile - single column grid)
 * 
 * Structure:
 * - type: 'carousel' | 'video'
 * - large/medium/small: array of image paths OR single video path
 * 
 * Note: If you only need 2 versions, you can omit 'medium' and it will
 * fall back to 'large' for screens > 480px.
 */

const MEDIA_CONFIG = {

    // Food Photography - Carousel
    // Small - 1x1 - Square
    // Medium - 1x1 - Square
    // Large - 1x1 - Square
    'food-photography': {
        type: 'carousel',
        large: [
            '../assets/images/food-1.jpg',
            '../assets/images/food-2.jpg',
            '../assets/images/food-3.jpg'
        ],
        medium: [
            '../assets/images/food-1.jpg',
            '../assets/images/food-2.jpg',
            '../assets/images/food-3.jpg'
        ],
        small: [
            '../assets/images/food-1.jpg',
            '../assets/images/food-2.jpg',
            '../assets/images/food-3.jpg'
        ]
    },

    // Food Videography - Video
    // Small - 1x1 - Square
    // Medium - 1x2 - Portrait
    // Large - 1x2 - Portrait
    'food-videography': {
        type: 'video',
        large: '../assets/videos/experience-vid.webm',
        medium: '../assets/videos/experience-vid.webm',
        small: '../assets/videos/experience-vid.webm'
    },

    // Photography - Carousel
    // Small - 1x1 - Square
    // Medium - 1x1 - Square
    // Large - 1x1 - Square
    'photography': {
        type: 'carousel',
        large: [
            '../assets/images/photography-1.jpg',
            '../assets/images/photography-2.jpg',
            '../assets/images/photography-3.jpg'
        ],
        medium: [
            '../assets/images/photography-1.jpg',
            '../assets/images/photography-2.jpg',
            '../assets/images/photography-3.jpg'
        ],
        small: [
            '../assets/images/photography-1.jpg',
            '../assets/images/photography-2.jpg',
            '../assets/images/photography-3.jpg'
        ]
    },

    // Drone Videos - Video
    // Small - 1x1 - Square
    // Medium - 2x1 - Landscape
    // Large - 2x1 - Landscape
    'drone': {
        type: 'video',
        large: '../assets/videos/location-vid.webm',
        medium: '../assets/videos/location-vid.webm',
        small: '../assets/videos/location-vid.webm'
    },

    // Videography - Video
    // Small - 1x1 - Square
    // Medium - 1x1 - Square
    // Large - 1x1 - Square
    'videography': {
        type: 'video',
        large: '../assets/videos/15170714-uhd_3840_2160_60fps.webm',
        medium: '../assets/videos/15170714-uhd_3840_2160_60fps.webm',
        small: '../assets/videos/15170714-uhd_3840_2160_60fps.webm'
    },

    // 360 Photography - Carousel
    // Small - 1x1 - Square
    // Medium - 1x1 - Square
    // Large - 1x1 - Square
    '360-photos': {
        type: 'carousel',
        large: [
            '../assets/images/360-1.jpg',
            '../assets/images/360-2.jpg'
        ],
        medium: [
            '../assets/images/360-1.jpg',
            '../assets/images/360-2.jpg'
        ],
        small: [
            '../assets/images/360-1.jpg',
            '../assets/images/360-2.jpg'
        ]
    },

    // YouTube Production - Video
    // Small - 1x1 - Square
    // Medium - 1x1 - Square
    // Large - 1x1 - Square
    'youtube': {
        type: 'video',
        large: '../assets/videos/2894881-uhd_3840_2160_24fps.webm',
        medium: '../assets/videos/2894881-uhd_3840_2160_24fps.webm',
        small: '../assets/videos/2894881-uhd_3840_2160_24fps.webm'
    },

    // Audio Engineering - Carousel
    // Small - 1x1 - Square
    // Medium - 1x2 - Portrait
    // Large - 1x2 - Portrait
    'audio': {
        type: 'carousel',
        large: [
            '../assets/images/audio-1.jpg',
            '../assets/images/audio-2.jpg'
        ],
        medium: [
            '../assets/images/audio-1.jpg',
            '../assets/images/audio-2.jpg'
        ],
        small: [
            '../assets/images/audio-1.jpg',
            '../assets/images/audio-2.jpg'
        ]
    },

    // Real Estate Photography - Carousel
    // Small - 1x1 - Square
    // Medium - 2x1 - Landscape
    // Large - 2x1 - Landscape
    'real-estate-photo': {
        type: 'carousel',
        large: [
            '../assets/images/real-estate-1.jpg',
            '../assets/images/real-estate-2.jpg',
            '../assets/images/real-estate-3.jpg'
        ],
        medium: [
            '../assets/images/real-estate-1.jpg',
            '../assets/images/real-estate-2.jpg',
            '../assets/images/real-estate-3.jpg'
        ],
        small: [
            '../assets/images/real-estate-1.jpg',
            '../assets/images/real-estate-2.jpg',
            '../assets/images/real-estate-3.jpg'
        ]
    },

    // Real Estate Videography - Video
    // Small - 1x1 - Square
    // Medium - 1x1 - Square
    // Large - 1x1 - Square
    'real-estate-video': {
        type: 'video',
        large: '../assets/videos/real-estate-video.webm',
        medium: '../assets/videos/real-estate-video.webm',
        small: '../assets/videos/real-estate-video.webm'
    },

    // Product Photography - Carousel
    // Small - 1x1 - Square
    // Medium - 1x1 - Square
    // Large - 1x1 - Square
    'product': {
        type: 'carousel',
        large: [
            '../assets/images/product-1.jpg',
            '../assets/images/product-2.jpg',
            '../assets/images/product-3.png'
        ],
        medium: [
            '../assets/images/product-1.jpg',
            '../assets/images/product-2.jpg',
            '../assets/images/product-3.png'
        ],
        small: [
            '../assets/images/product-1.jpg',
            '../assets/images/product-2.jpg',
            '../assets/images/product-3.png'
        ]
    },

    // AI Image Enhancement - Carousel
    // Small - 1x1 - Square
    // Medium - 1x2 - Portrait
    // Large - 1x2 - Portrait
    'ai-image': {
        type: 'carousel',
        large: [
            '../assets/images/ai-image.jpg',
            '../assets/images/ai-image-1.jpg'
        ],
        medium: [
            '../assets/images/ai-image.jpg',
            '../assets/images/ai-image-1.jpg'
        ],
        small: [
            '../assets/images/ai-image.jpg',
            '../assets/images/ai-image-1.jpg'
        ]
    },

    // Web Media Content - Video
    // Small - 1x1 - Square
    // Medium - 1x1 - Square
    // Large - 1x1 - Square
    'web-media': {
        type: 'video',
        large: '../assets/videos/webcontent-1.webm',
        medium: '../assets/videos/webcontent-1.webm',
        small: '../assets/videos/webcontent-1.webm'
    },

    // AI Audio Enhancement - Carousel
    // Small - 1x1 - Square
    // Medium - 1x1 - Square
    // Large - 1x1 - Square
    'ai-audio': {
        type: 'carousel',
        large: [
            '../assets/images/ai-audio-1.png',
            '../assets/images/audio.png'
        ],
        medium: [
            '../assets/images/ai-audio-1.png',
            '../assets/images/audio.png'
        ],
        small: [
            '../assets/images/ai-audio-1.png',
            '../assets/images/audio.png'
        ]
    },

    // AI Video - Video
    // Small - 1x1 - Square
    // Medium - 2x1 - Landscape
    // Large - 2x1 - Landscape
    'ai-video': {
        type: 'video',
        large: '../assets/videos/ai-video.webm',
        medium: '../assets/videos/ai-video.webm',
        small: '../assets/videos/ai-video.webm'
    },

    // Portrait Photography - Carousel
    // Small - 1x1 - Square
    // Medium - 1x1 - Square
    // Large - 2x1 - Landscape
    'portrait': {
        type: 'carousel',
        large: [
            '../assets/images/portrait-1.jpg',
            '../assets/images/portrait-2.jpg'
        ],
        medium: [
            '../assets/images/portrait-1.jpg',
            '../assets/images/portrait-2.jpg'
        ],
        small: [
            '../assets/images/portrait-1.jpg',
            '../assets/images/portrait-2.jpg'
        ]
    }
};

// Export for use in responsive-media.js
if (typeof module !== 'undefined' && module.exports) {
    module.exports = MEDIA_CONFIG;
}
