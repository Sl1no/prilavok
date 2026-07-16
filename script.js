// Расширенная база товаров (21 продукт) с реальными ссылками на изображения
const products = [
    { id: 1, name: "Молоко фермерское 3.2%", price: 85, weight: 1.0, image: "https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=400&q=80" },
    { id: 2, name: "Хлеб зерновой свежий", price: 60, weight: 0.4, image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=400&q=80" },
    { id: 3, name: "Сыр Гауда полутвердый", price: 290, weight: 0.3, image: "https://images.unsplash.com/photo-1486299267070-83823f5448dd?auto=format&fit=crop&w=400&q=80" },
    { id: 4, name: "Яблоки красные сезонные", price: 120, weight: 1.0, image: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?auto=format&fit=crop&w=400&q=80" },
    { id: 5, name: "Томаты на ветке", price: 190, weight: 0.5, image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=400&q=80" },
    { id: 6, name: "Огурцы короткоплодные", price: 140, weight: 0.5, image: "https://images.unsplash.com/photo-1449300079323-02e209d9d3a6?auto=format&fit=crop&w=400&q=80" },
    { id: 7, name: "Яйца куриные C0 (10 шт)", price: 115, weight: 0.6, image: "https://images.unsplash.com/photo-1516448424440-9dbca97779c1?auto=format&fit=crop&w=400&q=80" },
    { id: 8, name: "Масло сливочное 82.5%", price: 180, weight: 0.2, image: "https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?auto=format&fit=crop&w=400&q=80" },
    { id: 9, name: "Куриное филе охлажденное", price: 350, weight: 0.8, image: "https://images.unsplash.com/photo-1604503468506-a8da13d82791?auto=format&fit=crop&w=400&q=80" },
    { id: 10, name: "Стейк из говядины", price: 590, weight: 0.4, image: "https://images.unsplash.com/photo-1603048588665-791ca8aea617?auto=format&fit=crop&w=400&q=80" },
    { id: 11, name: "Стейк лосося охлажденный", price: 890, weight: 0.3, image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=400&q=80" },
    { id: 12, name: "Картофель молодой", price: 65, weight: 1.5, image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=400&q=80" },
    { id: 13, name: "Морковь мытая", price: 55, weight: 1.0, image: "https://images.unsplash.com/photo-1598170845058-32b996a6bd37?auto=format&fit=crop&w=400&q=80" },
    { id: 14, name: "Бананы импортные", price: 140, weight: 1.2, image: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=400&q=80" },
    { id: 15, name: "Апельсины сочные", price: 160, weight: 1.0, image: "https://images.unsplash.com/photo-1547514701-42782101795e?auto=format&fit=crop&w=400&q=80" },
    { id: 16, name: "Кофе молотый Arabica", price: 450, weight: 0.25, image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=400&q=80" },
    { id: 17, name: "Чай черный листовой", price: 210, weight: 0.1, image: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=400&q=80" },
    { id: 18, name: "Шоколад темный 75%", price: 130, weight: 0.09, image: "https://images.unsplash.com/photo-1511381939415-e44015466834?auto=format&fit=crop&w=400&q=80" },
    { id: 19, name: "Макароны твердых сортов", price: 95, weight: 0.45, image: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=400&q=80" },
    { id: 20, name: "Рис длиннозерный", price: 110, weight: 0.8, image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=400&q=80" },
    { id: 21, name: "Мед натуральный цветочный", price: 320, weight: 0.35, image: "https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&w=400&q=80" }
];

let cart = [];
let isAuth = localStorage.getItem('isAuth') === 'true';
let savedCards = JSON.parse(localStorage.getItem('savedCards')) || [];
let orderHistory = JSON.parse(localStorage.getItem('orderHistory')) || [];

// Инициализация при загрузке
document.addEventListener('DOMContentLoaded', () => {
    renderCatalog();
    updateAuthUI();
});

// Управление модальными окнами
function openModal(id) { document.getElementById(id).classList.remove('hidden'); }
function closeModal(id) { document.getElementById(id).classList.add('hidden'); }

document.getElementById('cartBtn').onclick = () => { updateCartUI(); openModal('cartModal'); };
document.getElementById('authBtn').onclick = () => openModal('authModal');
document.getElementById('profileBtn').onclick = () => { renderProfile(); openModal('profileModal'); };

// Авторизация
function handleLogin() {
    const login = document.getElementById('loginInput').value.trim();
    const pass = document.getElementById('passwordInput').value.trim();
    
    if (login === 'test' && pass === '1234') {
        isAuth = true;
        localStorage.setItem('isAuth', 'true');
        closeModal('authModal');
        updateAuthUI();
        alert('Вы успешно вошли в систему!');
    } else {
        document.getElementById('authError').classList.remove('hidden');
    }
}

function handleLogout() {
    isAuth = false;
    localStorage.removeItem('isAuth');
    closeModal('profileModal');
    updateAuthUI();
}

function updateAuthUI() {
    if (isAuth) {
        document.getElementById('authBtn').classList.add('hidden');
        document.getElementById('profileBtn').classList.remove('hidden');
    } else {
        document.getElementById('authBtn').classList.remove('hidden');
        document.getElementById('profileBtn').classList.add('hidden');
    }
    updatePaymentMethods();
}

// Профиль и карты
function renderProfile() {
    const cardsContainer = document.getElementById('savedCardsList');
    cardsContainer.innerHTML = savedCards.length ? '' : '<p>Нет привязанных карт</p>';
    savedCards.forEach(card => {
        cardsContainer.innerHTML += `<div class="card-item">💳 **** **** **** ${card.slice(-4)}</div>`;
    });

    const ordersContainer = document.getElementById('orderHistoryList');
    ordersContainer.innerHTML = orderHistory.length ? '' : '<p>История пуста</p>';
    orderHistory.forEach((order, index) => {
        ordersContainer.innerHTML += `
            <div class="order-item">
                <strong>Заказ #${index + 1}</strong> на сумму ${order.total} руб.
                <br><small>Время доставки: ${order.time}</small>
            </div>`;
    });
}

function addCard() {
    const cardInput = document.getElementById('newCardNumber');
    const val = cardInput.value.trim();
    if (val.length === 16 && !isNaN(val)) {
        savedCards.push(val);
        localStorage.setItem('savedCards', JSON.stringify(savedCards));
        cardInput.value = '';
        renderProfile();
        updatePaymentMethods();
        alert('Карта успешно привязана!');
    } else {
        alert('Введите корректный номер карты (16 цифр без пробелов).');
    }
}

// Каталог и корзина (Рендер с изображениями)
function renderCatalog() {
    const catalogElement = document.getElementById('catalog');
    catalogElement.innerHTML = '';
    products.forEach(product => {
        catalogElement.innerHTML += `
            <div class="product-card">
                <img src="${product.image}" alt="${product.name}" class="product-img">
                <h3>${product.name}</h3>
                <p class="weight">Вес: ${product.weight} кг</p>
                <div class="price">${product.price} руб.</div>
                <button class="btn-primary" onclick="addToCart(${product.id})">В корзину</button>
            </div>
        `;
    });
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    cart.push(product);
    document.getElementById('cartCount').innerText = cart.length;
}

function updatePaymentMethods() {
    const select = document.getElementById('paymentMethod');
    select.innerHTML = '<option value="new">Новая карта (ввести при оплате)</option>';
    if (isAuth) {
        savedCards.forEach(card => {
            select.innerHTML += `<option value="${card}">💳 Сохраненная карта (*${card.slice(-4)})</option>`;
        });
    }
}

function updateCartUI() {
    const totalQty = cart.length;
    const totalWeight = cart.reduce((sum, item) => sum + item.weight, 0);
    const productsPrice = cart.reduce((sum, item) => sum + item.price, 0);
    
    // Логика доставки из ТЗ (Пункт 4.1)
    const deliveryCost = (totalQty > 14 || totalWeight >= 6.1) ? 99 : 0;
    const totalPrice = productsPrice + deliveryCost;

    const cartItemsEl = document.getElementById('cartItems');
    cartItemsEl.innerHTML = cart.length ? '' : '<p>Корзина пуста</p>';
    cart.forEach(item => {
        cartItemsEl.innerHTML += `<div class="cart-item"><span>${item.name}</span><span>${item.price} руб.</span></div>`;
    });

    document.getElementById('totalQty').innerText = totalQty;
    document.getElementById('totalWeight').innerText = totalWeight.toFixed(1);
    document.getElementById('deliveryCost').innerText = deliveryCost;
    document.getElementById('totalPrice').innerText = totalPrice;
    
    // Сохраняем цену глобально
    window.currentCheckoutTotal = totalPrice;
}

// Оформление заказа
document.getElementById('checkoutBtn').onclick = () => {
    if (cart.length === 0) return alert("Корзина пуста!");
    if (!isAuth) return alert("Пожалуйста, авторизуйтесь перед оформлением заказа!");

    const selectedTime = document.getElementById('deliveryTime').value;
    const paymentMethod = document.getElementById('paymentMethod').value;

    if (!selectedTime) {
        document.getElementById('checkoutError').classList.remove('hidden');
        return;
    }

    // Имитация шлюза оплаты
    if (paymentMethod === 'new') {
        const fakeCard = prompt("Введите номер новой карты (16 цифр без пробелов):");
        if (!fakeCard || fakeCard.length !== 16 || isNaN(fakeCard)) {
            return alert("Оплата отменена. Некорректные данные карты.");
        }
    }

    // Успешный сценарий
    alert(`Оплата на сумму ${window.currentCheckoutTotal} руб. прошла успешно!\nВаш заказ оформлен. Доставка запланирована на ${selectedTime}.`);
    
    // Сохраняем заказ в историю
    orderHistory.push({ total: window.currentCheckoutTotal, time: selectedTime });
    localStorage.setItem('orderHistory', JSON.stringify(orderHistory));

    // Очистка корзины после покупки
    cart = [];
    document.getElementById('cartCount').innerText = 0;
    closeModal('cartModal');
    document.getElementById('checkoutError').classList.add('hidden');
};