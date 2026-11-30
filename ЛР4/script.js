// Перевірка автоматичного запуску тестів у GitHub Actions.
document.addEventListener("DOMContentLoaded", function () {
    // Знаходимо картинку для першого завдання
    const appImage = document.getElementById("appImage");

    // Початково показується іконка чату
    let isChat = true;

    // При кліку перемикаємо зображення і підпис alt
    appImage.addEventListener("click", function () {
        if (isChat) {
            appImage.src = "images/telephone.png";
            appImage.alt = "Іконка дзвінка";
        } else {
            appImage.src = "images/chat.png";
            appImage.alt = "Іконка чату";
        }

        // Змінюємо стан для наступного кліку
        isChat = !isChat;
    });

    // Знаходимо елементи для кнопки, статусу, повідомлення і лічильника
    const messageBox = document.getElementById("messageBox");
    const userStatus = document.getElementById("userStatus");
    const appButton = document.getElementById("appButton");
    const clickCount = document.getElementById("clickCount");

    // false означає, що користувач ще не увійшов
    let isIn = false;

    // Лічильник натискань на кнопку
    let count = 0;

    // Одна кнопка змінює текст, статус, повідомлення і лічильник
    appButton.addEventListener("click", function () {
        if (isIn) {
            appButton.textContent = "Увійти";
            messageBox.textContent = "Користувач офлайн";
            userStatus.textContent = "Немає нових повідомлень";
        } else {
            appButton.textContent = "Вийти";
            messageBox.textContent = "Користувач онлайн";
            userStatus.textContent = "У вас є нові повідомлення";
        }

        // Перемикаємо стан для наступного натискання
        isIn = !isIn;

        // Оновлюємо лічильник натискань
        count += 2;
        clickCount.textContent = "Кількість натискань: " + count;
    });

    // Знаходимо елементи модального вікна
    const openBtn = document.getElementById("openModalBtn");
    const closeBtn = document.getElementById("closeModalBtn");
    const saveBtn = document.getElementById("saveNameBtn");
    const modal = document.getElementById("modalOverlay");
    const input = document.getElementById("userNameInput");
    const result = document.getElementById("greetingResult");
    const storedNameKey = "lab4UserName";

    // Якщо ім'я вже було збережене раніше, відновлюємо його після перезавантаження
    const savedName = localStorage.getItem(storedNameKey);
    if (savedName) {
        input.value = savedName;
        result.textContent = `Привіт, ${savedName}!`;
    }

    // Функція відкриття модального вікна
    function openModal() {
        modal.classList.remove("hidden");
    }
    // Функція закриття модального вікна
    function closeModal() {
        modal.classList.add("hidden");
    }

    // Відкриваємо модальне вікно
    openBtn.addEventListener("click", function () {
        modal.classList.remove("hidden");
    });
    // Закриваємо модальне вікно
    closeBtn.addEventListener("click", function () {
        modal.classList.add("hidden");
    });

    // Закриваємо модальне вікно клавішею Esc
    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && !modal.classList.contains("hidden")) {
            closeModal();
        }
    });

    // Перевіряємо введення і виводимо привітання
    saveBtn.addEventListener("click", function () {
        const name = input.value.trim();

        result.textContent = name
            ? `Привіт, ${name}!`
            : "Будь ласка, введіть ім'я.";

        // Закриваємо модалку тільки якщо ім'я введено
        if (name) {
            // Зберігаємо ім'я в localStorage, щоб відновити його після перезавантаження
            localStorage.setItem(storedNameKey, name);
            modal.classList.add("hidden");
        }
    });

    // Знаходимо кнопку для циклічної зміни фону
    const themeButton = document.getElementById("themeButton");

    // Масив кольорів: бірюзовий, білий, синій
    const backgroundColors = ["#40E0D0", "#FFFFFF", "#2563EB"];

    // Індекс поточного кольору в масиві
    let currentBackgroundIndex = 0;

    // При кожному кліку змінюємо фон сторінки на наступний колір
    themeButton.addEventListener("click", function () {
        // Встановлюємо поточний колір фону зі списку
        document.body.style.backgroundColor = backgroundColors[currentBackgroundIndex];

        // Переходимо до наступного кольору і повертаємось на початок після останнього
        currentBackgroundIndex = (currentBackgroundIndex + 1) % backgroundColors.length;
    });
});
