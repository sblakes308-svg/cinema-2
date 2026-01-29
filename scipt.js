// Movie Data
const movieDatabase = {
    heist: {
        'Ocean\'s Eleven': {
            description: 'A master heist in Las Vegas',
            videoUrl: 'https://www.youtube.com/embed/xlVIrDL2ZdQ?autoplay=1'
        },
        'Money Heist': {
            description: 'The greatest bank robbery ever planned',
            videoUrl: 'https://www.youtube.com/embed/eHR9Bvqg8ME?autoplay=1'
        },
        'Italian Job': {
            description: 'Gold heist in Turin',
            videoUrl: 'https://www.youtube.com/embed/5nNW6nFRSXo?autoplay=1'
        },
        'Heat': {
            description: 'High-stakes diamond theft',
            videoUrl: 'https://www.youtube.com/embed/0w8YiH8tGE4?autoplay=1'
        },
        'Inception': {
            description: 'Heist within dreams',
            videoUrl: 'https://www.youtube.com/embed/YoHD_XwIlP0?autoplay=1'
        },
        'Now You See Me': {
            description: 'Magicians pull off the ultimate heist',
            videoUrl: 'https://www.youtube.com/embed/pLgSHxHDIVo?autoplay=1'
        },
        'Inside Man': {
            description: 'Brilliant bank robbery',
            videoUrl: 'https://www.youtube.com/embed/J40DxPAh39M?autoplay=1'
        }
    },
    comedy: {
        'The Office': {
            description: 'Hilarious office antics',
            videoUrl: 'https://www.youtube.com/embed/4_lHV9V_qY8?autoplay=1'
        },
        'Friends': {
            description: 'Six friends in NYC',
            videoUrl: 'https://www.youtube.com/embed/_lWdV_e1gO8?autoplay=1'
        },
        'Brooklyn Nine-Nine': {
            description: 'Cops and comedy',
            videoUrl: 'https://www.youtube.com/embed/p-_FfGvgPIg?autoplay=1'
        },
        'Schitt\'s Creek': {
            description: 'Rich family loses everything',
            videoUrl: 'https://www.youtube.com/embed/jEHb7yNJgho?autoplay=1'
        },
        'Parks and Recreation': {
            description: 'Building a better city',
            videoUrl: 'https://www.youtube.com/embed/TnzFRV1LwIo?autoplay=1'
        },
        'The Good Place': {
            description: 'Philosophical comedy',
            videoUrl: 'https://www.youtube.com/embed/X2EWE0uK0rw?autoplay=1'
        },
        'It\'s Always Sunny': {
            description: 'Gang chaos and laughter',
            videoUrl: 'https://www.youtube.com/embed/qAskF1M0fKs?autoplay=1'
        }
    }
};

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    // Add some dynamic news updates
    addNewsUpdate('🎥 New Release Alert', 'Ocean\'s Eleven remastered now available!');
});

// Show specific section
function showSection(sectionId) {
    // Hide all sections
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => section.classList.remove('active'));
    
    // Show selected section
    const selectedSection = document.getElementById(sectionId);
    if (selectedSection) {
        selectedSection.classList.add('active');
        document.getElementById('backBtn').style.display = 'block';
        window.scrollTo(0, 0);
    }
}

// Go back to home
function goHome() {
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => section.classList.remove('active'));
    document.getElementById('home').classList.add('active');
    document.getElementById('backBtn').style.display = 'none';
    window.scrollTo(0, 0);
}

// Play movie
function playMovie(movieTitle, category) {
    const movieData = movieDatabase[category][movieTitle];
    
    if (movieData) {
        // Update player
        document.getElementById('playerTitle').textContent = 'Now Playing: ' + movieTitle;
        document.getElementById('movieInfo').textContent = movieData.description;
        
        // Create iframe for YouTube video
        const playerDiv = document.querySelector('.video-player');
        playerDiv.innerHTML = `
            <iframe width="100%" height="600" src="${movieData.videoUrl}" 
                    frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                    allowfullscreen>
            </iframe>
            <div class="player-info">
                <p id="movieInfo">${movieData.description}</p>
            </div>
        `;
        
        // Show player section
        const sections = document.querySelectorAll('.section');
        sections.forEach(section => section.classList.remove('active'));
        document.getElementById('playerSection').classList.add('active');
        document.getElementById('backBtn').style.display = 'block';
        window.scrollTo(0, 0);
    }
}

// Live Chat Functions
function sendMessage() {
    const chatInput = document.getElementById('chatInput');
    const messageText = chatInput.value.trim();
    
    if (messageText === '') return;
    
    const chatMessages = document.getElementById('chatMessages');
    
    // Add user message
    const userMessage = document.createElement('div');
    userMessage.className = 'message user-message';
    userMessage.innerHTML = `<strong>You:</strong> ${messageText}`;
    chatMessages.appendChild(userMessage);
    
    // Clear input
    chatInput.value = '';
    
    // Auto scroll to bottom
    chatMessages.scrollTop = chatMessages.scrollHeight;
    
    // Simulate bot reply
    setTimeout(() => {
        const botMessage = document.createElement('div');
        botMessage.className = 'message bot-message';
        const replies = [
            'Great choice! 🎬',
            'That\'s a classic! 👍',
            'Love that movie! ❤️',
            'Awesome taste in films! 🍿',
            'Thanks for watching with us! 📺',
            'More people should watch this! ⭐'
        ];
        const randomReply = replies[Math.floor(Math.random() * replies.length)];
        botMessage.innerHTML = `<strong>Cinema Bot:</strong> ${randomReply}`;
        chatMessages.appendChild(botMessage);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }, 500);
}

// Allow Enter key to send message
document.addEventListener('DOMContentLoaded', function() {
    const chatInput = document.getElementById('chatInput');
    if (chatInput) {
        chatInput.addEventListener('keypress', function(event) {
            if (event.key === 'Enter') {
                sendMessage();
            }
        });
    }
});

// Live News Updates
function addNewsUpdate(title, content) {
    const newsFeed = document.getElementById('newsFeed');
    const newsItem = document.createElement('div');
    newsItem.className = 'news-item';
    const currentTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    newsItem.innerHTML = `
        <h4>${title}</h4>
        <p>${content}</p>
        <small>Just now</small>
    `;
    // Insert at the top
    newsFeed.insertBefore(newsItem, newsFeed.firstChild);
    
    // Keep only last 10 news items
    while (newsFeed.children.length > 10) {
        newsFeed.removeChild(newsFeed.lastChild);
    }
}

// Simulate live updates
setInterval(() => {
    const updates = [
        { title: '🎬 New Content Alert', content: 'Fresh episodes available now!' },
        { title: '⭐ Top Rated', content: 'Check out trending shows this week' },
        { title: '🎉 Special Event', content: 'Weekend movie marathon starts Friday' },
        { title: '📢 Announcement', content: 'New features coming soon!' },
        { title: '🏆 Fan Favorite', content: 'Most watched this month' }
    ];
    
    // Randomly add updates (one every 10-30 seconds)
    if (Math.random() > 0.7) {
        const randomUpdate = updates[Math.floor(Math.random() * updates.length)];
        addNewsUpdate(randomUpdate.title, randomUpdate.content);
    }
}, 5000);

// Mobile menu toggle (for responsive design)
function toggleMobileMenu() {
    const navLinks = document.querySelector('.nav-links');
    if (navLinks) {
        navLinks.classList.toggle('active');
    }
}