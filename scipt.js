// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    // Show home page by default
    showPage('home');
});

// Show specific page
function showPage(pageId) {
    // Hide all pages
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => page.classList.remove('active'));
    
    // Show selected page
    const selectedPage = document.getElementById(pageId);
    if (selectedPage) {
        selectedPage.classList.add('active');
        
        // Show/hide back button
        const backBtn = document.getElementById('backBtn');
        if (pageId === 'home') {
            backBtn.style.display = 'none';
        } else {
            backBtn.style.display = 'block';
        }
        
        window.scrollTo(0, 0);
    }
}

// Submit application form
function submitApplication(event) {
    event.preventDefault();
    
    const form = document.getElementById('applicationForm');
    const formData = new FormData(form);
    
    // Get form values
    const firstName = form.querySelector('input[placeholder="Enter your first name"]').value;
    const lastName = form.querySelector('input[placeholder="Enter your last name"]').value;
    const email = form.querySelector('input[type="email"]').value;
    
    // Validate form
    if (!firstName || !lastName || !email) {
        alert('Please fill all required fields');
        return;
    }
    
    // Show success message
    alert(`Thank you ${firstName}! Your application has been submitted successfully.\n\nWe will review your application and contact you at ${email} within 5 business days.`);
    
    // Reset form
    form.reset();
    
    // Show home page
    showPage('home');
}

// Handle student login
function handleLogin(event) {
    event.preventDefault();
    
    const studentId = document.getElementById('studentId').value;
    const password = document.getElementById('password').value;
    
    // Validate login
    if (!studentId || !password) {
        alert('Please enter Student ID and Password');
        return;
    }
    
    // Simple validation (in real app, would check against server)
    if (studentId.length < 5) {
        alert('Invalid Student ID format');
        return;
    }
    
    // Show success message
    alert(`Welcome back, Student ${studentId}!\n\nYou have successfully logged in.\n\nYou can now access your grades, attendance, and other features.`);
    
    // Reset form
    document.getElementById('loginForm').reset();
    
    // Simulate portal dashboard view
    alert('Redirecting to your dashboard...\n\n📊 Dashboard\n📚 My Courses\n📝 Assignments\n👤 Profile\n💬 Messages\n⚙️ Settings');
}

// Submit contact form
function submitContact(event) {
    event.preventDefault();
    
    const form = document.getElementById('contactForm');
    const inputs = form.querySelectorAll('input, textarea');
    
    let message = 'Message Details:\n';
    inputs.forEach((input, index) => {
        if (index === 0) message += `Name: ${input.value}\n`;
        if (index === 1) message += `Email: ${input.value}\n`;
        if (index === 2) message += `Subject: ${input.value}\n`;
        if (index === 3) message += `Message: ${input.value}\n`;
    });
    
    alert(`Thank you for contacting us!\n\n${message}\n\nWe will get back to you soon.`);
    
    form.reset();
}

// Smooth navigation
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const pageId = this.getAttribute('onclick').match(/'([^']+)'/)[1];
        showPage(pageId);
    });
});

// Add dynamic year to footer
document.addEventListener('DOMContentLoaded', function() {
    const footerText = document.querySelector('.footer p');
    if (footerText) {
        const year = new Date().getFullYear();
        footerText.textContent = `© ${year} Elite Academy. All rights reserved.`;
    }
});

// Simple form validation on input
document.addEventListener('DOMContentLoaded', function() {
    const inputs = document.querySelectorAll('input, textarea');
    inputs.forEach(input => {
        input.addEventListener('blur', function() {
            // Validate email
            if (this.type === 'email' && this.value) {
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(this.value)) {
                    this.style.borderColor = '#ff6b6b';
                } else {
                    this.style.borderColor = '#ddd';
                }
            }
            
            // Validate phone
            if (this.type === 'tel' && this.value) {
                const phoneRegex = /^[0-9+\s\-\(\)]+$/;
                if (!phoneRegex.test(this.value)) {
                    this.style.borderColor = '#ff6b6b';
                } else {
                    this.style.borderColor = '#ddd';
                }
            }
        });
    });
});

// Admin functions for demonstrations
function addNewsUpdate(title, content) {
    const newsFeed = document.getElementById('newsFeed');
    if (!newsFeed) return;
    
    const newsItem = document.createElement('div');
    newsItem.className = 'news-item';
    newsItem.innerHTML = `
        <h4>${title}</h4>
        <p>${content}</p>
        <small>Just now</small>
    `;
    newsFeed.insertBefore(newsItem, newsFeed.firstChild);
    
    // Keep only last 6 news items
    while (newsFeed.children.length > 6) {
        newsFeed.removeChild(newsFeed.lastChild);
    }
}

// Simulate news updates every 30 seconds
setInterval(() => {
    if (Math.random() > 0.7) {
        const updates = [
            { title: '📣 Announcement', content: 'New computer lab inauguration next week!' },
            { title: '🏆 Achievement', content: 'Our debate team won the national championship!' },
            { title: '📅 Event', content: 'Annual school picnic scheduled for next month' },
            { title: '⭐ Recognition', content: 'Three students received national scholarships' },
            { title: '🎓 Update', content: 'New advanced placement courses added this semester' }
        ];
        
        const randomUpdate = updates[Math.floor(Math.random() * updates.length)];
        addNewsUpdate(randomUpdate.title, randomUpdate.content);
    }
}, 10000);