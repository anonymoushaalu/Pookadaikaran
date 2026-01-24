// Register Service Worker
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('service-worker.js')
            .then(registration => {
                console.log('Service Worker registered successfully:', registration.scope);
            })
            .catch(error => {
                console.log('Service Worker registration failed:', error);
            });
    });
}

// Floating Petals Animation
function createPetals() {
    const petalsContainer = document.getElementById('petalsContainer');
    if (!petalsContainer) return;
    
    const petalEmojis = ['🌸', '🌺', '🌼', '🌻', '🌷', '🌹'];
    const numberOfPetals = 15;
    
    for (let i = 0; i < numberOfPetals; i++) {
        const petal = document.createElement('div');
        petal.className = 'petal';
        petal.textContent = petalEmojis[Math.floor(Math.random() * petalEmojis.length)];
        petal.style.left = Math.random() * 100 + '%';
        petal.style.animationDuration = (Math.random() * 5 + 5) + 's';
        petal.style.animationDelay = Math.random() * 5 + 's';
        petalsContainer.appendChild(petal);
    }
}

// Shopping Cart Functions
let cart = JSON.parse(localStorage.getItem('flowerCart')) || [];

function updateCartBadge() {
    const badge = document.getElementById('cartBadge');
    if (badge) {
        badge.textContent = cart.length;
    }
}

const flowerFacts = {
    'Saamandhi Poo': "Fact: Chrysanthemums (Saamandhi) represent happiness and are widely used in South Indian garlands.",
    'Sembaruthi Poo': "Fact: Hibiscus (Sembaruthi) is rich in antioxidants and traditionally offered to Goddess Kali.",
    'Malligai Poo': "Fact: Madurai Malligai is famous worldwide for its intense fragrance and has a GI tag.",
    'Kanagambaram': "Fact: The vibrant orange Kanagambaram flowers are often paired with Jasmine for hair adornment.",
    'Arali Poo': "Fact: Arali flowers are beautiful and hardy, commonly used for diverse worship but are inedible.",
    'Mullai Poo': "Fact: Mullai Poo blooms in the evening and carries a sweet, sharp scent unique to Tamil Nadu.",
    'Paneer Rose': "Fact: Paneer Roses are extremely fragrant and used to make premium rose water and garlands.",
    'Thamarai': "Fact: The Lotus (Thamarai) symbolizes purity, enlightenment, and rebirth in Indian culture."
};

const defaultFacts = [
    "Fact: Flowers have been an integral part of Indian culture for thousands of years.",
    "Fact: Jasmine is known as the 'Queen of the Night' because of its nocturnal fragrance.",
    "Fact: South India is home to some of the most exotic and fragrant flowers in the world.",
    "Did you know? Offering flowers is a sign of respect and devotion in Indian traditions."
];

function updateMarquee() {
    const marqueeContent = document.getElementById('marqueeContent');
    if (!marqueeContent) return;

    const lastFlower = localStorage.getItem('lastSelectedFlower');
    let fact = "";

    if (lastFlower && flowerFacts[lastFlower]) {
        fact = flowerFacts[lastFlower];
    } else {
        fact = defaultFacts[Math.floor(Math.random() * defaultFacts.length)];
    }
    
    marqueeContent.textContent = fact;
}

function addToCart(name, price) {
    cart.push({ name, price, id: Date.now() });
    localStorage.setItem('flowerCart', JSON.stringify(cart));
    updateCartBadge();
    updateCartIndicators();
    
    // Save selection for facts
    localStorage.setItem('lastSelectedFlower', name);
    updateMarquee();

    // Show Proceed to Cart button
    const btn = document.getElementById('proceedToCartBtn');
    if (btn) {
        btn.style.display = 'block';
    }
    
    // Show notification
    showNotification(`${name} added to cart!`);
}

function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 80px;
        right: 20px;
        background: linear-gradient(90deg, #ff69b4, #ff1493);
        color: white;
        padding: 1rem 2rem;
        border-radius: 10px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.3);
        z-index: 1000;
        animation: slideInRight 0.5s ease-out;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.5s ease-out';
        setTimeout(() => notification.remove(), 500);
    }, 3000);
}

