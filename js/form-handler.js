/**
 * FIXO - Form Handler
 * Waitlist form validation and submission
 */
const API_URL = 'http://localhost:5000/api'; // Change to your production URL


document.addEventListener('DOMContentLoaded', function() {
    'use strict';
    
    // ===========================================
    // WAITLIST FORM
    // ===========================================
    const waitlistForm = document.getElementById('waitlistForm');
    const waitlistSuccess = document.getElementById('waitlistSuccess');
    
    if (waitlistForm) {
        waitlistForm.addEventListener('submit', function(event) {
            event.preventDefault();
            
            // Clear previous errors
            clearFormErrors(waitlistForm);
            
            // Validate form
            const isValid = validateWaitlistForm();
            
            if (isValid) {
                submitWaitlistForm();
            }
        });
        
        // Real-time validation on blur
        const formInputs = waitlistForm.querySelectorAll('input, select');
        formInputs.forEach(input => {
            input.addEventListener('blur', function() {
                validateField(this);
            });
            
            input.addEventListener('input', function() {
                if (this.parentElement.classList.contains('error')) {
                    validateField(this);
                }
            });
        });
    }
    
    // ===========================================
    // WORKER APPLICATION FORM
    // ===========================================
    const workerForm = document.getElementById('workerForm');
    const workerFormSuccess = document.getElementById('workerFormSuccess');
    
    if (workerForm) {
        workerForm.addEventListener('submit', function(event) {
            event.preventDefault();
            
            clearFormErrors(workerForm);
            
            const isValid = validateWorkerForm();
            
            if (isValid) {
                submitWorkerForm();
            }
        });
    }
    
    // ===========================================
    // CONTACT FORM
    // ===========================================
    const contactForm = document.getElementById('contactForm');
    const contactFormSuccess = document.getElementById('contactFormSuccess');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(event) {
            event.preventDefault();
            
            clearFormErrors(contactForm);
            
            const isValid = validateContactForm();
            
            if (isValid) {
                submitContactForm();
            }
        });
    }
    
    // ===========================================
    // VALIDATION FUNCTIONS
    // ===========================================
    
    function validateWaitlistForm() {
        let isValid = true;
        
        const nameInput = document.getElementById('name');
        const emailInput = document.getElementById('email');
        const cityInput = document.getElementById('city');
        
        if (!validateName(nameInput)) isValid = false;
        if (!validateEmail(emailInput)) isValid = false;
        if (!validateCity(cityInput)) isValid = false;
        
        return isValid;
    }
    
    function validateWorkerForm() {
        let isValid = true;
        
        const inputs = document.querySelectorAll('#workerForm input[required], #workerForm select[required]');
        inputs.forEach(input => {
            if (!validateField(input)) isValid = false;
        });
        
        return isValid;
    }
    
    function validateContactForm() {
        let isValid = true;
        
        const nameInput = document.getElementById('contactName');
        const emailInput = document.getElementById('contactEmail');
        const messageInput = document.getElementById('contactMessage');
        
        if (nameInput && !validateName(nameInput)) isValid = false;
        if (emailInput && !validateEmail(emailInput)) isValid = false;
        if (messageInput && !validateMessage(messageInput)) isValid = false;
        
        return isValid;
    }
    
    function validateField(input) {
        if (!input) return true;
        
        const value = input.value.trim();
        const fieldName = input.name || input.id;
        
        switch (fieldName) {
            case 'name':
            case 'workerName':
            case 'contactName':
                return validateName(input);
            case 'email':
            case 'workerEmail':
            case 'contactEmail':
                return validateEmail(input);
            case 'city':
            case 'workerCity':
                return validateCity(input);
            case 'workerPhone':
                return validatePhone(input);
            case 'workerSkill':
                return validateSelect(input, 'Please select a skill');
            case 'workerExperience':
                return validateNumber(input, 'Please enter years of experience');
            case 'contactMessage':
                return validateMessage(input);
            default:
                return validateRequired(input);
        }
    }
    
    function validateName(input) {
        const value = input.value.trim();
        if (!value) {
            showFieldError(input, 'Please enter your name');
            return false;
        }
        if (value.length < 2) {
            showFieldError(input, 'Name must be at least 2 characters');
            return false;
        }
        if (value.length > 100) {
            showFieldError(input, 'Name must be less than 100 characters');
            return false;
        }
        clearFieldError(input);
        return true;
    }
    
    function validateEmail(input) {
        const value = input.value.trim();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        
        if (!value) {
            showFieldError(input, 'Please enter your email address');
            return false;
        }
        if (!emailRegex.test(value)) {
            showFieldError(input, 'Please enter a valid email address');
            return false;
        }
        clearFieldError(input);
        return true;
    }
    
    function validateCity(input) {
        const value = input.value.trim();
        if (!value) {
            showFieldError(input, 'Please select your city');
            return false;
        }
        clearFieldError(input);
        return true;
    }
    
    function validatePhone(input) {
        const value = input.value.trim();
        const phoneRegex = /^\+?[\d\s-]{8,15}$/;
        
        if (!value) {
            showFieldError(input, 'Please enter your phone number');
            return false;
        }
        if (!phoneRegex.test(value)) {
            showFieldError(input, 'Please enter a valid phone number');
            return false;
        }
        clearFieldError(input);
        return true;
    }
    
    function validateSelect(input, message) {
        if (!input.value) {
            showFieldError(input, message);
            return false;
        }
        clearFieldError(input);
        return true;
    }
    
    function validateNumber(input, message) {
        const value = input.value.trim();
        if (!value) {
            showFieldError(input, message);
            return false;
        }
        if (isNaN(value) || value < 0) {
            showFieldError(input, 'Please enter a valid number');
            return false;
        }
        clearFieldError(input);
        return true;
    }
    
    function validateMessage(input) {
        const value = input.value.trim();
        if (!value) {
            showFieldError(input, 'Please enter your message');
            return false;
        }
        if (value.length < 10) {
            showFieldError(input, 'Message must be at least 10 characters');
            return false;
        }
        if (value.length > 2000) {
            showFieldError(input, 'Message must be less than 2000 characters');
            return false;
        }
        clearFieldError(input);
        return true;
    }
    
    function validateRequired(input) {
        if (!input.value.trim()) {
            showFieldError(input, 'This field is required');
            return false;
        }
        clearFieldError(input);
        return true;
    }
    
    // ===========================================
    // ERROR HANDLING
    // ===========================================
    
    function showFieldError(input, message) {
        const formGroup = input.closest('.form-group');
        if (formGroup) {
            formGroup.classList.add('error');
            const errorElement = formGroup.querySelector('.form-error');
            if (errorElement) {
                errorElement.textContent = message;
            }
        }
    }
    
    function clearFieldError(input) {
        const formGroup = input.closest('.form-group');
        if (formGroup) {
            formGroup.classList.remove('error');
            const errorElement = formGroup.querySelector('.form-error');
            if (errorElement) {
                errorElement.textContent = '';
            }
        }
    }
    
    function clearFormErrors(form) {
        const formGroups = form.querySelectorAll('.form-group');
        formGroups.forEach(group => {
            group.classList.remove('error');
            const errorElement = group.querySelector('.form-error');
            if (errorElement) {
                errorElement.textContent = '';
            }
        });
    }
    
    // ===========================================
    // FORM SUBMISSION
    // ===========================================
    
 // Waitlist form submission
