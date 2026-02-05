# TODO: Wedding Cinema Updates

## Tasks:
- [x] Update src/data.js - Change videoUrl to Dailymotion with autoplay for Wedding Cinema (id: 4)
- [x] Update src/data.js - Remove gallery items for Wedding Cinema (id: 4)
- [x] Update src/components/ProjectModal/ProjectModal.jsx - Hide Gallery tab when no gallery images
- [x] Update src/data.js - Add videoUrls array for video slider support
- [x] Update src/components/ProjectModal/ProjectModal.jsx - Add video slider functionality with multiple videos
- [x] Add gallery videos to Wedding Cinema (id: 4) - Add video thumbnails to gallery
- [x] Update ProjectModal.jsx - Support video thumbnails in gallery tab

---
## Summary of Changes

### 1. Created Video Thumbnails
Created 4 SVG video thumbnails for Wedding Cinema gallery:
- `public/assets/video-gallery/video-thumb1.svg` - Cinematic Teaser (0:45)
- `public/assets/video-gallery/video-thumb2.svg` - Full Ceremony (45:00)
- `public/assets/video-gallery/video-thumb3.svg` - Reception Highlights (5:30)
- `public/assets/video-gallery/video-thumb4.svg` - Love Story (3:15)

### 2. Updated src/data.js
- Imported video thumbnail images
- Updated Wedding Cinema (id: 4):
  - Added 4 video URLs to `videoUrls` array (Dailymotion videos)
  - Added new gallery array with video items containing:
    - `type: 'video'` to identify video items
    - `src`: thumbnail image path
    - `videoIndex`: index of video in videoUrls array
    - `title`: video title
    - `duration`: video duration

### 3. Updated src/components/ProjectModal/ProjectModal.jsx
- Enhanced `renderGalleryTab()` function to support both:
  - **Video Gallery Grid**: When gallery contains video items (type: 'video')
    - Displays 2-column grid of video thumbnails
    - Each thumbnail has play button overlay
    - Duration badge in bottom-right corner
    - Video number badge in top-left corner
    - Title and "Click to play" text below each thumbnail
    - Click triggers video playback and switches to video tab
    
  - **Regular Image Gallery**: When gallery contains regular images
    - Main image display with navigation arrows
    - Thumbnail strip for navigation
    - Image counter

## Usage
When user clicks on Wedding Cinema project:
1. Video tab shows main video with slider navigation
2. Gallery tab shows 4 video thumbnails in a grid
3. Clicking any thumbnail automatically:
   - Sets the correct video index
   - Switches to video tab
   - Starts playing the selected video

## Video URLs
- Video 1: https://www.dailymotion.com/embed/video/x9yliiy?autoplay=1
- Video 2: https://www.dailymotion.com/embed/video/x9ylgne?autoplay=1
- Video 3: https://www.dailymotion.com/embed/video/x9yllve?autoplay=1
- Video 4: https://www.dailymotion.com/embed/video/x9ylnja?autoplay=1
- Video 5: https://www.dailymotion.com/embed/video/x9ylpi8?autoplay=1 (Full Cinema Wedding - NEW)

