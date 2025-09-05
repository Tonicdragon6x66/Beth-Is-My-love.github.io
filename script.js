// Smooth scrolling function
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ 
            behavior: 'smooth',
            block: 'start'
        });
    } else {
        console.error(`Section with ID '${sectionId}' not found`);
    }
}

// Add smooth scrolling to navigation links
document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            scrollToSection(targetId);
        });
    });
    
    // Add event listener for hero button as backup
    const heroBtn = document.querySelector('.hero-btn');
    if (heroBtn) {
        heroBtn.addEventListener('click', function() {
            const target = this.getAttribute('data-target');
            if (target) {
                scrollToSection(target);
            }
        });
    }
    
    // Add scroll effect to navbar
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 100) {
            navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        } else {
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        }
    });
    
    // Add intersection observer for animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    }
    
    // Observe elements for scroll animations
    const animateElements = document.querySelectorAll('.quality-item, .memory-card, .gallery-item, .timeline-item, .bonus-card');
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
    
    // Add click effect to gallery items
    const galleryItems = document.querySelectorAll('.gallery-item');
    galleryItems.forEach(item => {
        item.addEventListener('click', function() {
            // You can add functionality here to open a larger view of the photo
            console.log('Photo clicked - you can add a lightbox here');
        });
    });
    
    // Add hover and click effects to quality items
    const qualityItems = document.querySelectorAll('.quality-item');
    qualityItems.forEach((item, index) => {
        // Add hover effects
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
        
        // Add click handlers to open individual pages
        item.style.cursor = 'pointer';
        item.addEventListener('click', function() {
            console.log('Quality item clicked:', index); // Debug log
            const qualityPages = [
                'her-beautiful-smile.html',
                'her-kind-heart.html', 
                'her-amazing-personality.html',
                'she-brightens-my-days.html'
            ];
            if (qualityPages[index]) {
                console.log('Opening page:', qualityPages[index]); // Debug log
                window.open(qualityPages[index], '_blank');
            }
        });
    });
    
    // Add click handlers for memory cards to open individual pages
    const memoryCards = document.querySelectorAll('.memory-card');
    memoryCards.forEach((card, index) => {
        card.style.cursor = 'pointer';
        card.addEventListener('click', function() {
            console.log('Memory card clicked:', index); // Debug log
            const memoryPages = [
                'first-date.html',
                'adventure-together.html',
                'special-moments.html',
                'cozy-nights.html'
            ];
            if (memoryPages[index]) {
                console.log('Opening page:', memoryPages[index]); // Debug log
                window.open(memoryPages[index], '_blank');
            }
        });
    });
    
    // Add floating hearts animation
    function createFloatingHeart() {
        const heart = document.createElement('div');
        heart.innerHTML = '♥';
        heart.style.position = 'fixed';
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.top = '100vh';
        heart.style.color = '#ff6b9d';
        heart.style.fontSize = '20px';
        heart.style.opacity = '0.7';
        heart.style.pointerEvents = 'none';
        heart.style.zIndex = '999';
        heart.style.animation = 'floatUp 4s linear forwards';
        
        document.body.appendChild(heart);
        
        setTimeout(() => {
            heart.remove();
        }, 4000);
    }
    
    // Add CSS for floating hearts animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes floatUp {
            0% {
                transform: translateY(0) rotate(0deg);
                opacity: 0.7;
            }
            100% {
                transform: translateY(-100vh) rotate(360deg);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
    
    // Create floating hearts occasionally
    setInterval(createFloatingHeart, 3000);
    
    // Add parallax effect to hero section
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero');
        const rate = scrolled * -0.5;
        
        if (hero) {
            hero.style.transform = `translateY(${rate}px)`;
        }
    });
    
    // Add typing effect to hero title
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        const text = heroTitle.textContent;
        heroTitle.textContent = '';
        let i = 0;
        
        function typeWriter() {
            if (i < text.length) {
                heroTitle.textContent += text.charAt(i);
                i++;
                setTimeout(typeWriter, 100);
            }
        }
        
        // Start typing effect after a short delay
        setTimeout(typeWriter, 1000);
    }
    
    // Add calendar event functionality
    addCalendarFunctionality();
});

// Calendar functionality
function addCalendarFunctionality() {
    // Add "Add to Calendar" buttons
    const timelineItems = document.querySelectorAll('.timeline-item');
    
    timelineItems.forEach((item, index) => {
        const content = item.querySelector('.timeline-content');
        const button = document.createElement('button');
        button.className = 'add-to-calendar-btn';
        button.innerHTML = '<i class="fas fa-calendar-plus"></i> Add to Calendar';
        button.onclick = () => addToCalendar(index);
        content.appendChild(button);
    });
}

