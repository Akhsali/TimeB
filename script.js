document.querySelectorAll('.photo-input').forEach(input => {
    input.addEventListener('change', function(e) {
        const file = e.target.files[0];
        const previewContainer = document.getElementById('photo-preview-container');
        const previewImage = document.getElementById('photo-preview');

        if (file) {
            const reader = new FileReader();
            reader.onload = function(event) {
                previewImage.src = event.target.result;
                previewContainer.style.display = 'block';
            };
            reader.readAsDataURL(file);
        }
    });
});
const navItems = document.querySelectorAll('.nav-item');
const pages = {
    '🏠': document.getElementById('home-page'),
    '📊': document.getElementById('stats-page'),
    '👤': document.getElementById('profile-page')
};

navItems.forEach(item => {
    item.addEventListener('click', () => {
        // Убираем активный класс у всех кнопок
        navItems.forEach(i => i.classList.remove('active'));
        item.classList.add('active');

        // Скрываем все страницы
        Object.values(pages).forEach(page => page.style.display = 'none');

        // Показываем нужную страницу по иконке
        const icon = item.textContent;
        if (pages[icon]) {
            pages[icon].style.display = 'block';
        }
    });
});
// Функция открытия/закрытия
function toggleModal(id, show) {
    document.getElementById(id).style.display = show ? 'flex' : 'none';
}

// Слушатели для кнопок в профиле
document.querySelector('.menu-btn:nth-child(2)').onclick = () => toggleModal('chat-modal', true);
document.querySelector('.menu-btn:nth-child(3)').onclick = () => toggleModal('settings-modal', true);

// Закрытие при клике на крестик
document.querySelectorAll('.close-modal').forEach(btn => {
    btn.onclick = () => {
        toggleModal('chat-modal', false);
        toggleModal('settings-modal', false);
    };
});

// Отправка сообщения в чате
const sendBtn = document.getElementById('send-btn');
const userInput = document.getElementById('user-msg');
const chatBox = document.getElementById('chat-box');

sendBtn.onclick = () => {
    if (userInput.value.trim() !== "") {
        const newMsg = document.createElement('div');
        newMsg.className = 'msg user';
        newMsg.textContent = userInput.value;
        chatBox.appendChild(newMsg);
        userInput.value = "";
        chatBox.scrollTop = chatBox.scrollHeight;
    }
};