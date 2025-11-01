// Quality Cargo 51 - Main JavaScript

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {

    // Mobile Menu Toggle
    initMobileMenu();

    // FAQ Accordion
    initFAQ();

    // Form Handling
    initFormHandling();

    // Smooth Scroll
    initSmoothScroll();

    // Form Validation Enhancement
    initFormValidation();

});

/**
 * Initialize Mobile Menu Toggle
 */
function initMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');

    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', function() {
            mobileMenu.classList.toggle('hidden');

            // Animate button (change icon)
            const svg = mobileMenuBtn.querySelector('svg');
            if (mobileMenu.classList.contains('hidden')) {
                svg.innerHTML = '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>';
            } else {
                svg.innerHTML = '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>';
            }
        });

        // Close mobile menu when clicking a link
        const mobileLinks = mobileMenu.querySelectorAll('a');
        mobileLinks.forEach(link => {
            link.addEventListener('click', function() {
                mobileMenu.classList.add('hidden');
                const svg = mobileMenuBtn.querySelector('svg');
                svg.innerHTML = '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>';
            });
        });
    }
}

/**
 * Initialize FAQ Accordion
 */
function initFAQ() {
    const faqQuestions = document.querySelectorAll('.faq-question');

    faqQuestions.forEach(question => {
        question.addEventListener('click', function() {
            const answer = this.nextElementSibling;
            const icon = this.querySelector('span:last-child');

            // Toggle active class
            answer.classList.toggle('hidden');

            // Change icon
            if (answer.classList.contains('hidden')) {
                icon.textContent = '+';
            } else {
                icon.textContent = '−';
            }

            // Close other FAQs (optional - uncomment if you want accordion behavior)
            /*
            faqQuestions.forEach(otherQuestion => {
                if (otherQuestion !== question) {
                    const otherAnswer = otherQuestion.nextElementSibling;
                    const otherIcon = otherQuestion.querySelector('span:last-child');
                    otherAnswer.classList.add('hidden');
                    otherIcon.textContent = '+';
                }
            });
            */
        });
    });
}

/**
 * Initialize Form Handling
 */
function initFormHandling() {
    const forms = document.querySelectorAll('form[data-netlify="true"]');

    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            // Show loading state
            const submitBtn = form.querySelector('button[type="submit"]');
            if (submitBtn) {
                const originalText = submitBtn.innerHTML;
                submitBtn.disabled = true;
                submitBtn.classList.add('loading');
                submitBtn.innerHTML = 'Sending... 🚀';

                // Netlify will handle the form submission
                // The loading state will be visible until the page redirects/reloads

                // Optional: If you want to handle the submission with AJAX
                // Uncomment the code below and comment out the default behavior

                /*
                e.preventDefault();

                const formData = new FormData(form);

                fetch('/', {
                    method: 'POST',
                    headers: { "Content-Type": "application/x-www-form-urlencoded" },
                    body: new URLSearchParams(formData).toString()
                })
                .then(() => {
                    // Show success message
                    showSuccessMessage(form);
                    form.reset();
                    submitBtn.disabled = false;
                    submitBtn.classList.remove('loading');
                    submitBtn.innerHTML = originalText;
                })
                .catch((error) => {
                    // Show error message
                    showErrorMessage(form);
                    submitBtn.disabled = false;
                    submitBtn.classList.remove('loading');
                    submitBtn.innerHTML = originalText;
                });
                */
            }
        });
    });
}

/**
 * Show Success Message
 */
function showSuccessMessage(form) {
    // Remove any existing messages
    const existingMessages = form.querySelectorAll('.success-message, .error-message');
    existingMessages.forEach(msg => msg.remove());

    // Create success message
    const successDiv = document.createElement('div');
    successDiv.className = 'success-message show';
    successDiv.innerHTML = '✓ Thank you! Your message has been sent successfully. We\'ll get back to you within 24 hours!';

    // Insert after form
    form.parentNode.insertBefore(successDiv, form.nextSibling);

    // Scroll to message
    successDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });

    // Remove message after 10 seconds
    setTimeout(() => {
        successDiv.classList.remove('show');
        setTimeout(() => successDiv.remove(), 500);
    }, 10000);
}

/**
 * Show Error Message
 */
function showErrorMessage(form) {
    // Remove any existing messages
    const existingMessages = form.querySelectorAll('.success-message, .error-message');
    existingMessages.forEach(msg => msg.remove());

    // Create error message
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message show';
    errorDiv.innerHTML = '✗ Oops! Something went wrong. Please try again or call us at (555) 051-0051';

    // Insert after form
    form.parentNode.insertBefore(errorDiv, form.nextSibling);

    // Scroll to message
    errorDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });

    // Remove message after 10 seconds
    setTimeout(() => {
        errorDiv.classList.remove('show');
        setTimeout(() => errorDiv.remove(), 500);
    }, 10000);
}

