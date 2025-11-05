// Image Slider for Hero Section
document.addEventListener('DOMContentLoaded', function() {
    // Initialize image slider
    initImageSlider();
    
    // Initialize modal functionality
    initModal();
    
    // Initialize solution page tabs
    initSolutionTabs();
    
    // Initialize form submissions
    initForms();
});

// Image Slider Functionality
function initImageSlider() {
    const slides = document.querySelectorAll('.slide');
    if (slides.length === 0) return;
    
    let currentSlide = 0;
    
    function showSlide(index) {
        slides.forEach(slide => slide.classList.remove('active'));
        slides[index].classList.add('active');
    }
    
    function nextSlide() {
        currentSlide = (currentSlide + 1) % slides.length;
        showSlide(currentSlide);
    }
    
    // Change slide every 5 seconds
    setInterval(nextSlide, 5000);
}

// Modal Functionality
function initModal() {
    let modal = document.getElementById('demo-modal');
    const requestDemoBtns = document.querySelectorAll('#request-demo-btn, #detail-request-demo');

    // If the demo modal isn't present on this page, inject it so the button works site-wide
    if (!modal) {
        const wrapper = document.createElement('div');
        wrapper.innerHTML = `
            <div class="modal" id="demo-modal">
                <div class="modal-content">
                    <span class="close">&times;</span>
                    <h2>Request a Demo</h2>
                    <form id="demo-form">
                        <div class="form-group">
                            <label for="name">Full Name</label>
                            <input type="text" id="name" name="name" required>
                        </div>
                        <div class="form-group">
                            <label for="email">Email</label>
                            <input type="email" id="email" name="email" required>
                        </div>
                        <div class="form-group">
                            <label for="company">Company</label>
                            <input type="text" id="company" name="company" required>
                        </div>
                        <div class="form-group">
                            <label for="message">Message</label>
                            <textarea id="message" name="message" rows="4"></textarea>
                        </div>
                        <button type="submit" class="btn">Submit Request</button>
                    </form>
                </div>
            </div>
        `;
        document.body.appendChild(wrapper.firstElementChild);
        modal = document.getElementById('demo-modal');
    }

    const closeBtn = modal ? modal.querySelector('.close') : null;
    
    // Open modal when request demo button is clicked
    requestDemoBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            modal.style.display = 'block';
        });
    });
    
    // Close modal when X is clicked
    if (closeBtn) {
        closeBtn.addEventListener('click', function() {
            modal.style.display = 'none';
        });
    }
    
    // Close modal when clicking outside
    window.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });
}

// Solution Page Tabs
function initSolutionTabs() {
    const tabs = document.querySelectorAll('.nav-tab');
    const sections = document.querySelectorAll('.solution-section');
    
    if (tabs.length === 0) return;
    
    tabs.forEach(tab => {
        tab.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remove active class from all tabs
            tabs.forEach(t => t.classList.remove('active'));
            
            // Add active class to clicked tab
            this.classList.add('active');
            
            // Get target section ID
            const targetId = this.getAttribute('href').substring(1);
            
            // Hide all sections
            sections.forEach(section => {
                section.style.display = 'none';
            });
            
            // Show target section
            const targetSection = document.getElementById(targetId);
            if (targetSection) {
                targetSection.style.display = 'block';
            }
        });
    });
}

// Form Submission Handling
function initForms() {
    const demoForm = document.getElementById('demo-form');
    const listDataForm = document.getElementById('list-data-form');
    const monetizeForm = document.getElementById('monetize-form');
    
    if (demoForm) {
        demoForm.addEventListener('submit', function(e) {
            e.preventDefault();
            submitForm(this, 'info@experience-measurement.com', 'Demo Request');
        });
    }
    
    if (listDataForm) {
        listDataForm.addEventListener('submit', function(e) {
            e.preventDefault();
            submitForm(this, 'info@experience-measurement.com', 'List Data Request');
        });
    }
    
    if (monetizeForm) {
        monetizeForm.addEventListener('submit', function(e) {
            e.preventDefault();
            submitForm(this, 'info@experience-measurement.com', 'Monetize Data Request');
        });
    }
}

// Generic Form Submission Function
function submitForm(form, email, subject) {
    const formData = new FormData(form);
    const data = {};
    
    // Convert FormData to object
    for (let [key, value] of formData.entries()) {
        data[key] = value;
    }
    
    // In a real implementation, you would send this data to your server
    // For this example, we'll just show a success message
    showNotification('Thank you for your submission! We will contact you soon.', 'success');
    
    // Reset form
    form.reset();
    
    // Close modal if it's open
    const modal = document.getElementById('demo-modal');
    if (modal) {
        modal.style.display = 'none';
    }
    
    // Log the data (in a real app, this would be sent to your backend)
    console.log('Form submitted:', {
        to: email,
        subject: subject,
        data: data
    });
}

// Notification Function
function showNotification(message, type) {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    // Style the notification
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        border-radius: 4px;
        color: white;
        font-weight: 500;
        z-index: 10000;
        animation: slideIn 0.3s ease;
    `;
    
    if (type === 'success') {
        notification.style.backgroundColor = '#27ae60';
    } else {
        notification.style.backgroundColor = '#e74c3c';
    }
    
    // Add to page
    document.body.appendChild(notification);
    
    // Remove after 5 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 5000);
}

// Add CSS for notification animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
`;
document.head.appendChild(style);