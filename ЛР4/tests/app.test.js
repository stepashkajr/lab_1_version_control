// tests/app.test.js

let initializeApp;
let eventSpy;

beforeEach(() => {
    jest.resetModules();
    localStorage.clear();

    // Створюємо елементи, які використовує script.js.
    document.body.innerHTML = `
        <img id="appImage" src="images/chat.png" alt="Іконка чату">
        <div id="messageBox">Користувач офлайн</div>
        <div id="userStatus">Немає нових повідомлень</div>
        <button id="appButton">Увійти</button>
        <div id="clickCount">Кількість натискань: 0</div>
        <button id="openModalBtn">Відкрити</button>
        <button id="closeModalBtn">Закрити</button>
        <button id="saveNameBtn">Зберегти</button>
        <div id="modalOverlay" class="hidden"></div>
        <input id="userNameInput">
        <div id="greetingResult"></div>
        <button id="themeButton">Змінити фон</button>
    `;

    document.body.style.backgroundColor = '';

    // Перехоплюємо ініціалізацію, щоб запускати її перед тестом.
    const originalAddEventListener =
        document.addEventListener.bind(document);

    eventSpy = jest.spyOn(document, 'addEventListener')
        .mockImplementation((type, listener, options) => {
            if (type === 'DOMContentLoaded') {
                initializeApp = listener;
            } else {
                originalAddEventListener(type, listener, options);
            }
        });

    require('../script');
    initializeApp();
});

afterEach(() => {
    // Видаляємо обробники документа, додані під час тесту.
    for (const [type, listener, options] of eventSpy.mock.calls) {
        if (type !== 'DOMContentLoaded') {
            document.removeEventListener(type, listener, options);
        }
    }

    eventSpy.mockRestore();
    localStorage.clear();
});

describe('Модульні перевірки обробників', () => {
    test('Зображення перемикається на дзвінок і назад', () => {
        const image = document.getElementById('appImage');

        image.click();

        expect(image.getAttribute('src'))
            .toBe('images/telephone.png');
        expect(image.alt).toBe('Іконка дзвінка');

        image.click();

        expect(image.getAttribute('src'))
            .toBe('images/chat.png');
        expect(image.alt).toBe('Іконка чату');
    });

    test('Лічильник збільшується після кожного натискання', () => {
        const button = document.getElementById('appButton');
        const counter = document.getElementById('clickCount');

        button.click();
        expect(counter.textContent)
            .toBe('Кількість натискань: 1');

        button.click();
        expect(counter.textContent)
            .toBe('Кількість натискань: 2');
    });

    test('Кольори фону змінюються циклічно', () => {
        const button = document.getElementById('themeButton');

        button.click();
        expect(document.body.style.backgroundColor)
            .toBe('rgb(64, 224, 208)');

        button.click();
        expect(document.body.style.backgroundColor)
            .toBe('rgb(255, 255, 255)');

        button.click();
        expect(document.body.style.backgroundColor)
            .toBe('rgb(37, 99, 235)');

        button.click();
        expect(document.body.style.backgroundColor)
            .toBe('rgb(64, 224, 208)');
    });
});

describe('Інтеграційні перевірки', () => {
    test('Модальне вікно зберігає ім’я та показує привітання', () => {
        const modal = document.getElementById('modalOverlay');

        document.getElementById('openModalBtn').click();
        expect(modal.classList.contains('hidden')).toBe(false);

        document.getElementById('userNameInput').value = '  Сергій  ';
        document.getElementById('saveNameBtn').click();

        expect(localStorage.getItem('lab4UserName')).toBe('Сергій');
        expect(document.getElementById('greetingResult').textContent)
            .toBe('Привіт, Сергій!');
        expect(modal.classList.contains('hidden')).toBe(true);
    });

    test('Ініціалізація відновлює ім’я та привітання зі сховища', () => {
        // Готуємо дані, збережені до завантаження сторінки.
        localStorage.setItem('lab4UserName', 'Олена');

        initializeApp();

        expect(document.getElementById('userNameInput').value)
            .toBe('Олена');
        expect(document.getElementById('greetingResult').textContent)
            .toBe('Привіт, Олена!');
    });
});