function submitWaitlistForm() {
    const btn = document.querySelector('#waitlistForm button[type="submit"]');
    const origText = btn.innerHTML;
    btn.innerHTML = 'Submitting...';
    btn.disabled = true;

    const data = {
        name: document.getElementById('name').value.trim(),
        email: document.getElementById('email').value.trim(),
        city: document.getElementById('city').value
    };

    fetch(`${API_URL}/waitlist/join`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    })
    .then(r => r.json())
    .then(d => {
        if (d.success) {
            document.getElementById('waitlistForm').style.display = 'none';
            document.getElementById('waitlistSuccess').style.display = 'block';
        }
    })
    .catch(e => console.log('Error:', e))
    .finally(() => {
        setTimeout(() => {
            btn.innerHTML = origText;
            btn.disabled = false;
        }, 3000);
    });
}

// Contact form submission
function submitContactForm() {
    const btn = document.querySelector('#contactForm button[type="submit"]');
    const origText = btn.innerHTML;
    btn.innerHTML = 'Sending...';
    btn.disabled = true;

    const data = {
        name: document.getElementById('contactName').value.trim(),
        email: document.getElementById('contactEmail').value.trim(),
        subject: document.getElementById('contactSubject').value,
        message: document.getElementById('contactMessage').value.trim()
    };

    fetch(`${API_URL}/contacts/submit`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    })
    .then(r => r.json())
    .then(d => {
        if (d.success) {
            document.getElementById('contactForm').style.display = 'none';
            document.getElementById('contactFormSuccess').style.display = 'block';
        }
    })
    .catch(e => console.log('Error:', e))
    .finally(() => {
        btn.innerHTML = origText;
        btn.disabled = false;
    });
}


    function submitWorkerForm() {
        const submitButton = workerForm.querySelector('button[type="submit"]');
        const originalHTML = submitButton.innerHTML;
        
        submitButton.innerHTML = '<span>Submitting...</span>';
        submitButton.disabled = true;
        
        const formData = {
            name: document.getElementById('workerName').value.trim(),
            email: document.getElementById('workerEmail').value.trim(),
            phone: document.getElementById('workerPhone').value.trim(),
            skill: document.getElementById('workerSkill').value,
            experience: document.getElementById('workerExperience').value,
            city: document.getElementById('workerCity').value.trim(),
            timestamp: new Date().toISOString()
        };
        
        setTimeout(() => {
            saveToLocalStorage('fixo_worker_application', formData);
            
            workerForm.style.display = 'none';
            if (workerFormSuccess) {
                workerFormSuccess.style.display = 'block';
            }
            
            trackEvent('worker_application', formData);
            
            setTimeout(() => {
                workerForm.reset();
                workerForm.style.display = 'flex';
                if (workerFormSuccess) {
                    workerFormSuccess.style.display = 'none';
                }
                submitButton.innerHTML = originalHTML;
                submitButton.disabled = false;
            }, 5000);
        }, 1500);
    }
    
    function submitContactForm() {
        const submitButton = contactForm.querySelector('button[type="submit"]');
        const originalHTML = submitButton.innerHTML;
        
        submitButton.innerHTML = '<span>Sending...</span>';
        submitButton.disabled = true;
        
        const formData = {
            name: document.getElementById('contactName').value.trim(),
            email: document.getElementById('contactEmail').value.trim(),
            subject: document.getElementById('contactSubject')?.value || 'General Inquiry',
            message: document.getElementById('contactMessage').value.trim(),
            timestamp: new Date().toISOString()
        };
        
        setTimeout(() => {
            saveToLocalStorage('fixo_contact', formData);
            
            contactForm.style.display = 'none';
            if (contactFormSuccess) {
                contactFormSuccess.style.display = 'block';
            }
            
            trackEvent('contact_form', formData);
            
            setTimeout(() => {
                contactForm.reset();
                contactForm.style.display = 'flex';
                if (contactFormSuccess) {
                    contactFormSuccess.style.display = 'none';
                }
                submitButton.innerHTML = originalHTML;
                submitButton.disabled = false;
            }, 5000);
        }, 1500);
    }
    
    // ===========================================
    // UTILITIES
    // ===========================================
    
    function saveToLocalStorage(key, data) {
        try {
            const existing = JSON.parse(localStorage.getItem(key) || '[]');
            existing.push(data);
            localStorage.setItem(key, JSON.stringify(existing));
        } catch (error) {
            console.warn('Failed to save to localStorage:', error);
        }
    }
    
    function trackEvent(eventName, data) {
        // Analytics placeholder
        // In production, integrate with Google Analytics, Mixpanel, etc.
        console.log(`[Analytics] ${eventName}:`, data);
        
        if (typeof gtag !== 'undefined') {
            gtag('event', eventName, {
                event_category: 'conversion',
                event_label: data.email || 'unknown'
            });
        }
    }
});