// Smooth scroll function
function scrollToProducts() {
    const productsSection = document.getElementById('products');
    if (productsSection) {
        productsSection.scrollIntoView({ behavior: 'smooth' });
    }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    createPetals();
    updateCartBadge();
    updateMarquee();
    setupPageTransitions();
    initRootTrail();
    updateCartIndicators();
    
    // Check if we need to show proceed button
    const cart = JSON.parse(localStorage.getItem('flowerCart')) || [];
    const btn = document.getElementById('proceedToCartBtn');
    if (cart.length > 0 && btn) {
        btn.style.display = 'block';
    }
});

// Root Trail Effect
function initRootTrail() {
    const canvas = document.getElementById('rootCanvas');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    let roots = [];
    let mouseX = 0;
    let mouseY = 0;
    
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        
        // Create root point
        roots.push({
            x: mouseX,
            y: mouseY,
            alpha: 1,
            age: 0
        });
        
        // Limit root points
        if (roots.length > 30) {
            roots.shift();
        }
    });
    
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // Draw roots
        for (let i = 0; i < roots.length - 1; i++) {
            const root = roots[i];
            const nextRoot = roots[i + 1];
            
            root.age += 1;
            root.alpha = Math.max(0, 1 - root.age / 30);
            
            ctx.beginPath();
            ctx.moveTo(root.x, root.y);
            ctx.lineTo(nextRoot.x, nextRoot.y);
            ctx.strokeStyle = `rgba(139, 69, 19, ${root.alpha})`;
            ctx.lineWidth = 3;
            ctx.stroke();
        }
        
        // Draw root back to cursor
        if (roots.length > 0) {
            const lastRoot = roots[roots.length - 1];
            ctx.beginPath();
            ctx.moveTo(lastRoot.x, lastRoot.y);
            ctx.lineTo(mouseX, mouseY);
            ctx.strokeStyle = 'rgba(139, 69, 19, 0.8)';
            ctx.lineWidth = 2;
            ctx.stroke();
        }
        
        // Remove old roots
        roots = roots.filter(r => r.alpha > 0);
        
        requestAnimationFrame(animate);
    }
    
    animate();
    
    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });
}

// Update cart indicators on product cards
function updateCartIndicators() {
    const cart = JSON.parse(localStorage.getItem('flowerCart')) || [];
    const cartItems = cart.map(item => item.name);
    
    // Update button text for items in cart
    const products = [
        { name: 'Saamandhi Poo', id: 'saamandhi' },
        { name: 'Sembaruthi Poo', id: 'sembaruthi' },
        { name: 'Malligai Poo', id: 'malligai' },
        { name: 'Kanagambaram', id: 'kanagambaram' },
        { name: 'Arali Poo', id: 'arali' },
        { name: 'Mullai Poo', id: 'mullai' }
    ];
    
    products.forEach(product => {
        const btn = document.getElementById(`cart-btn-${product.id}`);
        if (btn) {
            const count = cartItems.filter(item => item === product.name).length;
            if (count > 0) {
                btn.textContent = `In Cart (${count})`;
                btn.style.background = '#4CAF50';
            }
        }
    });
}


function setupPageTransitions() {
    document.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (href && !href.startsWith('#') && !href.includes('javascript')) {
                e.preventDefault();
                createTransitionPetals();
                setTimeout(() => {
                    window.location.href = href;
                }, 800);
            }
        });
    });
}

function createTransitionPetals() {
    const petalsContainer = document.getElementById('petalsContainer');
    if (!petalsContainer) return;
    
    const petalEmojis = ['🌸', '🌺', '🌼', '🌻', '🌷', '🌹'];
    const numberOfPetals = 50;
    
    for (let i = 0; i < numberOfPetals; i++) {
        const petal = document.createElement('div');
        petal.className = 'transition-petal';
        petal.textContent = petalEmojis[Math.floor(Math.random() * petalEmojis.length)];
        petal.style.left = Math.random() * 100 + '%';
        petal.style.animationDuration = (Math.random() * 0.5 + 0.5) + 's'; // Fast fall
        petal.style.animationDelay = Math.random() * 0.2 + 's';
        petalsContainer.appendChild(petal);
    }
}


// Add CSS animations for notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);
