/**
 * PixelNiki Portfolio Scripts - Modern Developer Portfolio
 */
(function() {
    'use strict';

    const config = { sections: ['home', 'about', 'skills', 'projects', 'pricing', 'testimonials', 'faq', 'contact'] };

    // Mobile menu handler
    class MobileMenu {
        constructor() {
            this.menuBtn = document.querySelector('.mobile-menu-btn');
            this.navLinks = document.querySelector('.nav-links');
            if (!this.menuBtn || !this.navLinks) return;
            
            this.isOpen = false;
            this.activeSection = '';
            
            this.menuBtn.addEventListener('click', () => this.toggleMenu());
            
            // Close menu on section link click for mobile
            document.querySelectorAll('.nav-link').forEach(link => {
                link.addEventListener('click', (e) => {
                    if (window.innerWidth <= 768 && this.isOpen) {
                        this.close();
                    }
                    // Track active section
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                    setTimeout(() => {
                        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
                        e.target.classList.add('active');
                    }, 10);
                });
            });
        }
        
        toggleMenu() {
            this.isOpen = !this.isOpen;
            if (this.isOpen) {
                document.body.style.overflow = 'hidden';
            } else {
                document.body.style.overflow = '';
            }
            this.navLinks.style.display = this.isOpen ? 'flex' : 'none';
        }
        
        close() {
            this.isOpen = false;
            this.navLinks.style.display = 'none';
        }
    }

    // Scroll to top button
    const scrollBtn = document.createElement('button');
    scrollBtn.className = 'scroll-to-top';
    scrollBtn.innerHTML = '↑';
    document.body.appendChild(scrollBtn);

    window.initScrollToTop = function() {
        scrollBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
        window.onscroll = () => { 
            if (window.scrollY > 300) scrollBtn.classList.add('show'); 
            else scrollBtn.classList.remove('show'); 
        };
    };

    // Initialize animation on scroll observer
    function initScrollAnimations() {
        const observerOptions = { threshold: 0.1, rootMargin: '-200px' };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, observerOptions);

        document.querySelectorAll('.animate-on-scroll').forEach(el => {
            observer.observe(el);
        });
    }

    // Contact form handler
    const form = document.getElementById("contactForm");
    const successNotification = document.getElementById("successNotification");

    if (form && successNotification) {
        form.addEventListener("submit", (e) => {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(form);
            const data = Object.fromEntries(formData.entries());
            
            // Validation
            if (!data.name.trim() || !data.email.trim() || 
                !data.subject.value || !data.message.trim()) {
                
                successNotification.innerHTML = `
                    <div class="alert alert-error animate-on-scroll">
                        <h4>⚠️ Поля обязательны</h4>
                        <p>Пожалуйста, заполните все поля: имя, email, тему и сообщение</p>
                    </div>`;
                return;
            }
            
            // Success message
            successNotification.innerHTML = `
                <div class="alert alert-warning animate-on-scroll">
                    <h4>✅ Сообщение отправлено!</h4>
                    <p><strong>Спасибо за ваш интерес.</strong></p>
                    <p>V: ${data.subject.value}</p>
                    <p style="color: var(--text-muted); margin-top: 12px;">В реальном проекте данные будут отправлены на сервер или через email сервис</p>
                </div>`;
                
            // Close modals and reset form
            setTimeout(() => {
                closeModalsOnSubmit();
                form.reset();
            }, 300);
        });
    }

    // Project modal for preview
    function initProjectModal() {
        const projectCards = document.querySelectorAll('.project-card');
        
        projectCards.forEach(card => {
            const titleEl = card.querySelector('.project-title');
            const descEl = card.querySelector('.project-description');
            
            if (titleEl && descEl) {
                const title = titleEl.textContent;
                const description = descEl.textContent;
                
                // Add click handler to project image
                const imageEl = card.querySelector('.project-image');
                imageEl.addEventListener('click', () => {
                    openProjectModal(title, description);
                });
            }
        });
    }

    function openProjectModal(title, description) {
        const modal = document.getElementById('projectModal');
        if (!modal) return;
        
        const modalContent = modal.querySelector('.modal-content');
        modalContent.innerHTML = `
            <div class="modal-header">
                <button class="btn-close" onclick="closeProjectModal(event)" style="background: none; border: none; color: var(--text-primary); font-size: 1.5rem; cursor: pointer;">×</button>
                <h3>${title}</h3>
            </div>
            <p style="color: var(--text-secondary); line-height: 1.7; margin-bottom: 20px;">${description}</p>
            <button class="btn btn-primary" onclick="alert('В реальном проекте здесь будет демонстрация проекта!')">Подробнее →</button>
        `;
        
        modal.classList.add('active');
    }

    function closeProjectModal(e) {
        if (e.target.closest('.modal-close') || e.target === e.currentTarget.querySelector('.modal-content')) {
            e.target.closest('.modal').classList.remove('active');
        }
    }

    // Close modals on submit and escape key
    const closeModalsOnSubmit = () => {
        document.querySelectorAll('.modal').forEach(modal => modal.classList.remove('active'));
    };

    // FAQ accordion
    function initFAQ() {
        const faqItems = document.querySelectorAll('.faq-item');
        
        faqItems.forEach(item => {
            item.addEventListener('click', () => {
                // Close other open items
                faqItems.forEach(i => {
                    if (i !== item) i.classList.remove('active');
                });
                
                item.classList.toggle('active');
            });
        });
    }

    function initialize() {
        // Initialize all components
        new MobileMenu();
        initScrollAnimations();
        initProjectModal();
        initFAQ();
        
        // Scroll to top on load
        initScrollToTop();
        
        console.log('%c🚀 PixelNiki Portfolio loaded!', 'background: #8b5cf6; color: white; padding: 10px 20px; font-size: 14px; border-radius: 5px;');
    }

    // Initialize when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initialize);
    } else {
        initialize();
    }
})();
