// ========================================
// CONFETTI CELEBRATION FUNCTION
// ========================================

function celebrate() {
    // Duration of confetti
    const duration = 4000;
    const end = Date.now() + duration;
    
    // Color palette for confetti
    const colors = ['#FCEACA', '#FBD9CD', '#D4DCD1', '#F1BC52', '#543618'];
    
    // Continuous confetti from both sides
    (function frame() {
        // Left side confetti
        confetti({
            particleCount: 3,
            angle: 60,
            spread: 55,
            origin: { x: 0, y: 0.6 },
            colors: colors
        });
        
        // Right side confetti
        confetti({
            particleCount: 3,
            angle: 120,
            spread: 55,
            origin: { x: 1, y: 0.6 },
            colors: colors
        });
        
        if (Date.now() < end) {
            requestAnimationFrame(frame);
        }
    }());
    
    // Big center explosion
    confetti({
        particleCount: 100,
        spread: 100,
        origin: { y: 0.5 },
        colors: colors,
        ticks: 200
    });
    
    // Hearts confetti
    setTimeout(() => {
        confetti({
            particleCount: 50,
            spread: 80,
            origin: { y: 0.6 },
            colors: ['#FF69B4', '#FFB6C1', '#FF1493', '#FFC0CB'],
            shapes: ['circle'],
            scalar: 2
        });
    }, 500);
    
    // Stars confetti
    setTimeout(() => {
        confetti({
            particleCount: 30,
            spread: 60,
            origin: { y: 0.7 },
            colors: ['#FFD700', '#FFA500', '#FFFF00'],
            shapes: ['star'],
            scalar: 1.5
        });
    }, 1000);
}

// ========================================
// AUTO CELEBRATION ON PAGE LOAD
// ========================================

window.addEventListener('load', function() {
    // Wait 800ms then trigger confetti
    setTimeout(() => {
        celebrate();
    }, 800);
    
    // Show welcome message
    console.log('🎉 Happy Birthday Jungwon! 🎂');
    console.log('Made with 💕');
});

// ========================================
// EASTER EGG: CLICK ON CAKE FOR EXTRA CONFETTI
// ========================================

document.addEventListener('DOMContentLoaded', function() {
    const cakeIcon = document.querySelector('.cake-icon');
    
    if (cakeIcon) {
        cakeIcon.addEventListener('click', function() {
            // Small quick confetti
            confetti({
                particleCount: 50,
                spread: 70,
                origin: { y: 0.6 },
                colors: ['#FCEACA', '#FBD9CD', '#F1BC52']
            });
        });
        
        // Add cursor pointer
        cakeIcon.style.cursor = 'pointer';
    }
});

// ========================================
// EASTER EGG: CLICK ON HEARTS
// ========================================

document.addEventListener('DOMContentLoaded', function() {
    const hearts = document.querySelectorAll('.hearts span');
    
    hearts.forEach(heart => {
        heart.addEventListener('click', function() {
            // Heart-shaped confetti
            confetti({
                particleCount: 30,
                spread: 60,
                origin: { 
                    x: Math.random(),
                    y: Math.random() * 0.5 + 0.3
                },
                colors: ['#FF69B4', '#FFB6C1', '#FF1493', '#FFC0CB', '#FF6B9D'],
                shapes: ['circle'],
                scalar: 2
            });
        });
        
        heart.style.cursor = 'pointer';
    });
});

// ========================================
// KEYBOARD SHORTCUT: PRESS 'C' FOR CONFETTI
// ========================================

document.addEventListener('keydown', function(event) {
    if (event.key === 'c' || event.key === 'C') {
        celebrate();
    }
});

// ========================================
// SPARKLE EFFECT ON MOUSE MOVE (OPTIONAL)
// ========================================

let lastSparkleTime = 0;
const sparkleInterval = 500; // milliseconds

document.addEventListener('mousemove', function(event) {
    const currentTime = Date.now();
    
    if (currentTime - lastSparkleTime > sparkleInterval) {
        // Create temporary sparkle at cursor
        const sparkle = document.createElement('div');
        sparkle.innerHTML = '✨';
        sparkle.style.position = 'fixed';
        sparkle.style.left = event.clientX + 'px';
        sparkle.style.top = event.clientY + 'px';
        sparkle.style.fontSize = '1.5rem';
        sparkle.style.pointerEvents = 'none';
        sparkle.style.zIndex = '9999';
        sparkle.style.animation = 'fadeOut 1s ease-out forwards';
        
        document.body.appendChild(sparkle);
        
        // Remove after animation
        setTimeout(() => {
            sparkle.remove();
        }, 1000);
        
        lastSparkleTime = currentTime;
    }
});

// Add fadeOut animation
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeOut {
        from {
            opacity: 1;
            transform: translateY(0) scale(1);
        }
        to {
            opacity: 0;
            transform: translateY(-30px) scale(0);
        }
    }
`;
document.head.appendChild(style);

// ========================================
// COUNTDOWN TO BIRTHDAY (OPTIONAL)
// ========================================

function updateCountdown() {
    // Set your idol's birthday date here (format: YYYY-MM-DD)
    const birthdayDate = new Date('2025-02-09T00:00:00');
    const now = new Date();
    const diff = birthdayDate - now;
    
    if (diff > 0) {
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);
        
        console.log(`⏰ Countdown: ${days}d ${hours}h ${minutes}m ${seconds}s`);
    } else {
        console.log('🎉 It\'s Birthday Time! 🎂');
    }
}

// Update countdown every second (optional - uncomment to activate)
// setInterval(updateCountdown, 1000);

// ========================================
// SMOOTH SCROLL (IF YOU ADD MORE SECTIONS)
// ========================================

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

// ========================================
// CONSOLE MESSAGE
// ========================================

console.log('%c🎉 HAPPY BIRTHDAY JUNGWON! 🎂', 'font-size: 20px; font-weight: bold; color: #F1BC52;');
console.log('%cMade with 💕 by a loving fan', 'font-size: 12px; color: #543618;');
console.log('%cTips:', 'font-weight: bold; color: #F1BC52;');
console.log('- Click the cake for surprise! 🎂');
console.log('- Click the hearts for more confetti! 💕');
console.log('- Press "C" on keyboard for celebration! ⌨️');