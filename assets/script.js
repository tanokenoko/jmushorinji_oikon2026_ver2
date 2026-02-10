// ========================================
// Global Variables
// ========================================
const PASSWORD = 'shorinji2026';
let isEditMode = false;

// ========================================
// DOM Content Loaded
// ========================================
document.addEventListener('DOMContentLoaded', function() {
    initializeMenuToggle();
    initializeLogin();
    initializeSpotCards();
    checkEditMode();
});

// ========================================
// Menu Toggle (Mobile)
// ========================================
function initializeMenuToggle() {
    const menuToggle = document.getElementById('menuToggle');
    const navList = document.getElementById('navList');

    if (menuToggle && navList) {
        menuToggle.addEventListener('click', function() {
            navList.classList.toggle('active');
        });

        // Close menu when clicking outside
        document.addEventListener('click', function(event) {
            if (!event.target.closest('.nav') && navList.classList.contains('active')) {
                navList.classList.remove('active');
            }
        });
    }
}

// ========================================
// Login System
// ========================================
function initializeLogin() {
    const loginBtn = document.getElementById('loginBtn');
    const loginModal = document.getElementById('loginModal');
    const loginSubmit = document.getElementById('loginSubmit');
    const passwordInput = document.getElementById('passwordInput');
    const errorMsg = document.getElementById('errorMsg');
    const editPanel = document.getElementById('editPanel');
    const logoutBtn = document.getElementById('logoutBtn');
    const editImagesBtn = document.getElementById('editImagesBtn');
    const imageModal = document.getElementById('imageModal');
    const closeButtons = document.querySelectorAll('.close');

    // Open login modal
    if (loginBtn) {
        loginBtn.addEventListener('click', function() {
            loginModal.classList.add('active');
            passwordInput.value = '';
            errorMsg.textContent = '';
        });
    }

    // Submit password
    if (loginSubmit) {
        loginSubmit.addEventListener('click', function() {
            const password = passwordInput.value;
            
            if (password === PASSWORD) {
                isEditMode = true;
                sessionStorage.setItem('editMode', 'true');
                loginModal.classList.remove('active');
                activateEditMode();
            } else {
                errorMsg.textContent = 'パスワードが正しくありません';
            }
        });

        // Enter key to submit
        passwordInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                loginSubmit.click();
            }
        });
    }

    // Logout
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function() {
            isEditMode = false;
            sessionStorage.removeItem('editMode');
            deactivateEditMode();
        });
    }

    // Open image edit modal
    if (editImagesBtn) {
        editImagesBtn.addEventListener('click', function() {
            imageModal.classList.add('active');
        });
    }

    // Close modals
    closeButtons.forEach(function(btn) {
        btn.addEventListener('click', function() {
            const modal = this.closest('.modal');
            if (modal) {
                modal.classList.remove('active');
            }
        });
    });

    // Close modal when clicking outside
    window.addEventListener('click', function(event) {
        if (event.target.classList.contains('modal')) {
            event.target.classList.remove('active');
        }
    });

    // Handle file uploads
    const fileInputs = document.querySelectorAll('input[type="file"]');
    fileInputs.forEach(function(input) {
        input.addEventListener('change', function(e) {
            const file = e.target.files[0];
            if (file) {
                handleImageUpload(file, this.dataset.image);
            }
        });
    });
}

// ========================================
// Edit Mode Functions
// ========================================
function activateEditMode() {
    const editPanel = document.getElementById('editPanel');
    const loginBtn = document.getElementById('loginBtn');
    
    if (editPanel) {
        editPanel.classList.add('active');
    }
    
    if (loginBtn) {
        loginBtn.style.display = 'none';
    }
}

function deactivateEditMode() {
    const editPanel = document.getElementById('editPanel');
    const loginBtn = document.getElementById('loginBtn');
    
    if (editPanel) {
        editPanel.classList.remove('active');
    }
    
    if (loginBtn) {
        loginBtn.style.display = 'block';
    }
}

function checkEditMode() {
    if (sessionStorage.getItem('editMode') === 'true') {
        isEditMode = true;
        activateEditMode();
    }
}

