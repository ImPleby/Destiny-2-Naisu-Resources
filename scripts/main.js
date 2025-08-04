// Mobile navigation toggle
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Close menu when clicking on a link
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', function() {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });

        // Close menu when clicking outside
        document.addEventListener('click', function(event) {
            if (!hamburger.contains(event.target) && !navMenu.contains(event.target)) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            }
        });
    }

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Add loading animation for images
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        img.addEventListener('load', function() {
            this.style.opacity = '1';
        });
    });

    // Add scroll-based animations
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

    // Observe elements for animation
    document.querySelectorAll('.feature-card, .content-text, .raid-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // Image Lightbox Functionality
    initImageLightbox();
});

function initImageLightbox() {
    // Create lightbox modal
    const lightbox = document.createElement('div');
    lightbox.className = 'lightbox';
    lightbox.innerHTML = `
        <div class="lightbox-content">
            <span class="lightbox-close">&times;</span>
            <img class="lightbox-image" alt="Enlarged image">
        </div>
    `;
    document.body.appendChild(lightbox);

    const lightboxImage = lightbox.querySelector('.lightbox-image');
    const closeBtn = lightbox.querySelector('.lightbox-close');
    let currentZoom = 1;
    let isDragging = false;
    let dragStart = { x: 0, y: 0 };
    let imagePos = { x: 0, y: 0 };

    // Add click handlers to all images
    document.querySelectorAll('img').forEach(img => {
        // Skip logo, small icons, and background images from imgs folder
        if (img.closest('.nav-logo') || 
            img.classList.contains('no-lightbox') || 
            img.src.includes('/imgs/')) {
            return;
        }

        img.classList.add('clickable-image');
        img.addEventListener('click', function() {
            lightboxImage.src = this.src;
            lightboxImage.alt = this.alt;
            currentZoom = 1;
            imagePos = { x: 0, y: 0 };
            updateImageTransform();
            lightbox.style.display = 'block';
            document.body.style.overflow = 'hidden';
        });
    });

    // Update image transform based on zoom and position
    function updateImageTransform() {
        lightboxImage.style.transform = `translate(${imagePos.x}px, ${imagePos.y}px) scale(${currentZoom})`;
        lightboxImage.style.cursor = currentZoom > 1 ? 'grab' : 'default';
    }

    // Scroll wheel zoom functionality
    lightboxImage.addEventListener('wheel', function(e) {
        e.preventDefault();
        
        const zoomSpeed = 0.1;
        const rect = lightboxImage.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        
        // Calculate mouse position relative to image center
        const mouseX = e.clientX - centerX;
        const mouseY = e.clientY - centerY;
        
        const oldZoom = currentZoom;
        
        if (e.deltaY < 0) {
            // Zoom in
            currentZoom = Math.min(currentZoom + zoomSpeed, 3);
        } else {
            // Zoom out
            currentZoom = Math.max(currentZoom - zoomSpeed, 0.5);
        }
        
        // Adjust position to zoom towards mouse cursor
        const zoomRatio = currentZoom / oldZoom;
        imagePos.x = imagePos.x * zoomRatio + mouseX * (1 - zoomRatio);
        imagePos.y = imagePos.y * zoomRatio + mouseY * (1 - zoomRatio);
        
        updateImageTransform();
    });

    // Mouse drag functionality for panning when zoomed
    lightboxImage.addEventListener('mousedown', function(e) {
        if (currentZoom > 1) {
            isDragging = true;
            dragStart.x = e.clientX - imagePos.x;
            dragStart.y = e.clientY - imagePos.y;
            lightboxImage.style.cursor = 'grabbing';
            e.preventDefault();
        }
    });

    document.addEventListener('mousemove', function(e) {
        if (isDragging) {
            imagePos.x = e.clientX - dragStart.x;
            imagePos.y = e.clientY - dragStart.y;
            updateImageTransform();
        }
    });

    document.addEventListener('mouseup', function() {
        if (isDragging) {
            isDragging = false;
            lightboxImage.style.cursor = currentZoom > 1 ? 'grab' : 'default';
        }
    });

    // Reset zoom on double click
    lightboxImage.addEventListener('dblclick', function() {
        currentZoom = 1;
        imagePos = { x: 0, y: 0 };
        updateImageTransform();
    });

    // Close lightbox
    function closeLightbox() {
        lightbox.style.display = 'none';
        document.body.style.overflow = 'auto';
        currentZoom = 1;
        imagePos = { x: 0, y: 0 };
    }

    closeBtn.addEventListener('click', closeLightbox);

    // Close on background click
    lightbox.addEventListener('click', function(e) {
        if (e.target === lightbox || e.target.classList.contains('lightbox-content')) {
            closeLightbox();
        }
    });

    // Close on Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && lightbox.style.display === 'block') {
            closeLightbox();
        }
    });
}
