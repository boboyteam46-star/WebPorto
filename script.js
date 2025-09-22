function toggleMenu() {
    const navLinks = document.querySelector('.nav-links');
    const burger = document.querySelector('.burger');
    navLinks.classList.toggle('nav-active');
    burger.classList.toggle('toggle');
}

// Close mobile menu when a link is clicked
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        const navLinks = document.querySelector('.nav-links');
        const burger = document.querySelector('.burger');
        if (navLinks.classList.contains('nav-active')) {
            navLinks.classList.remove('nav-active');
            burger.classList.remove('toggle');
        }
    });
});

// Animate progress bars when skills section is in view
function animateProgressBars() {
    const progressBars = document.querySelectorAll('.progress-bar');
    progressBars.forEach(bar => {
        const level = bar.getAttribute('data-level');
        bar.style.width = level + '%';
    });
}

// Intersection Observer for animating elements when they come into view
const observerOptions = {
    threshold: 0.3,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            if (entry.target.id === 'skills') {
                animateProgressBars();
            }
            entry.target.classList.add('animated');
        }
    });
}, observerOptions);

// Observe sections
document.querySelectorAll('section').forEach(section => {
    observer.observe(section);
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Form submission handling
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Simple form validation
        const nameInput = this.querySelector('input[type="text"]');
        const emailInput = this.querySelector('input[type="email"]');
        const messageInput = this.querySelector('textarea');
        
        let isValid = true;
        
        if (!nameInput.value.trim()) {
            nameInput.style.borderColor = 'red';
            isValid = false;
        } else {
            nameInput.style.borderColor = '';
        }
        
        if (!emailInput.value.trim() || !emailInput.value.includes('@')) {
            emailInput.style.borderColor = 'red';
            isValid = false;
        } else {
            emailInput.style.borderColor = '';
        }
        
        if (!messageInput.value.trim()) {
            messageInput.style.borderColor = 'red';
            isValid = false;
        } else {
            messageInput.style.borderColor = '';
        }
        
        if (isValid) {
            // Simulate form submission
            const submitBtn = this.querySelector('button');
            const originalText = submitBtn.textContent;
            
            submitBtn.textContent = 'Mengirim...';
            submitBtn.disabled = true;
            
            setTimeout(() => {
                alert('Pesan berhasil dikirim! Terima kasih telah menghubungi saya.');
                this.reset();
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }, 1500);
        }
    });
}

// Simple and effective typewriter animation that preserves HTML
function typeWriter(element, speed = 80) {
    const originalHTML = element.innerHTML;
    const textContent = element.textContent;
    
    // Clear content but keep structure
    element.innerHTML = '';
    
    let i = 0;
    let currentHTML = '';
    
    function type() {
        if (i < textContent.length) {
            // Get current character from original text
            const currentChar = textContent[i];
            
            // Rebuild HTML structure with current text progress
            if (originalHTML.includes('<span class="highlight-text">')) {
                const beforeSpan = originalHTML.split('<span class="highlight-text">')[0];
                const spanContent = originalHTML.split('<span class="highlight-text">')[1].split('</span>')[0];
                const afterSpan = originalHTML.split('</span>')[1] || '';
                
                const beforeText = beforeSpan.replace(/<[^>]*>/g, '');
                const spanText = spanContent.replace(/<[^>]*>/g, '');
                
                let currentText = textContent.substring(0, i + 1);
                
                if (currentText.length <= beforeText.length) {
                    element.innerHTML = currentText;
                } else if (currentText.length <= beforeText.length + spanText.length) {
                    const spanPart = currentText.substring(beforeText.length);
                    element.innerHTML = beforeText + '<span class="highlight-text">' + spanPart + '</span>';
                } else {
                    const afterPart = currentText.substring(beforeText.length + spanText.length);
                    element.innerHTML = beforeText + '<span class="highlight-text">' + spanText + '</span>' + afterPart;
                }
            } else {
                element.innerHTML = textContent.substring(0, i + 1);
            }
            
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Fix project links click issues
function fixProjectLinks() {
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach(card => {
        // Remove any conflicting event listeners on the card
        card.style.pointerEvents = 'auto';
        
        // Ensure buttons inside have proper event handling
        const buttons = card.querySelectorAll('.btn');
        buttons.forEach(button => {
            button.style.position = 'relative';
            button.style.zIndex = '100';
            button.style.pointerEvents = 'auto';
            
            // Add click event listener to ensure they work
            button.addEventListener('click', function(e) {
                e.stopPropagation();
                // For demo buttons that don't have href
                if (this.textContent.includes('Demo') && !this.href) {
                    window.open('https://example.com/demo', '_blank');
                }
            });
        });
    });
}

// Initialize animations when page loads
document.addEventListener('DOMContentLoaded', function() {
    // Add loaded class to body for any initial animations
    document.body.classList.add('loaded');
    
    // Fix project links after DOM is loaded
    fixProjectLinks();
    
    // Handle profile photo loading
    const profilePhoto = document.getElementById('profilePhoto');
    const placeholder = document.getElementById('imagePlaceholder');
    
    if (profilePhoto) {
        profilePhoto.onerror = function() {
            this.style.display = 'none';
            if (placeholder) {
                placeholder.style.display = 'flex';
            }
        };
    }
    
    // Initialize typewriter animation for hero title
    const heroTitle = document.querySelector('#heroTitle');
    if (heroTitle) {
        setTimeout(() => {
            typeWriter(heroTitle, 80);
        }, 1000);
    }
    
    // Additional fix for button clicks
    setTimeout(() => {
        const allButtons = document.querySelectorAll('.btn');
        allButtons.forEach(button => {
            button.addEventListener('click', function(e) {
                // Ensure the click goes through
                if (this.href) {
                    e.preventDefault();
                    window.open(this.href, this.target || '_blank');
                }
            });
        });
    }, 1500);
});