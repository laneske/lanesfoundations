// Contact Form Handling
document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contactForm');
    const formMessage = document.getElementById('formMessage');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(contactForm);
            
            // Show loading state
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'Sending...';
            submitBtn.disabled = true;
            
            // Send form data using Formspree
            fetch(contactForm.action, {
                method: 'POST',
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            })
            .then(response => {
                if (response.ok) {
                    // Success message
                    formMessage.textContent = 'Thank you for your message! Francis will contact you soon.';
                    formMessage.className = 'form-message success';
                    formMessage.style.display = 'block';
                    contactForm.reset();
                    
                    // Scroll to message
                    formMessage.scrollIntoView({ behavior: 'smooth' });
                } else {
                    throw new Error('Form submission failed');
                }
            })
            .catch(error => {
                // Error message
                formMessage.textContent = 'Sorry, there was an error sending your message. Please try again or contact Francis directly at +254740819435.';
                formMessage.className = 'form-message error';
                formMessage.style.display = 'block';
                
                // Scroll to message
                formMessage.scrollIntoView({ behavior: 'smooth' });
            })
            .finally(() => {
                // Reset button
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
                
                // Hide message after 10 seconds
                setTimeout(() => {
                    formMessage.style.display = 'none';
                }, 10000);
            });
        });
    }
    
    // Pre-fill interest based on URL parameter
    const urlParams = new URLSearchParams(window.location.search);
    const interest = urlParams.get('interest');
    if (interest && document.getElementById('interest')) {
        document.getElementById('interest').value = interest;
    }
});