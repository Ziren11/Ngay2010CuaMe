// DOM Elements
const messageInput = document.getElementById('messageInput');
const sendBtn = document.getElementById('sendMessage');
const messageDisplay = document.getElementById('messageDisplay');
const wishItems = document.querySelectorAll('.wish-item');
const addEmojiBtn = document.getElementById('addEmoji');
const addHeartBtn = document.getElementById('addHeart');
const addFlowerBtn = document.getElementById('addFlower');

// Predefined messages for mom
const momMessages = [
    "Mẹ ơi, con yêu mẹ nhiều lắm! Chúc mẹ ngày 20/10 thật vui vẻ và hạnh phúc! 💕",
    "Mẹ là người phụ nữ tuyệt vời nhất trong cuộc đời con. Chúc mẹ luôn khỏe mạnh và hạnh phúc! 🌸",
    "Cảm ơn mẹ đã luôn yêu thương và chăm sóc con. Chúc mẹ ngày Phụ nữ Việt Nam thật ý nghĩa! 💖",
    "Mẹ là nguồn cảm hứng của con. Chúc mẹ luôn xinh đẹp, khỏe mạnh và thành công! ✨",
    "Con muốn nói với mẹ rằng con rất tự hào khi được làm con của mẹ. Chúc mẹ ngày 20/10 vui vẻ! 🌹",
    "Mẹ ơi, con cảm ơn mẹ đã sinh ra con và nuôi dưỡng con thành người. Con yêu mẹ! 💝",
    "Chúc mẹ ngày 20/10 tràn đầy niềm vui và hạnh phúc. Mẹ xứng đáng được yêu thương nhất! 🌺",
    "Mẹ là người phụ nữ mạnh mẽ và tuyệt vời. Con học được rất nhiều từ mẹ. Chúc mẹ hạnh phúc! 💐"
];

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    initializeAnimations();
    setupEventListeners();
    createFloatingHearts();
    createFallingFlowers();
    showWelcomeMessage();
    startBackgroundMusic();
    initializeTypingEffects();
});

// Initialize animations
function initializeAnimations() {
    // Animate wish items on scroll
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animationPlayState = 'running';
            }
        });
    });

    wishItems.forEach(item => {
        observer.observe(item);
    });
}

// Setup event listeners
function setupEventListeners() {
    // Send message button
    sendBtn.addEventListener('click', handleSendMessage);
    
    // Message tools
    addEmojiBtn.addEventListener('click', () => addToMessage('😊'));
    addHeartBtn.addEventListener('click', () => addToMessage('💕'));
    addFlowerBtn.addEventListener('click', () => addToMessage('🌸'));
    
    // Enter key in textarea
    messageInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter' && e.ctrlKey) {
            handleSendMessage();
        }
    });
    
    // Wish items click animation
    wishItems.forEach(item => {
        item.addEventListener('click', function() {
            animateWishItem(this);
        });
    });
    
    // Photo placeholders click
    const photoPlaceholders = document.querySelectorAll('.photo-placeholder');
    photoPlaceholders.forEach(placeholder => {
        placeholder.addEventListener('click', function() {
            showPhotoMessage();
        });
    });
}

// Typing effect for special message
function startTypingEffect() {
    playTypingBtn.disabled = true;
    playTypingBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Đang đọc...';
    
    typingText.textContent = '';
    let index = 0;
    
    const typeInterval = setInterval(() => {
        if (index < specialMessageForMom.length) {
            typingText.textContent += specialMessageForMom[index];
            index++;
        } else {
            clearInterval(typeInterval);
            playTypingBtn.disabled = false;
            playTypingBtn.innerHTML = '<i class="fas fa-play"></i> Đọc Thư Cho Mẹ';
            
            // Create special effects when typing is complete
            createHeartRain();
            createSparkleEffect();
        }
    }, 50);
}

// Send special love message
function sendSpecialLove() {
    createMassiveConfetti();
    createHeartExplosion();
    showSpecialMessage();
    incrementMessageCounter();
}

// Show special message
function showSpecialMessage() {
    const specialMessages = [
        "💕 Tình yêu đã được gửi đến mẹ! 💕",
        "🌸 Mẹ sẽ nhận được tất cả tình yêu này! 🌸",
        "💖 Con yêu mẹ nhiều hơn cả vũ trụ! 💖",
        "🌹 Mẹ là người phụ nữ tuyệt vời nhất! 🌹"
    ];
    
    const randomMessage = specialMessages[Math.floor(Math.random() * specialMessages.length)];
    displayMessage(randomMessage);
}