// ========================================
// Image Upload Handler
// ========================================
function handleImageUpload(file, imageType) {
    const reader = new FileReader();
    
    reader.onload = function(e) {
        const imageUrl = e.target.result;
        
        // Update image based on type
        switch(imageType) {
            case 'hero':
                updateHeroImage(imageUrl);
                break;
            case 'page-hero':
                updatePageHeroImage(imageUrl);
                break;
            case 'map':
                updateMapImage(imageUrl);
                break;
            case 'lodge-map':
                updateLodgeMapImage(imageUrl);
                break;
            case 'bbq':
                updateBBQImage(imageUrl);
                break;
            default:
                console.log('Unknown image type:', imageType);
        }
        
        // Save to localStorage
        localStorage.setItem('img_' + imageType, imageUrl);
        
        alert('画像が更新されました');
    };
    
    reader.readAsDataURL(file);
}

function updateHeroImage(url) {
    const hero = document.getElementById('hero');
    if (hero) {
        hero.style.backgroundImage = `url(${url})`;
    }
}

function updatePageHeroImage(url) {
    const pageHero = document.getElementById('pageHero');
    if (pageHero) {
        pageHero.style.backgroundImage = `url(${url})`;
    }
}

function updateMapImage(url) {
    const mapContainer = document.getElementById('mapContainer');
    if (mapContainer) {
        const img = mapContainer.querySelector('.map-image');
        if (img) {
            img.src = url;
        }
    }
}

function updateLodgeMapImage(url) {
    const lodgeMap = document.getElementById('lodgeMap');
    if (lodgeMap) {
        lodgeMap.src = url;
    }
}

function updateBBQImage(url) {
    const bbqImage = document.getElementById('bbqImage');
    if (bbqImage) {
        bbqImage.src = url;
    }
}

// ========================================
// Load Saved Images on Page Load
// ========================================
window.addEventListener('load', function() {
    // Load hero image
    const heroImg = localStorage.getItem('img_hero');
    if (heroImg) {
        updateHeroImage(heroImg);
    }
    
    // Load page hero image
    const pageHeroImg = localStorage.getItem('img_page-hero');
    if (pageHeroImg) {
        updatePageHeroImage(pageHeroImg);
    }
    
    // Load map image
    const mapImg = localStorage.getItem('img_map');
    if (mapImg) {
        updateMapImage(mapImg);
    }
    
    // Load lodge map image
    const lodgeMapImg = localStorage.getItem('img_lodge-map');
    if (lodgeMapImg) {
        updateLodgeMapImage(lodgeMapImg);
    }
    
    // Load BBQ image
    const bbqImg = localStorage.getItem('img_bbq');
    if (bbqImg) {
        updateBBQImage(bbqImg);
    }
});

// ========================================
// Spot Cards Click Handler
// ========================================
function initializeSpotCards() {
    const spotCards = document.querySelectorAll('.spot-card');
    
    spotCards.forEach(function(card) {
        card.addEventListener('click', function() {
            const link = this.dataset.link;
            if (link) {
                window.open(link, '_blank');
            }
        });
        
        // Add pointer cursor
        if (card.dataset.link) {
            card.style.cursor = 'pointer';
        }
    });
}

// ========================================
// Smooth Scroll for Anchor Links
// ========================================
document.addEventListener('DOMContentLoaded', function() {
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    
    anchorLinks.forEach(function(link) {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });
});

// ========================================
// Utility Functions
// ========================================

// Format date
function formatDate(date) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(date).toLocaleDateString('ja-JP', options);
}

// Validate email
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Show notification
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 80px;
        right: 20px;
        background: ${type === 'error' ? '#e74c3c' : '#27ae60'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 6px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.2);
        z-index: 3000;
        animation: slideInRight 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(function() {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(function() {
            notification.remove();
        }, 300);
    }, 3000);
}

// Add animation styles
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

// ========================================
// Console Message
// ========================================
console.log('%c少林寺拳法部 追いコン 2026', 'font-size: 24px; font-weight: bold; color: #e74c3c;');
console.log('%cWelcome to the event website!', 'font-size: 14px; color: #2c3e50;');
