// ===================================
// FLOATING HEARTS BACKGROUND
// ===================================

/**
 * Creates floating hearts in the background
 * Hearts appear at random positions and float upward
 */
function createFloatingHearts() {
    const heartsContainer = document.getElementById('heartsContainer');
    const heartSymbols = ['💕', '💖', '💗', '💓', '💝', '❤️'];
    
    // Create 15 hearts
    for (let i = 0; i < 15; i++) {
        const heart = document.createElement('div');
        heart.className = 'heart';
        heart.textContent = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
        
        // Random horizontal position
        heart.style.left = Math.random() * 100 + '%';
        
        // Random animation delay for staggered effect
        heart.style.animationDelay = Math.random() * 8 + 's';
        
        // Random animation duration for variety
        heart.style.animationDuration = (Math.random() * 4 + 6) + 's';
        
        heartsContainer.appendChild(heart);
    }
}

// ===================================
// SCROLL REVEAL ANIMATIONS
// ===================================

/**
 * Reveals elements with fade-in animation as user scrolls
 * Checks if elements are in viewport and adds 'revealed' class
 */
function revealOnScroll() {
    const reveals = document.querySelectorAll('.scroll-reveal');
    
    reveals.forEach(element => {
        const windowHeight = window.innerHeight;
        const elementTop = element.getBoundingClientRect().top;
        const revealPoint = 100; // Trigger point in pixels from bottom
        
        // If element is in viewport, reveal it
        if (elementTop < windowHeight - revealPoint) {
            element.classList.add('revealed');
        }
    });
}

// ===================================
// NO BUTTON AVOIDANCE LOGIC
// ===================================

/**
 * Makes the "No" button run away from the cursor
 * Button moves to random position when user tries to click it
 */
function setupNoButtonAvoidance() {
    const noBtn = document.getElementById('noBtn');
    let isAvoiding = false;
    
    // When user hovers over the NO button
    noBtn.addEventListener('mouseenter', () => {
        moveButtonRandomly();
    });
    
    // For touch devices - when user tries to tap
    noBtn.addEventListener('touchstart', (e) => {
        e.preventDefault();
        moveButtonRandomly();
    });
    
    /**
     * Moves the NO button to a random position on screen
     */
    function moveButtonRandomly() {
        // Add avoiding class for fixed positioning
        noBtn.classList.add('avoiding');
        
        // Get viewport dimensions
        const viewportWidth = window.innerWidth;
        const viewportHeight = window.innerHeight;
        const buttonWidth = noBtn.offsetWidth;
        const buttonHeight = noBtn.offsetHeight;
        
        // Calculate random position (ensuring button stays in viewport)
        const maxX = viewportWidth - buttonWidth - 20;
        const maxY = viewportHeight - buttonHeight - 20;
        
        const randomX = Math.random() * maxX;
        const randomY = Math.random() * maxY;
        
        // Apply new position
        noBtn.style.left = randomX + 'px';
        noBtn.style.top = randomY + 'px';
    }
}

// ===================================
// YES BUTTON - SHOW FINAL SCREEN
// ===================================

/**
 * Handles the YES button click
 * Shows the final congratulations screen with confetti
 */
function setupYesButton() {
    const yesBtn = document.getElementById('yesBtn');
    const finalScreen = document.getElementById('finalScreen');
    
    yesBtn.addEventListener('click', () => {
        // Show the final screen
        finalScreen.classList.add('show');
        
        // Create confetti animation
        createConfetti();
        
        // Optional: Play success sound here if you add audio
        // const successSound = new Audio('success.mp3');
        // successSound.play();
    });
}

// ===================================
// CONFETTI ANIMATION
// ===================================

/**
 * Creates falling confetti/hearts effect
 * Multiple colored elements fall from top of screen
 */
