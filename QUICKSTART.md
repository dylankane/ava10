# Quick Start Guide - AVA 10 Website

## Getting Started in 3 Steps

### Step 1: Generate Placeholder Images
1. Open `create-placeholders.html` in your web browser
2. Click "Generate All Placeholder Images"
3. Allow your browser to download all images (you may need to allow multiple downloads)
4. Save all downloaded images to the `/assets/images/` folder

### Step 2: Add Video Files (Optional)
- Add your video files to `/assets/videos/` folder
- Required filenames:
  - `drone-sample.mp4`
  - `youtube-sample.mp4`
  - `ai-video-sample.mp4`
  - `event-sample.mp4`
  - `timelapse-sample.mp4`
- See `/assets/videos/README.md` for video specifications and free stock resources

### Step 3: View Your Website
1. Open `/en/index.html` in your web browser
2. Or use a local development server:
   ```bash
   # Using Python
   python -m http.server 8000
   
   # Using Node.js (http-server)
   npx http-server
   
   # Using PHP
   php -S localhost:8000
   ```
3. Navigate to `http://localhost:8000/en/index.html`

## What You'll See

### On Page Load:
- **Hero Overlay** appears with "ava 10" and "audio visual experts"
- Automatically disappears after 5 seconds
- Can be closed manually with the × button

### Navigation:
- **Logo** on the left: "ava 10"
- **Language Selector** in center: en|es (not functional yet)
- **Hamburger Menu** on right: Opens navigation panel

### Main Content:
- **Grid of Services**: 16 different service tiles
- **Hover Effects**: Service titles appear when hovering
- **Carousels**: Photography tiles rotate through images automatically
- **Videos**: Video tiles auto-play one at a time (when video files are added)

## Customization Quick Tips

### Change Hero Overlay Duration
Edit `main.js` line 8:
```javascript
}, 5000); // Change 5000 to desired milliseconds
```

### Change Service Titles
Edit `index.html` - find the `<h3>` tags inside `.grid-overlay` divs

### Adjust Grid Layout
In `index.html`, change grid item classes:
- `grid-item-large` = 2×2 squares
- `grid-item-wide` = 2×1 rectangle
- `grid-item-portrait` = 1×2 tall
- `grid-item-square` = 1×1 square

### Change Colors
Edit `style.css` at the top (`:root` section):
```css
--bg-dark: #1a1a1a;      /* Background color */
--text-light: #ffffff;    /* Text color */
--accent: #ff6b35;        /* Accent color */
```

## Troubleshooting

### Images Not Showing?
- Check that images are in `/assets/images/` folder
- Check that filenames match exactly (case-sensitive)
- Open browser console (F12) to see any errors

### Videos Not Playing?
- Ensure videos are in MP4 format
- Check that files are in `/assets/videos/` folder
- Some browsers block autoplay - try clicking on a video tile

### Hero Overlay Not Disappearing?
- Check browser console for JavaScript errors
- Ensure `main.js` is loading correctly
- Try manually clicking the × button

### Menu Not Opening?
- Check that JavaScript is enabled
- Look for errors in browser console (F12)
- Try refreshing the page

## Browser Testing

Test in multiple browsers:
- ✅ Chrome/Edge (Recommended)
- ✅ Firefox
- ✅ Safari
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## Next Steps

1. ✅ Generate placeholder images
2. ✅ Test the website locally
3. ⬜ Replace placeholders with your actual images
4. ⬜ Add your video files
5. ⬜ Customize service titles
6. ⬜ Adjust colors and styling to match your brand
7. ⬜ Create individual service pages
8. ⬜ Wire up navigation links
9. ⬜ Implement language selector
10. ⬜ Add contact form
11. ⬜ Deploy to web hosting

## Need Help?

Common questions answered in `README.md`

Enjoy building your AVA 10 website! 🎬📸
