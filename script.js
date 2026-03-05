document.addEventListener('DOMContentLoaded', () => {
    // ---- Header Scroll Effect ----
    const header = document.querySelector('header');
    
    const handleScroll = () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // init on load

    // ---- Mobile Menu Toggle ----
    const menuToggle = document.getElementById('mobile-menu');
    const navLinks = document.querySelector('.nav-links');

    if (menuToggle) {
        // Change icon based on state
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            if (navLinks.classList.contains('active')) {
                menuToggle.textContent = '✕';
            } else {
                menuToggle.textContent = '☰';
            }
        });
    }

    // Set active link based on current page
    const currentPath = window.location.pathname;
    const navItems = document.querySelectorAll('.nav-links a');

    navItems.forEach(link => {
        if (link.getAttribute('href') === currentPath.split('/').pop() ||
            (currentPath.endsWith('/') && link.getAttribute('href') === 'index.html')) {
            link.classList.add('active');
        }
    });

    // ---- Scroll Reveal Animations Setup ----
    // Programmatically add .reveal class to key elements if they don't have it
    const elementsToReveal = document.querySelectorAll('.card, .pricing-card, .section-title, .form-group');
    elementsToReveal.forEach(el => el.classList.add('reveal'));

    // Intersection Observer for scroll reveal
    const revealOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealObserver = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('active');
            // Stop observing once revealed
            observer.unobserve(entry.target);
        });
    }, revealOptions);

    const reveals = document.querySelectorAll('.reveal');
    reveals.forEach(reveal => {
        revealObserver.observe(reveal);
    });

    // ---- Contact Form Handling ----
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();

            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const message = document.getElementById('message').value.trim();

            if (!name || !email || !message) {
                alert('يرجى تعبئة جميع الحقول المطلوبة.');
                return;
            }

            const btn = this.querySelector('button[type="submit"]');
            const originalText = btn.textContent;
            btn.textContent = 'جاري الإرسال...';
            btn.style.opacity = '0.7';

            // Simulate network request
            setTimeout(() => {
                alert('شكراً لتواصلك معنا، ' + name + '! تم استلام رسالتك وسنرد عليك قريباً.');
                contactForm.reset();
                btn.textContent = originalText;
                btn.style.opacity = '1';
            }, 800);
        });
    }
});

// ---- Premium Modal Display Function ----
window.showExplanation = function (title, text) {
    let modal = document.getElementById('explanationModal');
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'explanationModal';
        modal.className = 'modal';
        modal.innerHTML = `
            <div class="modal-content">
                <button class="close-modal" onclick="closePremiumModal()">&times;</button>
                <h3 id="modalTitle" style="color: var(--primary-color); font-size: 2rem; font-weight: 800; margin-bottom: 1.5rem;"></h3>
                <p id="modalText" style="line-height: 1.8; color: var(--text-muted); font-size: 1.15rem;"></p>
            </div>
        `;
        document.body.appendChild(modal);

        // Close when clicking outside
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closePremiumModal();
            }
        });
    }

    document.getElementById('modalTitle').textContent = title;
    document.getElementById('modalText').textContent = text;
    
    // Trigger animation
    modal.style.display = 'flex';
    // Small timeout to allow display:flex to apply before adding active class for opacity transition
    setTimeout(() => {
        modal.classList.add('active');
    }, 10);
};

window.closePremiumModal = function() {
    let modal = document.getElementById('explanationModal');
    if (modal) {
        modal.classList.remove('active');
        // Wait for transition to finish before hiding
        setTimeout(() => {
            modal.style.display = 'none';
        }, 300); // 300ms matches CSS transition
    }
}