/**
 * Initialize Smooth Scroll for anchor links
 */
function initSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');

    links.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');

            // Skip empty hash
            if (href === '#') return;

            const target = document.querySelector(href);

            if (target) {
                e.preventDefault();
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

/**
 * Initialize Form Validation Enhancement
 */
function initFormValidation() {
    const inputs = document.querySelectorAll('input[required], textarea[required], select[required]');

    inputs.forEach(input => {
        // Add validation on blur
        input.addEventListener('blur', function() {
            validateField(this);
        });

        // Remove error styling on input
        input.addEventListener('input', function() {
            if (this.classList.contains('error')) {
                this.classList.remove('error');
                const errorMsg = this.parentElement.querySelector('.error-text');
                if (errorMsg) errorMsg.remove();
            }
        });
    });
}

/**
 * Validate individual field
 */
function validateField(field) {
    const value = field.value.trim();
    const type = field.type;
    let isValid = true;
    let errorMessage = '';

    // Check if required field is empty
    if (field.hasAttribute('required') && !value) {
        isValid = false;
        errorMessage = 'This field is required';
    }

    // Email validation
    if (type === 'email' && value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            isValid = false;
            errorMessage = 'Please enter a valid email address';
        }
    }

    // Phone validation (basic)
    if (type === 'tel' && value) {
        const phoneRegex = /^[\d\s\-\(\)]+$/;
        if (!phoneRegex.test(value) || value.length < 10) {
            isValid = false;
            errorMessage = 'Please enter a valid phone number';
        }
    }

    // Display error or remove it
    if (!isValid) {
        field.classList.add('error');
        field.style.borderColor = '#EF4444';

        // Add error message if it doesn't exist
        if (!field.parentElement.querySelector('.error-text')) {
            const errorDiv = document.createElement('div');
            errorDiv.className = 'error-text text-red-500 text-sm mt-1';
            errorDiv.textContent = errorMessage;
            field.parentElement.appendChild(errorDiv);
        }
    } else {
        field.classList.remove('error');
        field.style.borderColor = '';
        const errorMsg = field.parentElement.querySelector('.error-text');
        if (errorMsg) errorMsg.remove();
    }

    return isValid;
}

/**
 * Animate elements on scroll (optional enhancement)
 */
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe elements with data-animate attribute
    const animatedElements = document.querySelectorAll('[data-animate]');
    animatedElements.forEach(el => observer.observe(el));
}

/**
 * Handle window resize events
 */
let resizeTimer;
window.addEventListener('resize', function() {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function() {
        // Close mobile menu on desktop resize
        if (window.innerWidth >= 768) {
            const mobileMenu = document.getElementById('mobile-menu');
            if (mobileMenu) {
                mobileMenu.classList.add('hidden');
            }
        }
    }, 250);
});

/**
 * Add loading indicator for images (optional)
 */
function initImageLoading() {
    const images = document.querySelectorAll('img[data-src]');

    const imageObserver = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });

    images.forEach(img => imageObserver.observe(img));
}

/**
 * Track form interactions (for analytics - if needed)
 */
function trackFormInteraction(formName, action) {
    // Add your analytics tracking here
    // Example: Google Analytics, Mixpanel, etc.
    console.log(`Form: ${formName}, Action: ${action}`);
}

/**
 * Utility: Debounce function
 */
function debounce(func, wait) {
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

/**
 * Easter Egg: Konami Code
 */
let konamiCode = [];
const konamiPattern = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

document.addEventListener('keydown', function(e) {
    konamiCode.push(e.key);
    konamiCode.splice(-konamiPattern.length - 1, konamiCode.length - konamiPattern.length);

    if (konamiCode.join('') === konamiPattern.join('')) {
        // Easter egg activated!
        activateEasterEgg();
    }
});

function activateEasterEgg() {
    // Add fun animation or message
    const body = document.body;
    body.style.animation = 'spin 2s ease-in-out';

    // Show alien message
    const alienMsg = document.createElement('div');
    alienMsg.style.cssText = 'position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);background:rgba(91,33,182,0.95);padding:2rem;border-radius:1rem;border:2px solid #06B6D4;z-index:9999;text-align:center;';
    alienMsg.innerHTML = '<div style="font-size:4rem;">👽</div><div style="font-size:1.5rem;margin-top:1rem;color:white;font-weight:bold;">You found the secret alien code!</div><div style="margin-top:1rem;color:#06B6D4;">You get 10% off your first move! 🚀</div>';
    body.appendChild(alienMsg);

    setTimeout(() => {
        body.style.animation = '';
        alienMsg.remove();
    }, 5000);
}

// Export functions for testing (if needed)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        initMobileMenu,
        initFAQ,
        validateField,
        debounce
    };
}
