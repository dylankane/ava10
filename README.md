# AVA 10 - Audio Visual Experts Website

A modern, responsive website showcasing audio visual services including photography, videography, and multimedia production.

## Features

### Hero Overlay
- Full-screen semi-transparent overlay on page load
- Company name "ava 10" and subtitle "audio visual experts"
- Auto-dismisses after 5 seconds
- Manual close button (×) in top-right corner

### Navigation
- Fixed navbar with logo on left, language selector (en|es) in center, hamburger menu on right
- Slide-in navigation menu from the right
- Responsive hamburger icon animation

### Services Grid
- Dynamic grid layout with various sized tiles (large, wide, portrait, square, medium)
- 16 service categories displayed
- Responsive grid that adapts to screen size (desktop, tablet, mobile)

### Interactive Elements
- **Carousel Items**: Photography services with auto-rotating images at different intervals
- **Video Items**: Video services with intelligent auto-play system
  - Videos play one at a time in rotation
  - Hovering over a video square starts playback
  - Pauses current video and resumes queue on unhover
- **Hover Effects**: Overlay with service title appears on hover
- **Click Handlers**: Ready for future navigation to service detail pages

## File Structure

```
ava10/
├── en/
│   └── index.html          # Main homepage
├── assets/
│   ├── css/
│   │   └── style.css       # All styles
│   ├── js/
│   │   └── main.js         # Interactive functionality
│   ├── images/             # Add your images here
│   └── videos/             # Add your videos here
└── README.md
```

## Adding Your Content

### Images
Place your images in `/assets/images/` with the following naming convention:
- `photography-1.jpg`, `photography-2.jpg`, `photography-3.jpg`
- `real-estate-1.jpg`, `real-estate-2.jpg`, `real-estate-3.jpg`
- `food-1.jpg`, `food-2.jpg`, `food-3.jpg`
- `website-1.jpg`, `website-2.jpg`, `website-3.jpg`
- `360-1.jpg`, `360-2.jpg`
- `audio-1.jpg`, `audio-2.jpg`
- `conference-1.jpg`, `conference-2.jpg`, `conference-3.jpg`
- `ai-1.jpg`, `ai-2.jpg`, `ai-3.jpg`
- `product-1.jpg`, `product-2.jpg`
- `corporate-1.jpg`, `corporate-2.jpg`
- `portrait-1.jpg`, `portrait-2.jpg`

### Videos
Place your videos in `/assets/videos/` with the following names:
- `drone-sample.mp4`
- `youtube-sample.mp4`
- `ai-video-sample.mp4`
- `event-sample.mp4`
- `timelapse-sample.mp4`

**Note**: Videos should be optimized for web (compressed, reasonable file size) and in MP4 format.

## Services Included

1. **Photography** - General photography services
2. **Real Estate Photography** - Property and architectural photography
3. **Food Photography** - Culinary and restaurant photography
4. **Drone Videos** - Aerial videography
5. **Website Photography** - Digital content photography
6. **360° Photography** - Immersive panoramic photos
7. **YouTube Production** - Video content creation
8. **Audio Engineering** - Sound design and mixing
9. **Conference AV Setup** - Complete audio visual solutions
10. **AI Video Production** - AI-generated video content
11. **AI Image Generation** - AI-created imagery
12. **Product Photography** - Commercial product shots
13. **Event Videography** - Special events coverage
14. **Corporate Videos** - Business and promotional videos
15. **Time Lapse** - Time-lapse videography
16. **Portrait Photography** - Professional portraits

## Customization

### Changing Service Titles
Edit the `<h3>` tags within `.grid-overlay` elements in `index.html`

### Adjusting Grid Layout
Modify grid item classes in `index.html`:
- `grid-item-large` - 2x2 grid cells
- `grid-item-wide` - 2x1 grid cells
- `grid-item-portrait` - 1x2 grid cells
- `grid-item-square` - 1x1 grid cells
- `grid-item-medium` - 1x1 grid cells

### Carousel Timing
Edit the `intervalTimes` array in `main.js` to change carousel rotation speeds

### Video Auto-Play Timing
Modify the interval value (8000ms) in the `startVideoAutoPlay()` function in `main.js`

### Hero Overlay Duration
Change the timeout value (5000ms) in `main.js` where `heroTimeout` is defined

## Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- Responsive design for mobile, tablet, and desktop
- CSS Grid and Flexbox layout
- ES6 JavaScript

## Next Steps

1. Add your actual images and videos to the assets folders
2. Wire up the language selector functionality
3. Create individual service detail pages
4. Add navigation links to service pages
5. Implement contact form
6. Add SEO meta tags
7. Optimize images and videos for web performance

## Development

To view the website:
1. Open `en/index.html` in a web browser
2. Or use a local development server for best results

## Notes

- The grid is designed to be larger than 2 viewports on desktop (200vh minimum)
- On mobile devices, the grid expands to ensure all content is visible
- Videos are muted by default for autoplay compatibility
- The page uses modern CSS features like CSS Grid, clamp(), and backdrop-filter
