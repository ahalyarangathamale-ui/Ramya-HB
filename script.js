// Audio Persistence - Continue song across pages
window.addEventListener('load', function() {
    const audio = document.querySelector('audio');
    if (audio) {
        const savedTime = localStorage.getItem('audioTime');
        if (savedTime) {
            audio.currentTime = parseFloat(savedTime);
        }
        audio.addEventListener('timeupdate', function() {
            localStorage.setItem('audioTime', audio.currentTime);
        });
    }
});

window.addEventListener('beforeunload', function() {
    const audio = document.querySelector('audio');
    if (audio) {
        localStorage.setItem('audioTime', audio.currentTime);
    }
});

// Custom Toast Notification (replaces alert)
function showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.remove();
    }, 6000);
}

// Fireworks Function
function createFireworks(x, y) {
    const particleCount = 50;
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'fireworks';
        const angle = (Math.PI * 2 * i) / particleCount;
        const velocity = 4 + Math.random() * 3;
        const tx = Math.cos(angle) * velocity * 100;
        const ty = Math.sin(angle) * velocity * 100;
        
        particle.style.left = x + 'px';
        particle.style.top = y + 'px';
        particle.style.setProperty('--tx', tx + 'px');
        particle.style.setProperty('--ty', ty + 'px');
        particle.style.animation = `explode 1s ease-out forwards`;
        
        document.body.appendChild(particle);
        setTimeout(() => particle.remove(), 1000);
    }
}

// Trigger fireworks on click (especially for final page)
document.addEventListener('click', function(e) {
    if (window.location.pathname.includes('final.html') || document.body.className.includes('final')) {
        createFireworks(e.clientX, e.clientY);
    }
});

// Gift Box Interaction
function initGiftBoxes() {
    const giftBoxes = document.querySelectorAll('.gift-box');
    const surprises = [
        "You deserve the world! 🌍❤️",
        "Keep being amazing! ✨",
        "You light up the world! 💫",
        "So grateful for you! 🙏💖",
        "Never stop smiling! 😊",
        "You're one of a kind! 💎"
    ];
    
    giftBoxes.forEach((box, index) => {
        box.addEventListener('click', function() {
            this.classList.add('opened');
            const surprise = surprises[index % surprises.length];
            showToast(surprise);
            createFireworks(event.clientX, event.clientY);
        });
    });
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initGiftBoxes);
} else {
    initGiftBoxes();
}

// Floating Hearts Animation
function createHeart(){

const heart=document.createElement("div");

heart.className="heart";

heart.innerHTML="❤️";

heart.style.left=Math.random()*100+"vw";

heart.style.fontSize=(20+Math.random()*25)+"px";

document.body.appendChild(heart);

setTimeout(()=>{

heart.remove();

},6000);

}

setInterval(createHeart,350);