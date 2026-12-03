/**
 * Portfolio Scripts - Modern Developer Portfolio
 */
(function() {
    'use strict';

    const config = { sections: ['home', 'about', 'skills', 'projects', 'contact'] };

    class MobileMenu {
        constructor() {
            this.btn = document.querySelector('.mobile-menu-btn');
            this.navLinks = document.querySelector('.nav-links');
            if (!this.btn || !this.navLinks) return;
            this.btn.addEventListener('click', () => this.toggleMenu());
        }
        toggleMenu() {
            this.isOpen = !this.isOpen;
            const isOpen = this.isOpen ? 'show' : '';
            this.btn.classList.toggle(isOpen);
            if (isOpen) document.body.style.overflow = 'hidden'; else document.body.style.overflow = '';
        }
    }

    class ProjectModal {
        constructor() {
            this.modal = document.getElementById('projectModal');
            this.closeBtn = this.modal.querySelector('.modal-close');
            if (!this.modal || !this.closeBtn) return;
            this.closeBtn.addEventListener('click', () => this.close());
            window.addEventListener('click', (e) => e.target === this.modal && this.close());
            document.addEventListener('keydown', (e) => e.key === 'Escape' && this.close());
        }
        open(projectTitle, description) {
            this.modal.classList.add('active');
            const modalContent = this.modal.querySelector('.modal-content');
            modalContent.innerHTML = `
                <div class="modal-header"><h3>${projectTitle}</h3></div>
                <p style="color: var(--text-secondary); line-height: 1.7; margin-bottom: 20px;">${description}</p>
                <button class="btn btn-primary" onclick="alert('В реальном проекте здесь будет демонстрация проекта!')">Подробнее →</button>
            `;
        }
    }

const timelineData = [
    {step: 1, title: 'Идея', description: 'Анализ требований и выявление потребности в продукте'},
    {step: 2, title: 'Планирование', description: 'Создание прототипов, MVP и планирования дорожной карты'},
    {step: 3, title: 'Разработка', description: 'Написание кода, интеграция сервисов и настройка архитектуры'},
    {step: 4, title: 'Тестирование', description: 'QA, отладка, оптимизация производительности и безопасности'},
    {step: 5, title: 'Результат', description: 'Запуск проекта, мониторинг и поддержка пользователей'}
];

function initTimeline() {
    const timelineContainer = document.getElementById('timeline');
    if (!timelineContainer) return;
    timelineContainer.innerHTML = timelineData.map((item, index) => `
        <div class="timeline-step animate-on-scroll step-${index}" style="animation-delay: ${index * 0.1}s">
            <div class="timeline-marker"></div>
            <div class="timeline-content"><span class="step-number">${item.step}</span><h3>${item.title}</h3><p>${item.description}</p></div>
        </div>
    `).join('');
}

const scrollBtn = document.createElement('button');
scrollBtn.className = 'scroll-to-top';
scrollBtn.innerHTML = '↑';
document.body.appendChild(scrollBtn);

window.initScrollToTop = function() {
    scrollBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    window.onscroll = () => { if (window.scrollY > 300) scrollBtn.classList.add('show'); else scrollBtn.classList.remove('show'); };
};

function initialize() {
    new MobileMenu();
    document.querySelectorAll('.project-link').forEach(link => link.addEventListener('click', (e) => e.detail && new ProjectModal().open(e.detail.title, e.detail.description || '')));
    initTimeline();
    console.log('%c🚀 Portfolio scripts loaded!', 'background: #8b5cf6; color: white;');

// ===== ОБРАБОТКА ФОРМЫ КОНТАКТОВ =====
const form = document.getElementById("contactForm");
const successNotification = document.getElementById("successNotification");

if (form && successNotification) {
    form.addEventListener("submit", (e) => {
        e.preventDefault();
        
        // Собираем данные формы
        const formData = new FormData(form);
        const data = Object.fromEntries(formData.entries());
        
        // Проверка обязательных полей
        if (!data.name.trim() || !data.email.trim() || 
            !data.subject.value || !data.message.trim()) {
            
            successNotification.innerHTML = `
                <div class="alert alert-error animate-on-scroll">
                    <h4>⚠️ Поля обязательны</h4>
                    <p>Пожалуйста, заполните все поля: имя, email, тему и сообщение</p>
                </div>`;
            return;
        }
        
        // Для демонстрации - показываем предупреждение о отсутствии backend
        successNotification.innerHTML = `
            <div class="alert alert-warning animate-on-scroll">
                <h4>🚧 Демонстрационная форма</h4>
                <p><strong>Backend-сервер пока отсутствует.</strong></p>
                <p>Данные были бы отправлены на: ${data.email}@n81073739@gmail.com</p>
                <small style="color: #666;">В реальном проекте форма будет отправлять данные на ваш сервер или через email API</small>
            </div>`;
        
        // Очищаем форму
        form.reset();
    });
}

// Открываем почтовый клиент по клику на Email
if (document.querySelector(".contact-link[href=\"mailto:n81073739@gmail.com\"]")) {
    document.querySelector(".contact-link[href=\"mailto:n81073739@gmail.com\"]").addEventListener("click", () => {
        window.open("mailto:n81073739@gmail.com");
    });
}

// Закрытие модальных окон после отправки формы
const closeModalsOnSubmit = () => {
    document.querySelectorAll('.modal').forEach(modal => modal.classList.remove('active'));
};

form?.addEventListener("submit", () => setTimeout(closeModalsOnSubmit, 500));
}
})();
