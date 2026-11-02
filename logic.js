// Находим элементы мобильного меню
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav-links a');

// Открытие / закрытие мобильного меню по клику на бургер
mobileMenuBtn.addEventListener('click', () => {
    mobileMenuBtn.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Автоматическое закрытие меню при клике на ссылку (для плавного перехода к якорю)
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        mobileMenuBtn.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Интерактивный 3D Tilt эффект для карточек проектов (работает только на экранах шире 480px)
document.querySelectorAll('[data-tilt]').forEach(card => {
    card.addEventListener('mousemove', (e) => {
        if (window.innerWidth <= 480) return; // Пропускаем на мобильных устройствах

        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left; 
        const y = e.clientY - rect.top;  
        
        const midX = rect.width / 2;
        const midY = rect.height / 2;

        const rotateX = ((y - midY) / midY) * -8; 
        const rotateY = ((x - midX) / midX) * 8;  

        card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
    });

    card.addEventListener('mouseleave', () => {
        card.style.transition = 'transform 0.5s ease';
        card.style.transform = 'rotateX(0deg) rotateY(0deg) translateY(0)';
    });

    card.addEventListener('mouseenter', () => {
        card.style.transition = 'none';
    });
});
