/**
 * Основной скрипт университетского проекта
 * Содержит основную логику взаимодействия
 */

document.addEventListener('DOMContentLoaded', function() {
    console.log('Страница загружена!');
    
    // Получаем элементы DOM
    const button = document.getElementById('myButton');
    const output = document.getElementById('output');
    
    // Счётчик нажатий
    let clickCount = 0;
    
    // Массив сообщений
    const messages = [
        "Отличная работа!",
        "Продолжайте в том же духе!",
        "Git - это мощный инструмент!",
        "Ветвление - ключ к успешной разработке!",
        "Не бойтесь конфликтов слияния!"
    ];
    
    // Обработчик клика по кнопке
    button.addEventListener('click', function() {
        clickCount++;
        
        // Получаем случайное сообщение
        const randomMessage = messages[Math.floor(Math.random() * messages.length)];
        
        // Формируем вывод
        const outputHTML = `
            <div class="message">
                <h4>Нажатие #${clickCount}</h4>
                <p><strong>${randomMessage}</strong></p>
                <p>Текущее время: ${new Date().toLocaleTimeString()}</p>
                <small>Это демонстрация работы JavaScript</small>
            </div>
        `;
        
        // Добавляем предыдущие сообщения
        output.innerHTML = outputHTML + output.innerHTML;
        
        // Меняем цвет кнопки при каждом нажатии
        const colors = ['#3498db', '#2ecc71', '#e74c3c', '#f39c12', '#9b59b6'];
        const randomColor = colors[Math.floor(Math.random() * colors.length)];
        button.style.background = `linear-gradient(90deg, ${randomColor}, #34495e)`;
        
        // Анимация кнопки
        button.style.transform = 'scale(0.95)';
        setTimeout(() => {
            button.style.transform = 'scale(1)';
        }, 100);
    });
    
    // Добавляем дополнительную функциональность
    const sections = document.querySelectorAll('section');
    
    sections.forEach((section, index) => {
        section.addEventListener('mouseenter', function() {
            this.style.backgroundColor = '#f8f9fa';
            this.style.transition = 'background-color 0.3s';
        });
        
        section.addEventListener('mouseleave', function() {
            this.style.backgroundColor = '';
        });
    });
    
    // Инициализация
    console.log('Проект инициализирован. Все системы работают.');
});

// Дополнительная функция для проекта
function calculateSum(a, b) {
    return a + b;
}

// Экспорт функции (если нужно)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calculateSum };
}