function createConfetti() {
    const confettiContainer = document.getElementById('confettiContainer');
    const colors = ['#ff6b9d', '#ffc4d6', '#fff', '#ffb3d9', '#ff85b3'];
    const symbols = ['❤️', '💕', '💖', '💗', '✨'];
    
    // Create 50 confetti pieces
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        
        // Randomly choose between colored squares and heart symbols
        if (Math.random() > 0.5) {
            confetti.className = 'confetti';
            confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.width = Math.random() * 10 + 5 + 'px';
            confetti.style.height = confetti.style.width;
        } else {
            confetti.textContent = symbols[Math.floor(Math.random() * symbols.length)];
            confetti.style.fontSize = Math.random() * 20 + 15 + 'px';
        }
        
        // Random horizontal position
        confetti.style.left = Math.random() * 100 + '%';
        
        // Random animation delay
        confetti.style.animationDelay = Math.random() * 3 + 's';
        
        // Random animation duration
        confetti.style.animationDuration = Math.random() * 3 + 2 + 's';
        
        confetti.style.position = 'absolute';
        confetti.style.animation = 'confettiFall 3s linear infinite';
        
        confettiContainer.appendChild(confetti);
    }
}

// ===================================
// OPTIONAL: PHOTO GALLERY SLIDER
// ===================================

/**
 * Sets up image slider functionality (if gallery is enabled)
 * Uncomment the gallery section in HTML to use this
 */
function setupGallerySlider() {
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const images = document.querySelectorAll('.gallery-img');
    
    // Only run if gallery elements exist
    if (!prevBtn || !nextBtn || images.length === 0) return;
    
    let currentIndex = 0;
    
    /**
     * Shows image at specified index
     */
    function showImage(index) {
        // Remove active class from all images
        images.forEach(img => img.classList.remove('active'));
        
        // Add active class to current image
        images[index].classList.add('active');
    }
    
    // Previous button click
    prevBtn.addEventListener('click', () => {
        currentIndex = (currentIndex - 1 + images.length) % images.length;
        showImage(currentIndex);
    });
    
    // Next button click
    nextBtn.addEventListener('click', () => {
        currentIndex = (currentIndex + 1) % images.length;
        showImage(currentIndex);
    });
    
    // Keyboard navigation (left/right arrows)
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') {
            currentIndex = (currentIndex - 1 + images.length) % images.length;
            showImage(currentIndex);
        } else if (e.key === 'ArrowRight') {
            currentIndex = (currentIndex + 1) % images.length;
            showImage(currentIndex);
        }
    });
}

// ===================================
// OPTIONAL: BACKGROUND MUSIC TOGGLE
// ===================================

/**
 * Handles background music play/pause (if music is enabled)
 * Uncomment the audio section in HTML to use this
 */
function setupMusicToggle() {
    const musicToggle = document.getElementById('musicToggle');
    const bgMusic = document.getElementById('bgMusic');
    
    // Only run if music elements exist
    if (!musicToggle || !bgMusic) return;
    
    let isPlaying = false;
    
    musicToggle.addEventListener('click', () => {
        if (isPlaying) {
            bgMusic.pause();
            musicToggle.textContent = '🔇';
            isPlaying = false;
        } else {
            // Unmute and play
            bgMusic.muted = false;
            bgMusic.play();
            musicToggle.textContent = '🔊';
            isPlaying = true;
        }
    });
}

// ===================================
// SMOOTH SCROLL FOR NAVIGATION
// ===================================

/**
 * Enables smooth scrolling to sections
 * (Useful if you add a navigation menu)
 */
function setupSmoothScroll() {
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
}

// ===================================
// INITIALIZE EVERYTHING
// ===================================

/**
 * Main initialization function
 * Runs when the page loads
 */
function init() {
    // Create floating hearts background
    createFloatingHearts();
    
    // Set up scroll-based animations
    window.addEventListener('scroll', revealOnScroll);
    
    // Reveal elements that are already in view on page load
    revealOnScroll();
    
    // Set up the NO button avoidance behavior
    setupNoButtonAvoidance();
    
    // Set up the YES button to show final screen
    setupYesButton();
    
    // Set up optional features (if enabled in HTML)
    setupGallerySlider();
    setupMusicToggle();
    setupSmoothScroll();
    
    console.log('💕 Valentine\'s Day website initialized successfully!');
}

// Run initialization when DOM is fully loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    // DOM is already loaded
    init();
}

// ===================================
// PERFORMANCE OPTIMIZATION
// ===================================

/**
 * Throttle function to limit how often scroll handler runs
 * Improves performance on slower devices
 */
function throttle(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Apply throttling to scroll event (runs every 100ms instead of constantly)
window.addEventListener('scroll', throttle(revealOnScroll, 100));