function addToCalendar(eventIndex) {
    const events = [
        {
            title: "Birthday Celebration - Cozy Afternoon",
            location: "The Midtown Scholar Bookstore Café, Harrisburg",
            description: "Start with a relaxed vibe — grab coffee, browse books, and spend some quiet time together before the night ramps up.",
            startTime: "2024-01-01T14:00:00", // Replace with actual date
            endTime: "2024-01-01T16:00:00"
        },
        {
            title: "Birthday Dinner",
            location: "The Millworks, Harrisburg",
            description: "Artsy atmosphere with farm-to-table food and local beer/wine. Perfect birthday dinner celebration!",
            startTime: "2024-01-01T18:00:00",
            endTime: "2024-01-01T20:00:00"
        },
        {
            title: "Birthday Drinks & Vibes",
            location: "Appalachian Brewing Company / High Dive, Harrisburg",
            description: "Casual craft beer or trendy cocktails - perfect for celebrating!",
            startTime: "2024-01-01T20:30:00",
            endTime: "2024-01-01T22:30:00"
        },
        {
            title: "Birthday Dancing & Music",
            location: "Level 2 or District Bar & Lounge, Harrisburg",
            description: "Dance, music, and a lively crowd to close out the night with high energy!",
            startTime: "2024-01-01T23:00:00",
            endTime: "2024-01-02T01:00:00"
        }
    ];
    
    const event = events[eventIndex];
    
    // Create Google Calendar URL
    const startDate = new Date(event.startTime).toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
    const endDate = new Date(event.endTime).toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
    
    const googleCalendarUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(event.title)}&dates=${startDate}/${endDate}&location=${encodeURIComponent(event.location)}&details=${encodeURIComponent(event.description)}`;
    
    // Create ICS file for other calendar apps
    const icsContent = `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//Birthday Celebration//EN
BEGIN:VEVENT
UID:${Date.now()}@birthday-celebration.com
DTSTAMP:${new Date().toISOString().replace(/[-:]/g, '').split('.')[0]}Z
DTSTART:${startDate}
DTEND:${endDate}
SUMMARY:${event.title}
DESCRIPTION:${event.description}
LOCATION:${event.location}
END:VEVENT
END:VCALENDAR`;
    
    // Show options modal
    showCalendarModal(googleCalendarUrl, icsContent, event.title);
}

function showCalendarModal(googleUrl, icsContent, eventTitle) {
    // Create modal
    const modal = document.createElement('div');
    modal.className = 'calendar-modal';
    modal.innerHTML = `
        <div class="calendar-modal-content">
            <span class="calendar-close" onclick="this.parentElement.parentElement.remove()">&times;</span>
            <h3><i class="fas fa-calendar-heart"></i> Add "${eventTitle}" to Calendar</h3>
            <div class="calendar-options">
                <button onclick="window.open('${googleUrl}', '_blank')" class="calendar-option google">
                    <i class="fab fa-google"></i> Google Calendar
                </button>
                <button onclick="downloadICS('${icsContent.replace(/'/g, "\\'")}', '${eventTitle}')" class="calendar-option ics">
                    <i class="fas fa-download"></i> Download .ics file
                </button>
                <button onclick="copyToClipboard('${eventTitle}\\n${icsContent.replace(/'/g, "\\'")}')}" class="calendar-option copy">
                    <i class="fas fa-copy"></i> Copy Event Details
                </button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Close on outside click
    modal.onclick = function(e) {
        if (e.target === modal) {
            modal.remove();
        }
    };
}

function downloadICS(icsContent, filename) {
    const blob = new Blob([icsContent], { type: 'text/calendar' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${filename}.ics`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        // Show success message
        const successMsg = document.createElement('div');
        successMsg.className = 'copy-success';
        successMsg.innerHTML = '<i class="fas fa-check"></i> Copied to clipboard!';
        document.body.appendChild(successMsg);
        
        setTimeout(() => {
            successMsg.remove();
        }, 2000);
    });
}

// Gallery Lightbox Functionality
let currentImageIndex = 0;
const galleryImages = [];

// Initialize lightbox when page loads
document.addEventListener('DOMContentLoaded', function() {
    // Collect all gallery images
    const galleryPhotos = document.querySelectorAll('.gallery-photo');
    galleryPhotos.forEach((img, index) => {
        galleryImages.push({
            src: img.src,
            alt: img.alt
        });
        
        // Add click event to each gallery photo
        img.addEventListener('click', function() {
            openLightbox(index);
        });
        
        // Add cursor pointer style
        img.style.cursor = 'pointer';
    });
    
    // Update total images counter
    const totalImagesSpan = document.getElementById('total-images');
    if (totalImagesSpan) {
        totalImagesSpan.textContent = galleryImages.length;
    }
    
    // Add keyboard navigation
    document.addEventListener('keydown', function(e) {
        const lightbox = document.getElementById('lightbox');
        if (lightbox && lightbox.classList.contains('active')) {
            switch(e.key) {
                case 'Escape':
                    closeLightbox();
                    break;
                case 'ArrowLeft':
                    prevImage();
                    break;
                case 'ArrowRight':
                    nextImage();
                    break;
            }
        }
    });
    
    // Close lightbox when clicking outside the image
    const lightbox = document.getElementById('lightbox');
    if (lightbox) {
        lightbox.addEventListener('click', function(e) {
            if (e.target === lightbox) {
                closeLightbox();
            }
        });
    }
});

function openLightbox(index) {
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const currentImageSpan = document.getElementById('current-image');
    
    if (lightbox && lightboxImg && galleryImages[index]) {
        currentImageIndex = index;
        lightboxImg.src = galleryImages[index].src;
        lightboxImg.alt = galleryImages[index].alt;
        
        if (currentImageSpan) {
            currentImageSpan.textContent = index + 1;
        }
        
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden'; // Prevent background scrolling
    }
}

function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    if (lightbox) {
        lightbox.classList.remove('active');
        document.body.style.overflow = ''; // Restore scrolling
    }
}

function nextImage() {
    if (galleryImages.length > 0) {
        currentImageIndex = (currentImageIndex + 1) % galleryImages.length;
        openLightbox(currentImageIndex);
    }
}

function prevImage() {
    if (galleryImages.length > 0) {
        currentImageIndex = currentImageIndex > 0 ? currentImageIndex - 1 : galleryImages.length - 1;
        openLightbox(currentImageIndex);
    }
}