// Increment love counter
function incrementLoveCounter() {
    loveCounter++;
    loveCount.textContent = loveCounter;
    
    // Create love animation
    createLoveAnimation();
    
    // Show love message
    const loveMessages = [
        "💕 Con yêu mẹ! 💕",
        "💖 Tình yêu cho mẹ! 💖",
        "💝 Mẹ là nhất! 💝",
        "💗 Con thương mẹ! 💗"
    ];
    
    const randomMessage = loveMessages[Math.floor(Math.random() * loveMessages.length)];
    displayMessage(randomMessage);
    
    // Special effects for every 10 clicks
    if (loveCounter % 10 === 0) {
        createHeartRain();
        createSparkleEffect();
    }
}

// Increment message counter
function incrementMessageCounter() {
    messageCounter++;
    messageCount.textContent = messageCounter;
}

// Add emoji/heart/flower to message
function addToMessage(emoji) {
    messageInput.value += emoji;
    messageInput.focus();
    
    // Create mini animation
    createMiniEffect(emoji);
}

// Create love animation
function createLoveAnimation() {
    const loveBtn = loveMomBtn;
    const rect = loveBtn.getBoundingClientRect();
    
    for (let i = 0; i < 5; i++) {
        const heart = document.createElement('div');
        heart.style.cssText = `
            position: fixed;
            left: ${rect.left + rect.width / 2}px;
            top: ${rect.top + rect.height / 2}px;
            width: 20px;
            height: 20px;
            background: #ff6b9d;
            transform: rotate(45deg);
            z-index: 1000;
            pointer-events: none;
            animation: loveFloat 2s ease-out forwards;
        `;
        
        // Random direction
        const angle = (Math.PI * 2 * i) / 5;
        const distance = 100 + Math.random() * 50;
        const endX = Math.cos(angle) * distance;
        const endY = Math.sin(angle) * distance;
        
        heart.style.setProperty('--endX', endX + 'px');
        heart.style.setProperty('--endY', endY + 'px');
        
        document.body.appendChild(heart);
        
        setTimeout(() => {
            heart.remove();
        }, 2000);
    }
    
    // Add CSS for animation
    if (!document.getElementById('loveFloatStyle')) {
        const style = document.createElement('style');
        style.id = 'loveFloatStyle';
        style.textContent = `
            @keyframes loveFloat {
                0% {
                    transform: translate(0, 0) rotate(45deg) scale(1);
                    opacity: 1;
                }
                100% {
                    transform: translate(var(--endX), var(--endY)) rotate(45deg) scale(0);
                    opacity: 0;
                }
            }
            .loveFloat:before,
            .loveFloat:after {
                content: '';
                position: absolute;
                width: 20px;
                height: 20px;
                background: #ff6b9d;
                border-radius: 50%;
            }
            .loveFloat:before {
                top: -10px;
                left: 0;
            }
            .loveFloat:after {
                top: 0;
                left: -10px;
            }
        `;
        document.head.appendChild(style);
    }
}

