# Rose Petal Romance

Create a romantic anniversary website with a deep red and rose color palette. The design should be emotional, elegant, and mobile-first optimized.

STRUCTURE & FLOW:

1. Loading Screen - Animated floating rose petals with romantic quote

2. PIN Entry Screen - Secret password unlock (6-digit code with hint)

3. Hero Section - Large romantic title with couple names and elegant script font

4. Days Together Counter - Live counter showing days/hours/minutes since relationship started

5. Memory Timeline - Vertical timeline with milestone dates and descriptions, scroll-triggered reveals

6. Heart-Shaped Photo Gallery - Multiple photos arranged in heart formation (NO captions)

7. Message Reveals - 3-4 heartfelt message cards that fade in smoothly as user scrolls

8. Final Section - Closing romantic message with floating hearts animation

9. Background Music Player - Sticky music control with play/pause and mute toggle

DESIGN REQUIREMENTS:

- Color Palette: Deep red (#8B0000, #DC143C), rose (#FF6B9D), cream (#FFF5EE), gold accents (#FFD700)

- Fonts: Use Google Fonts - "Great Vibes" or "Parisienne" for titles, "Poppins" for body text

- Background: Soft gradient from deep rose to cream with subtle texture

- Floating Elements: ABUNDANT continuous animated rose petals throughout entire page (see detailed specs below)

- Smooth Animations: Fade-in, slide-up effects on scroll using Framer Motion or CSS keyframes

- Mobile Responsive: Perfect display on 320px-768px screens

PETAL ANIMATION SYSTEM (CRITICAL - SIGNATURE FEATURE):

Create a multi-layered petal animation system with ABUNDANCE:

Layer 1 - Background Petals (20-25 petals):

- Emoji: 🌹 (rose)

- Size: Large (30-40px)

- Speed: Very slow (20-30s animation duration)

- Opacity: 0.15-0.25

- Movement: Gentle vertical fall with subtle horizontal drift

- Blur: 1-2px for depth

Layer 2 - Mid-ground Petals (25-30 petals):

- Emoji: 🌺 🌸 💐

- Size: Medium (20-28px)

- Speed: Medium (15-20s animation duration)

- Opacity: 0.3-0.5

- Movement: Diagonal fall with slight rotation and swing

- Mix of different petal types for variety

Layer 3 - Foreground Petals (15-20 petals):

- Emoji: 🌹 🥀 💮

- Size: Small to medium (15-25px)

- Speed: Faster (10-15s animation duration)

- Opacity: 0.5-0.7

- Movement: More dynamic - swirling, rotating, floating up occasionally

- Sharp, no blur

Special Effect Petals:

- 10-15 petals that float UPWARD (reverse gravity)

- 5-8 petals with spinning/rotation animation

- 5-8 petals with horizontal drift across screen

Total Petals: 70-90+ petals continuously animating

Animation Technique:

- Use CSS keyframes with staggered animation-delay for each petal

- Randomize starting positions across full width

- Vary animation duration and easing for organic feel

- Use transform: translate3d() for GPU acceleration

- Add subtle rotate() and scale() for realism

- Create infinite loop with seamless restart

- Position: fixed layer that stays visible during scroll

Performance Optimization:

- Use will-change: transform on petal container

- Limit to 90 petals max to maintain 60fps on mobile

- Use CSS animations only (no JavaScript animation loops)

- Reduce petal count slightly on screens <400px wide

Petal Color Variations:

- Mix of red, pink, and rose tones

- Some darker (#8B0000) for depth

- Some lighter (#FFB6D9) for highlights

- Occasional gold accent petals (#FFD700)

INTERACTIVE FEATURES:

- PIN Entry: 4-digit input with subtle shake animation on wrong entry, smooth transition to main content when correct

- Days Counter: Real-time updating counter with elegant number formatting

- Timeline: Scroll-triggered animations - each milestone appears with fade + slide effect

- Heart Gallery: Photos arranged in heart shape, hover effects with subtle scale, click to enlarge in lightbox

- Message Cards: Staggered scroll reveals, each card slides up and fades in at different scroll positions

- Music Player: Autoplay on PIN unlock (with user interaction), visible mute button, floating bottom-right position

HEART-SHAPED PHOTO GALLERY SPECS:

- Total Photos: 15-20 small circular/rounded photos

- Arrangement: Position photos using CSS to form a heart outline shape

- Photo Size: Small thumbnails (60-80px on mobile, 100-120px on desktop)

- Spacing: Tight clustering to clearly show heart shape

- Effects: Subtle hover scale (1.1x), smooth transitions

- Click Action: Open full-size image in elegant lightbox overlay

- NO CAPTIONS - Let the heart shape speak for itself

- Center the heart formation on the page with generous padding

- Add subtle glow/shadow around the heart formation for depth

Heart Formation Pattern (use CSS Grid or absolute positioning):

- Top curve left: 3-4 photos

- Top curve right: 3-4 photos

- Upper sides: 2-3 photos each

- Middle body: 3-4 photos

- Lower taper: 2-3 photos each

- Bottom point: 1 photo

On mobile, scale down but maintain heart shape proportions.

TECHNICAL SPECS:

- Single-page application with smooth scroll behavior

- Lazy load images for performance

- Add loading skeleton for images

- Optimize animations for 60fps on mobile devices

- Include customization constants at top of code (names, dates, colors, messages, photo URLs)

- Petal animation layer should be a separate fixed-position component

CONFIG SECTION (easy customization):

{

  coupleName1: "Name 1",

  coupleName2: "Name 2",

  pinCode: "1234",

  pinHint: "Our first date (MMDD)",

  relationshipStartDate: "2024-01-15",

  heroTitle: "Happy Anniversary",

  heroSubtitle: "To the love of my life",

  musicURL: "/music.mp3",

  // Petal animation settings

  petalSettings: {

    enabled: true,

    count: 80, // Adjust between 50-90

    reducedMotion: false // Set true to respect prefers-reduced-motion

  },

  timelineEvents: [

    { date: "Jan 15, 2024", title: "First Date", description: "..." },

    { date: "Feb 14, 2024", title: "First Valentine's", description: "..." },

    { date: "Apr 20, 2024", title: "First Trip", description: "..." },

    { date: "Jun 10, 2024", title: "Six Months", description: "..." }

  ],

  heartPhotos: [

    "/photo1.jpg",

    "/photo2.jpg",

    "/photo3.jpg",

    "/photo4.jpg",

    "/photo5.jpg",

    "/photo6.jpg",

    "/photo7.jpg",

    "/photo8.jpg",

    "/photo9.jpg",

    "/photo10.jpg",

    "/photo11.jpg",

    "/photo12.jpg",

    "/photo13.jpg",

    "/photo14.jpg",

    "/photo15.jpg",

    "/photo16.jpg",

    "/photo17.jpg",

    "/photo18.jpg"

  ],

  messages: [

    "Every moment with you feels like a beautiful dream...",

    "You are my today and all of my tomorrows...",

    "Thank you for being my partner in everything...",

    "With you, I've found my forever home..."

  ]

}

STYLE INSPIRATION:

- Elegant luxury aesthetic with romantic warmth

- Think: candlelight dinner, rose petals scattered everywhere, love letters

- Emotional but not overly cute - sophisticated romance

- Smooth, cinematic animations

- High-end wedding website aesthetic

- The feeling of walking through a garden in full bloom

MUST-HAVE ELEMENTS:

✓ ABUNDANT floating rose petals animation (70-90 petals, multi-layered, continuous)

✓ Smooth scroll-triggered animations

✓ Heart-shaped photo arrangement (15-20 photos, no captions)

✓ Real-time days counter with elegant formatting

✓ PIN entry with error handling

✓ Background music with controls

✓ Mobile-first responsive design

✓ Fast load time (<2 seconds) despite many petals

✓ Lightbox for full-size photo viewing

✓ GPU-accelerated animations for smooth 60fps

PRIORITY: The petal animation is the signature feature that makes this template viral-worthy. It should feel like being immersed in a romantic garden with petals gently falling all around. This is what customers screenshot and share on TikTok.

Make it feel like opening a digital love letter in a garden of roses - romantic, intimate, and absolutely unforgettable. The abundance of petals should create an immersive, dreamlike atmosphere.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/06c5b52f-b11d-449e-b7d7-9f6474087d62).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
