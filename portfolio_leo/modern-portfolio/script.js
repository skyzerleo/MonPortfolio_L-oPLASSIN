// Initialize theme from localStorage or system preference immediately to avoid layout flashes
(function() {
    const savedTheme = localStorage.getItem('theme') || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    document.documentElement.setAttribute('data-theme', savedTheme);
})();

document.addEventListener('DOMContentLoaded', () => {
    // ==========================================================================
    // THEME SWITCHER (LIGHT/DARK MODE)
    // ==========================================================================
    const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
    
    const nav = document.querySelector('.nav');
    if (nav) {
        const toggleBtn = document.createElement('button');
        toggleBtn.className = 'theme-toggle-btn';
        toggleBtn.setAttribute('aria-label', 'Changer de thème (clair/sombre)');
        toggleBtn.innerHTML = `
            <svg class="theme-icon sun-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="12" r="5"></circle>
                <line x1="12" y1="1" x2="12" y2="3"></line>
                <line x1="12" y1="21" x2="12" y2="23"></line>
                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
                <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
                <line x1="1" y1="12" x2="3" y2="12"></line>
                <line x1="21" y1="12" x2="23" y2="12"></line>
                <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
                <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
            </svg>
            <svg class="theme-icon moon-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
            </svg>
        `;
        
        // Insert right before the LinkedIn button
        const linkedinBtn = nav.querySelector('.linkedin-btn');
        if (linkedinBtn) {
            nav.insertBefore(toggleBtn, linkedinBtn);
        } else {
            nav.appendChild(toggleBtn);
        }

        toggleBtn.addEventListener('click', () => {
            const activeTheme = document.documentElement.getAttribute('data-theme');
            const newTheme = activeTheme === 'dark' ? 'light' : 'dark';
            document.documentElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
        });
    }

    // ==========================================================================
    // MOBILE NAVIGATION MENU
    // ==========================================================================
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav');

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('nav-active');
            navToggle.classList.toggle('nav-toggle-active');
        });

        // Close menu when a link is clicked
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('nav-active');
                navToggle.classList.remove('nav-toggle-active');
            });
        });
    }

    // ==========================================================================
    // ANCHOR LINK ACTIVE HIGHLIGHT ON SCROLL
    // ==========================================================================
    const anchorButtons = document.querySelectorAll('.anchor-btn');
    const sections = document.querySelectorAll('section[id], div[id].competence-block, div[id].projects-category, div[id].interest-block');

    function highlightAnchor() {
        let scrollY = window.pageYOffset;

        sections.forEach(current => {
            const sectionHeight = current.offsetHeight;
            const sectionTop = current.offsetTop - 120; // Adjust for header offset
            const sectionId = current.getAttribute('id');

            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                anchorButtons.forEach(btn => {
                    btn.classList.remove('active-anchor');
                    if (btn.getAttribute('href') === `#${sectionId}`) {
                        btn.classList.add('active-anchor');
                    }
                });
            }
        });
    }

    if (anchorButtons.length > 0 && sections.length > 0) {
        window.addEventListener('scroll', highlightAnchor);
        // Run once on load
        highlightAnchor();
    }

    // ==========================================================================
    // CONTACT FORM VALIDATION & INTERACTION
    // ==========================================================================
    const contactForm = document.getElementById('contactForm');
    const statusMsg = document.getElementById('statusMsg');

    if (contactForm && statusMsg) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Simple validation check
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const subject = document.getElementById('subject').value.trim();
            const message = document.getElementById('message').value.trim();

            if (!name || !email || !subject || !message) {
                alert('Veuillez remplir tous les champs obligatoires.');
                return;
            }

            // Mock success feedback
            statusMsg.classList.add('success');
            statusMsg.textContent = 'Merci Léo ! Votre message a bien été envoyé. Je vous répondrai dans les plus brefs délais.';
            statusMsg.style.display = 'block';

            // Clear the form
            contactForm.reset();

            // Hide success message after 5 seconds
            setTimeout(() => {
                statusMsg.style.display = 'none';
                statusMsg.classList.remove('success');
            }, 5000);
        });
    }

    // ==========================================================================
    // LIGHTBOX IMAGE MODAL
    // ==========================================================================
    const lightbox = document.createElement('div');
    lightbox.id = 'lightbox-modal';
    lightbox.className = 'lightbox-modal';
    lightbox.innerHTML = `
        <span class="lightbox-close">&times;</span>
        <img class="lightbox-content" id="lightbox-img" alt="Agrandissement de l'image">
        <div id="lightbox-caption" class="lightbox-caption"></div>
    `;
    document.body.appendChild(lightbox);

    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCaption = document.getElementById('lightbox-caption');

    // Attach click events to all images in project/competence/profile slots
    function initLightbox() {
        const images = document.querySelectorAll('.gallery-item img, .photo-slot img, .competence-media img');
        
        images.forEach(img => {
            img.classList.add('zoomable');
            
            img.addEventListener('click', () => {
                lightbox.classList.add('active');
                lightboxImg.src = img.src;
                
                // Get caption
                const parentItem = img.closest('.gallery-item') || img.closest('.about-photo-wrapper') || img.closest('.photo-slot');
                let captionText = img.alt || "";
                if (parentItem) {
                    const captionEl = parentItem.querySelector('.gallery-caption') || parentItem.querySelector('.about-photo-caption');
                    if (captionEl) {
                        captionText = captionEl.textContent;
                    }
                }
                lightboxCaption.textContent = captionText;
            });
        });
    }

    initLightbox();

    // Close lightbox on click close or outside the image
    lightbox.addEventListener('click', (e) => {
        if (e.target !== lightboxImg && e.target !== lightboxCaption) {
            lightbox.classList.remove('active');
        }
    });

    // Close on escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            lightbox.classList.remove('active');
        }
    });
});