// Create heart rain effect
function createHeartRain() {
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.style.cssText = `
                position: fixed;
                left: ${Math.random() * 100}%;
                top: -50px;
                width: 30px;
                height: 30px;
                background: #ff6b9d;
                transform: rotate(45deg);
                z-index: 1000;
                pointer-events: none;
                animation: heartRain 3s linear forwards;
            `;
            
            document.body.appendChild(heart);
            
            setTimeout(() => {
                heart.remove();
            }, 3000);
        }, i * 100);
    }
    
    // Add CSS for animation
    if (!document.getElementById('heartRainStyle')) {
        const style = document.createElement('style');
        style.id = 'heartRainStyle';
        style.textContent = `
            @keyframes heartRain {
                0% {
                    transform: translateY(0) rotate(45deg);
                    opacity: 1;
                }
                100% {
                    transform: translateY(100vh) rotate(45deg);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
}

// Create sparkle effect
function createSparkleEffect() {
    for (let i = 0; i < 30; i++) {
        setTimeout(() => {
            const sparkle = document.createElement('div');
            sparkle.style.cssText = `
                position: fixed;
                left: ${Math.random() * 100}%;
                top: ${Math.random() * 100}%;
                width: 6px;
                height: 6px;
                background: #ffd700;
                border-radius: 50%;
                z-index: 1000;
                pointer-events: none;
                animation: sparkle 2s ease-out forwards;
            `;
            
            document.body.appendChild(sparkle);
            
            setTimeout(() => {
                sparkle.remove();
            }, 2000);
        }, i * 50);
    }
    
    // Add CSS for animation
    if (!document.getElementById('sparkleStyle')) {
        const style = document.createElement('style');
        style.id = 'sparkleStyle';
        style.textContent = `
            @keyframes sparkle {
                0% {
                    transform: scale(0) rotate(0deg);
                    opacity: 1;
                }
                50% {
                    transform: scale(1) rotate(180deg);
                    opacity: 1;
                }
                100% {
                    transform: scale(0) rotate(360deg);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
}

// Create massive confetti
function createMassiveConfetti() {
    const colors = ['#ff6b9d', '#d63384', '#ff9a9e', '#fecfef', '#ffd700', '#ff69b4'];
    
    for (let i = 0; i < 100; i++) {
        const confetti = document.createElement('div');
        confetti.style.cssText = `
            position: fixed;
            width: ${Math.random() * 10 + 5}px;
            height: ${Math.random() * 10 + 5}px;
            background: ${colors[Math.floor(Math.random() * colors.length)]};
            top: -10px;
            left: ${Math.random() * 100}%;
            z-index: 1000;
            pointer-events: none;
            animation: massiveConfetti 4s linear forwards;
        `;
        
        document.body.appendChild(confetti);
        
        setTimeout(() => {
            confetti.remove();
        }, 4000);
    }
    
    // Add CSS for animation
    if (!document.getElementById('massiveConfettiStyle')) {
        const style = document.createElement('style');
        style.id = 'massiveConfettiStyle';
        style.textContent = `
            @keyframes massiveConfetti {
                0% {
                    transform: translateY(-100vh) rotate(0deg);
                    opacity: 1;
                }
                100% {
                    transform: translateY(100vh) rotate(720deg);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
}

// Create heart explosion
function createHeartExplosion() {
    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;
    
    for (let i = 0; i < 15; i++) {
        const heart = document.createElement('div');
        heart.style.cssText = `
            position: fixed;
            left: ${centerX}px;
            top: ${centerY}px;
            width: 25px;
            height: 25px;
            background: #ff6b9d;
            transform: rotate(45deg);
            z-index: 1000;
            pointer-events: none;
            animation: heartExplosion 2s ease-out forwards;
        `;
        
        const angle = (Math.PI * 2 * i) / 15;
        const distance = 200;
        const endX = Math.cos(angle) * distance;
        const endY = Math.sin(angle) * distance;
        
        heart.style.setProperty('--endX', endX + 'px');
        heart.style.setProperty('--endY', endY + 'px');
        
        document.body.appendChild(heart);
        
        setTimeout(() => {
            heart.remove();
        }, 2000);
    }
    
    // Add CSS for animation
    if (!document.getElementById('heartExplosionStyle')) {
        const style = document.createElement('style');
        style.id = 'heartExplosionStyle';
        style.textContent = `
            @keyframes heartExplosion {
                0% {
                    transform: translate(0, 0) rotate(45deg) scale(1);
                    opacity: 1;
                }
                100% {
                    transform: translate(var(--endX), var(--endY)) rotate(45deg) scale(0);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
}

// Create mini effect for emoji buttons
function createMiniEffect(emoji) {
    const button = event.target;
    const rect = button.getBoundingClientRect();
    
    const mini = document.createElement('div');
    mini.textContent = emoji;
    mini.style.cssText = `
        position: fixed;
        left: ${rect.left + rect.width / 2}px;
        top: ${rect.top + rect.height / 2}px;
        font-size: 1.5rem;
        z-index: 1000;
        pointer-events: none;
        animation: miniFloat 1s ease-out forwards;
    `;
    
    document.body.appendChild(mini);
    
    setTimeout(() => {
        mini.remove();
    }, 1000);
    
    // Add CSS for animation
    if (!document.getElementById('miniFloatStyle')) {
        const style = document.createElement('style');
        style.id = 'miniFloatStyle';
        style.textContent = `
            @keyframes miniFloat {
                0% {
                    transform: translateY(0) scale(1);
                    opacity: 1;
                }
                100% {
                    transform: translateY(-50px) scale(1.5);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
}

// Create falling flowers
function createFallingFlowers() {
    const flowers = ['🌸', '🌺', '🌻', '🌷', '🌹', '💐'];
    
    setInterval(() => {
        const flower = document.createElement('div');
        flower.textContent = flowers[Math.floor(Math.random() * flowers.length)];
        flower.style.cssText = `
            position: fixed;
            left: ${Math.random() * 100}%;
            top: -50px;
            font-size: 2rem;
            z-index: 1;
            pointer-events: none;
            animation: flowerFall 8s linear forwards;
        `;
        
        document.body.appendChild(flower);
        
        setTimeout(() => {
            flower.remove();
        }, 8000);
    }, 3000);
    
    // Add CSS for animation
    if (!document.getElementById('flowerFallStyle')) {
        const style = document.createElement('style');
        style.id = 'flowerFallStyle';
        style.textContent = `
            @keyframes flowerFall {
                0% {
                    transform: translateY(0) rotate(0deg);
                    opacity: 1;
                }
                100% {
                    transform: translateY(100vh) rotate(360deg);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
}

// Start background music (visual representation)
function startBackgroundMusic() {
    // Create visual music notes
    setInterval(() => {
        const notes = ['♪', '♫', '♬', '♩'];
        const note = document.createElement('div');
        note.textContent = notes[Math.floor(Math.random() * notes.length)];
        note.style.cssText = `
            position: fixed;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            font-size: 1.5rem;
            color: rgba(255, 107, 157, 0.6);
            z-index: 1;
            pointer-events: none;
            animation: musicFloat 3s ease-out forwards;
        `;
        
        document.body.appendChild(note);
        
        setTimeout(() => {
            note.remove();
        }, 3000);
    }, 2000);
    
    // Add CSS for animation
    if (!document.getElementById('musicFloatStyle')) {
        const style = document.createElement('style');
        style.id = 'musicFloatStyle';
        style.textContent = `
            @keyframes musicFloat {
                0% {
                    transform: translateY(0) scale(1);
                    opacity: 1;
                }
                100% {
                    transform: translateY(-100px) scale(0);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
}

// Handle send message
function handleSendMessage() {
    const message = messageInput.value.trim();
    
    if (message === '') {
        showRandomMessage();
    } else {
        displayMessage(message);
        incrementMessageCounter();
    }
    
    messageInput.value = '';
}

// Show random predefined message
function showRandomMessage() {
    const randomMessage = momMessages[Math.floor(Math.random() * momMessages.length)];
    displayMessage(randomMessage);
    incrementMessageCounter();
}

// Display message with animation
function displayMessage(message) {
    messageDisplay.innerHTML = `
        <div class="message-content">
            <i class="fas fa-heart" style="color: #d63384; margin-right: 10px;"></i>
            <span>${message}</span>
        </div>
    `;
    
    messageDisplay.classList.add('show');
    
    // Add confetti effect
    createConfetti();
    
    // Hide message after 5 seconds
    setTimeout(() => {
        messageDisplay.classList.remove('show');
    }, 5000);
}

// Animate wish item on click
function animateWishItem(item) {
    item.style.transform = 'scale(1.1)';
    item.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.3)';
    
    // Create heart animation
    createHeartAnimation();
    
    setTimeout(() => {
        item.style.transform = '';
        item.style.boxShadow = '';
    }, 300);
}

// Create heart animation
function createHeartAnimation(element) {
    const rect = element ? element.getBoundingClientRect() : { left: window.innerWidth / 2, top: window.innerHeight / 2, width: 0, height: 0 };
    const heart = document.createElement('div');
    heart.className = 'animated-heart';
    heart.style.cssText = `
        position: fixed;
        left: ${rect.left + rect.width / 2}px;
        top: ${rect.top + rect.height / 2}px;
        width: 20px;
        height: 20px;
        background: #ff6b9d;
        transform: rotate(45deg);
        z-index: 1000;
        pointer-events: none;
        animation: heartFloat 1s ease-out forwards;
    `;
    
    // Add CSS for animation
    if (!document.getElementById('heartAnimationStyle')) {
        const style = document.createElement('style');
        style.id = 'heartAnimationStyle';
        style.textContent = `
            @keyframes heartFloat {
                0% {
                    transform: translateY(0) rotate(45deg) scale(1);
                    opacity: 1;
                }
                100% {
                    transform: translateY(-100px) rotate(45deg) scale(1.5);
                    opacity: 0;
                }
            }
            .animated-heart:before,
            .animated-heart:after {
                content: '';
                position: absolute;
                width: 20px;
                height: 20px;
                background: #ff6b9d;
                border-radius: 50%;
            }
            .animated-heart:before {
                top: -10px;
                left: 0;
            }
            .animated-heart:after {
                top: 0;
                left: -10px;
            }
        `;
        document.head.appendChild(style);
    }
    
    document.body.appendChild(heart);
    
    setTimeout(() => {
        heart.remove();
    }, 1000);
}

// Show photo message
function showPhotoMessage() {
    const messages = [
        "Đây là nơi để bạn thêm những bức ảnh đẹp với mẹ! 📸",
        "Hãy upload những khoảnh khắc đáng nhớ với mẹ vào đây! 💕",
        "Những bức ảnh với mẹ sẽ làm trang web thêm ý nghĩa! 🌸"
    ];
    
    const randomMessage = messages[Math.floor(Math.random() * messages.length)];
    
    // Create temporary message
    const tempMessage = document.createElement('div');
    tempMessage.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: rgba(255, 255, 255, 0.95);
        padding: 20px 30px;
        border-radius: 15px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
        z-index: 1000;
        font-size: 1.1rem;
        color: #d63384;
        text-align: center;
        animation: fadeInOut 3s ease-in-out forwards;
    `;
    tempMessage.textContent = randomMessage;
    
    // Add animation style
    if (!document.getElementById('fadeInOutStyle')) {
        const style = document.createElement('style');
        style.id = 'fadeInOutStyle';
        style.textContent = `
            @keyframes fadeInOut {
                0% { opacity: 0; transform: translate(-50%, -50%) scale(0.8); }
                20% { opacity: 1; transform: translate(-50%, -50%) scale(1); }
                80% { opacity: 1; transform: translate(-50%, -50%) scale(1); }
                100% { opacity: 0; transform: translate(-50%, -50%) scale(0.8); }
            }
        `;
        document.head.appendChild(style);
    }
    
    document.body.appendChild(tempMessage);
    
    setTimeout(() => {
        tempMessage.remove();
    }, 3000);
}

// Create floating hearts
function createFloatingHearts() {
    const heartsContainer = document.querySelector('.floating-hearts');
    
    setInterval(() => {
        const heart = document.createElement('div');
        heart.className = 'floating-heart';
        heart.style.left = Math.random() * 100 + '%';
        heart.style.animationDuration = (Math.random() * 3 + 5) + 's';
        heart.style.opacity = Math.random() * 0.5 + 0.5;
        
        heartsContainer.appendChild(heart);
        
        setTimeout(() => {
            heart.remove();
        }, 8000);
    }, 2000);
}

// Create confetti effect
function createConfetti() {
    const colors = ['#ff6b9d', '#d63384', '#ff9a9e', '#fecfef'];
    
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.style.cssText = `
            position: fixed;
            width: 10px;
            height: 10px;
            background: ${colors[Math.floor(Math.random() * colors.length)]};
            top: -10px;
            left: ${Math.random() * 100}%;
            z-index: 1000;
            pointer-events: none;
            animation: confettiFall 3s linear forwards;
        `;
        
        document.body.appendChild(confetti);
        
        setTimeout(() => {
            confetti.remove();
        }, 3000);
    }
    
    // Add confetti animation style
    if (!document.getElementById('confettiStyle')) {
        const style = document.createElement('style');
        style.id = 'confettiStyle';
        style.textContent = `
            @keyframes confettiFall {
                0% {
                    transform: translateY(-100vh) rotate(0deg);
                    opacity: 1;
                }
                100% {
                    transform: translateY(100vh) rotate(720deg);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
}

// Show welcome message
function showWelcomeMessage() {
    setTimeout(() => {
        const welcomeMessage = "Chào mừng bạn đến với trang web mừng ngày 20/10! Hãy khám phá và gửi lời chúc đến mẹ nhé! 💕";
        displayMessage(welcomeMessage);
    }, 2000);
}

// Add smooth scrolling for better UX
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

// Add keyboard shortcuts
document.addEventListener('keydown', function(e) {
    // Press 'H' to show random message
    if (e.key.toLowerCase() === 'h' && !e.ctrlKey && !e.altKey) {
        showRandomMessage();
    }
    
    // Press 'C' to create confetti
    if (e.key.toLowerCase() === 'c' && !e.ctrlKey && !e.altKey) {
        createConfetti();
    }
    
    // Press 'L' to increment love counter
    if (e.key.toLowerCase() === 'l' && !e.ctrlKey && !e.altKey) {
        incrementLoveCounter();
    }
    
    // Press 'F' to create falling flowers
    if (e.key.toLowerCase() === 'f' && !e.ctrlKey && !e.altKey) {
        createFallingFlowers();
    }
    
    // Press 'T' to trigger typing effects
    if (e.key.toLowerCase() === 't' && !e.ctrlKey && !e.altKey) {
        initializeTypingEffects();
    }
    
    // Press 'M' for matrix typing effect
    if (e.key.toLowerCase() === 'm' && !e.ctrlKey && !e.altKey) {
        const title = document.querySelector('.main-title');
        if (title) {
            matrixTyping(title, 'Chúc Mừng Ngày Phụ Nữ Việt Nam');
        }
    }
});

// Add mouse trail effect
let mouseTrail = [];
document.addEventListener('mousemove', function(e) {
    if (Math.random() < 0.1) { // 10% chance
        const trail = document.createElement('div');
        trail.style.cssText = `
            position: fixed;
            width: 4px;
            height: 4px;
            background: rgba(255, 107, 157, 0.6);
            border-radius: 50%;
            pointer-events: none;
            z-index: 1000;
            left: ${e.clientX}px;
            top: ${e.clientY}px;
            animation: trailFade 1s ease-out forwards;
        `;
        
        document.body.appendChild(trail);
        
        setTimeout(() => {
            trail.remove();
        }, 1000);
    }
});

// Add trail animation style
if (!document.getElementById('trailStyle')) {
    const style = document.createElement('style');
    style.id = 'trailStyle';
    style.textContent = `
        @keyframes trailFade {
            0% {
                opacity: 1;
                transform: scale(1);
            }
            100% {
                opacity: 0;
                transform: scale(0);
            }
        }
    `;
    document.head.appendChild(style);
}

// Initialize Typing Effects
function initializeTypingEffects() {
    // Main title typing effect
    setTimeout(() => {
        typeText('.main-title', 'Chúc Mừng Ngày Phụ Nữ Việt Nam', 100, 'typing-text');
    }, 500);

    // Subtitle typing effect
    setTimeout(() => {
        typeText('.sub-title', '20/10/2025', 150, 'typing-text-fast');
    }, 2000);

    // Card header typing effect
    setTimeout(() => {
        typeText('.card-header h3', 'Gửi Mẹ Yêu Quý', 120, 'typing-text-slow');
    }, 3500);

    // Greeting text typing effect
    setTimeout(() => {
        typeText('.greeting-text', 'Mẹ ơi, nhân ngày 20/10, con muốn gửi đến mẹ những lời chúc tốt đẹp nhất. Mẹ là người phụ nữ tuyệt vời nhất trong cuộc đời con, là nguồn cảm hứng và động lực để con vượt qua mọi khó khăn.', 50, 'word-typing');
    }, 5000);

    // Quote typing effect
    setTimeout(() => {
        typeText('.quote p', '"Mẹ là tình yêu vô điều kiện, là nơi con luôn tìm thấy sự bình yên và hạnh phúc."', 80, 'reveal-typing');
    }, 8000);

    // Wishes section title typing effect
    setTimeout(() => {
        typeText('.wishes-section h3', 'Những Lời Chúc Dành Cho Mẹ', 100, 'typing-text-delayed');
    }, 10000);

    // Wish items typing effects
    setTimeout(() => {
        typeWishItems();
    }, 12000);

    // Footer typing effect
    setTimeout(() => {
        typeText('.footer-content p:first-child', 'Made with ❤️ for Mom', 100, 'wave-typing');
    }, 15000);
}

// Type text with different effects
function typeText(selector, text, speed, effectClass) {
    const element = document.querySelector(selector);
    if (!element) return;

    const originalText = element.textContent;
    element.textContent = '';
    element.classList.add(effectClass);

    let index = 0;
    const typeInterval = setInterval(() => {
        if (index < text.length) {
            element.textContent += text[index];
            index++;
        } else {
            clearInterval(typeInterval);
            // Remove typing class after completion
            setTimeout(() => {
                element.classList.remove(effectClass);
            }, 1000);
        }
    }, speed);
}

// Type wish items with staggered effect
function typeWishItems() {
    const wishItems = document.querySelectorAll('.wish-item');
    wishItems.forEach((item, index) => {
        setTimeout(() => {
            const title = item.querySelector('h4');
            const description = item.querySelector('p');
            
            if (title) {
                typeTextInElement(title, title.textContent, 80, 'letter-typing');
            }
            
            setTimeout(() => {
                if (description) {
                    typeTextInElement(description, description.textContent, 60, 'word-typing');
                }
            }, 1000);
        }, index * 800);
    });
}

// Type text in specific element
function typeTextInElement(element, text, speed, effectClass) {
    const originalText = element.textContent;
    element.textContent = '';
    element.classList.add(effectClass);

    let index = 0;
    const typeInterval = setInterval(() => {
        if (index < text.length) {
            element.textContent += text[index];
            index++;
        } else {
            clearInterval(typeInterval);
            setTimeout(() => {
                element.classList.remove(effectClass);
            }, 500);
        }
    }, speed);
}

// Advanced typing effects
function createAdvancedTypingEffect(element, text, options = {}) {
    const {
        speed = 100,
        pauseTime = 1000,
        cursor = true,
        effect = 'normal'
    } = options;

    element.textContent = '';
    element.style.borderRight = cursor ? '2px solid #d63384' : 'none';
    
    let index = 0;
    const typeInterval = setInterval(() => {
        if (index < text.length) {
            element.textContent += text[index];
            index++;
            
            // Add special effects based on type
            if (effect === 'glitch' && Math.random() < 0.1) {
                element.classList.add('glitch-typing');
                setTimeout(() => {
                    element.classList.remove('glitch-typing');
                }, 300);
            }
        } else {
            clearInterval(typeInterval);
            setTimeout(() => {
                element.style.borderRight = 'none';
            }, pauseTime);
        }
    }, speed);
}

// Word-by-word typing effect
function typeWords(element, text, speed = 200) {
    const words = text.split(' ');
    element.textContent = '';
    element.classList.add('word-typing');

    let index = 0;
    const wordInterval = setInterval(() => {
        if (index < words.length) {
            element.textContent += (index > 0 ? ' ' : '') + words[index];
            index++;
        } else {
            clearInterval(wordInterval);
            setTimeout(() => {
                element.classList.remove('word-typing');
            }, 1000);
        }
    }, speed);
}

// Letter-by-letter typing with bounce effect
function typeLetters(element, text, speed = 100) {
    element.textContent = '';
    element.classList.add('letter-typing');

    let index = 0;
    const letterInterval = setInterval(() => {
        if (index < text.length) {
            element.textContent += text[index];
            index++;
        } else {
            clearInterval(letterInterval);
            setTimeout(() => {
                element.classList.remove('letter-typing');
            }, 500);
        }
    }, speed);
}

// Matrix-style typing effect
function matrixTyping(element, text, speed = 50) {
    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()';
    element.textContent = '';
    
    let index = 0;
    const matrixInterval = setInterval(() => {
        if (index < text.length) {
            // Show random characters first
            element.textContent = text.substring(0, index) + characters[Math.floor(Math.random() * characters.length)];
            
            setTimeout(() => {
                element.textContent = text.substring(0, index + 1);
                index++;
            }, speed / 2);
        } else {
            clearInterval(matrixInterval);
        }
    }, speed);
}

// Console message for developers
console.log(`
🌸 Chúc Mừng Ngày Phụ Nữ Việt Nam 20/10! 🌸
Trang web này được tạo với tình yêu dành cho mẹ.
Phím tắt:
- H: Hiển thị lời chúc ngẫu nhiên
- C: Tạo hiệu ứng confetti
- L: Tăng bộ đếm tình yêu
- F: Tạo hiệu ứng hoa rơi
- T: Kích hoạt hiệu ứng typing
- M: Hiệu ứng matrix typing
- Ctrl + Enter: Gửi tin nhắn

Hiệu ứng typing bao gồm:
- Typing animation với cursor nhấp nháy
- Word-by-word typing
- Letter-by-letter typing
- Matrix-style typing
- Glitch effect typing
- Wave animation typing
`);
